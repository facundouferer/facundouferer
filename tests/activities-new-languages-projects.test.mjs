import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { COURSES } from '../scripts/check-course-examples.mjs';
import { checkProjects, courseProjects, matchesTranscript, solutionOf } from '../scripts/check-projects.mjs';
import { CURRICULUM, TAUGHT_AT, lessonsOf } from './helpers/language-courses-curriculum.mjs';

// Projects of the Python, SQL, TypeScript, C# and C++ courses (S10 of
// odd/tasks/new-courses-quizzes-trivia.md): one per lesson, in both locales,
// with an example output that comes from running a reference solution.

const VOSEO = /(?<!\p{L})(tenés|podés|querés|hacés|sabés|ejecutás|escribís|usás|agregás|creás|compilás|declarás|hacé|ejecutá|probá|mirá|elegí|fijate|imaginá|construí|implementá|escribí|compilá|usá|creá|agregá|definí|declará|recordá|pensá|completá|validá|mostrá|leé|guardá|vos)(?!\p{L})/iu;
const LISTS = ['objectives', 'requirements', 'extensionChallenges', 'deliveryTips'];

for (const [course, { fence }] of Object.entries(CURRICULUM)) {
	const lessons = lessonsOf(course);
	const lessonCode = lessons.map(({ file }) =>
		[...readFileSync(`src/content/courses/${course}/${file}.es.md`, 'utf8').matchAll(new RegExp(`\`\`\`${fence}\\n([\\s\\S]*?)\\n\`\`\``, 'g'))].map((match) => match[1]).join('\n'),
	);

	for (const { slug, order } of lessons) {
		test(`${course}/${slug}: one project in both locales, solvable with what was taught`, () => {
			const projects = courseProjects(course).filter(({ lesson }) => lesson === slug);
			assert.deepEqual(projects.map(({ lang }) => lang).sort(), ['en', 'es'], 'one project per locale');
			const [es, en] = ['es', 'en'].map((lang) => projects.find((project) => project.lang === lang));
			assert.equal(en.data.slug, es.data.slug);
			for (const { file, data, body, lang } of [es, en]) {
				assert.equal(file, `src/content/activities/${course}/${slug}/${data.slug}.${lang}.md`);
				assert.deepEqual([data.course, data.order, data.published], [course, 2, true]);
				assert.ok(Number.isInteger(data.estimatedMinutes) && data.estimatedMinutes > 0);
				assert.ok(data.objectives?.length >= 2 && data.requirements?.length >= 3, `${file}: objectives and requirements`);
				assert.ok(data.extensionChallenges?.length >= 1 && data.deliveryTips?.length >= 1, `${file}: challenges and tips`);
				assert.ok(data.exampleOutput?.trim(), `${file}: exampleOutput`);
				for (const list of LISTS) assert.ok(data[list].every((item) => typeof item === 'string'), `${file}: quote every item of ${list}`);
				const headings = lang === 'es' ? ['## Contexto', '## Consigna', '## Criterios de evaluación'] : ['## Context', '## Instructions', '## Evaluation criteria'];
				for (const heading of headings) assert.ok(body.includes(`\n${heading}\n`), `${file}: ${heading}`);
				assert.ok((body.match(/^- \[ \] /gm) ?? []).length >= 3, `${file}: evaluation checklist`);
			}
			for (const list of LISTS) assert.equal(en.data[list].length, es.data[list].length, `${list} must match in both locales`);
			assert.doesNotMatch(readFileSync(es.file, 'utf8'), VOSEO);

			const taught = lessonCode.slice(0, order).join('\n');
			for (const { lang, body } of [es, en]) {
				const solution = solutionOf(course, slug, lang);
				assert.ok(existsSync(solution.main), `missing ${solution.main}`);
				const files = solution.folder ? readdirSync(solution.path).map((name) => `${solution.path}/${name}`) : [solution.path];
				const starters = [...body.matchAll(new RegExp(`\`\`\`${fence}\\n([\\s\\S]*?)\\n\\s*\`\`\``, 'g'))].map((match) => match[1]);
				for (const code of [...files.map((path) => readFileSync(path, 'utf8')), ...starters]) {
					for (const [owner, pattern, description] of TAUGHT_AT[course]) {
						const ownerOrder = lessons.find((lesson) => lesson.slug === owner).order;
						if (order >= ownerOrder || pattern.test(taught)) continue;
						assert.doesNotMatch(code, pattern, `${lang}: ${description} before ${owner}`);
					}
				}
			}
		});
	}

	const skip = !COURSES[course].tool() && `no ${course} toolchain`;
	test(`${course}: every project shows the output of its reference solution`, { skip }, async () => {
		const { checked, failures } = await checkProjects(course);
		assert.ok(checked > 0);
		assert.deepEqual(failures, []);
	});
}

test('matchesTranscript ignores commands and accepts what the learner types', () => {
	assert.ok(matchesTranscript('$ python main.py\nhola\n', 'hola\n'));
	assert.ok(!matchesTranscript('hola', 'chau\n'));
	assert.ok(matchesTranscript('Número: 7\nEs 7\n', 'Número: Es 7\n', '7\n'));
	assert.ok(matchesTranscript('7: 7\n7\n', '7: 7\n', '7\n'));
	assert.ok(!matchesTranscript('Número: 8\nEs 7\n', 'Número: Es 7\n', '7\n'));
	assert.ok(!matchesTranscript('Número:\nEs 7\n', 'Número: Es 7\n', '7\n'), 'the typed text must be shown');
});
