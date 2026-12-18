import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

function tokens(css) {
	const root = css.match(/:root\s*\{([\s\S]*?)\n\}/)[1];
	return Object.fromEntries([...root.matchAll(/--(color-[\w-]+):\s*(#[0-9a-f]{6});/gi)].map((m) => [m[1], m[2].toLowerCase()]));
}

const channel = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function luminance(hex) {
	const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
}

test('site palette follows the logo: blue accent and violet second accent', async () => {
	const t = tokens(await read('src/styles/global.css'));
	assert.equal(t['color-accent-2'], '#5307f9', 'second accent is the logo violet');
	assert.equal(t['color-accent'], '#0070cb', 'accent is the logo blue, deepened for button text');
	assert.equal(t['color-bg'], '#faf9f5');
	assert.equal(t['color-text'], '#1b1e2a');
});

test('reading stays light ground, dark ink, with accessible contrast', async () => {
	const t = tokens(await read('src/styles/global.css'));
	assert.ok(luminance(t['color-bg']) > 0.8, 'the ground is light');
	assert.ok(luminance(t['color-text']) < 0.03, 'the ink is dark');
	assert.ok(contrast(t['color-text'], t['color-bg']) >= 7, 'body text reaches AAA');
	assert.ok(contrast(t['color-text'], t['color-surface']) >= 7, 'text on cards reaches AAA');
	assert.ok(contrast(t['color-accent-700'], t['color-bg']) >= 4.5, 'accent text at body size reaches AA');
	assert.ok(contrast(t['color-accent-2-700'], t['color-bg']) >= 4.5, 'second accent text reaches AA');
	assert.ok(contrast(t['color-neutral-800'], t['color-bg']) >= 4.5, 'muted text reaches AA');
	assert.ok(contrast(t['color-bg'], t['color-accent']) >= 4.5, 'primary button text reaches AA');
});

test('the site tokens mirror Organic/styles.css', async () => {
	const site = tokens(await read('src/styles/global.css'));
	const organic = tokens(await read('Organic/styles.css'));
	for (const [name, value] of Object.entries(organic)) assert.equal(site[name], value, name);
});

test('no file keeps the retired cream and terracotta palette', async () => {
	const retired = /#(f5ead8|ebddc5|201e1d|c67139|7a8a5e|8c491a|f9f4ed|2e2b25)\b/i;
	const offenders = [];
	async function walk(dir) {
		for (const entry of await readdir(new URL(`../${dir}`, import.meta.url), { withFileTypes: true })) {
			const path = join(dir, entry.name);
			if (entry.isDirectory()) await walk(path);
			else if (/\.(astro|ts|css|svg|json|md|mjs)$/.test(entry.name) && path !== join('public', 'logos.svg')) {
				if (retired.test(await read(path))) offenders.push(path);
			}
		}
	}
	for (const dir of ['src', 'public', 'Organic']) await walk(dir);
	assert.deepEqual(offenders, []);
});
