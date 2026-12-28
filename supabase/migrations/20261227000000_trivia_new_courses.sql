-- Trivia for the Python, SQL, TypeScript, C# and C++ courses.
--
-- Extends the courses accepted by public.trivia_stats and by its only write
-- path, public.record_trivia_game(). Nothing else changes: the function body,
-- row-level security and grants are those of 20261219000000_trivia_stats.sql.
-- The course list must match src/data/trivia/index.ts.

-- Every existing row satisfies the wider list, so validation cannot fail.
alter table public.trivia_stats
	drop constraint if exists trivia_stats_course_check,
	add constraint trivia_stats_course_check
	check (course in ('c', 'cpp', 'csharp', 'git', 'java', 'javascript', 'python', 'sql', 'typescript'));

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

	if p_course is null or p_course not in ('c', 'cpp', 'csharp', 'git', 'java', 'javascript', 'python', 'sql', 'typescript')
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
