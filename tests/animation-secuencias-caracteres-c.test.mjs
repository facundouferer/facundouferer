import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/secuencias-caracteres-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'secuencias-caracteres-c';
const LESSON = 'secuencias-de-caracteres';
// The lesson frontmatter slug (LESSON) differs from the file name (FILE).
const FILE = '16-secuencias-de-caracteres';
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
		['sequence', 'scheme', 'naive', 'flag', 'trace', 'edges'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['window', 'scheme', 'naive', 'flag', 'trace-first', 'trace-rest', 'cases', 'close'],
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

test('narration answers the six questions of the brief in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		// What the window shows.
		'un solo carácter por vez',
		'solo avanza',
		// Why c is an int.
		'`c` es un `int`',
		'además `eof`',
		// The traversal scheme.
		'lee antes del ciclo',
		'vuelve a leer',
		// Why spaces + 1 fails.
		'sumar 1',
		'da 3, pero hay 2 palabras',
		'comienzos de palabra',
		// What the flag remembers.
		'recuerda una sola cosa del pasado',
		'dentro o fuera',
		// When a word is counted.
		'no es un espacio y la bandera es falsa',
		'no cambia nada',
		'porque se cuentan comienzos',
		// What happens at the end, and the edge cases.
		'no se trata y el ciclo termina',
		'línea vacía',
		'al principio o al final',
		'una sola vez',
		'constante',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
	// The brief asks for neutral Latin American Spanish: no voseo.
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'one character at a time',
		'only moves forward',
		'`c` is an `int`',
		'also `eof`',
		'before the loop',
		'reads again',
		'add 1',
		'it gives 3, but there are 2 words',
		'count word starts',
		'remembers just one thing from the past',
		'inside or outside',
		'not a space and the flag is false',
		'changes nothing',
		'starts are what get counted',
		'not processed and the loop ends',
		'empty line',
		'leading or trailing spaces',
		'read only once',
		'constant',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
});

const cuesOf = (id) => script.steps.find((step) => step.id === id).motion.cues;
const entered = (cues) => cues.filter((cue) => cue.do === 'enter').map((cue) => cue.el);

test('the window only moves forward and the trace follows the lesson desk check', () => {
	// Within a run the window visits the tiles in order.
	const visited = ['trace-first', 'trace-rest'].flatMap((id) =>
		cuesOf(id)
			.filter((cue) => cue.do === 'move' && cue.el === 'win')
			.map((cue) => Number(cue.to.replace('a-t', ''))),
	);
	assert.deepEqual(visited, [0, 1, 2, 3, 4, 5, 6, 7]);
	// The flag goes in, out at the first space, stays out, and in again: two starts.
	const flag = ['trace-first', 'trace-rest'].flatMap((id) => cuesOf(id).filter((cue) => cue.do === 'move' && cue.el === 'mark').map((cue) => cue.to));
	assert.deepEqual(flag, ['a-in', 'a-out', 'a-in']);
	const counts = ['trace-first', 'trace-rest'].flatMap((id) => entered(cuesOf(id)).filter((el) => /^vw-\d$/.test(el)));
	assert.deepEqual(counts, ['vw-1', 'vw-2']);
	// Seven characters are processed; the newline is not.
	const columns = ['trace-first', 'trace-rest'].flatMap((id) => entered(cuesOf(id)).filter((el) => /^tc-\d$/.test(el)));
	assert.deepEqual(columns, [0, 1, 2, 3, 4, 5, 6].map((i) => `tc-${i}`));
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const modules'));
	const built = [
		[/^(?:a-)?m-?(\d+)$/, (n) => spots.includes(`\t${n}: {`)],
		[/^(?:a-)?t-?([0-7])$/, () => component.includes('data-el={`t-${tile.i}`}') && component.includes('id: `a-t${tile.i}`')],
		[/^(?:gl|sp)-([0-7])$/, () => component.includes('data-el={`sp-${tile.i}`}') && component.includes('data-el={`gl-${tile.i}`}')],
		[/^bad-([23])$/, () => component.includes('data-el={`bad-${i}`}')],
		[/^t[cfw]-([0-6])$/, () => component.includes('data-el={`tc-${row.i}`}')],
		[/^vc-([0-7])$/, () => component.includes('id: `vc-${i}`')],
		[/^vw-([0-2])$/, () => component.includes('id: `vw-${k}`')],
		[/^(?:cell|name)-([cw])$/, (key) => component.includes(`{ id: '${key}', cell:`)],
		[/^(?:cmd|in|out)-([1-3])$/, (n) => component.includes(`{ n: ${n}, typed:`)],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 22],
	];
	const known = (id) => {
		if (component.includes(`data-el="${id}"`) || component.includes(`data-anchor="${id}"`)) return true;
		if (component.includes(`id: '${id}'`) || component.includes(`shotAt('${id}'`)) return true;
		return built.some(([pattern, present]) => pattern.test(id) && present(id.match(pattern)[1]));
	};

	for (const step of script.steps) {
		for (const cue of step.motion.cues) {
			for (const id of [cue.el, ...(cue.to === 'all' ? [] : [cue.to].flat())].filter(Boolean)) {
				assert.ok(known(id), `the canvas lacks "${id}" (cue ${cue.do} of ${step.id})`);
			}
		}
	}
});

test('the code in the canvas is the lesson program, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, name, printed] of [
		['es', 'programEs', 'Palabras: %d'],
		['en', 'programEn', 'Words: %d'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const blocks = [...lesson.matchAll(/```c\n([\s\S]*?)\n```/g)].map((match) => match[1]);
		const expected = blocks.find((block) => block.includes(printed));
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.ok(expected, `${lang} lesson has the word counting program`);
		assert.equal(shown, expected, `${lang} program matches the lesson`);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/secuencias-caracteres-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);
	assert.match(component, /stroke-width="2\.75"/, 'icons use the Lucide stroke');

	// Approved palette exception (DESIGN.md §8): raw colors only as `--xj-*` token values.
	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.match(component, /--xj-deep: #00203a;/, 'deep blue of the brief');
	assert.match(component, /--xj-magenta: #f7038a;/, 'magenta of the brief');
	assert.doesNotMatch(component, /var\(--color-/, 'the film does not mix Organic colors into its palette');
});

test('the tracks follow the real flow and never cross a module they do not visit', async () => {
	const source = await readFile(COMPONENT, 'utf8');
	const spots = Object.fromEntries(
		[...source.slice(source.indexOf('const spots')).split('};')[0].matchAll(/(\d+): \{ x: (\d+), y: (\d+) \}/g)].map(([, n, x, y]) => [n, { x: Number(x), y: Number(y) }]),
	);
	const flow = [[8, 9], [9, 10], [9, 19], [10, 11], [10, 12], [11, 16], [12, 13], [12, 16], [13, 14], [14, 16], [16, 9]];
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
	assert.match(source, /id: 'lane-space', d: path\(10, 11, 16\)/);
	assert.match(source, /id: 'lane-start', d: path\(12, 13, 14, 16\)/);
});
