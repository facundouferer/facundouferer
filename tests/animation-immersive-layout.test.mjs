import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const read = (file) => readFile(file, 'utf8');
const ROUTES = ['src/pages/animaciones/[slug].astro', 'src/pages/[lang]/animaciones/[slug].astro'];
const PLAYER = 'src/components/animations/AnimationPlayer.astro';

/** The rule block that starts at `selector` (first occurrence), up to its closing brace. */
function block(source, selector) {
	const start = source.indexOf(selector);
	assert.ok(start >= 0, `missing rule ${selector}`);
	const open = source.indexOf('{', start);
	const close = source.indexOf('}', open);
	return source.slice(open + 1, close);
}

test('both animation routes enable the glass header and not the home overlay', async () => {
	for (const file of ROUTES) {
		const content = await read(file);
		assert.match(content, /<BaseLayout[^>]*\bglassHeader\b/s, `${file} turns on the glass header`);
		assert.doesNotMatch(content, /overlayHeader/, `${file} must not reuse the home overlay`);
		assert.doesNotMatch(content, /presentation/i, `${file} no longer mentions presentations`);
		assert.match(content, /margin-top: calc\(-1 \* var\(--site-header-height/, `${file} pulls the page under the header`);
		assert.match(content, /min-height: 100dvh/, `${file} fills the viewport`);
		assert.doesNotMatch(content, /padding-inline/, `${file} has no page padding`);
	}
});

test('BaseLayout and SiteHeader support a pure-CSS glass variant, separate from the overlay', async () => {
	const layout = await read('src/layouts/BaseLayout.astro');
	assert.match(layout, /glassHeader\?: boolean/);
	assert.match(layout, /glass=\{glassHeader\}/);
	assert.match(layout, /overlay=\{overlayHeader\}/, 'overlay stays wired as before');
	const header = await read('src/components/SiteHeader.astro');
	assert.match(header, /glass\?: boolean/);
	assert.match(header, /data-glass=\{glass \? 'true'|data-glass=\{glass \? "true"/);
	assert.match(header, /glass/);
	assert.match(header, /data-overlay=\{overlay \? "true" : undefined\}/, 'overlay attribute unchanged');
});

test('global.css defines the glass tokens, the .glass class and the on-dark role remap', async () => {
	const css = await read('src/styles/global.css');
	for (const token of ['--glass-blur', '--glass-saturate', '--glass-tint-light', '--glass-tint-dark', '--glass-edge', '--glass-noise']) {
		assert.match(css, new RegExp(`${token}:`), `${token} is a token`);
	}
	assert.match(css, /--glass-noise:\s*url\("data:image\/svg\+xml[^"]*feTurbulence/, 'noise is a static data-URI image');
	const glass = block(css, '\n.glass');
	assert.match(glass, /backdrop-filter:/);
	assert.match(glass, /-webkit-backdrop-filter:/);
	assert.match(glass, /var\(--glass-noise\)/);
	assert.match(glass, /var\(--glass-edge\)/);
	assert.match(glass, /var\(--shadow-sm\)/);
	assert.match(css, /@supports not/, 'opaque fallback without backdrop-filter');
	assert.match(css, /\.on-dark/, 'reusable on-dark role remap');
	assert.match(css, /\.site-header\[data-glass='true'\]/, 'header glass is keyed on data-glass');
	assert.match(css, /:has\(\.xj-canvas\)/, 'dark grounds are detected with :has()');
	assert.doesNotMatch(css, /activities, presentations and animations/);
});

test('the controls are a glass overlay and the stage drops the card frame', async () => {
	const player = await read(PLAYER);
	assert.match(player, /class="anim-controls glass"/);
	assert.doesNotMatch(player, /class="anim-stage card elev-sm"/);
	assert.match(player, /class="anim-stage"/);
	assert.doesNotMatch(player, /\.anim-stage\.card/);
	assert.doesNotMatch(player, /6\.5rem/, 'no reserved caption band');
	const controls = block(player, '\t.anim-controls {');
	assert.doesNotMatch(controls, /background: var\(--color-surface\)/, 'glass paints the controls');
	assert.match(player, /safe-area-inset-bottom/);
	assert.match(player, /var\(--site-header-height\)/, 'content clears the header');
	const stage = block(player, '\t.anim-stage {');
	assert.match(stage, /background: transparent|background: none/);
	assert.doesNotMatch(stage, /border: 1px/);
});

test('fullscreen shows the same ground, not a light frame', async () => {
	const player = await read(PLAYER);
	const fs = block(player, '.anim-player:fullscreen {');
	assert.doesNotMatch(fs, /background: var\(--color-bg\)/);
	assert.doesNotMatch(fs, /padding: var\(--space-4\) var\(--space-6\)/);
});

test('every film paints its ground on the full-bleed player, not on the stage card', async () => {
	const dir = 'src/components/animaciones';
	let films = 0;
	for (const file of await readdir(dir)) {
		const source = await read(`${dir}/${file}`);
		assert.doesNotMatch(source, /\.anim-stage\.card/, `${file} no longer targets the stage card`);
		if (!source.includes('xj-canvas')) continue;
		films += 1;
		const slug = source.match(/:global\(\.anim-player\[data-slug='([a-z0-9-]+)'\]\) \{\n\t\t--xj-ink/)?.[1];
		assert.ok(slug, `${file} declares its tokens on the player`);
		assert.match(
			source,
			new RegExp(`:global\\(\\.anim-player\\[data-slug='${slug}'\\]\\) \\{\\n\\t\\tbackground: var\\(--xj-ink\\);\\n\\t\\}`),
			`${file} paints the ground on the player`,
		);
	}
	assert.ok(films >= 69, `expected at least 69 films, found ${films}`);
});

test('DESIGN.md documents the glass exception and drops presentations', async () => {
	const design = await read('DESIGN.md');
	assert.match(design, /Glass/i);
	assert.match(design, /--glass-noise/);
	assert.doesNotMatch(design, /presentation/i);
});

test('the header scoped ground does not override the glass, and films letterbox above the controls', async () => {
	const header = await readFile('src/components/SiteHeader.astro', 'utf8');
	assert.match(
		header,
		/\.site-header\[data-glass='true'\]\s*\{[^}]*background-color:[^}]*--glass-bg[^}]*background-image:\s*var\(--glass-noise\)/s,
		'scoped glass rule restores the tint and noise after the opaque ground',
	);
	const player = await readFile('src/components/animations/AnimationPlayer.astro', 'utf8');
	assert.match(
		player,
		/\.anim-player\[data-mode='motion'\] \.anim-stage\s*\{[^}]*padding-bottom:\s*calc\(var\(--anim-controls-h\)/s,
		'the motion stage reserves room for the controls',
	);
});

test('desktop controls are a single row with icon-only secondary actions and a stage reserve derived from --anim-controls-h', async () => {
	const player = await read(PLAYER);
	const desktop = player.slice(player.indexOf('@media (width >= 900px)'));
	assert.ok(desktop.length < player.length, 'desktop media block exists');
	const height = desktop.match(/--anim-controls-h:\s*([\d.]+)rem/);
	assert.ok(height, 'desktop redefines --anim-controls-h');
	assert.ok(Number(height[1]) <= 4.5, `compact bar height ${height[1]}rem <= 4.5rem`);
	const reserve = desktop.match(/padding-bottom:\s*calc\(var\(--anim-controls-h\)[^;]*\)/);
	assert.ok(reserve, 'stage reserve derives from --anim-controls-h');
	const extras = [...reserve[0].matchAll(/([\d.]+)rem/g)].reduce((sum, m) => sum + Number(m[1]), 0);
	assert.ok(extras <= 4.5, `fixed extras ${extras}rem keep only the caption band`);
	assert.match(desktop, /grid-template-areas:\s*'buttons meta';/, 'one row: buttons and meta only');
	assert.doesNotMatch(desktop, /'progress progress'/, 'progress is not a second row');
	const progress = block(desktop, '.anim-progress {');
	assert.match(progress, /position: absolute/, 'progress is a thin line inside the bar edge');
	assert.match(desktop, /\.anim-controls :global\(\.fullscreen-label\)/, 'fullscreen label is visually hidden');
	assert.match(desktop, /\.anim-controls \.anim-btn-label/, 'secondary labels are visually hidden');
	assert.match(player, /data-anim-restart title=/, 'icon-only restart keeps a tooltip');
});

test('the glass header publishes its real height so the ground reaches under a wrapped mobile header', async () => {
	const header = await read('src/components/SiteHeader.astro');
	assert.match(header, /ResizeObserver/);
	assert.match(header, /setProperty\(\s*'--site-header-height'/);
	assert.match(header, /\[data-glass="true"\]|\[data-glass='true'\]/);
});

test('classic (non-motion) stages keep an inline gutter so content never touches the viewport edge', async () => {
	const player = await read(PLAYER);
	assert.match(player, /\.anim-player:not\(\[data-mode='motion'\]\) \.anim-stage\s*\{[^}]*padding-inline:\s*var\(--space-4\)/);
});
