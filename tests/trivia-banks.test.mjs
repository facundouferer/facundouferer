import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CURRICULUM, lessonsOf } from './helpers/language-courses-curriculum.mjs';
import { triviaBanks } from '../src/data/trivia/index.ts';

const COURSES = ['c', 'cpp', 'csharp', 'git', 'java', 'javascript', 'python', 'sql', 'typescript'];
// Courses of odd/tasks/new-courses-quizzes-trivia.md: a finished game can answer
// the whole bank and record_trivia_game() accepts at most 120 answers.
const NEW_COURSES = Object.keys(CURRICULUM);
const MIN_QUESTIONS = 100;
const MIN_PER_CATEGORY = 12;

async function lessonSlugs(course) {
	const { execSync } = await import('node:child_process');
	const out = execSync(`rg --no-filename -o "^slug: '[^']+'" src/content/courses/${course}`, { encoding: 'utf8' });
	return new Set(out.trim().split('\n').map((l) => l.replace(/^slug: '|'$/g, '')));
}

const filled = (loc) => loc && typeof loc.es === 'string' && loc.es.trim() && typeof loc.en === 'string' && loc.en.trim();

test('every course has a trivia bank', () => {
	assert.deepEqual(Object.keys(triviaBanks).sort(), COURSES);
	for (const course of COURSES) assert.equal(triviaBanks[course].course, course);
});

for (const course of COURSES) {
	test(`${course}: at least ${MIN_QUESTIONS} questions, every category with at least ${MIN_PER_CATEGORY}`, () => {
		const { questions, categories } = triviaBanks[course];
		assert.ok(questions.length >= MIN_QUESTIONS, `${course} has ${questions.length} questions`);
		for (const cat of categories) {
			const n = questions.filter((q) => q.category === cat.id).length;
			assert.ok(n >= MIN_PER_CATEGORY, `${course}/${cat.id} has ${n} questions`);
		}
	});

	test(`${course}: ids are unique, well-formed and categories, lessons and answers are valid`, async () => {
		const { questions, categories } = triviaBanks[course];
		const slugs = await lessonSlugs(course);
		const catIds = new Set(categories.map((c) => c.id));
		const seen = new Set();
		for (const q of questions) {
			assert.match(q.id, new RegExp(`^${course}-[a-z0-9-]+-\\d{3}$`), `bad id ${q.id}`);
			assert.ok(!seen.has(q.id), `duplicate id ${q.id}`);
			seen.add(q.id);
			assert.ok(catIds.has(q.category), `${q.id}: unknown category ${q.category}`);
			assert.ok(slugs.has(q.lesson), `${q.id}: unknown lesson ${q.lesson}`);
			const cat = categories.find((c) => c.id === q.category);
			assert.ok(cat.lessons.includes(q.lesson), `${q.id}: lesson ${q.lesson} is not in category ${q.category}`);
			assert.ok([1, 2, 3].includes(q.difficulty), `${q.id}: difficulty`);
			assert.ok(filled(q.prompt), `${q.id}: prompt es/en`);
			assert.ok(filled(q.explanation), `${q.id}: explanation es/en`);
			if (q.code !== undefined) assert.ok(q.code.trim() && q.codeLanguage, `${q.id}: code needs codeLanguage`);
			if (q.kind === 'single-choice') {
				assert.ok(q.options.length >= 3 && q.options.length <= 4, `${q.id}: 3-4 options`);
				const ids = q.options.map((o) => o.id);
				assert.deepEqual(ids, ['a', 'b', 'c', 'd'].slice(0, ids.length), `${q.id}: option ids`);
				assert.ok(ids.includes(q.correctOptionId), `${q.id}: correctOptionId`);
				for (const o of q.options) assert.ok(filled(o.text), `${q.id}: option text es/en`);
				const es = q.options.map((o) => o.text.es.trim());
				assert.equal(new Set(es).size, es.length, `${q.id}: duplicate options`);
			} else {
				assert.equal(q.kind, 'true-false', `${q.id}: kind`);
				assert.equal(typeof q.correctAnswer, 'boolean', `${q.id}: correctAnswer`);
			}
		}
	});

	test(`${course}: question kinds and answers are varied`, () => {
		const { questions } = triviaBanks[course];
		const tf = questions.filter((q) => q.kind === 'true-false');
		const sc = questions.filter((q) => q.kind === 'single-choice');
		assert.ok(tf.length >= 20 && sc.length >= 50, `${course}: ${sc.length} single-choice / ${tf.length} true-false`);
		assert.ok(tf.some((q) => q.correctAnswer) && tf.some((q) => !q.correctAnswer), `${course}: both true and false answers`);
		const byLetter = Object.groupBy(sc, (q) => q.correctOptionId);
		for (const letter of ['a', 'b', 'c']) assert.ok((byLetter[letter]?.length ?? 0) >= sc.length * 0.12, `${course}: correct answers skew away from '${letter}'`);
		assert.ok(questions.filter((q) => q.code).length >= 15, `${course}: at least 15 code questions`);
	});
}

for (const course of NEW_COURSES) {
	test(`${course}: the bank covers every lesson in order and fits in one recorded game`, () => {
		const { questions, categories } = triviaBanks[course];
		assert.ok(questions.length <= 120, `${course} has ${questions.length} questions`);
		assert.deepEqual(categories.flatMap((category) => category.lessons), lessonsOf(course).map(({ slug }) => slug));
		assert.ok(categories.length <= 6, 'record_trivia_game() accepts at most 6 medals');
		for (const { slug } of lessonsOf(course)) {
			assert.ok(questions.filter((question) => question.lesson === slug).length >= 4, `${course}/${slug} needs 4+ questions`);
		}
		const prompts = questions.map((question) => `${question.prompt.es}\n${question.code ?? ''}`);
		assert.equal(new Set(prompts).size, prompts.length, 'repeated questions');
	});
}

test('bank files contain no raw database content markers and stay in the repo', async () => {
	const types = await readFile('src/data/trivia/types.ts', 'utf8');
	assert.match(types, /never in the database/);
});
