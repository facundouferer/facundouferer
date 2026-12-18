-- Bound how much one account can store in quiz_progress.
--
-- RLS already keeps every learner to their own rows, but nothing limited how
-- many rows an account could create: with the public publishable key and its
-- own session, a script could insert random activity keys until the Free
-- plan's database is full, which makes the project read-only for everyone.

-- Activity keys are always "course/lesson/activity" slugs.
alter table public.quiz_progress
	add constraint quiz_progress_activity_key_format
	check (activity_key ~ '^[a-z0-9]+(-[a-z0-9]+)*/[a-z0-9]+(-[a-z0-9]+)*/[a-z0-9]+(-[a-z0-9]+)*$');

-- Answers stay small: a quiz stores one short option id or boolean per question.
alter table public.quiz_progress
	add constraint quiz_progress_answers_size
	check (pg_column_size(answers) <= 4096);

alter table public.quiz_progress
	drop constraint if exists quiz_progress_answers_check;

alter table public.quiz_progress
	add constraint quiz_progress_answers_object
	check (jsonb_typeof(answers) = 'object');

-- At most 500 quizzes per learner; the site has far fewer activities.
create or replace function public.quiz_progress_enforce_row_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
	-- An upsert of an existing row also fires this trigger; updating is always allowed.
	if exists (
		select 1
		from public.quiz_progress
		where user_id = new.user_id and activity_key = new.activity_key
	) then
		return new;
	end if;

	if (
		select count(*)
		from public.quiz_progress
		where user_id = new.user_id
	) >= 500 then
		raise exception 'quiz_progress row limit reached for this user'
			using errcode = 'check_violation';
	end if;
	return new;
end;
$$;

drop trigger if exists quiz_progress_enforce_row_limit on public.quiz_progress;
create trigger quiz_progress_enforce_row_limit
	before insert on public.quiz_progress
	for each row execute function public.quiz_progress_enforce_row_limit();
