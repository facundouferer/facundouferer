import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/corte-control-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'corte-control-c';
const LESSON = 'corte-de-control';
// The lesson frontmatter slug (LESSON) differs from the file name (FILE).
const FILE = '28-corte-de-control';
const COMPONENT = `src/components/animaciones/${SLUG}.astro`;

test(`catalog binds ${SLUG} to c/${LESSON}`, () => {
	const animation = animations.find((entry) => entry.slug === SLUG);
	assert.ok(animation);
	assert.deepEqual(animation.lesson, { course: 'c', slug: LESSON });
	assert.deepEqual(animation.tag, { es: 'C', en: 'C' });
	assert.ok(getAnimationsForLesson('c', LESSON).some((entry) => entry.slug === SLUG));
	assert.deepEqual(getLessonForAnimation(SLUG), { course: 'c', slug: LESSON });
	assert.ok(existsSync(`public${animation.image}`));
	for (const lang of ['es', 'en']) assert.ok(existsSync(`src/content/courses/c/${FILE}.${lang}.md`));
});

test('script is valid: six scenes played as motion steps on one canvas', () => {
	assert.deepEqual(validateScript(script), []);
	assert.deepEqual(
		script.chapters.map((chapter) => chapter.id),
		['data', 'order', 'loops', 'first', 'rest', 'cost'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['hand', 'mixed', 'loops', 'group-one', 'break-one', 'group-two', 'group-last', 'close'],
	);
	for (const step of script.steps) {
		assert.equal(step.scene, 'journey', `${step.id} plays on the single canvas`);
		assert.ok(step.motion, `${step.id} is a motion step`);
		assert.ok(step.subtitles.every((sub) => typeof sub.at === 'number'), `${step.id} pins captions`);
		assert.ok(step.motion.cues.length >= 10, `${step.id} choreographs the canvas`);
		const starts = step.motion.cues.map((cue) => cue.at);
		assert.deepEqual(starts, [...starts].sort((a, b) => a - b), `${step.id} lists its cues in order`);
	}
	const kinds = new Set(script.steps.flatMap((step) => step.motion.cues.map((cue) => cue.do)));
	for (const kind of ['enter', 'exit', 'draw', 'type', 'move', 'pulse', 'flow', 'camera']) assert.ok(kinds.has(kind), `uses the ${kind} cue`);
});

test('the film lasts between 90 and 120 seconds in both languages', () => {
	for (const lang of ['es', 'en']) {
		const steps = resolveScript(script, lang).steps;
		const total = steps.reduce((sum, step) => sum + step.duration, 0);
		assert.ok(total >= 90_000 && total <= 120_000, `${lang} runs for ${Math.round(total / 1000)} s`);
		for (const step of steps) {
			assert.ok(step.duration > Math.max(...step.motion.cues.map(cueEnd)), `${step.id} (${lang}) outlasts its cues`);
		}
	}
});

test('the particle, the bar and the index never start a move before the previous one ends', () => {
	for (const step of script.steps) {
		for (const el of ['fx', 'hl', 'ptr']) {
			let free = 0;
			for (const cue of step.motion.cues.filter((item) => item.do === 'move' && item.el === el)) {
				assert.ok(cue.at >= free, `${el} overlaps in ${step.id} at ${cue.at}`);
				free = cueEnd(cue);
			}
		}
	}
});

test('every step has a bilingual title and one to three short captions', () => {
	for (const step of script.steps) {
		assert.ok(step.subtitles.length >= 1 && step.subtitles.length <= 3, `${step.id} narrates in one to three captions`);
		for (const lang of ['es', 'en']) {
			assert.ok(step.title[lang]?.length > 0, `${step.id} title.${lang}`);
			for (const sub of step.subtitles) {
				const length = sub.text[lang]?.length ?? 0;
				assert.ok(length >= 15 && length <= 120, `${step.id} caption.${lang} must be short (${length}): ${sub.text[lang]}`);
			}
		}
	}
});

const narration = (lang) =>
	resolveScript(script, lang)
		.steps.map((step) => `${step.title} ${step.text}`)
		.join('\n')
		.toLowerCase();

// The questions a student must answer: what is the key and the break; why must the
// data be grouped; what does each loop do with the shared index; why is position 3
// looked at twice and added once; why does the last group end; what does it cost.
test('narration answers the six questions in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		'es la clave',
		'cambio es el corte',
		'mezcladas',
		'ordenar por la clave',
		'ciclo externo recorre los grupos',
		'acumula y avanza',
		'comparten `i`',
		'nunca hace `i++`',
		'se mira dos veces',
		'pero se suma una',
		'porque se acaban los datos',
		'`i < n` va primero',
		'una sola vez',
		'`o(n)`, no `o(n²)`',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'is the key',
		'change is the break',
		'mixed keys',
		'sort by the key',
		'outer loop goes through the groups',
		'adds and advances',
		'share `i`',
		'never does `i++`',
		'looked at twice',
		'added only once',
		'because the data runs out',
		'`i < n` goes first',
		'only once',
		'`o(n)`, not `o(n²)`',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
});

const cuesOf = (id) => script.steps.find((step) => step.id === id).motion.cues;

test('the values shown are the ones the lesson program computes', () => {
	const run = script.steps.slice(3).flatMap((step) => step.motion.cues);
	const shown = (prefix) => run.filter((cue) => cue.do === 'enter' && cue.el.startsWith(`${prefix}-`)).map((cue) => Number(cue.el.split('-')[1]));
	assert.deepEqual(shown('va'), [1, 2, 3]);
	assert.deepEqual(shown('cn'), [0, 1, 2, 3, 0, 1, 0, 1, 2, 3]);
	assert.deepEqual(shown('st'), [0, 500, 700, 1000, 0, 700, 0, 100, 500, 750]);
	assert.deepEqual(shown('tt'), [0, 1000, 1700, 2450]);
	// Each sale is added once, in order.
	assert.deepEqual(shown('ok'), [0, 1, 2, 3, 4, 5, 6]);
	// The index only moves forward.
	const visited = run.filter((cue) => cue.do === 'move' && cue.el === 'ptr').map((cue) => Number(cue.to.replace('a-p', '')));
	assert.deepEqual(visited, [0, 1, 2, 3, 4, 5, 6, 7]);
	assert.ok(cuesOf('group-last').some((cue) => cue.el === 'out-4'));
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const modules'));
	const built = [
		[/^(?:a-)?m-?(\d+)$/, (n) => spots.includes(`\t${n}: {`)],
		[/^a-p[0-7]$/, () => component.includes('id: `a-p${i}`')],
		[/^c-[0-6]$/, () => component.includes('data-el={`c-${item.i}`}')],
		[/^ok-[0-6]$/, () => component.includes('data-el={`ok-${item.i}`}')],
		[/^pos-[0-7]$/, () => component.includes('data-el={`pos-${i}`}')],
		[/^mx-[0-4]$/, () => component.includes('data-el={`mx-${item.i}`}')],
		[/^mb-[0-4]$/, () => component.includes('data-el={`mb-${item.i}`}')],
		[/^bad-[02]$/, () => component.includes('data-el={`bad-${i}`}')],
		[/^cut-[1-3]$/, () => component.includes('id: `cut-${k + 1}`')],
		[/^(?:cell|name)-([acst])$/, (key) => component.includes(`cell('${key}',`)],
		[/^(va|cn|st|tt)-(\d+)$/, (prefix, v) => new RegExp(`values\\('${prefix}', \\d, \\[[^\\]]*\\b${v}\\b`).test(component)],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 21],
	];
	const known = (id) => {
		if (component.includes(`data-el="${id}"`) || component.includes(`data-anchor="${id}"`)) return true;
		if (component.includes(`id: '${id}'`) || component.includes(`shotAt('${id}'`)) return true;
		return built.some(([pattern, present]) => pattern.test(id) && present(...id.match(pattern).slice(1)));
	};

	for (const step of script.steps) {
		for (const cue of step.motion.cues) {
			for (const id of [cue.el, ...(cue.to === 'all' ? [] : [cue.to].flat())].filter(Boolean)) {
				assert.ok(known(id), `the canvas lacks "${id}" (cue ${cue.do} of ${step.id})`);
			}
		}
	}
});

test('the code in the canvas is the lesson function, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, name, header] of [
		['es', 'programEs', 'void informar_por_sucursal('],
		['en', 'programEn', 'void report_by_branch('],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const start = lesson.indexOf(header);
		assert.ok(start > 0, `${lang} lesson has the function`);
		const expected = lesson.slice(start, lesson.indexOf('\n}\n', start) + 2);
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.equal(shown, expected, `${lang} function matches the lesson`);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/corte-control-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);
	assert.match(component, /stroke-width="2\.75"/, 'icons use the Lucide stroke');

	// Approved palette exception (DESIGN.md §8): raw colors only as `--xj-*` token values.
	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.match(component, /--xj-deep: #00203a;/);
	assert.match(component, /--xj-magenta: #f7038a;/);
	assert.doesNotMatch(component, /var\(--color-/, 'the film does not mix Organic colors into its palette');
});

test('the tracks follow the real flow and never cross a module they do not visit', async () => {
	const source = await readFile(COMPONENT, 'utf8');
	const spots = Object.fromEntries(
		[...source.slice(source.indexOf('const spots')).split('};')[0].matchAll(/(\d+): \{ x: (\d+), y: (\d+) \}/g)].map(([, n, x, y]) => [n, { x: Number(x), y: Number(y) }]),
	);
	const flow = [[2, 3], [3, 5], [5, 6], [6, 7], [7, 8], [8, 10], [10, 11], [11, 12], [12, 13], [13, 10], [10, 16], [16, 17], [17, 5], [5, 20]];
	for (const [from, to] of flow) {
		const a = spots[from];
		const b = spots[to];
		for (const [n, p] of Object.entries(spots)) {
			if (Number(n) === from || Number(n) === to) continue;
			for (let k = 0; k <= 40; k += 1) {
				const x = a.x + ((b.x - a.x) * k) / 40;
				const y = a.y + ((b.y - a.y) * k) / 40;
				// Module top: a rhombus with half sizes 30 and 17.
				assert.ok(Math.abs(x - p.x) / 30 + Math.abs(y - p.y) / 17 > 1, `track ${from}-${to} crosses module ${n}`);
			}
		}
	}
	assert.match(source, /id: 'lane-open', d: path\(5, 6, 7, 8, 10\)/);
	assert.match(source, /id: 'ring-inner', d: `\$\{path\(10, 11, 12, 13\)\} Z`/);
	assert.match(source, /id: 'lane-close', d: path\(10, 16, 17, 5\)/);

	// The particle only travels along those connections.
	const links = new Set(flow.map(([a, b]) => `${a}>${b}`));
	const stops = script.steps.flatMap((step) => step.motion.cues).filter((cue) => cue.do === 'move' && cue.el === 'fx').map((cue) => Number(cue.to.replace('a-m', '')));
	for (let k = 1; k < stops.length; k += 1) assert.ok(links.has(`${stops[k - 1]}>${stops[k]}`), `the flow jumps ${stops[k - 1]} to ${stops[k]}`);
});
