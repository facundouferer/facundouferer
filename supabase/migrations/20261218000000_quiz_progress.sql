-- Quiz progress for signed-in learners.
-- Run once in the Supabase SQL editor (or with `supabase db push`).
--
-- The browser talks to this table directly with the publishable key, so
-- row-level security is the only thing that keeps one learner's progress
-- away from another: every policy compares the row owner with auth.uid().

create table if not exists public.quiz_progress (
	user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
	activity_key text not null check (char_length(activity_key) between 1 and 200),
	answers jsonb not null default '{}'::jsonb
		check (jsonb_typeof(answers) = 'object' and pg_column_size(answers) <= 16384),
	score numeric(3, 1) check (score is null or (score >= 0 and score <= 10)),
	graded_at timestamptz,
	updated_at timestamptz not null default now(),
	primary key (user_id, activity_key)
);

alter table public.quiz_progress enable row level security;

revoke all on public.quiz_progress from anon;
grant select, insert, update, delete on public.quiz_progress to authenticated;

create policy "quiz_progress_select_own" on public.quiz_progress
	for select to authenticated
	using ((select auth.uid()) = user_id);

create policy "quiz_progress_insert_own" on public.quiz_progress
	for insert to authenticated
	with check ((select auth.uid()) = user_id);

create policy "quiz_progress_update_own" on public.quiz_progress
	for update to authenticated
	using ((select auth.uid()) = user_id)
	with check ((select auth.uid()) = user_id);

create policy "quiz_progress_delete_own" on public.quiz_progress
	for delete to authenticated
	using ((select auth.uid()) = user_id);

-- Keep updated_at truthful no matter what the client sends.
create or replace function public.quiz_progress_touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
	new.updated_at := now();
	return new;
end;
$$;

drop trigger if exists quiz_progress_touch_updated_at on public.quiz_progress;
create trigger quiz_progress_touch_updated_at
	before insert or update on public.quiz_progress
	for each row execute function public.quiz_progress_touch_updated_at();

-- Called by the GitHub Actions keep-alive workflow so the Free project is
-- never idle for a week. It reads no table and returns a constant.
create or replace function public.keepalive()
returns integer
language sql
stable
set search_path = ''
as $$
	select 1;
$$;

revoke execute on function public.keepalive() from public;
grant execute on function public.keepalive() to anon;
