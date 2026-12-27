import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/archivos-secuenciales-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'archivos-secuenciales-c';
const LESSON = 'procesamiento-secuencial-de-archivos';
const FILE = '45-procesamiento-secuencial-de-archivos';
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
		['file', 'ahead', 'break', 'groups', 'feof', 'close'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['file', 'ahead', 'break', 'second', 'last', 'feof', 'error', 'close'],
	);
	for (const step of script.steps) {
		assert.equal(step.scene, 'journey', `${step.id} plays on the single canvas`);
		assert.ok(step.motion, `${step.id} is a motion step`);
		assert.ok(step.subtitles.every((sub) => typeof sub.at === 'number'), `${step.id} pins captions`);
		assert.ok(step.motion.cues.length >= 10, `${step.id} choreographs the canvas`);
		const starts = step.motion.cues.map((cue) => cue.at);
		assert.deepEqual(starts, [...starts].sort((a, b) => a - b), `${step.id} lists its cues in order`);
	}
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

// The six questions: why one record at a time, what reading ahead is, what happens at
// the break, what a failed read does, why feof is wrong, and how to close.
test('narration answers the six questions in neutral Spanish', () => {
	const all = narration('es');
	for (const concept of [
		'puede no caber en la memoria',
		'lo consume y avanza',
		'antes de entrar al ciclo',
		'última lectura tuvo éxito',
		'al final de cada vuelta',
		'mientras la sucursal sea la 1',
		'no se pierde, abre el grupo siguiente',
		'la lectura que sigue falla',
		'`hay` pasa a falso',
		'se cierra el último grupo',
		'`while (!feof(archivo))`',
		'se suma dos veces',
		'después de una lectura fallida',
		'`ferror`',
		'`i < n` es `hay`',
		'la memoria es la misma',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(vos|mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé|preguntá)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'may not fit in memory',
		'consumes it and moves on',
		'before entering the loop',
		'last read succeeded',
		'at the end of each pass',
		'while the branch is 1',
		'it is not lost, it opens the next group',
		'the next read fails',
		'`more` becomes false',
		'the last group closes',
		'`while (!feof(file))`',
		'added twice',
		'after a failed read',
		'`ferror`',
		'`i < n` is `more`',
		'memory is the same',
	]) {
		assert.ok(all.includes(concept.toLowerCase()), `narration should mention ${concept}`);
	}
});

const cues = script.steps.flatMap((step) => step.motion.cues);
const entered = (pattern) => cues.filter((cue) => cue.do === 'enter' && pattern.test(cue.el)).map((cue) => cue.el);

test('values appear in the order the program computes them', () => {
	assert.deepEqual(entered(/^va-/), ['va-1', 'va-2', 'va-3']);
	assert.deepEqual(
		entered(/^vs-/),
		[0, 500, 700, 1000, 0, 700, 0, 100, 750].map((n) => `vs-${n}`),
	);
	// 3100 only exists in the mistaken loop; the real total comes back after it.
	assert.deepEqual(entered(/^vt-/), [0, 1000, 1700, 2450, 3100, 2450].map((n) => `vt-${n}`));
	// Two records read as an illustration, then the six reads of the program.
	assert.deepEqual(entered(/^fly-/), [0, 1, 0, 1, 2, 3, 4, 5].map((i) => `fly-${i}`));
	const typed = cues.filter((cue) => cue.do === 'type').map((cue) => cue.el);
	assert.deepEqual(typed, ['out-1', 'out-2', 'out-3', 'out-4']);
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const modules'));
	const built = [
		[/^(?:a-)?m-?(\d+|end)$/, (n) => spots.includes(`\t${n}: {`)],
		[/^r-([0-5])$/, () => component.includes('data-el={`r-${record.i}`}')],
		[/^used-([0-5])$/, () => component.includes('data-el={`used-${record.i}`}')],
		[/^fly-([0-5])$/, () => component.includes('data-el={`fly-${record.i}`}')],
		[/^a-s([0-5])$/, () => component.includes('id: `a-s${record.i}`')],
		[/^a-p([0-6])$/, () => component.includes('id: `a-p${i}`')],
		[/^(?:cell|name)-(hay|act|sub|tot)$/, (key) => component.includes(`{ id: '${key}', name:`)],
		[/^va-([1-3])$/, () => component.includes('id: `va-${n}`')],
		[/^vs-(\d+)$/, (n) => component.includes('id: `vs-${n}`') && new RegExp(`\\[0, 100, 500, 700, 750, 1000\\]`).test(component) && [0, 100, 500, 700, 750, 1000].includes(Number(n))],
		[/^vt-(\d+)$/, (n) => component.includes(`id: 'vt-${n}'`) || [0, 1000, 1700, 2450].includes(Number(n))],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 13],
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

test('the code in the canvas is the lesson control break, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	const constant = (name) => component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
	for (const [lang, suffix, printed] of [
		['es', 'Es', 'Sucursal %d'],
		['en', 'En', 'Branch %d'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const program = [...lesson.matchAll(/```c\n([\s\S]*?)\n```/g)].map((match) => match[1]).find((block) => block.includes(printed));
		assert.ok(program, `${lang} lesson has the control break program`);
		const shown = constant(`program${suffix}`);
		assert.match(shown, /^ {4}int total = 0;[\s\S]*\n {4}\}$/);
		assert.equal(shown.split('\n').length, 13);
		assert.ok(program.includes(`\n${shown}\n`), `${lang} fragment matches the lesson`);
		assert.ok(program.includes(`\n${constant(`check${suffix}`)}\n`), `${lang} end-of-loop check matches the lesson`);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/archivos-secuenciales-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);

	// Approved palette exception (DESIGN.md §8): raw colors only as `--xj-*` token values.
	const hexLines = component.split('\n').filter((line) => /(?<!&)#[0-9a-fA-F]{3,8}\b/.test(line));
	assert.ok(hexLines.length > 0);
	for (const line of hexLines) assert.match(line, /^\s*--xj-[a-z-]+: #[0-9a-f]{6};$/, `raw color outside the token block: ${line.trim()}`);
	assert.match(component, /--xj-deep: #00203a;/);
	assert.match(component, /--xj-magenta: #f7038a;/);
	assert.doesNotMatch(component, /var\(--color-/, 'the film does not mix Organic colors into its palette');
});

// The instructions the program may run next, by editor line.
const FLOW = [
	['1', '3'], ['3', '4'], ['4', '5'], ['4', 'end'], ['5', '6'], ['6', '7'],
	['7', '8'], ['8', '9'], ['9', '7'], ['7', '11'], ['11', '12'], ['12', '4'],
];

test('the particle only moves along the real flow of the program', () => {
	const visited = ['1', ...cues.filter((cue) => cue.do === 'move' && cue.el === 'fx').map((cue) => cue.to.replace('a-m', ''))];
	for (let k = 1; k < visited.length; k += 1) {
		if (visited[k] === visited[k - 1]) continue;
		assert.ok(FLOW.some(([a, b]) => a === visited[k - 1] && b === visited[k]), `jump from ${visited[k - 1]} to ${visited[k]}`);
	}
	assert.equal(visited.at(-1), 'end');
});

test('the tracks follow the real flow and never cross a module they do not visit', async () => {
	const source = await readFile(COMPONENT, 'utf8');
	const spots = Object.fromEntries(
		[...source.slice(source.indexOf('const spots')).split('\n};')[0].matchAll(/(\d+|end): \{ x: (\d+), y: (\d+) \}/g)].map(([, n, x, y]) => [n, { x: Number(x), y: Number(y) }]),
	);
	const tracks = [...source.matchAll(/d: path\(([^)]*)\)/g)].map(([, list]) => list.split(',').map((n) => n.trim().replaceAll("'", '')));
	const edges = tracks.flatMap((list) => list.slice(1).map((to, k) => [list[k], to]));
	assert.deepEqual(edges.map(String).sort(), FLOW.map(String).sort());
	for (const [from, to] of edges) {
		const a = spots[from];
		const b = spots[to];
		for (const [n, p] of Object.entries(spots)) {
			if (n === from || n === to) continue;
			for (let k = 0; k <= 40; k += 1) {
				const x = a.x + ((b.x - a.x) * k) / 40;
				const y = a.y + ((b.y - a.y) * k) / 40;
				// Module top: a rhombus with half sizes 28 and 16.
				assert.ok(Math.abs(x - p.x) / 28 + Math.abs(y - p.y) / 16 > 1, `track ${from}-${to} crosses module ${n}`);
			}
		}
	}
});
