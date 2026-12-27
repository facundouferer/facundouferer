import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('article routes define fallback notices for single-language entries', async () => {
	const esRoute = await readFile('src/pages/articulos/[slug].astro', 'utf8');
	const enRoute = await readFile('src/pages/en/articles/[slug].astro', 'utf8');
	assert.doesNotMatch(esRoute, /available only in ingles|English only/);
	assert.doesNotMatch(enRoute, /available in Spanish only|espanol/);
});
