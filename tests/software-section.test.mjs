import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('NAVIGATION includes Software in both Spanish and English', async () => {
	const content = await readFile('src/config/site.ts', 'utf8');
	assert.match(content, /href:\s*'\/software',\s*label:\s*'Software'/);
	assert.match(content, /href:\s*'\/en\/software',\s*label:\s*'Software'/);
});

test('software catalog defines Markdownly with repo and releases URLs', async () => {
	const content = await readFile('src/data/software.ts', 'utf8');
	assert.match(content, /slug:\s*'markdownly'/);
	assert.match(content, /name:\s*'Markdownly'/);
	assert.match(content, /repoUrl:\s*'https:\/\/github\.com\/facundouferer\/markdownly'/);
	assert.match(content, /releasesUrl:\s*'https:\/\/github\.com\/facundouferer\/markdownly\/releases'/);
});

test('software pages exist for catalog and detail in ES and EN', async () => {
	const files = [
		'src/pages/software/index.astro',
		'src/pages/software/[slug].astro',
		'src/pages/en/software/index.astro',
		'src/pages/en/software/[slug].astro',
	];

	for (const file of files) {
		const content = await readFile(file, 'utf8');
		assert.ok(content.length > 0, `${file} should not be empty`);
	}
});

test('Markdownly article exists in both ES and EN with shared slug', async () => {
	const es = await readFile('src/content/articles/markdownly-trabajar-con-ia-sin-ide.es.md', 'utf8');
	const en = await readFile('src/content/articles/markdownly-trabajar-con-ia-sin-ide.en.md', 'utf8');

	assert.match(es, /slug:\s*'markdownly-trabajar-con-ia-sin-ide'/);
	assert.match(es, /lang:\s*'es'/);
	assert.match(es, /https:\/\/github\.com\/facundouferer\/markdownly\/releases/);

	assert.match(en, /slug:\s*'markdownly-trabajar-con-ia-sin-ide'/);
	assert.match(en, /lang:\s*'en'/);
	assert.match(en, /https:\/\/github\.com\/facundouferer\/markdownly\/releases/);
});
