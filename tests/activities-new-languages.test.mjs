import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import yaml from 'js-yaml';
import { COURSES } from '../scripts/check-course-examples.mjs';
import { checkQuestions, judge } from '../scripts/check-question-code.mjs';
import { CURRICULUM, TAUGHT_AT, lessonsOf } from './helpers/language-courses-curriculum.mjs';

// Quizzes of the Python, SQL, TypeScript, C# and C++ courses
// (odd/tasks/new-courses-quizzes-trivia.md): one self-assessment per lesson, in
// both locales with the same answers, using only what was taught so far.

const VOSEO = /(?<!\p{L})(tenés|podés|querés|hacés|sabés|ejecutás|escribís|usás|agregás|creás|compilás|declarás|hacé|ejecutá|probá|mirá|elegí|fijate|imaginá|construí|implementá|escribí|compilá|usá|creá|agregá|definí|declará|recordá|pensá|completá|validá|mostrá|leé|guardá|vos)(?!\p{L})/iu;
const LOCALES = ['es', 'en'];

function readQuiz(course, slug, lang) {
	const path = `src/content/activities/${course}/${slug}/autoevaluacion-${slug}.${lang}.md`;
	assert.ok(existsSync(path), `missing ${path}`);
	return yaml.load(readFileSync(path, 'utf8').split(/^---$/m)[1]);
}

const textsOf = (quiz) => [quiz.title, quiz.description, ...quiz.questions.flatMap((q) => [q.prompt, q.explanation, ...(q.options ?? []).map((o) => o.text)])];

for (const [course, { fence }] of Object.entries(CURRICULUM)) {
	const lessons = lessonsOf(course);
	const lessonCode = lessons.map(({ file }) =>
		[...readFileSync(`src/content/courses/${course}/${file}.es.md`, 'utf8').matchAll(new RegExp(`\`\`\`${fence}\\n([\\s\\S]*?)\\n\`\`\``, 'g'))].map((match) => match[1]).join('\n'),
	);

	for (const { slug, order } of lessons) {
		test(`${course}/${slug}: the quiz is complete and well formed in both locales`, () => {
			for (const lang of LOCALES) {
				const quiz = readQuiz(course, slug, lang);
				assert.deepEqual(
					[quiz.course, quiz.lesson, quiz.slug, quiz.kind, quiz.lang, quiz.order, quiz.published],
					[course, slug, `autoevaluacion-${slug}`, 'quiz', lang, 1, true],
				);
				assert.ok(Number.isInteger(quiz.estimatedMinutes) && quiz.estimatedMinutes > 0);
				const { questions } = quiz;
				assert.ok(questions.length >= 10, `${lang}: ${questions.length} questions`);
				assert.deepEqual(questions.map((q) => q.id), questions.map((_, index) => `q${index + 1}`));
				for (const q of questions) {
					assert.ok(q.prompt?.trim() && q.explanation?.trim(), `${lang} ${q.id}: prompt and explanation`);
					if (q.code !== undefined) assert.ok([fence, 'bash', 'text', 'json'].includes(q.codeLanguage), `${lang} ${q.id}: codeLanguage`);
					if (q.kind === 'true-false') {
						assert.equal(typeof q.correctAnswer, 'boolean', `${lang} ${q.id}`);
						continue;
					}
					assert.equal(q.kind, 'single-choice');
					assert.deepEqual(q.options.map((o) => o.id), ['a', 'b', 'c', 'd'].slice(0, Math.max(3, q.options.length)), `${lang} ${q.id}: options`);
					assert.ok(q.options.some((o) => o.id === q.correctOptionId), `${lang} ${q.id}: correct option`);
					assert.equal(new Set(q.options.map((o) => String(o.text).trim())).size, q.options.length, `${lang} ${q.id}: repeated options`);
				}
				const singles = questions.filter((q) => q.kind === 'single-choice');
				assert.ok(singles.length >= questions.length / 2 && singles.length < questions.length, `${lang}: mix both kinds`);
				assert.ok(new Set(singles.map((q) => q.correctOptionId)).size >= 3, `${lang}: vary the correct option`);
				assert.ok(questions.filter((q) => q.code).length >= 4, `${lang}: at least four questions read code`);
			}
		});

		// Saved progress is shared by both locales, so ids and answers must match.
		test(`${course}/${slug}: both locales ask the same questions`, () => {
			const [es, en] = LOCALES.map((lang) =>
				readQuiz(course, slug, lang).questions.map((q) => [q.id, q.kind, q.correctOptionId ?? q.correctAnswer, q.options?.length, q.codeLanguage]),
			);
			assert.deepEqual(en, es);
		});

		test(`${course}/${slug}: the quiz uses only earlier topics and neutral Spanish`, () => {
			const taughtCode = lessonCode.slice(0, order).join('\n');
			for (const lang of LOCALES) {
				const quiz = readQuiz(course, slug, lang);
				for (const q of quiz.questions.filter((q) => q.code)) {
					for (const [owner, pattern, description] of TAUGHT_AT[course]) {
						const ownerOrder = lessons.find((lesson) => lesson.slug === owner).order;
						if (order >= ownerOrder || pattern.test(taughtCode)) continue;
						assert.doesNotMatch(q.code, pattern, `${lang} ${q.id} uses ${description} before ${owner}`);
					}
				}
			}
			for (const lang of LOCALES) {
				// YAML only unescapes '' in single-quoted text: in a >- block it would be shown twice.
				for (const text of textsOf(readQuiz(course, slug, lang))) assert.doesNotMatch(String(text), /''[\p{L}\d]+''/u);
			}
			for (const text of textsOf(readQuiz(course, slug, 'es'))) assert.doesNotMatch(String(text), VOSEO);
		});
	}

	test(`${course}: only lesson quizzes, nothing left over`, () => {
		assert.deepEqual(readdirSync(`src/content/activities/${course}`).sort(), lessons.map(({ slug }) => slug).sort());
	});

	const skip = !COURSES[course].tool() && `no ${course} toolchain`;
	test(`${course}: the code of every quiz and trivia question behaves as keyed`, { skip }, async () => {
		const { checked, failures } = await checkQuestions(course);
		assert.ok(checked > 0);
		assert.deepEqual(failures, []);
	});
}

test('judge compares output, correct option and expected errors', () => {
	const question = { kind: 'single-choice', correctOptionId: 'a', options: [{ id: 'a', text: '`1`, `2`' }, { id: 'b', text: '`3`' }] };
	const ran = (stdout, status = 0) => ({ status, stdout, stderr: '' });
	assert.deepEqual(judge(question, { kind: 'output', text: '1\n2' }, ran('1\n2\n')), []);
	assert.equal(judge(question, { kind: 'output', text: '3' }, ran('3\n')).length, 1, 'the correct option does not show 3');
	assert.deepEqual(judge(question, { kind: 'prints', text: '3' }, ran('3\n')), []);
	assert.equal(judge(question, { kind: 'prints', text: '3' }, ran('4\n')).length, 1);
	assert.equal(judge(question, { kind: 'run', text: '' }, ran('', 1)).length, 1);
	assert.deepEqual(judge(question, { kind: 'error', text: 'boom' }, ran('boom', 1)), []);
	assert.equal(judge(question, { kind: 'error', text: 'boom' }, ran('fine')).length, 1);
});
