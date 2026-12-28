import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { CURRICULUM, lessonsOf } from './helpers/language-courses-curriculum.mjs';
import { filmProblems } from './helpers/film-checks.mjs';

// Lesson films drawn from data (`src/data/films/<course>/<lesson>.ts`).
// Check one film while writing it: FILM=python/bucles node --test tests/films.test.mjs
const only = process.env.FILM;
const lessons = Object.keys(CURRICULUM).flatMap((course) => lessonsOf(course).map((lesson) => `${course}/${lesson.slug}`));

for (const id of lessons.filter((lesson) => !only || lesson === only)) {
	test(`film ${id} can ship`, async () => {
		const file = `src/data/films/${id}.ts`;
		assert.ok(existsSync(file), `${file} is missing`);
		const { film } = await import(pathToFileURL(resolve(file)).href);
		assert.equal(`${film.course}/${film.lesson}`, id);
		const problems = await filmProblems(film);
		assert.deepEqual(problems, [], `\n- ${problems.join('\n- ')}`);
	});
}

if (!only) {
	test('every lesson of the language courses has its film in the catalog', async () => {
		const { films } = await import('../src/data/films/index.ts');
		const { animations } = await import('../src/data/animations.ts');
		assert.deepEqual(films.map((film) => `${film.course}/${film.lesson}`).sort(), [...lessons].sort());
		for (const film of films) {
			const card = animations.find((animation) => animation.slug === film.slug);
			assert.deepEqual(card?.lesson, { course: film.course, slug: film.lesson });
		}
	});

	test('the film component keeps raw colors in its token block and icons at the Organic stroke', async () => {
		for (const file of ['src/components/films/LessonFilm.astro', 'src/components/films/FilmItem.astro']) {
			const content = await readFile(file, 'utf8');
			for (const row of content.split('\n')) {
				if (/#[0-9a-fA-F]{6}\b/.test(row)) assert.match(row, /^\t\t--xj-[a-z-]+: #[0-9a-f]{6};$/, `${file}: ${row}`);
			}
			assert.doesNotMatch(content, /var\(--color-/, `${file} uses the film palette`);
			for (const [, width] of content.matchAll(/stroke-width="([\d.]+)"/g)) assert.equal(width, '2.75');
		}
	});
}
