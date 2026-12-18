import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), 'utf8');

function walk(dir) {
	const out = [];
	for (const name of readdirSync(dir)) {
		const full = join(dir, name);
		if (statSync(full).isDirectory()) out.push(...walk(full));
		else out.push(full);
	}
	return out;
}

test('presentation routes, data, components and images no longer exist', () => {
	for (const p of [
		'src/pages/presentaciones',
		'src/pages/[lang]/presentaciones',
		'src/data/presentations.ts',
		'src/data/presentation-practice',
		'src/components/presentaciones',
		'src/components/PresentationPractice.astro',
		'src/components/PresentationLessonLink.astro',
		'src/components/LessonPresentations.astro',
		'src/components/LessonPresentationsMenu.astro',
		'public/img/presentations',
	]) {
		assert.equal(existsSync(join(root, p)), false, `${p} should be removed`);
	}
});

test('i18n files have no presentation keys', () => {
	for (const f of ['src/i18n/es.json', 'src/i18n/en.json']) {
		const json = JSON.parse(read(f));
		assert.equal('presentations' in json, false, `${f}: presentations`);
		assert.equal('presentationPractice' in json, false, `${f}: presentationPractice`);
		assert.equal('lessonPresentations' in (json.courses ?? {}), false, `${f}: courses.lessonPresentations`);
		assert.equal('presentations' in (json.nav ?? {}), false, `${f}: nav.presentations`);
	}
});

test('nothing under src/ links to /presentaciones/ or imports presentations', () => {
	for (const file of walk(join(root, 'src'))) {
		if (!/\.(astro|ts|mjs|js|md|mdx|json|css)$/.test(file)) continue;
		const text = readFileSync(file, 'utf8');
		assert.ok(!text.includes('/presentaciones'), `${file} references /presentaciones`);
		assert.ok(!/from\s+['"][^'"]*presentations['"]/.test(text), `${file} imports presentations`);
		assert.ok(!/LessonPresentation|PresentationPractice|presentationCount/.test(text), `${file} uses presentation symbols`);
	}
});

test('animations.ts defines LessonReference itself', () => {
	const src = read('src/data/animations.ts');
	assert.match(src, /export interface LessonReference\b/);
	assert.doesNotMatch(src, /from '\.\/presentations'/);
});
