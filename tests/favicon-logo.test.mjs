import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url));

/** Width and height from a PNG's IHDR chunk. */
async function pngSize(path) {
	const bytes = await read(path);
	assert.equal(bytes.toString('ascii', 1, 4), 'PNG', `${path} is a PNG`);
	return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

const ICONS = [
	['public/icon-32.png', 32],
	['public/icon-192.png', 192],
	['public/apple-touch-icon.png', 180],
];

test('icons generated from the new logo exist at their declared sizes and stay small', async () => {
	for (const [path, size] of ICONS) {
		assert.deepEqual(await pngSize(path), [size, size], path);
		assert.ok((await read(path)).length < 40_000, `${path} should be a light file`);
	}
	const ico = await read('public/favicon.ico');
	assert.equal(ico.readUInt16LE(2), 1, 'favicon.ico is an icon file');
	assert.ok(ico.readUInt16LE(4) >= 3, 'favicon.ico carries 16, 32 and 48 px images');
});

test('every layout points to the new icons and no longer to the old SVG favicon', async () => {
	for (const layout of ['src/layouts/BaseLayout.astro', 'src/layouts/Layout.astro']) {
		const source = (await read(layout)).toString('utf8');
		assert.doesNotMatch(source, /favicon\.svg/, `${layout} still uses the old favicon`);
		assert.match(source, /<link rel="icon" href=\{withBase\('\/favicon\.ico'\)\} sizes="48x48" \/>/, layout);
		assert.match(source, /<link rel="icon" type="image\/png" sizes="32x32" href=\{withBase\('\/icon-32\.png'\)\} \/>/, layout);
		assert.match(source, /<link rel="icon" type="image\/png" sizes="192x192" href=\{withBase\('\/icon-192\.png'\)\} \/>/, layout);
		assert.match(source, /<link rel="apple-touch-icon" href=\{withBase\('\/apple-touch-icon\.png'\)\} \/>/, layout);
	}
});
