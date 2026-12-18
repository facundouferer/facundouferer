import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

const MIGRATION = 'supabase/migrations/20261218000000_quiz_progress.sql';
const KEEPALIVE = '.github/workflows/supabase-keepalive.yml';
const ACTIVITY_PAGE = 'src/pages/cursos/[course]/[lesson]/actividades/[activity].astro';

test('migration creates quiz_progress keyed by user and activity', async () => {
	const sql = await read(MIGRATION);
	assert.match(sql, /create table if not exists public\.quiz_progress/i);
	assert.match(sql, /references auth\.users\s*\(id\)\s*on delete cascade/i);
	assert.match(sql, /primary key \(user_id, activity_key\)/i);
	assert.match(sql, /check \(score is null or \(score >= 0 and score <= 10\)\)/i);
});

test('migration enables RLS and limits every operation to the row owner', async () => {
	const sql = await read(MIGRATION);
	assert.match(sql, /alter table public\.quiz_progress enable row level security/i);
	assert.match(sql, /revoke all on public\.quiz_progress from anon/i);
	for (const operation of ['select', 'insert', 'update', 'delete']) {
		const policy = new RegExp(`create policy "[^"]+" on public\\.quiz_progress\\s+for ${operation} to authenticated`, 'i');
		assert.match(sql, policy, `missing ${operation} policy`);
	}
	assert.equal((sql.match(/\(select auth\.uid\(\)\) = user_id/gi) ?? []).length, 5);
});

test('migration exposes a keepalive function to anon and nothing else', async () => {
	const sql = await read(MIGRATION);
	assert.match(sql, /create or replace function public\.keepalive\(\)/i);
	assert.match(sql, /grant execute on function public\.keepalive\(\) to anon/i);
});

test('limits migration bounds what one account can store', async () => {
	const sql = await read('supabase/migrations/20261218034926_quiz_progress_limits.sql');
	assert.match(sql, /add constraint quiz_progress_activity_key_format/i);
	assert.match(sql, /drop constraint if exists quiz_progress_answers_check/i);
	assert.match(sql, /check \(pg_column_size\(answers\) <= 4096\)/i);
	assert.match(sql, />= 500 then/);
	assert.match(sql, /before insert on public\.quiz_progress/i);
	assert.doesNotMatch(sql, /security definer/i);
});

test('every published activity key fits the database key format', async () => {
	const { readdir } = await import('node:fs/promises');
	const pattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
	const root = new URL('../src/content/activities/', import.meta.url);
	const courses = await readdir(root);
	for (const course of courses) {
		for (const lesson of await readdir(new URL(`${course}/`, root))) {
			for (const file of await readdir(new URL(`${course}/${lesson}/`, root))) {
				const text = await readFile(new URL(`${course}/${lesson}/${file}`, root), 'utf8');
				for (const field of ['course', 'lesson', 'slug']) {
					const value = text.match(new RegExp(`^${field}: ['"]?([^'"\\n]+)['"]?$`, 'm'))?.[1];
					assert.ok(value && pattern.test(value), `${course}/${lesson}/${file}: ${field} "${value}"`);
				}
			}
		}
	}
});

test('quiz grading waits until saved progress has loaded', async () => {
	const page = await read(ACTIVITY_PAGE);
	assert.match(page, /if \(gradeBtn\) gradeBtn\.disabled = true;/);
	assert.match(page, /finally \{[\s\S]*?if \(gradeBtn\) gradeBtn\.disabled = false;/);
	assert.match(page, /else if \(restored && !answeredWhileLoading\)/);
	assert.match(page, /if \(answeredWhileLoading\) sync\.saveAnswers\(collectAnswers\(\)\);/);
});

test('email sign-up is off so GitHub is the only way to create accounts', async () => {
	const config = await read('supabase/config.jsonc');
	assert.match(config, /"email": \{[\s\S]*?"enabled": false,/);
	assert.match(config, /"github": \{\s*"enabled": true,/);
});

test('keepalive workflow pings Supabase on a schedule shorter than a week', async () => {
	const yml = await read(KEEPALIVE);
	assert.match(yml, /schedule:\s*\n\s*- cron: '0 12 \*\/3 \* \*'/);
	assert.match(yml, /workflow_dispatch:/);
	assert.match(yml, /\/rest\/v1\/rpc\/keepalive/);
	assert.match(yml, /vars\.PUBLIC_SUPABASE_URL/);
	assert.match(yml, /vars\.PUBLIC_SUPABASE_PUBLISHABLE_KEY/);
});

test('deploy build receives the public Supabase variables', async () => {
	const yml = await read('.github/workflows/deploy.yml');
	assert.match(yml, /PUBLIC_SUPABASE_URL: \$\{\{ vars\.PUBLIC_SUPABASE_URL \}\}/);
	assert.match(yml, /PUBLIC_SUPABASE_PUBLISHABLE_KEY: \$\{\{ vars\.PUBLIC_SUPABASE_PUBLISHABLE_KEY \}\}/);
});

test('quiz page carries the activity key and the progress status region', async () => {
	const page = await read(ACTIVITY_PAGE);
	assert.match(page, /data-activity-key=\{buildActivityKey\(courseSlug, lessonSlug, entry\.data\.slug\)\}/);
	assert.match(page, /data-quiz-progress hidden/);
	assert.match(page, /role="status"/);
	assert.match(page, /sync\?\.saveGraded\(answers, result\.scoreOutOfTen\)/);
	assert.match(page, /sync\?\.clear\(\)/);
});

test('site header renders a hidden GitHub sign-in control', async () => {
	const header = await read('src/components/SiteHeader.astro');
	assert.match(header, /<li\s+class="nav-auth"\s+data-auth[\s\S]*?hidden\s*>/);
	assert.match(header, /data-auth-sign-in>\{t\("nav\.signIn"\)\}/);
	assert.match(header, /data-auth-sign-out hidden>\{t\("nav\.signOut"\)\}/);
});

test('progress texts exist in both dictionaries', async () => {
	for (const locale of ['es', 'en']) {
		const dict = JSON.parse(await read(`src/i18n/${locale}.json`));
		assert.ok(dict.nav.signIn && dict.nav.signOut, `${locale}: nav sign-in texts`);
		const progress = dict.courses.activities.quiz.progress;
		for (const key of ['signInPrompt', 'signInButton', 'idle', 'saving', 'saved', 'error', 'loadError']) {
			assert.ok(progress[key], `${locale}: missing quiz.progress.${key}`);
		}
	}
});
