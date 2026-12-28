import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { triviaBanks } from '../src/data/trivia/index.ts';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const MIGRATION = 'supabase/migrations/20261219000000_trivia_stats.sql';
// Extends the allowed courses; the rest of the schema stays as in MIGRATION.
const COURSES_MIGRATION = 'supabase/migrations/20261227000000_trivia_new_courses.sql';

test('trivia_stats is keyed by user and course with sane checks', async () => {
	const sql = await read(MIGRATION);
	assert.match(sql, /create table if not exists public\.trivia_stats/i);
	assert.match(sql, /references auth\.users \(id\) on delete cascade/i);
	assert.match(sql, /primary key \(user_id, course\)/i);
	assert.match(sql, /course in \('c', 'git', 'java', 'javascript'\)/);
	assert.match(sql, /check \(correct <= answered\)/i);
	assert.match(sql, /check \(best_streak <= answered\)/i);
});

test('the latest migration allows exactly the courses that have a trivia bank', async () => {
	const sql = await read(COURSES_MIGRATION);
	const lists = [...sql.matchAll(/course (?:not )?in \(([^)]*)\)/g)].map((match) => [...match[1].matchAll(/'([^']+)'/g)].map((item) => item[1]));
	assert.equal(lists.length, 2, 'table check and record_trivia_game()');
	for (const list of lists) assert.deepEqual(list.sort(), Object.keys(triviaBanks).sort());
	assert.match(sql, /drop constraint if exists trivia_stats_course_check/i);
});

test('the courses migration changes nothing but the course list of record_trivia_game', async () => {
	const definition = (sql) =>
		sql
			.match(/create or replace function public\.record_trivia_game[\s\S]*?to authenticated;/i)[0]
			.replace(/p_course not in \([^)]*\)/, 'p_course not in (...)');
	const [original, extended] = [await read(MIGRATION), await read(COURSES_MIGRATION)];
	assert.equal(definition(extended), definition(original));
	const code = extended.replace(/^--.*$/gm, '');
	assert.doesNotMatch(code, /create policy|drop policy|row level security|on public\.trivia_stats to|get_trivia_ranking/i);
});

test('RLS limits reads to the owner and no direct writes are granted', async () => {
	const sql = await read(MIGRATION);
	assert.match(sql, /alter table public\.trivia_stats enable row level security/i);
	assert.match(sql, /revoke all on public\.trivia_stats from anon/i);
	assert.match(sql, /grant select on public\.trivia_stats to authenticated/i);
	assert.match(sql, /create policy "[^"]+" on public\.trivia_stats\s+for select to authenticated\s+using \(\(select auth\.uid\(\)\) = user_id\)/i);
	const code = sql.replace(/^--.*$/gm, '');
	assert.doesNotMatch(code, /grant [^;]*\b(insert|update|delete|all)\b[^;]* on public\.trivia_stats/i);
	assert.doesNotMatch(code, /create policy "[^"]+" on public\.trivia_stats\s+for (insert|update|delete|all)/i);
});

test('record_trivia_game is a validated definer function for signed-in users only', async () => {
	const sql = await read(MIGRATION);
	const fn = sql.match(/create or replace function public\.record_trivia_game[\s\S]*?\n\$\$;/i)?.[0] ?? '';
	assert.ok(fn, 'function present');
	assert.match(fn, /security definer\s+set search_path = ''/i);
	assert.match(fn, /auth\.uid\(\)/);
	assert.match(fn, /v_user is null/);
	assert.match(fn, /p_answered < 1 or p_answered > 120/);
	assert.match(fn, /p_correct > p_answered/);
	assert.match(fn, /p_points > p_answered \* 600 \+ p_medals \* 250/);
	assert.match(fn, /p_best_streak > p_correct/);
	assert.match(fn, /p_medals > 6/);
	assert.match(fn, /interval '10 seconds'/);
	assert.match(fn, /greatest\(s\.best_streak/);
	assert.match(sql, /revoke execute on function public\.record_trivia_game\([^)]*\) from public/i);
	assert.match(sql, /revoke execute on function public\.record_trivia_game\([^)]*\) from anon/i);
	assert.match(sql, /grant execute on function public\.record_trivia_game\([^)]*\) to authenticated/i);
});

test('get_trivia_ranking exposes only username, avatar and scores', async () => {
	const sql = await read(MIGRATION);
	const fn = sql.match(/create or replace function public\.get_trivia_ranking[\s\S]*?\n\$\$;/i)?.[0] ?? '';
	assert.ok(fn, 'function present');
	assert.match(fn, /stable\s+security definer\s+set search_path = ''/i);
	const returns = fn.match(/returns table \(([\s\S]*?)\)\s*language/i)?.[1] ?? '';
	const columns = [...returns.matchAll(/^\s*"?(\w+)"?\s+\w+/gm)].map((match) => match[1]);
	assert.deepEqual(columns, ['position', 'username', 'avatar_url', 'trivia_pct', 'quiz_pct', 'score', 'points', 'is_me']);
	assert.doesNotMatch(returns, /user_id|email/i);
	assert.match(fn, /least\(coalesce\(p_limit, 20\), 100\)/);
	assert.match(fn, /identity_data ->> 'user_name'/);
	assert.match(fn, /identity_data ->> 'preferred_username'/);
	assert.match(fn, /join auth\.identities i on i\.user_id = p\.user_id and i\.provider = 'github'/);
	assert.match(fn, /u\.deleted_at is null/);
	assert.match(fn, /u\.banned_until is null/);
	assert.doesNotMatch(fn, /raw_user_meta_data\s*->>/);
	assert.doesNotMatch(fn, /\bemail\b/i);
	assert.match(sql, /revoke execute on function public\.get_trivia_ranking\(integer\) from public/i);
	assert.match(sql, /grant execute on function public\.get_trivia_ranking\(integer\) to anon, authenticated/i);
});

test('client sync calls only the RPCs and the owner-scoped table', async () => {
	const sync = await read('src/utils/triviaSync.ts');
	assert.match(sync, /\.rpc\('record_trivia_game'/);
	assert.match(sync, /\.rpc\('get_trivia_ranking'/);
	assert.match(sync, /\.from\('trivia_stats'\)\s*\.select\(/);
	assert.doesNotMatch(sync, /\.(insert|upsert|update|delete)\(/);
});
