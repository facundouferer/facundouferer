import test from 'node:test';
import assert from 'node:assert/strict';

const MODULE_PATH = '../src/data/activities/learnerProgress.ts';

const course = (slug, title, titleEn) => ({ data: { slug, title, title_en: titleEn, technology: slug, published: true } });
const lesson = (courseSlug, slug, title, order, lang = 'es') => ({
	data: { course: courseSlug, slug, title, order, lang, published: true },
});
const quiz = (courseSlug, lessonSlug, slug, title, order, questions = 2) => ({
	data: {
		course: courseSlug,
		lesson: lessonSlug,
		slug,
		title,
		order,
		lang: 'es',
		published: true,
		kind: 'quiz',
		questions: Array.from({ length: questions }, (_, i) => ({ id: `q${i}`, kind: 'true-false' })),
	},
});
const project = (courseSlug, lessonSlug, slug) => ({
	data: { course: courseSlug, lesson: lessonSlug, slug, title: 'Proyecto', order: 0, lang: 'es', published: true, kind: 'project' },
});

const collections = {
	courses: [course('java', 'Java', 'Java EN'), course('git', 'Git', 'Git EN')],
	lessons: [
		lesson('java', 'clases', 'Clases', 2),
		lesson('java', 'variables', 'Variables', 1),
		lesson('java', 'variables', 'Variables EN', 1, 'en'),
		lesson('git', 'ramas', 'Ramas', 1),
	],
	activities: [
		quiz('java', 'clases', 'quiz-clases', 'Quiz de clases', 1),
		quiz('java', 'variables', 'quiz-variables', 'Quiz de variables', 1, 5),
		project('java', 'variables', 'proyecto-variables'),
		quiz('git', 'ramas', 'quiz-ramas', 'Quiz de ramas', 1),
	],
};

const withBase = (path) => `/base${path}`;

test('learnerProgress module exports its helpers', async () => {
	const mod = await import(MODULE_PATH);
	assert.equal(typeof mod.buildQuizCatalog, 'function');
	assert.equal(typeof mod.buildLearnerProgress, 'function');
});

test('buildQuizCatalog lists only quizzes, ordered by course, lesson and activity order', async () => {
	const { buildQuizCatalog } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'es', withBase });
	assert.deepEqual(
		catalog.map((entry) => entry.key),
		['git/ramas/quiz-ramas', 'java/variables/quiz-variables', 'java/clases/quiz-clases'],
	);
	assert.deepEqual(catalog[1], {
		key: 'java/variables/quiz-variables',
		courseSlug: 'java',
		courseTitle: 'Java',
		lessonTitle: 'Variables',
		title: 'Quiz de variables',
		questionCount: 5,
		href: '/base/cursos/java/variables/actividades/quiz-variables',
	});
});

test('buildQuizCatalog uses English course and lesson titles when they exist', async () => {
	const { buildQuizCatalog } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'en', withBase });
	const variables = catalog.find((entry) => entry.key === 'java/variables/quiz-variables');
	assert.equal(variables.courseTitle, 'Java EN');
	assert.equal(variables.lessonTitle, 'Variables EN');
	const clases = catalog.find((entry) => entry.key === 'java/clases/quiz-clases');
	assert.equal(clases.lessonTitle, 'Clases', 'falls back to the Spanish lesson title');
	assert.equal(clases.href, '/base/cursos/java/clases/actividades/quiz-clases', 'falls back to the Spanish quiz');
	assert.equal(variables.href, '/base/cursos/java/variables/actividades/quiz-variables', 'no translation published');
});

test('buildQuizCatalog links the English translation of a quiz under the same key', async () => {
	const { buildQuizCatalog } = await import(MODULE_PATH);
	const translation = quiz('java', 'variables', 'quiz-variables', 'Variables quiz', 1, 5);
	translation.data.lang = 'en';
	const input = { ...collections, activities: [...collections.activities, translation], withBase };
	const find = (catalog) => catalog.filter((entry) => entry.key === 'java/variables/quiz-variables');
	const [english, ...others] = find(buildQuizCatalog({ ...input, locale: 'en' }));
	assert.equal(others.length, 0, 'one entry per quiz');
	assert.equal(english.title, 'Variables quiz');
	assert.equal(english.href, '/base/en/courses/java/variables/activities/quiz-variables');
	const [spanish] = find(buildQuizCatalog({ ...input, locale: 'es' }));
	assert.equal(spanish.title, 'Quiz de variables');
});

test('buildLearnerProgress groups rows by course with graded and started counts', async () => {
	const { buildQuizCatalog, buildLearnerProgress } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'es', withBase });
	const rows = [
		{ activity_key: 'java/clases/quiz-clases', score: 8, updated_at: '2026-12-18T10:00:00Z' },
		{ activity_key: 'java/variables/quiz-variables', score: null, updated_at: '2026-12-17T10:00:00Z' },
	];
	const progress = buildLearnerProgress(catalog, rows);

	assert.equal(progress.courses.length, 1, 'only courses with progress are listed');
	const java = progress.courses[0];
	assert.equal(java.courseTitle, 'Java');
	assert.equal(java.totalQuizzes, 2);
	assert.equal(java.gradedCount, 1);
	assert.equal(java.startedCount, 1);
	assert.equal(java.averageScore, 8);
	assert.deepEqual(
		java.items.map((item) => [item.title, item.status, item.score]),
		[
			['Quiz de variables', 'started', null],
			['Quiz de clases', 'graded', 8],
		],
	);
	assert.equal(java.items[1].updatedAt, '2026-12-18T10:00:00Z');
});

test('buildLearnerProgress averages graded scores to one decimal', async () => {
	const { buildQuizCatalog, buildLearnerProgress } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'es', withBase });
	const progress = buildLearnerProgress(catalog, [
		{ activity_key: 'java/clases/quiz-clases', score: 7, updated_at: '2026-12-18T10:00:00Z' },
		{ activity_key: 'java/variables/quiz-variables', score: 8.5, updated_at: '2026-12-18T10:00:00Z' },
	]);
	assert.equal(progress.courses[0].averageScore, 7.8);
});

test('buildLearnerProgress reports null average when nothing is graded', async () => {
	const { buildQuizCatalog, buildLearnerProgress } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'es', withBase });
	const progress = buildLearnerProgress(catalog, [
		{ activity_key: 'git/ramas/quiz-ramas', score: null, updated_at: '2026-12-18T10:00:00Z' },
	]);
	assert.equal(progress.courses[0].averageScore, null);
});

test('buildLearnerProgress ignores rows for quizzes that are no longer published and invalid rows', async () => {
	const { buildQuizCatalog, buildLearnerProgress } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'es', withBase });
	const progress = buildLearnerProgress(catalog, [
		{ activity_key: 'java/borrado/quiz', score: 9, updated_at: '2026-12-18T10:00:00Z' },
		{ activity_key: 42, score: 'x' },
		null,
	]);
	assert.deepEqual(progress.courses, []);
});

test('buildLearnerProgress treats out-of-range scores as not graded', async () => {
	const { buildQuizCatalog, buildLearnerProgress } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'es', withBase });
	const progress = buildLearnerProgress(catalog, [
		{ activity_key: 'git/ramas/quiz-ramas', score: 11, updated_at: '2026-12-18T10:00:00Z' },
	]);
	assert.equal(progress.courses[0].items[0].status, 'started');
	assert.equal(progress.courses[0].items[0].score, null);
});

test('buildLearnerProgress returns no courses for a learner without rows', async () => {
	const { buildQuizCatalog, buildLearnerProgress } = await import(MODULE_PATH);
	const catalog = buildQuizCatalog({ ...collections, locale: 'es', withBase });
	assert.deepEqual(buildLearnerProgress(catalog, []).courses, []);
});
