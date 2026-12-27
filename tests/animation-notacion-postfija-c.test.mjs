import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { animations, getAnimationsForLesson, getLessonForAnimation } from '../src/data/animations.ts';
import { script } from '../src/data/animations/notacion-postfija-c.ts';
import { resolveScript, validateScript, cueEnd } from '../src/utils/animations.ts';

const SLUG = 'notacion-postfija-c';
const LESSON = 'expresiones-y-notacion-postfija';
// The lesson frontmatter slug (LESSON) differs from the file name (FILE).
const FILE = '41-expresiones-y-notacion-postfija';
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
		['order', 'convert', 'close-paren', 'why', 'evaluate', 'tree'],
	);
	assert.deepEqual(
		script.steps.map((step) => step.id),
		['hook', 'convert', 'release', 'drain', 'why', 'push', 'operate', 'tree'],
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
		// Why postfix.
		'lee de izquierda a derecha',
		'sin precedencia ni paréntesis',
		// Where numbers and operators go.
		'directo a la salida',
		'esperan en una pila',
		// What ) and a new operator do.
		'hasta su `(`',
		'sigue esperando',
		'se vacía la pila',
		// Why >=.
		'da 3',
		'da 7',
		// How it is evaluated.
		'cada número se apila',
		'es el operando derecho',
		'el resultado',
		// What the tree shows and the cost.
		'lo más profundo va primero',
		'postorden',
		'`o(n)`',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
	// The brief asks for neutral Latin American Spanish: no voseo.
	assert.doesNotMatch(all, /(?<![a-záéíóúñ])(mirá|fijate|pensá|tenés|podés|querés|sabés|hacé|contá|leé)(?![a-záéíóúñ])/i);
});

test('narration answers the same questions in English', () => {
	const all = narration('en');
	for (const concept of [
		'reads left to right',
		'no precedence, no parentheses',
		'straight to the output',
		'wait on a stack',
		'down to its `(`',
		'keeps waiting',
		'the stack is emptied',
		'gives 3',
		'gives 7',
		'each number is pushed',
		'is the right operand',
		'the result',
		'deeper part is computed first',
		'postorder',
		'`o(n)`',
	]) {
		assert.ok(all.includes(concept), `narration should mention ${concept}`);
	}
});

const cues = script.steps.flatMap((step) => step.motion.cues);
const movesOf = (el) => cues.filter((cue) => cue.do === 'move' && cue.el === el).map((cue) => cue.to);

test('the tokens travel as the lesson trace says', () => {
	// The output fills in order 8 2 1 + 2 * -.
	const arrivals = ['n-8', 'n-2', 'n-1', 'op-plus', 'n-2b', 'op-star', 'op-minus'].map((el) => movesOf(el).at(-1));
	assert.deepEqual(arrivals, [0, 1, 2, 3, 4, 5, 6].map((i) => `a-o${i}`));
	// Operator stack: - at the bottom, ( above it, + on top; then * above -.
	assert.deepEqual(['op-minus', 'op-lpar', 'op-plus', 'op-star'].map((el) => movesOf(el)[0]), ['a-s0', 'a-s1', 'a-s2', 'a-s1']);
	// Number stack: 8 | 8 2 | 8 2 1 | 8 3 | 8 3 2 | 8 6 | 2.
	assert.deepEqual(['v-8', 'v-2', 'v-1', 'v-3', 'v-2b', 'v-6', 'v-r'].map((el) => movesOf(el)[0]), ['a-n0', 'a-n1', 'a-n2', 'a-n1', 'a-n2', 'a-n1', 'a-n0']);
	// The first popped is the right operand.
	for (const [b, a] of [['v-1', 'v-2'], ['v-2b', 'v-3'], ['v-6', 'v-8']]) {
		assert.equal(movesOf(b).at(-1), 'a-b');
		assert.equal(movesOf(a).at(-1), 'a-a');
	}
	// 8 - 3 - 2 gives 8 3 - 2 -.
	assert.deepEqual(['x-8', 'x-3', 'x-ma', 'x-2', 'x-mb'].map((el) => movesOf(el).at(-1)), [0, 1, 2, 3, 4].map((i) => `a-o${i}`));
});

test('the bar and the flow never start a move before the previous one ends', () => {
	for (const step of script.steps) {
		for (const el of ['hl', 'fx', 'win', 'rd']) {
			let free = 0;
			for (const cue of step.motion.cues.filter((item) => item.do === 'move' && item.el === el)) {
				assert.ok(cue.at >= free, `${el} overlaps at ${cue.at} of ${step.id}`);
				free = cueEnd(cue);
			}
		}
	}
});

test('every scene and cue target exists in the component', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.equal((component.match(/data-scene="/g) ?? []).length, 1);
	assert.match(component, /data-scene="journey" data-motion/);

	// Ids built from lists count as present when the list that builds them does.
	const spots = component.slice(component.indexOf('const spots'), component.indexOf('const moduleNames'));
	const built = [
		[/^(?:a-)?m-?(\d+)$/, (n) => spots.includes(`\t${n}: {`)],
		[/^lane-(\d+)$/, (n) => spots.includes(`\t${n}: {`) && component.includes('id: `lane-${n}`')],
		[/^(?:a-)?t-?[0-8]$/, () => component.includes('id: `t-${i}`') && component.includes('id: `a-t${i}`')],
		[/^w-[0-4]$/, () => component.includes('id: `w-${i}`')],
		[/^a-s[0-2]$/, () => component.includes('id: `a-s${k}`')],
		[/^a-n[0-2]$/, () => component.includes('id: `a-n${k}`')],
		[/^a-o[0-6]$/, () => component.includes('id: `a-o${i}`')],
		[/^ord-[0-6]$/, () => component.includes('id: `ord-${i}`')],
		[/^ln-(\d+)$/, (n) => (Number(n) >= 24 && Number(n) <= 52) || (Number(n) >= 62 && Number(n) <= 82)],
	];
	const known = (id) => {
		if (component.includes(`data-el="${id}"`)) return true;
		if ([`id: '${id}'`, `onTape('${id}'`, `onSide('${id}'`, `onOutput('${id}'`, `operated('${id}'`, `shotAt('${id}'`].some((text) => component.includes(text))) return true;
		return built.some(([pattern, present]) => pattern.test(id) && present(id.match(pattern)[1]));
	};

	for (const cue of cues) {
		for (const id of [cue.el, ...(cue.to === 'all' ? [] : [cue.to].flat())].filter(Boolean)) {
			assert.ok(known(id), `the canvas lacks "${id}" (cue ${cue.do})`);
		}
	}
});

test('the code in the canvas is the lesson loops, line for line in both languages', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	for (const [lang, suffix, printed] of [
		['es', 'Es', 'a_postfija'],
		['en', 'En', 'to_postfix'],
	]) {
		const lesson = await readFile(`src/content/courses/c/${FILE}.${lang}.md`, 'utf8');
		const program = [...lesson.matchAll(/```c\n([\s\S]*?)\n```/g)].map((match) => match[1]).find((block) => block.includes(printed));
		assert.ok(program, `${lang} lesson has the conversion program`);
		for (const [name, first, last] of [
			['convert', 24, 52],
			['evaluate', 62, 82],
		]) {
			const shown = component.match(new RegExp(`const ${name}${suffix} = String\\.raw\`([\\s\\S]*?)\`;`))?.[1];
			const expected = program.split('\n').slice(first - 1, last).map((line) => line.slice(4)).join('\n');
			assert.equal(shown, expected, `${lang} ${name} matches the lesson`);
		}
	}
	assert.match(component, /const CONV_FIRST = 24;/);
	assert.match(component, /const EVAL_FIRST = 62;/);
	assert.match(component, /highlightCode\(source, 'c'\)/);
});

test('component mounts the player on a 16:9 canvas and keeps its palette in one token block', async () => {
	const component = await readFile(COMPONENT, 'utf8');
	assert.match(component, /import AnimationPlayer from '\.\.\/animations\/AnimationPlayer\.astro'/);
	assert.match(component, /import { script } from '\.\.\/\.\.\/data\/animations\/notacion-postfija-c'/);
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

test('the tracks go from the loop to each branch and never cross a module they do not visit', async () => {
	const source = await readFile(COMPONENT, 'utf8');
	const spots = Object.fromEntries(
		[...source.slice(source.indexOf('const spots')).split('};')[0].matchAll(/(\d+): \{ x: (\d+), y: (\d+) \}/g)].map(([, n, x, y]) => [n, { x: Number(x), y: Number(y) }]),
	);
	// The two module sets are never on screen together.
	for (const [hub, branches] of [
		[24, [26, 28, 31, 42, 51]],
		[62, [64, 70, 72]],
	]) {
		for (const to of branches) {
			const a = spots[hub];
			const b = spots[to];
			for (const n of branches) {
				if (n === to) continue;
				const p = spots[n];
				for (let k = 0; k <= 40; k += 1) {
					const x = a.x + ((b.x - a.x) * k) / 40;
					const y = a.y + ((b.y - a.y) * k) / 40;
					// Module top: a rhombus with half sizes 30 and 17.
					assert.ok(Math.abs(x - p.x) / 30 + Math.abs(y - p.y) / 17 > 1, `track ${hub}-${to} crosses module ${n}`);
				}
			}
		}
	}
	assert.match(source, /\[26, 28, 31, 42, 51\]\.map\(\(n\) => \(\{ id: `lane-\$\{n\}`, d: path\(24, n\)/);
	assert.match(source, /\[64, 70, 72\]\.map\(\(n\) => \(\{ id: `lane-\$\{n\}`, d: path\(62, n\)/);
});
