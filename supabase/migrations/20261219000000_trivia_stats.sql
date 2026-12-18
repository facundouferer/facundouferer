-- Trivia ("Preguntados") stats and the public ranking.
-- Run once in the Supabase SQL editor (or with `supabase db push`).
--
-- Questions and course content live in the repository, never here: this
-- table stores only per-learner, per-course counters. The browser cannot
-- write them directly. The only way in is public.record_trivia_game(), which
-- validates every number, and the only public read is public.get_trivia_ranking(),
-- which returns nothing but a GitHub username, an avatar and scores.

create table if not exists public.trivia_stats (
	user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
	course text not null check (course in ('c', 'git', 'java', 'javascript')),
	games integer not null default 0 check (games >= 0),
	answered integer not null default 0 check (answered >= 0),
	correct integer not null default 0 check (correct >= 0),
	points bigint not null default 0 check (points >= 0),
	best_streak integer not null default 0 check (best_streak >= 0),
	best_game_points integer not null default 0 check (best_game_points >= 0),
	medals_won integer not null default 0 check (medals_won >= 0),
	updated_at timestamptz not null default now(),
	primary key (user_id, course),
	check (correct <= answered),
	check (best_streak <= answered)
);

alter table public.trivia_stats enable row level security;

-- Learners may read their own rows. There is no insert, update or delete
-- grant or policy: writes go through record_trivia_game() only.
revoke all on public.trivia_stats from anon;
revoke all on public.trivia_stats from authenticated;
grant select on public.trivia_stats to authenticated;

create policy "trivia_stats_select_own" on public.trivia_stats
	for select to authenticated
	using ((select auth.uid()) = user_id);

-- Records one finished game for the signed-in learner.
create or replace function public.record_trivia_game(
	p_course text,
	p_answered integer,
	p_correct integer,
	p_points integer,
	p_best_streak integer,
	p_medals integer
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
	v_user uuid := auth.uid();
begin
	if v_user is null then
		raise exception 'not authenticated' using errcode = '28000';
	end if;

	if p_course is null or p_course not in ('c', 'git', 'java', 'javascript')
		or p_answered is null or p_answered < 1 or p_answered > 120
		or p_correct is null or p_correct < 0 or p_correct > p_answered
		or p_medals is null or p_medals < 0 or p_medals > 6
		or p_points is null or p_points < 0 or p_points > p_answered * 600 + p_medals * 250
		or p_best_streak is null or p_best_streak < 0 or p_best_streak > p_correct
	then
		raise exception 'invalid trivia game' using errcode = '22023';
	end if;

	-- A game lasts far longer than 10 seconds: a row touched that recently
	-- means a script is replaying requests, so the update below is skipped.
	insert into public.trivia_stats as s
		(user_id, course, games, answered, correct, points, best_streak, best_game_points, medals_won)
	values
		(v_user, p_course, 1, p_answered, p_correct, p_points, p_best_streak, p_points, p_medals)
	on conflict (user_id, course) do update set
		games = s.games + 1,
		answered = s.answered + excluded.answered,
		correct = s.correct + excluded.correct,
		points = s.points + excluded.points,
		best_streak = greatest(s.best_streak, excluded.best_streak),
		best_game_points = greatest(s.best_game_points, excluded.best_game_points),
		medals_won = s.medals_won + excluded.medals_won,
		updated_at = now()
	where s.updated_at < now() - interval '10 seconds';

	if not found then
		raise exception 'too many requests' using errcode = '54000';
	end if;
end;
$$;

revoke execute on function public.record_trivia_game(text, integer, integer, integer, integer, integer) from public;
revoke execute on function public.record_trivia_game(text, integer, integer, integer, integer, integer) from anon;
grant execute on function public.record_trivia_game(text, integer, integer, integer, integer, integer) to authenticated;

-- Public ranking. Score = round(1000 * (trivia accuracy + quiz average) / 2):
--   trivia accuracy = correct / greatest(answered, 50)
--   quiz average    = average graded lesson-quiz score / 10
-- A missing component counts as 0. Mirrored by src/data/trivia/score.ts.
-- It reads auth.users only for the GitHub username and avatar; user ids and
-- emails never leave this function.
create or replace function public.get_trivia_ranking(p_limit integer default 20)
returns table (
	"position" integer,
	username text,
	avatar_url text,
	trivia_pct numeric,
	quiz_pct numeric,
	score integer,
	points bigint,
	is_me boolean
)
language sql
stable
security definer
set search_path = ''
as $$
	with trivia as (
		select user_id,
			sum(answered)::bigint as answered,
			sum(correct)::bigint as correct,
			sum(points)::bigint as points
		from public.trivia_stats
		group by user_id
	),
	quizzes as (
		select user_id, avg(score) as average
		from public.quiz_progress
		where score is not null
		group by user_id
	),
	players as (
		select
			coalesce(t.user_id, q.user_id) as user_id,
			coalesce(t.correct, 0)::numeric / greatest(coalesce(t.answered, 0), 50) as trivia_pct,
			coalesce(q.average, 0) / 10 as quiz_pct,
			coalesce(t.points, 0) as points
		from trivia t
		full join quizzes q on q.user_id = t.user_id
	),
	named as (
		select
			p.user_id,
			p.trivia_pct,
			p.quiz_pct,
			p.points,
			nullif(coalesce(i.identity_data ->> 'user_name', i.identity_data ->> 'preferred_username'), '') as username,
			case
				when i.identity_data ->> 'avatar_url' like 'https://avatars.githubusercontent.com/%'
					then i.identity_data ->> 'avatar_url'
			end as avatar_url
		from players p
		join auth.users u on u.id = p.user_id
			and u.deleted_at is null
			and (u.banned_until is null or u.banned_until < now())
		-- identity_data is set by the OAuth provider and is not client-editable
		-- (raw_user_meta_data is), so it cannot be used to impersonate a user.
		join auth.identities i on i.user_id = p.user_id and i.provider = 'github'
	),
	scored as (
		select n.*, round(1000 * (n.trivia_pct + n.quiz_pct) / 2)::integer as score
		from named n
		where n.username ~ '^[A-Za-z0-9-]{1,39}$'
	)
	select
		(row_number() over (order by s.score desc, s.points desc, s.username))::integer as "position",
		s.username,
		s.avatar_url,
		round(s.trivia_pct, 4) as trivia_pct,
		round(s.quiz_pct, 4) as quiz_pct,
		s.score,
		s.points,
		s.user_id = (select auth.uid()) as is_me
	from scored s
	where s.score > 0
	order by s.score desc, s.points desc, s.username
	limit greatest(1, least(coalesce(p_limit, 20), 100));
$$;

revoke execute on function public.get_trivia_ranking(integer) from public;
grant execute on function public.get_trivia_ranking(integer) to anon, authenticated;
