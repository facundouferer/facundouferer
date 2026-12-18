import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('progress pages exist in Spanish and English, paired and not indexed', async () => {
	const es = await read('src/pages/mi-progreso.astro');
	const en = await read('src/pages/en/my-progress.astro');
	for (const [page, locale, canonical] of [
		[es, 'es', '/mi-progreso'],
		[en, 'en', '/en/my-progress'],
	]) {
		assert.match(page, new RegExp(`locale="${locale}"`));
		assert.match(page, /esPath="\/mi-progreso"/);
		assert.match(page, /enPath="\/en\/my-progress"/);
		assert.match(page, new RegExp(`canonicalPath="${canonical.replaceAll('/', '\\/')}"`));
		assert.match(page, /\bnoindex\b/);
		assert.match(page, new RegExp(`<LearnerProgressPage locale="${locale}" />`));
	}
});

test('BaseLayout keeps indexing by default and emits noindex only when asked', async () => {
	const layout = await read('src/layouts/BaseLayout.astro');
	assert.match(layout, /noindex = false,/);
	assert.match(
		layout,
		/content=\{noindex \? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"\}/,
	);
});

test('progress pages are not listed in the sitemap', async () => {
	const sitemap = await read('src/pages/sitemap.xml.ts');
	assert.doesNotMatch(sitemap, /mi-progreso|my-progress/);
});

test('progress component embeds the quiz catalog and renders every state', async () => {
	const component = await read('src/components/LearnerProgressPage.astro');
	assert.match(component, /buildQuizCatalog\(\{ courses, lessons, activities, locale, withBase \}\)/);
	assert.match(component, /data-quiz-catalog is:inline set:html=\{JSON\.stringify\(catalog\)\}/);
	for (const state of ['loading', 'signed-out', 'unavailable', 'empty', 'error', 'ready']) {
		assert.match(component, new RegExp(`data-panel="${state}"`), `missing ${state} panel`);
	}
	assert.match(component, /listQuizProgress\(supabase\)/);
	assert.match(component, /buildLearnerProgress\(catalog, rows\)/);
	assert.doesNotMatch(component, /innerHTML/, 'rows from the network are rendered as text only');
});

test('header adds the progress link only for signed-in visitors', async () => {
	const header = await read('src/components/SiteHeader.astro');
	assert.match(header, /const progressHref = locale === "es" \? "\/mi-progreso" : "\/en\/my-progress";/);
	assert.match(header, /data-progress-href=\{withBase\(progressHref\)\}/);
	assert.match(header, /data-progress-label=\{t\("nav\.progress"\)\}/);
	assert.match(header, /const link = signedIn \? ensureProgressLink\(\) : progressLink;/);
	assert.doesNotMatch(header, /<a[^>]*data-auth-progress/, 'no static anchor inside the primary nav');
});

test('client lists the learner rows through RLS', async () => {
	const sync = await read('src/utils/quizProgressSync.ts');
	assert.match(sync, /export async function listQuizProgress\(supabase: SupabaseClient\)/);
	assert.match(sync, /\.select\('activity_key, score, updated_at'\)/);
});

test('progress page texts exist in both dictionaries', async () => {
	const keys = [
		'metaTitle', 'metaDescription', 'kicker', 'title', 'subtitle', 'loading', 'signedOutTitle',
		'signedOutBody', 'signInButton', 'unavailable', 'emptyTitle', 'emptyBody', 'browseCourses',
		'error', 'courseKicker', 'summary', 'inProgress', 'average', 'noAverage', 'statusGraded', 'statusStarted',
	];
	for (const locale of ['es', 'en']) {
		const dict = JSON.parse(await read(`src/i18n/${locale}.json`));
		assert.ok(dict.nav.progress, `${locale}: nav.progress`);
		for (const key of keys) assert.ok(dict.learnerProgress[key], `${locale}: learnerProgress.${key}`);
		assert.match(dict.learnerProgress.summary, /\{graded\}.*\{total\}/);
		assert.match(dict.learnerProgress.statusGraded, /\{score\}/);
	}
});

test('progress page shows trivia stats and keeps quizzes working without them', async () => {
	const component = await read('src/components/LearnerProgressPage.astro');
	assert.match(component, /listTriviaStats\(supabase\)\.catch\(/);
	assert.match(component, /summarizeTriviaStats\(triviaRows\)/);
	assert.match(component, /progress\.courses\.length === 0 && trivia\.courses\.length === 0/);
	assert.match(component, /rankingScore\(\{/);
	assert.match(component, /data-panel="trivia"/);
	const keys = [
		'triviaKicker', 'triviaTitle', 'triviaPlayerTitle', 'triviaTotalPoints', 'triviaPlayerScore', 'triviaAccuracy',
		'triviaGames', 'triviaScoreNote', 'triviaCourseKicker', 'triviaAnswered', 'triviaCorrect', 'triviaPoints',
		'triviaBestStreak', 'triviaPlay',
	];
	for (const locale of ['es', 'en']) {
		const dict = JSON.parse(await read(`src/i18n/${locale}.json`));
		for (const key of keys) assert.ok(dict.learnerProgress[key], `${locale}: learnerProgress.${key}`);
		for (const key of ['kicker', 'title', 'subtitle', 'loading', 'empty', 'error', 'score', 'meta', 'me', 'note']) {
			assert.ok(dict.triviaRanking[key], `${locale}: triviaRanking.${key}`);
		}
		for (const key of ['saving', 'saved', 'error', 'tooMany', 'signInPrompt', 'signInButton']) {
			assert.ok(dict.triviaSync[key], `${locale}: triviaSync.${key}`);
		}
	}
});

test('ranking component renders user data as text only and hides without Supabase', async () => {
	const ranking = await read('src/components/trivia/TriviaRanking.astro');
	assert.doesNotMatch(ranking, /innerHTML/);
	assert.match(ranking, /rel = 'noopener nofollow ugc'/);
	assert.match(ranking, /https:\/\/github\.com\//);
	assert.match(ranking, /data-state='unavailable'\]\s*\{\s*display: none;/);
	for (const page of ['src/pages/cursos/index.astro', 'src/pages/en/courses/index.astro']) {
		assert.match(await read(page), /<TriviaRanking locale="(es|en)" \/>/);
	}
	for (const page of ['src/pages/cursos/[course]/preguntados.astro', 'src/pages/en/courses/[course]/trivia.astro']) {
		assert.match(await read(page), /<TriviaSync locale="(es|en)" \/>/);
	}
});

test('client rejects avatars outside GitHub and bad usernames', async () => {
	const { parseRanking } = await import('../src/utils/triviaSync.ts');
	const rows = parseRanking([
		{ position: 1, username: 'ada', avatar_url: 'https://evil.example/a.png', trivia_pct: '0.5', quiz_pct: 1, score: 750, points: 10, is_me: true },
		{ position: 2, username: 'bad name<', avatar_url: null, score: 1 },
		{ position: 3, username: 'bob', avatar_url: 'https://avatars.githubusercontent.com/u/1', score: 1 },
	]);
	assert.equal(rows.length, 2);
	assert.equal(rows[0].avatarUrl, null);
	assert.equal(rows[0].triviaPct, 0.5);
	assert.equal(rows[0].isMe, true);
	assert.equal(rows[1].avatarUrl, 'https://avatars.githubusercontent.com/u/1');
});

test('trivia play link template has no expression child (Astro mis-nests it)', async () => {
	const src = await read('src/components/LearnerProgressPage.astro');
	assert.doesNotMatch(src, /<a [^>]*data-slot="play"[^>]*>\s*\{/);
	assert.match(src, /data-slot="play" data-label=\{/);
});
