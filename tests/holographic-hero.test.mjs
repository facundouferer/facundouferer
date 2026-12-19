import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const readBytes = (path) => readFile(new URL(`../${path}`, import.meta.url));

test('hero copy is about technology and AI-assisted software development in both languages', async () => {
	const hero = await read('src/components/Hero.astro');
	assert.match(hero, /kicker: 'Desarrollo de software asistido por IA'/);
	assert.match(hero, /kicker: 'AI-assisted software development'/);
	assert.match(hero, /inteligencia artificial/i);
	assert.match(hero, /artificial intelligence/i);
	assert.doesNotMatch(hero, /a la velocidad del pensamiento/);
});

test('hero shows the new logo large and runs on the dark holographic scope', async () => {
	const hero = await read('src/components/Hero.astro');
	assert.match(hero, /<section class="hero theme-hero" data-hero>/);
	assert.match(hero, /src=\{withBase\('\/logo-mark-960\.webp'\)\}/);
	assert.match(hero, /fetchpriority="high"/);
	assert.match(hero, /<canvas class="hero-oil" data-hero-oil aria-hidden="true"><\/canvas>/);
});

test('oil film follows the pointer, reads its colors from tokens and respects reduced motion', async () => {
	const hero = await read('src/components/Hero.astro');
	assert.match(hero, /addEventListener\(\s*'pointermove'/);
	assert.match(hero, /getPropertyValue\('--hx-/);
	assert.match(hero, /prefers-reduced-motion: reduce/);
	assert.match(hero, /IntersectionObserver/);
	assert.doesNotMatch(hero, /#[0-9a-fA-F]{3,8}\b/, 'colors come from the --hx-* tokens, not raw hex');
});

test('the dark hero scope remaps Organic roles and holds the only holographic colors', async () => {
	const css = await read('src/styles/global.css');
	const block = css.match(/\.theme-hero,\n\.site-header\[data-over-hero='true'\] \{[\s\S]*?\n\}/);
	assert.ok(block, 'theme-hero block missing');
	assert.match(block[0], /--hx-blue: #008cfb;/);
	assert.match(block[0], /--hx-violet: #5307f9;/);
	const remap = css.match(/\n\.on-dark,\n\.theme-hero,\n\.site-header\[data-over-hero='true'\],[^{]*\{[\s\S]*?\n\}/);
	assert.ok(remap, 'shared on-dark remap block missing');
	assert.match(remap[0], /--color-text: var\(--color-neutral-100\);/);
	assert.match(remap[0], /--color-accent-700: var\(--color-accent-300\);/);
});

test('header uses the new logo and hides over the home hero until it is needed', async () => {
	const header = await read('src/components/SiteHeader.astro');
	assert.match(header, /src=\{withBase\("\/logo-mark-128\.png"\)\}/);
	assert.doesNotMatch(header, /logos\.svg/);
	assert.match(header, /data-overlay=\{overlay \? "true" : undefined\}/);
	assert.match(header, /\.site-header\[data-hidden='true'\]:not\(:focus-within\)/);
	assert.match(header, /animation: header-return/);
	assert.match(header, /function setupHeroHeader\(\)/);
});

test('only the home pages ask for the overlay header', async () => {
	const layout = await read('src/layouts/BaseLayout.astro');
	assert.match(layout, /overlayHeader = false,/);
	assert.match(layout, /<SiteHeader locale=\{locale\} esPath=\{esPath\} enPath=\{enPath\} overlay=\{overlayHeader\} glass=\{glassHeader\} \/>/);
	for (const page of ['src/pages/index.astro', 'src/pages/en/index.astro']) {
		assert.match(await read(page), /\n\toverlayHeader\n/, page);
	}
	assert.doesNotMatch(await read('src/pages/cursos/index.astro'), /overlayHeader/);
});

test('hero title says only "inteligencia artificial y criterio"', async () => {
	const hero = await read('src/components/Hero.astro');
	assert.match(hero, /titleAccent: 'Inteligencia artificial',\n\t\ttitleEnd: 'y criterio',/);
	assert.match(hero, /titleAccent: 'Artificial intelligence',\n\t\ttitleEnd: 'and judgment',/);
	assert.doesNotMatch(hero, /titleStart|Construyo software|criterio de ingenier/);
});

test('hero logo is a little smaller than before', async () => {
	const hero = await read('src/components/Hero.astro');
	assert.match(hero, /width: min\(48vw, 200px\);/);
	assert.match(hero, /width: min\(28vw, 400px\);/);
});

test('the hero logo flies into the header brand while the hero scrolls away', async () => {
	const hero = await read('src/components/Hero.astro');
	const header = await read('src/components/SiteHeader.astro');
	assert.match(header, /<img class="brand-logo" data-brand-logo/);
	assert.match(header, /\.site-header\[data-logo-flight='flying'\] \.brand-logo/);
	assert.match(hero, /function setupLogoFlight\(\)/);
	assert.match(hero, /header\.dataset\.logoFlight = /);
	assert.match(hero, /hero-logo-flight/);
	// global.css sets img { display: block }, which beats the browser [hidden] rule.
	assert.match(hero, /:global\(\.hero-logo-flight\[hidden\]\) \{\n\t\tdisplay: none;/);
});

test('logo assets exist at their declared sizes', async () => {
	const png = await readBytes('public/logo-mark-128.png');
	assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [128, 128]);
	const webp = await readBytes('public/logo-mark-960.webp');
	assert.equal(webp.toString('ascii', 8, 12), 'WEBP');
	assert.ok(webp.length < 150_000, 'hero logo stays light');
});

test('DESIGN.md documents the hero exception', async () => {
	const design = await read('DESIGN.md');
	assert.match(design, /\| Home hero \(`src\/components\/Hero\.astro`\)/);
});
