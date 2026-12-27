import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/apareo-mezcla-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'apareo-mezcla-c';
const LESSON = 'apareo-y-mezcla';
// The lesson frontmatter slug (LESSON) differs from the file name (FILE).
const FILE = '29-apareo-y-mezcla';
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
		['lists', 'compare', 'tie', 'drain', 'rest', 'close'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['lists', 'first', 'tie', 'drain', 'tail', 'missing', 'match', 'close'],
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

test('particle, bar and pointers never start a move before the previous one ends', () => {
	for (const step of script.steps) {
		const busy = {};
		for (const cue of step.motion.cues.filter((item) => item.do === 'move')) {
			assert.ok(cue.at >= (busy[cue.el] ?? 0), `${cue.el} overlaps at ${cue.at} in ${step.id}`);
			busy[cue.el] = cueEnd(cue);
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
		// 1. Why only the two pointed elements are looked at.
		'como están ordenadas',
		'uno de los dos señalados',
		// 2. What is copied and which index advances.
		'se copia el menor',
		'avanza solo `i`',
		'avanza solo `j`',
		// 3. Who goes first on a tie, and why it matters.
		'sale primero el de `a`',
		'estable',
		// 4. When the first loop ends and what happens to the rest.
		'el primer ciclo termina',
		'se copia sin comparar',
		'corre solo uno',
		// 5. What would go wrong without the final loops.
		'sin los ciclos finales',
		'se perdería el 12',
		// 6. Matching by key, and the cost.
		'aparea dos listas por su clave',
		'en un solo lado',
		'en ambos',
		'`o(n + m)`',
		'ningún índice retrocedió',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
	// The brief asks for neutral Latin American Spanish: no voseo.
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'since they are sorted',
		'one of the two pointed at',
		'copy the smaller',
		'only `i` advances',
		'only `j` advances',
		'goes first',
		'stable',
		'the first loop ends',
		'without comparing',
		'only one of the two final loops runs',
		'without the final loops',
		'12 would be lost',
		'matches two lists by key',
		'on one side only',
		'on both sides',
		'`o(n + m)`',
		'no index ever went back',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
});

/** Runs the lesson's merge and returns what it does, turn by turn. */
function merge(a, b) {
	const turns = [];
	let i = 0;
	let j = 0;
	while (i < a.length && j < b.length) {
		const from = a[i] <= b[j] ? 'a' : 'b';
		turns.push({ from, i: from === 'a' ? i : j, value: from === 'a' ? a[i] : b[j] });
		if (from === 'a') i++;
		else j++;
	}
	for (; i < a.length; i++) turns.push({ from: 'a', i, value: a[i] });
	for (; j < b.length; j++) turns.push({ from: 'b', i: j, value: b[j] });
	return turns;
}

const stepsOf = (...ids) => ids.flatMap((id) => script.steps.find((step) => step.id === id).motion.cues);
const merging = () => stepsOf('first', 'tie', 'drain', 'tail');

test('copies, pointers and values follow what the program really computes', async () => {
	const turns = merge([2, 5, 8, 12], [3, 5, 9]);
	assert.deepEqual(turns.map((turn) => turn.value), [2, 3, 5, 5, 8, 9, 12]);
	const landed = merging().filter((cue) => cue.do === 'move' && cue.el.startsWith('fly-'));
	assert.deepEqual(landed.map((cue) => [cue.el, cue.to]), turns.map((_, k) => [`fly-${k}`, `a-c${k}`]));
	const used = merging().filter((cue) => cue.do === 'enter' && cue.el.startsWith('used-'));
	assert.deepEqual(used.map((cue) => cue.el), turns.map((turn) => `used-${turn.from}-${turn.i}`));
	const pointer = (el) => merging().filter((cue) => cue.do === 'move' && cue.el === el).map((cue) => cue.to);
	assert.deepEqual(pointer('ptr-i'), [1, 2, 3, 4].map((i) => `a-a-p${i}`));
	assert.deepEqual(pointer('ptr-j'), [1, 2, 3].map((j) => `a-b-p${j}`));
	assert.deepEqual(pointer('ptr-k'), [1, 2, 3, 4, 5, 6, 7].map((k) => `a-k${k}`));

	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /const A_VALUES = \[2, 5, 8, 12\];/);
	assert.match(component, /const B_VALUES = \[3, 5, 9\];/);
	assert.match(component, /const C_VALUES = \[2, 3, 5, 5, 8, 9, 12\];/);
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const waypoints'));
	const built = [
		[/^(?:a-)?m-?(\d+)$/, (n) => spots.includes(`\t${n}: {`)],
		[/^a-w([1-8])$/, (n) => component.includes(`\tw${n}: {`)],
		[/^([ab])-[0-3]$/, () => component.includes('data-el={`${lane.name}-${i}`}')],
		[/^lane-[ab]$/, () => component.includes('data-el={`lane-${lane.name}`}')],
		[/^used-[ab]-[0-3]$/, () => component.includes('data-el={`used-${lane.name}-${i}`}')],
		[/^tie-[ab]-mark$/, () => component.includes('data-el={`tie-${lane.name}-mark`}')],
		[/^fly-[0-6]$/, () => component.includes('data-el={`fly-${k}`}')],
		[/^(?:only-a-[0-2]|only-b-[01]|both-0)$/, () => component.includes('data-el={`${bin.id}-${index}`}')],
		[/^a-[ab]-p[0-4]$/, () => component.includes('id: `a-${lane.name}-p${i}`')],
		[/^a-c[0-6]$/, () => component.includes('id: `a-c${k}`')],
		[/^a-k[0-7]$/, () => component.includes('id: `a-k${k}`')],
		[/^ln-(\d+)$/, (n) => Number(n) >= 1 && Number(n) <= 27],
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

test('the code in the canvas is the lesson function, verbatim in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, name] of [
		['es', 'programEs'],
		['en', 'programEn'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const shown = component.match(new RegExp(`const ${name} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
		assert.ok(shown, `${name} exists`);
		assert.ok(lesson.includes(`\n${shown}\n\nint main(void)`), `${lang} function matches the lesson`);
		assert.ok(lesson.includes('2 3 5 5 8 9 12 \n'), `${lang} lesson shows the same output`);
	}
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/apareo-mezcla-c'/);
	assert.match(component, /@import '\.\.\/\.\.\/styles\/animation-scene\.css'/);
	assert.equal((component.match(/slot="scene"/g) ?? []).length, 1);
	assert.match(component, /<svg class="mg-canvas xj-canvas" viewBox="0 0 1280 720"/);
	assert.doesNotMatch(component, /<filter/);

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
	const points = (name) =>
		Object.fromEntries(
			[...source.slice(source.indexOf(`const ${name}`)).split('};')[0].matchAll(/(\w+): \{ x: (\d+), y: (\d+) \}/g)].map(([, key, x, y]) => [key, { x: Number(x), y: Number(y) }]),
		);
	const spots = points('spots');
	const all = { ...spots, ...points('waypoints') };
	const routes = [...source.matchAll(/id: '(lane-[\w-]+)', d: route\(([^)]*)\)/g)].map(([, id, keys]) => ({
		id,
		keys: keys.split(',').map((key) => key.trim().replaceAll("'", '')),
	}));
	assert.equal(routes.length, 7);

	const edges = new Set();
	for (const { id, keys } of routes) {
		for (let s = 1; s < keys.length; s += 1) {
			const [from, to] = [keys[s - 1], keys[s]];
			edges.add(`${from}>${to}`);
			const a = all[from];
			const b = all[to];
			for (const [n, p] of Object.entries(spots)) {
				if (n === from || n === to) continue;
				for (let k = 0; k <= 80; k += 1) {
					const x = a.x + ((b.x - a.x) * k) / 80;
					const y = a.y + ((b.y - a.y) * k) / 80;
					// Module: half width 23, half height 16 around its center.
					assert.ok(Math.abs(x - p.x) > 23 || Math.abs(y - p.y) > 16, `${id} ${from}-${to} crosses module ${n}`);
				}
			}
		}
	}

	// The execution flow only travels along those tracks, one segment at a time.
	let at = '7';
	for (const cue of merging().filter((item) => item.do === 'move' && item.el === 'fx')) {
		const next = cue.to.replace(/^a-m?/, '');
		if (next !== at) assert.ok(edges.has(`${at}>${next}`), `the flow jumps from ${at} to ${next}`);
		at = next;
	}
	assert.equal(at, '22', 'the last check is the second final loop');
});
