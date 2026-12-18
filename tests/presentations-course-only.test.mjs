import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const exists = (path) =>
	access(new URL(`../${path}`, import.meta.url)).then(
		() => true,
		() => false,
	);

test('main navigation has no Presentations entry in either language', async () => {
	const site = await readFile(new URL('../src/config/site.ts', import.meta.url), 'utf8');
	assert.doesNotMatch(site, /href: '(\/en)?\/presentaciones'/);
});

test('there is no presentations index page; presentations open from their lesson or article', async () => {
	assert.equal(await exists('src/pages/presentaciones/index.astro'), false);
	assert.equal(await exists('src/pages/[lang]/presentaciones/index.astro'), false);
	assert.equal(await exists('src/pages/presentaciones/[slug].astro'), true);
	assert.equal(await exists('src/pages/[lang]/presentaciones/[slug].astro'), true);
});

test('every presentation is still reachable from a lesson or an article', async () => {
	const { presentations } = await import('../src/data/presentations.ts');
	const orphans = presentations.filter((presentation) => !presentation.lesson && !presentation.article);
	assert.deepEqual(orphans.map((presentation) => presentation.slug), []);
});
