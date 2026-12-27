import type { AnimationScript, MotionCue, Subtitle } from './types';

// "Operators that wait": a short film (under two minutes) for the C lesson
// "Expressions and Postfix Notation". It plays on a single persistent canvas
// (`data-scene="journey"` in `src/components/animaciones/notacion-postfija-c.astro`):
// the lesson's two loops on the left, and on the right one expression,
// `8 - (2 + 1) * 2`, that goes from the input tape through the operator stack to the
// postfix output and then through the number stack. Light blue are the numbers and
// the flow, violet the operators that wait, magenta the wrong comparison.

const say = (es: string, en: string): Subtitle => ({ text: { es, en } });

/**
 * Pins captions on the step timeline: each one starts once the previous has been
 * read (same formula as `subtitleReadingTime`, for the slower locale) plus a pause,
 * or later when `from` asks for it. Cues are placed relative to those starts.
 */
const readingMs = (sub: Subtitle) => 1200 + Math.max(sub.text.es.length, sub.text.en.length) * 55;
function timed(...items: (Subtitle | [number, Subtitle])[]) {
	let at = 0;
	const starts: number[] = [];
	const list = items.map((item) => {
		const [from, sub] = Array.isArray(item) ? item : [0, item];
		at = Math.max(at, from);
		starts.push(at);
		const placed: Subtitle = { ...sub, at };
		at += readingMs(sub) + 200;
		return placed;
	});
	return { list, start: (index: number) => starts[index] ?? 0 };
}

/** Cues in chronological order: later cues must be scheduled after the ones they override. */
type Cues = MotionCue | Cues[];
const seq = (...cues: Cues[]): MotionCue[] =>
	(cues.flat(4) as MotionCue[])
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);

/** Camera cue that frames one of the `shot-*` anchors exactly (they carry their own zoom). */
const shot = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'camera', to: [to], dur, pad: 0 });

const enter = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'enter' as const, el }));
const clear = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'exit' as const, el, dur: 350 }));
const pulse = (at: number, el: string): MotionCue => ({ at, do: 'pulse', el });
const move = (at: number, el: string, to: string, dur = 600): MotionCue => ({ at, do: 'move', el, to, dur });

/** The editor bar slides to a line of the program. */
const bar = (at: number, line: number): MotionCue => move(at, 'hl', `ln-${line}`, 300);
/** The bar reaches `line` and the flow reaches the module of that instruction. */
const run = (at: number, line: number): MotionCue[] => [bar(at, line), move(at, 'fx', `a-m${line}`, 400), pulse(at + 400, `m-${line}`)];

/** A token shows up where it is read and travels to its place. */
const fly = (at: number, el: string, to: string): MotionCue[] => [{ at, do: 'enter', el, dur: 250 }, move(at + 250, el, to, 650)];

const all = (prefix: string, count: number) => Array.from({ length: count }, (_, i) => `${prefix}-${i}`);

const tape = all('t', 9);
const conv = ['m-24', 'm-26', 'm-28', 'm-31', 'm-42', 'm-51', 'ml-conv'];
const convTracks = ['lane-26', 'lane-28', 'lane-31', 'lane-42', 'lane-51'];
const evalMods = ['m-62', 'm-64', 'm-70', 'm-72', 'ml-eval'];
const evalTracks = ['lane-64', 'lane-70', 'lane-72'];
const output = ['n-8', 'n-2', 'n-1', 'op-plus', 'n-2b', 'op-star', 'op-minus'];

const hook = timed(
	say(
		'En `8 - (2 + 1) * 2` ves que el producto va antes que la resta. Un programa lee de izquierda a derecha.',
		'In `8 - (2 + 1) * 2` you see the product goes before the subtraction. A program reads left to right.',
	),
	say(
		'En postfija, el orden de los operadores es el orden de cálculo: sin precedencia ni paréntesis.',
		'In postfix, the order of the operators is the order of calculation: no precedence, no parentheses.',
	),
);
const convertStep = timed(
	say('Los números van directo a la salida. Los operadores esperan en una pila.', 'Numbers go straight to the output. Operators wait on a stack.'),
	[6000, say('`-` y `(` esperan: el operando derecho del `-` todavía no está completo.', '`-` and `(` wait: the right operand of `-` is not complete yet.')],
);
const releaseStep = timed(
	say('`)` saca operadores hasta su `(`: el `+` va a la salida y el `(` se descarta.', '`)` pops operators down to its `(`: `+` goes to the output and `(` is discarded.'),
);
const drainStep = timed(
	say('Llega `*`. El `-` tiene menor precedencia, así que sigue esperando debajo.', '`*` arrives. `-` has lower precedence, so it keeps waiting underneath.'),
	[6800, say('Al final se vacía la pila: primero `*`, después `-`. Salida: `8 2 1 + 2 * -`.', 'At the end the stack is emptied: first `*`, then `-`. Output: `8 2 1 + 2 * -`.')],
);
const whyStep = timed(
	say('¿Por qué `>=`? En `8 - 3 - 2`, el primer `-` sale antes de apilar el segundo.', 'Why `>=`? In `8 - 3 - 2`, the first `-` leaves before the second one is pushed.'),
	[8200, say('Queda `8 3 - 2 -`, que da 3. Con `>` quedaría `8 3 2 - -`, que da 7.', 'You get `8 3 - 2 -`, which gives 3. With `>` you would get `8 3 2 - -`, which gives 7.')],
);
const pushStep = timed(
	say('Para evaluar se usa otra pila, esta vez de números: cada número se apila.', 'To evaluate, another stack is used, this time of numbers: each number is pushed.'),
	[5600, say('`+` desapila dos: el primero que sale, el 1, es el operando derecho. 2 + 1 = 3.', '`+` pops two: the first one out, the 1, is the right operand. 2 + 1 = 3.')],
);
const operateStep = timed(
	say('Se apila el 2 y `*` calcula 3 * 2 = 6. La pila queda 8 6.', 'The 2 is pushed and `*` computes 3 * 2 = 6. The stack is left as 8 6.'),
	[6200, say('`-` saca primero el 6, el derecho: 8 - 6 = 2. Queda un solo valor: el resultado.', '`-` pops the 6 first, the right one: 8 - 6 = 2. One value is left: the result.')],
);
const treeStep = timed(
	say('En el árbol, los operadores van adentro y los números en las hojas: lo más profundo va primero.', 'In the tree, operators are inside and numbers are leaves: the deeper part is computed first.'),
	say('Recorrerlo en postorden da la postfija: primero los hijos y después el operador.', 'Traversing it in postorder gives the postfix: children first, then the operator.'),
	say('Cada símbolo entra una vez y sale a lo sumo una vez: convertir y evaluar cuesta `O(n)`.', 'Each symbol goes in once and leaves at most once: converting and evaluating cost `O(n)`.'),
);

/** The reading window moves to symbol `i` and the loop takes it. */
const take = (t: number, i: number): Cues[] => [move(t, 'win', `a-t${i}`, 400), run(t, 24)];

export const script: AnimationScript = {
	chapters: [
		{ id: 'order', label: { es: 'El orden', en: 'The order' } },
		{ id: 'convert', label: { es: 'Convertir', en: 'Converting' } },
		{ id: 'close-paren', label: { es: 'Liberar y vaciar', en: 'Release and empty' } },
		{ id: 'why', label: { es: 'Mayor o igual', en: 'Greater or equal' } },
		{ id: 'evaluate', label: { es: 'Evaluar', en: 'Evaluating' } },
		{ id: 'tree', label: { es: 'El árbol', en: 'The tree' } },
	],
	steps: [
		// ─── Scene 1. The hook ──────────────────────────────────────────────
		{
			id: 'hook',
			chapter: 'order',
			scene: 'journey',
			title: { es: 'Qué se calcula primero', en: 'What is computed first' },
			subtitles: hook.list,
			motion: {
				cues: seq(
					shot(0, 'shot-tape', 1600),
					enter(100, 'ed', 'file', 'code-conv'),
					tape.map((el, i): MotionCue => ({ at: 300 + i * 120, do: 'enter', el, dur: 350 })),
					enter(1700, 'win', 'reads', 'forward'),
					[1, 2, 3, 4].map((i) => move(2200 + (i - 1) * 700, 'win', `a-t${i}`, 500)),
					enter(5000, 'first'),
					pulse(5600, 't-7'),
					enter(hook.start(1) + 300, 'rule-postfix'),
					pulse(hook.start(1) + 1800, 't-1'),
					pulse(hook.start(1) + 2500, 't-4'),
					pulse(hook.start(1) + 3200, 't-7'),
				),
			},
		},

		// ─── Scene 2. The conversion begins ─────────────────────────────────
		{
			id: 'convert',
			chapter: 'convert',
			scene: 'journey',
			title: { es: 'Los operadores esperan', en: 'Operators wait' },
			subtitles: convertStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1600),
					clear(0, 'reads', 'forward', 'first', 'rule-postfix'),
					move(0, 'win', 'a-t0', 500),
					enter(200, ...conv),
					convTracks.map((el): MotionCue => ({ at: 300, do: 'draw', el, dur: 700 })),
					convTracks.map((el): MotionCue => ({ at: 1000, do: 'flow', el })),
					enter(500, 'ops', 'out', 'hl', 'fx'),
					// 8 → output
					run(1000, 24),
					run(1500, 26),
					fly(1900, 'n-8', 'a-o0'),
					// - → stack
					take(3100, 1),
					bar(3600, 39),
					run(4100, 42),
					fly(4500, 'op-minus', 'a-s0'),
					// ( → stack
					take(convertStep.start(1), 2),
					run(convertStep.start(1) + 500, 28),
					fly(convertStep.start(1) + 900, 'op-lpar', 'a-s1'),
					// 2 → output
					take(convertStep.start(1) + 2000, 3),
					run(convertStep.start(1) + 2500, 26),
					fly(convertStep.start(1) + 2900, 'n-2', 'a-o1'),
					// + → stack, on top of (
					take(convertStep.start(1) + 4000, 4),
					bar(convertStep.start(1) + 4500, 39),
					run(convertStep.start(1) + 5000, 42),
					fly(convertStep.start(1) + 5400, 'op-plus', 'a-s2'),
					// 1 → output
					take(convertStep.start(1) + 6500, 5),
					run(convertStep.start(1) + 7000, 26),
					fly(convertStep.start(1) + 7400, 'n-1', 'a-o2'),
				),
			},
		},

		// ─── Scene 3. ) releases, * waits, the stack is emptied ─────────────
		{
			id: 'release',
			chapter: 'close-paren',
			scene: 'journey',
			title: { es: 'El paréntesis de cierre', en: 'The closing parenthesis' },
			subtitles: releaseStep.list,
			motion: {
				cues: seq(
					take(200, 6),
					bar(900, 30),
					run(1500, 31),
					move(2000, 'op-plus', 'a-o3', 900),
					bar(3100, 30),
					fly(3300, 'op-rpar', 'a-s2'),
					bar(4500, 36),
					pulse(4700, 'op-lpar'),
					clear(5500, 'op-lpar', 'op-rpar'),
				),
			},
		},
		{
			id: 'drain',
			chapter: 'close-paren',
			scene: 'journey',
			title: { es: 'El producto y el final', en: 'The product and the end' },
			subtitles: drainStep.list,
			motion: {
				cues: seq(
					take(200, 7),
					enter(600, 'prec'),
					bar(900, 39),
					enter(1400, 'cmp-star'),
					pulse(2400, 'op-minus'),
					run(3200, 42),
					fly(3600, 'op-star', 'a-s1'),
					clear(drainStep.start(1) - 1800, 'prec', 'cmp-star'),
					take(drainStep.start(1) - 1800, 8),
					run(drainStep.start(1) - 1300, 26),
					fly(drainStep.start(1) - 900, 'n-2b', 'a-o4'),
					bar(drainStep.start(1) + 300, 47),
					clear(drainStep.start(1) + 300, 'win'),
					run(drainStep.start(1) + 900, 51),
					move(drainStep.start(1) + 1400, 'op-star', 'a-o5', 900),
					bar(drainStep.start(1) + 2600, 47),
					bar(drainStep.start(1) + 3100, 51),
					move(drainStep.start(1) + 3500, 'op-minus', 'a-o6', 900),
				),
			},
		},

		// ─── Scene 4. Why >= ────────────────────────────────────────────────
		{
			id: 'why',
			chapter: 'why',
			scene: 'journey',
			title: { es: 'La asociatividad', en: 'Associativity' },
			subtitles: whyStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-mid', 1600),
					clear(0, ...tape, ...output, 'fx'),
					all('w', 5).map((el, i): MotionCue => ({ at: 400 + i * 100, do: 'enter', el, dur: 350 })),
					fly(1200, 'x-8', 'a-o0'),
					bar(2100, 42),
					fly(2100, 'x-ma', 'a-s0'),
					fly(3100, 'x-3', 'a-o1'),
					pulse(4100, 'w-3'),
					bar(4200, 39),
					enter(4600, 'cmp-minus'),
					bar(5600, 40),
					move(6000, 'x-ma', 'a-o2', 900),
					bar(7100, 42),
					fly(7100, 'x-mb', 'a-s0'),
					fly(whyStep.start(1) - 100, 'x-2', 'a-o3'),
					bar(whyStep.start(1) + 100, 51),
					move(whyStep.start(1) + 900, 'x-mb', 'a-o4', 800),
					clear(whyStep.start(1) + 1700, 'cmp-minus'),
					enter(whyStep.start(1) + 2000, 'with-ge', 'cmd'),
					{ at: whyStep.start(1) + 2300, do: 'type', el: 'row-why', dur: 900 },
					enter(whyStep.start(1) + 3800, 'with-gt'),
				),
			},
		},

		// ─── Scene 5. Evaluation ────────────────────────────────────────────
		{
			id: 'push',
			chapter: 'evaluate',
			scene: 'journey',
			title: { es: 'Una pila de números', en: 'A stack of numbers' },
			subtitles: pushStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1600),
					clear(0, ...all('w', 5), 'x-8', 'x-3', 'x-ma', 'x-mb', 'x-2', 'with-ge', 'with-gt', 'code-conv', ...conv, ...convTracks, 'hl'),
					enter(500, 'code-eval', ...evalMods, ...tape, ...output),
					evalTracks.map((el): MotionCue => ({ at: 600, do: 'draw', el, dur: 700 })),
					evalTracks.map((el): MotionCue => ({ at: 1300, do: 'flow', el })),
					move(600, 'hl', 'ln-62', 100),
					enter(900, 'hl', 'fx', 'nums', 'rd'),
					move(900, 'fx', 'a-m62', 100),
					// 8, 2 and 1 are pushed
					run(1500, 62),
					run(2000, 64),
					fly(2300, 'v-8', 'a-n0'),
					move(3200, 'rd', 'a-o1', 300),
					run(3200, 62),
					run(3700, 64),
					fly(4000, 'v-2', 'a-n1'),
					move(4900, 'rd', 'a-o2', 300),
					run(4900, 62),
					run(5400, 64),
					fly(5700, 'v-1', 'a-n2'),
					// + pops two
					move(pushStep.start(1) + 1000, 'rd', 'a-o3', 300),
					run(pushStep.start(1) + 1000, 62),
					fly(pushStep.start(1) + 1300, 'v-plus', 'a-opm'),
					run(pushStep.start(1) + 2300, 70),
					move(pushStep.start(1) + 2500, 'v-1', 'a-b', 700),
					enter(pushStep.start(1) + 2500, 'side-b'),
					bar(pushStep.start(1) + 3400, 71),
					move(pushStep.start(1) + 3400, 'v-2', 'a-a', 700),
					enter(pushStep.start(1) + 3400, 'side-a'),
					run(pushStep.start(1) + 4400, 72),
					bar(pushStep.start(1) + 4900, 73),
					clear(pushStep.start(1) + 5200, 'v-1', 'v-2', 'v-plus'),
					enter(pushStep.start(1) + 5400, 'eq-plus'),
					fly(pushStep.start(1) + 5600, 'v-3', 'a-n1'),
				),
			},
		},
		{
			id: 'operate',
			chapter: 'evaluate',
			scene: 'journey',
			title: { es: 'El resultado', en: 'The result' },
			subtitles: operateStep.list,
			motion: {
				cues: seq(
					clear(0, 'eq-plus'),
					// 2 is pushed
					move(200, 'rd', 'a-o4', 300),
					run(200, 62),
					run(700, 64),
					fly(1000, 'v-2b', 'a-n2'),
					// *
					move(2000, 'rd', 'a-o5', 300),
					run(2000, 62),
					fly(2100, 'v-star', 'a-opm'),
					run(2900, 70),
					move(3000, 'v-2b', 'a-b', 600),
					bar(3700, 71),
					move(3700, 'v-3', 'a-a', 600),
					run(4400, 72),
					bar(4900, 75),
					clear(5000, 'v-2b', 'v-3', 'v-star'),
					enter(5100, 'eq-star'),
					fly(5200, 'v-6', 'a-n1'),
					// -
					clear(operateStep.start(1), 'eq-star'),
					move(operateStep.start(1) + 100, 'rd', 'a-o6', 300),
					run(operateStep.start(1) + 100, 62),
					fly(operateStep.start(1) + 300, 'v-minus', 'a-opm'),
					run(operateStep.start(1) + 1200, 70),
					move(operateStep.start(1) + 1300, 'v-6', 'a-b', 700),
					bar(operateStep.start(1) + 2200, 71),
					move(operateStep.start(1) + 2200, 'v-8', 'a-a', 700),
					run(operateStep.start(1) + 3100, 72),
					bar(operateStep.start(1) + 3600, 74),
					clear(operateStep.start(1) + 3800, 'v-6', 'v-8', 'v-minus'),
					enter(operateStep.start(1) + 4000, 'eq-minus'),
					fly(operateStep.start(1) + 4200, 'v-r', 'a-n0'),
					pulse(operateStep.start(1) + 5200, 'v-r'),
					{ at: operateStep.start(1) + 5200, do: 'type', el: 'row-main', dur: 900 },
				),
			},
		},

		// ─── Scene 6. The tree and the whole system ─────────────────────────
		{
			id: 'tree',
			chapter: 'tree',
			scene: 'journey',
			title: { es: 'El árbol de la expresión', en: 'The expression tree' },
			subtitles: treeStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-mid', 1800),
					clear(0, ...tape, ...evalMods, ...evalTracks, 'ops', 'nums', 'side-a', 'side-b', 'eq-minus', 'v-r', 'rd', 'fx', 'hl'),
					{ at: 600, do: 'draw', el: 'edges', dur: 1200 },
					enter(900, 'nd-minus'),
					enter(1500, 'nd-8', 'nd-star'),
					enter(2100, 'nd-plus', 'nd-2b'),
					enter(2700, 'nd-2', 'nd-1'),
					pulse(4200, 'nd-2'),
					pulse(4200, 'nd-1'),
					pulse(5200, 'nd-plus'),
					['nd-8', 'nd-2', 'nd-1', 'nd-plus', 'nd-2b', 'nd-star', 'nd-minus'].map((el, i): Cues[] => [
						enter(treeStep.start(1) + 300 + i * 600, `ord-${i}`),
						pulse(treeStep.start(1) + 300 + i * 600, el),
						pulse(treeStep.start(1) + 300 + i * 600, output[i]),
					]),
					// The whole system
					{ at: treeStep.start(2), do: 'camera', to: 'all', dur: 2000 },
					clear(treeStep.start(2), 'edges', 'nd-minus', 'nd-8', 'nd-star', 'nd-plus', 'nd-2b', 'nd-2', 'nd-1', ...all('ord', 7)),
					enter(treeStep.start(2) + 600, ...tape, 'ops', 'nums', 'v-r'),
					enter(treeStep.start(2) + 1200, 'way-in', 'way-out'),
					enter(treeStep.start(2) + 2000, 'cost'),
					tape.map((el, i) => pulse(treeStep.start(2) + 2200 + i * 200, el)),
					pulse(treeStep.start(2) + 4600, 'v-r'),
				),
			},
		},
	],
};
