import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { COURSES, checkFiles, courseFiles, extractBlocks } from '../scripts/check-course-examples.mjs';
import { CURRICULUM, lessonsOf } from './helpers/language-courses-curriculum.mjs';

// The Python, SQL, TypeScript, C# and C++ courses
// (odd/tasks/new-language-courses.md): fixed curriculum, roadmap in the same
// order, code and exercises with solutions in both locales, and examples that run.

const LOCALES = [
	{ lang: 'es', exercises: '## Ejercicios prácticos', solution: '<summary>Ver solución</summary>' },
	{ lang: 'en', exercises: '## Practice exercises', solution: '<summary>Show solution</summary>' },
];
const field = (content, key) => content.match(new RegExp(`^${key}:\\s*'?([^'\\n]+)'?\\s*$`, 'm'))?.[1].trim();

for (const [course, { fence }] of Object.entries(CURRICULUM)) {
	const dir = `src/content/courses/${course}`;
	const lessons = lessonsOf(course);

	test(`${course}: the lesson files are exactly the curriculum, in both locales`, async () => {
		const expected = lessons.flatMap(({ file }) => LOCALES.map(({ lang }) => `${file}.${lang}.md`));
		assert.deepEqual((await readdir(dir)).filter((name) => name !== 'index.md').sort(), expected.sort());
	});

	test(`${course}: the roadmap lists the lessons in order`, async () => {
		const index = await readFile(`${dir}/index.md`, 'utf8');
		const slugs = [...index.slice(index.indexOf('\nroadmap:')).matchAll(/^\s*-\s*'([^']+)'\s*$/gm)].map((match) => match[1]);
		assert.deepEqual(slugs, lessons.map(({ slug }) => slug));
	});

	for (const { file, slug, order } of lessons) {
		test(`${course}/${file} has matching locales, code and solved exercises`, async () => {
			const samples = [];
			for (const { lang, exercises, solution } of LOCALES) {
				const content = await readFile(`${dir}/${file}.${lang}.md`, 'utf8');
				assert.equal(field(content, 'course'), course);
				assert.equal(field(content, 'slug'), slug);
				assert.equal(Number(field(content, 'order')), order);
				assert.equal(field(content, 'lang'), lang);
				const start = content.indexOf(`\n${exercises}\n`);
				assert.ok(start !== -1, `${file}.${lang} needs "${exercises}"`);
				assert.ok(content.slice(start).split(solution).length - 1 >= 3, `${file}.${lang} needs 3+ solutions`);
				samples.push(extractBlocks(content, { fence }).length);
			}
			assert.ok(samples[0] > 0, `${file} needs ${fence} examples`);
			assert.equal(samples[0], samples[1], `${file}: both locales must have the same number of code blocks`);
		});
	}

	// C# starts one build per example (minutes): run `node scripts/check-course-examples.mjs csharp`.
	const skip = course === 'csharp' ? 'slow: run scripts/check-course-examples.mjs csharp' : !COURSES[course].tool() && `no ${course} toolchain`;
	test(`${course}: every example runs and prints the documented output`, { skip }, async () => {
		const { checked, failures } = await checkFiles(course, courseFiles(course));
		assert.ok(checked > 0);
		assert.deepEqual(failures.map((failure) => `${failure.file}:${failure.line}\n${failure.output}`), []);
	});
}

test('extractBlocks reads markers, expected output and program filters', () => {
	const markdown = [
		'<!-- check: skip -->', '```cpp', 'int main() { x }', '```',
		'```cpp', 'int fragment = 1;', '```',
		'<!-- check: stdin "Ana\\n20" -->', '```cpp', 'int main() {}', '```', '', 'Salida:', '', '```text', 'hola', '```',
	].join('\n');
	const blocks = extractBlocks(markdown, COURSES.cpp);
	assert.deepEqual(blocks.map(({ skip, stdin, expected }) => [skip, stdin, expected]), [[true, '', null], [false, 'Ana\n20', 'hola']]);
});
