import type { AnimationScript, MotionCue, Subtitle } from './types';

// "The control break": a short film (under two minutes) for the C lesson of the same
// name. It plays on a single persistent canvas (`data-scene="journey"` in
// `src/components/animaciones/corte-control-c.astro`): the lesson's function
// `informar_por_sucursal` on the left, and on the right seven sale cards, one index
// pointer that only moves forward, the current key, the group cells and the total.
// Light blue is the flow, violet the key and the break, magenta the problem.

const say = (es: string, en: string): Subtitle => ({ text: { es, en } });

/**
 * Pins captions on the step timeline: each one starts once the previous has been
 * read (same formula as `subtitleReadingTime`, for the slower locale) plus a pause.
 */
const readingMs = (sub: Subtitle) => 1200 + Math.max(sub.text.es.length, sub.text.en.length) * 55;
function timed(...items: Subtitle[]) {
	let at = 0;
	const starts: number[] = [];
	const list = items.map((sub) => {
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
const swap = (at: number, from: string, to: string): MotionCue[] => [
	{ at, do: 'exit', el: from, dur: 250 },
	{ at: at + 100, do: 'enter', el: to, dur: 350 },
];
const type = (at: number, el: string): MotionCue => ({ at, do: 'type', el, dur: 800 });

/** Runs editor line `line`: the bar slides to it, the flow reaches its module. */
const run = (at: number, line: number): MotionCue[] => [
	{ at, do: 'move', el: 'hl', to: `ln-${line}`, dur: 350 },
	{ at, do: 'move', el: 'fx', to: `a-m${line}`, dur: 450 },
	pulse(at + 450, `m-${line}`),
];

/** The index pointer moves to slot `i`; slot 7 is past the last sale. */
const point = (at: number, i: number, dur = 500): MotionCue => ({ at, do: 'move', el: 'ptr', to: `a-p${i}`, dur });

const all = (prefix: string, count = 7) => Array.from({ length: count }, (_, i) => `${prefix}-${i}`);

/** Opens a group (lines 5 to 8): the outer condition, the key and the two empty accumulators. */
const open = (t: number, key: number, previous?: { key: number; count: number; subtotal: number }): Cues[] => [
	run(t, 5),
	run(t + 550, 6),
	previous ? swap(t + 900, `va-${previous.key}`, `va-${key}`) : enter(t + 1000, `va-${key}`),
	run(t + 1100, 7),
	previous ? swap(t + 1450, `cn-${previous.count}`, 'cn-0') : enter(t + 1550, 'cn-0'),
	run(t + 1650, 8),
	previous ? swap(t + 2000, `st-${previous.subtotal}`, 'st-0') : enter(t + 2100, 'st-0'),
];

/** One pass of the inner loop over sale `i`: check, count, add, advance. */
const sale = (t: number, i: number, count: number, from: number, to: number): Cues[] => [
	run(t, 10),
	run(t + 500, 11),
	swap(t + 850, `cn-${count - 1}`, `cn-${count}`),
	run(t + 1000, 12),
	swap(t + 1350, `st-${from}`, `st-${to}`),
	enter(t + 1450, `ok-${i}`),
	run(t + 1500, 13),
	point(t + 1650, i + 1),
];

/** Closes a group (lines 16 and 17): its output line and the grand total. */
const close = (t: number, group: number, from: number, to: number): Cues[] => [
	run(t, 16),
	type(t + 450, `out-${group}`),
	run(t + 1300, 17),
	swap(t + 1700, `tt-${from}`, `tt-${to}`),
];

const handStep = timed(
	say(
		'Las ventas vienen agrupadas por sucursal. Ese número es la clave: define cada grupo.',
		'The sales come grouped by branch. That number is the key: it defines each group.',
	),
	say(
		'A mano: se suma y, cuando el número cambia, se anota el subtotal. Ese cambio es el corte.',
		'By hand: you add, and when the number changes you note the subtotal. That change is the break.',
	),
);
const mixedStep = timed(
	say(
		'Con las claves mezcladas, 1, 2, 1, 3, 2, cada cambio de número parece un grupo nuevo.',
		'With mixed keys, 1, 2, 1, 3, 2, every change of number looks like a new group.',
	),
	say(
		'La sucursal 1 aparecería dos veces. Por eso, antes hay que ordenar por la clave.',
		'Branch 1 would appear twice. That is why you must sort by the key first.',
	),
);
const loopsStep = timed(
	say(
		'El ciclo externo recorre los grupos: abre cada uno, guarda su clave y luego lo cierra.',
		'The outer loop goes through the groups: it opens each one, saves its key and then closes it.',
	),
	say(
		'El interno acumula y avanza. Ambos comparten `i`: el externo nunca hace `i++` por su cuenta.',
		'The inner one adds and advances. Both share `i`: the outer one never does `i++` on its own.',
	),
);
const firstStep = timed(
	say(
		'Se abre el grupo 1: `actual` toma la clave, y `cantidad` y `subtotal` empiezan en cero.',
		'Group 1 opens: `current` takes the key, and `count` and `subtotal` start at zero.',
	),
	say(
		'Mientras la sucursal sea la misma, cada venta se suma e `i` avanza: 500, 700, 1000.',
		'While the branch is the same, each sale is added and `i` advances: 500, 700, 1000.',
	),
);
const breakStep = timed(
	say(
		'En la posición 3 la sucursal es 2: corte. Se muestra el subtotal y se suma al total.',
		'At position 3 the branch is 2: break. The subtotal is shown and added to the total.',
	),
	say(
		'La posición 3 se mira dos veces, para cortar y para abrir el grupo 2, pero se suma una.',
		'Position 3 is looked at twice, to break and to open group 2, but it is added only once.',
	),
);
const secondStep = timed(
	say(
		'La sucursal 2 tiene una sola venta: 700. La siguiente es de la 3 y vuelve a haber corte.',
		'Branch 2 has a single sale: 700. The next one is from branch 3, so there is a break again.',
	),
	say(
		'El ciclo externo sigue donde se detuvo el interno: `i` nunca retrocede.',
		'The outer loop carries on where the inner one stopped: `i` never goes back.',
	),
);
const lastStep = timed(
	say(
		'El último grupo no termina porque cambie la clave, sino porque se acaban los datos.',
		'The last group does not end because the key changes, but because the data runs out.',
	),
	say(
		'`i < n` va primero: con `&&`, si ya es falso no se lee `ventas[n]`, fuera del arreglo.',
		'`i < n` goes first: with `&&`, once it is false `sales[n]`, outside the array, is not read.',
	),
);
const closeStep = timed(
	say(
		'El total es 2450. Cada venta se procesó una sola vez y el índice solo avanzó.',
		'The total is 2450. Each sale was processed only once and the index only advanced.',
	),
	say(
		'Aunque hay ciclos anidados, el costo es `O(n)`, no `O(n²)`, con pocas variables extra.',
		'Although loops are nested, the cost is `O(n)`, not `O(n²)`, with few extra variables.',
	),
);

const trackIds = ['lane-in', 'lane-open', 'ring-inner', 'lane-close', 'lane-end'];
const moduleIds = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 16, 17, 20].map((n) => `m-${n}`);
const cellIds = ['cell-a', 'name-a', 'cell-c', 'name-c', 'cell-s', 'name-s', 'cell-t', 'name-t'];

export const script: AnimationScript = {
	chapters: [
		{ id: 'data', label: { es: 'Datos agrupados', en: 'Grouped data' } },
		{ id: 'order', label: { es: 'La condición', en: 'The condition' } },
		{ id: 'loops', label: { es: 'Dos ciclos', en: 'Two loops' } },
		{ id: 'first', label: { es: 'El primer corte', en: 'The first break' } },
		{ id: 'rest', label: { es: 'Hasta el final', en: 'To the end' } },
		{ id: 'cost', label: { es: 'El costo', en: 'The cost' } },
	],
	steps: [
		// ─── Scene 1. The data, the key, and the work by hand ───────────────
		{
			id: 'hand',
			chapter: 'data',
			scene: 'journey',
			title: { es: 'La clave y el corte', en: 'The key and the break' },
			subtitles: handStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-row', 1800),
					all('c').map((el, i): MotionCue => ({ at: 200 + i * 150, do: 'enter', el, dur: 350 })),
					enter(1500, ...all('pos', 8)),
					all('c').map((el, i) => pulse(2600 + i * 250, el)),
					enter(handStep.start(1), 'ptr'),
					[1, 2, 3].map((i) => point(handStep.start(1) + i * 500, i)),
					enter(handStep.start(1) + 1900, 'cut-1', 'gb-1'),
					point(handStep.start(1) + 2500, 4),
					enter(handStep.start(1) + 3100, 'cut-2', 'gb-2'),
					[5, 6, 7].map((i) => point(handStep.start(1) + 3400 + (i - 5) * 500, i)),
					enter(handStep.start(1) + 5000, 'cut-3', 'gb-3'),
				),
			},
		},

		// ─── Scene 2. Why the data must be grouped ──────────────────────────
		{
			id: 'mixed',
			chapter: 'order',
			scene: 'journey',
			title: { es: 'Las claves mezcladas', en: 'Mixed keys' },
			subtitles: mixedStep.list,
			motion: {
				cues: seq(
					clear(0, ...all('c'), ...all('pos', 8), 'ptr', 'cut-1', 'cut-2', 'cut-3', 'gb-1', 'gb-2', 'gb-3'),
					all('mx', 5).map((el, i): MotionCue => ({ at: 500 + i * 200, do: 'enter', el, dur: 350 })),
					all('mb', 5).map((el, i): MotionCue => ({ at: 2000 + i * 600, do: 'enter', el, dur: 350 })),
					enter(mixedStep.start(1), 'bad-0', 'bad-2'),
					pulse(mixedStep.start(1) + 900, 'bad-0'),
					pulse(mixedStep.start(1) + 900, 'bad-2'),
					enter(mixedStep.start(1) + 1200, 'twice'),
					enter(mixedStep.start(1) + 2800, 'sort'),
				),
			},
		},

		// ─── Scene 3. Two loops, one index ──────────────────────────────────
		{
			id: 'loops',
			chapter: 'loops',
			scene: 'journey',
			title: { es: 'Un ciclo por grupo y otro dentro', en: 'One loop per group, one inside' },
			subtitles: loopsStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1800),
					clear(0, ...all('mx', 5), ...all('mb', 5), 'bad-0', 'bad-2', 'twice', 'sort'),
					enter(500, ...all('c'), ...all('pos', 8)),
					enter(700, ...moduleIds),
					['lane-in', 'lane-open', 'lane-close', 'lane-end'].map((el): MotionCue => ({ at: 1100, do: 'draw', el, dur: 900 })),
					enter(1700, ...cellIds),
					enter(2200, 'lbl-out'),
					[5, 6, 7, 8, 16, 17].map((n, i) => pulse(2600 + i * 450, `m-${n}`)),
					{ at: loopsStep.start(1), do: 'draw', el: 'ring-inner', dur: 1000 },
					enter(loopsStep.start(1) + 600, 'lbl-in'),
					[10, 11, 12, 13].map((n, i) => pulse(loopsStep.start(1) + 1200 + i * 450, `m-${n}`)),
					enter(loopsStep.start(1) + 3200, 'shared'),
				),
			},
		},

		// ─── Scene 4. The first group and its break ─────────────────────────
		{
			id: 'group-one',
			chapter: 'first',
			scene: 'journey',
			title: { es: 'El grupo de la sucursal 1', en: 'The group of branch 1' },
			subtitles: firstStep.list,
			motion: {
				cues: seq(
					clear(0, 'shared'),
					enter(0, 'cmd', 'hl', 'fx'),
					run(100, 2),
					enter(500, 'tt-0'),
					run(650, 3),
					enter(1100, 'ptr'),
					point(1100, 0, 100),
					open(1500, 1),
					sale(firstStep.start(1) - 800, 0, 1, 0, 500),
					sale(firstStep.start(1) + 1500, 1, 2, 500, 700),
					sale(firstStep.start(1) + 3800, 2, 3, 700, 1000),
				),
			},
		},
		{
			id: 'break-one',
			chapter: 'first',
			scene: 'journey',
			title: { es: 'El primer corte', en: 'The first break' },
			subtitles: breakStep.list,
			motion: {
				cues: seq(
					run(300, 10),
					enter(900, 'cut-1', 'differs'),
					pulse(1100, 'c-3'),
					close(2400, 1, 0, 1000),
					clear(breakStep.start(1), 'differs'),
					enter(breakStep.start(1), 'twice-3'),
					open(breakStep.start(1) + 300, 2, { key: 1, count: 3, subtotal: 1000 }),
					pulse(breakStep.start(1) + 2900, 'c-3'),
				),
			},
		},

		// ─── Scene 5. The other groups and the end of the data ──────────────
		{
			id: 'group-two',
			chapter: 'rest',
			scene: 'journey',
			title: { es: 'El grupo de la sucursal 2', en: 'The group of branch 2' },
			subtitles: secondStep.list,
			motion: {
				cues: seq(
					clear(0, 'twice-3'),
					sale(200, 3, 1, 0, 700),
					run(2600, 10),
					enter(3200, 'cut-2'),
					close(4000, 2, 1000, 1700),
					open(secondStep.start(1) + 300, 3, { key: 2, count: 1, subtotal: 700 }),
					pulse(secondStep.start(1) + 3000, 'ptr'),
				),
			},
		},
		{
			id: 'group-last',
			chapter: 'rest',
			scene: 'journey',
			title: { es: 'El último grupo', en: 'The last group' },
			subtitles: lastStep.list,
			motion: {
				cues: seq(
					sale(100, 4, 1, 0, 100),
					sale(2200, 5, 2, 100, 500),
					sale(4300, 6, 3, 500, 750),
					run(lastStep.start(1) + 600, 10),
					enter(lastStep.start(1) + 1100, 'cut-3', 'short'),
					close(lastStep.start(1) + 2600, 3, 1700, 2450),
					clear(lastStep.start(1) + 4800, 'short'),
					run(lastStep.start(1) + 4800, 5),
					run(lastStep.start(1) + 5600, 20),
					type(lastStep.start(1) + 6100, 'out-4'),
				),
			},
		},

		// ─── Scene 6. Close ─────────────────────────────────────────────────
		{
			id: 'close',
			chapter: 'cost',
			scene: 'journey',
			title: { es: 'Una pasada por los datos', en: 'One pass over the data' },
			subtitles: closeStep.list,
			motion: {
				cues: seq(
					{ at: 0, do: 'camera', to: 'all', dur: 2400 },
					clear(0, 'fx', 'hl'),
					pulse(600, 'cell-t'),
					all('ok').map((el, i) => pulse(1500 + i * 350, el)),
					enter(2200, 'once'),
					trackIds.map((el): MotionCue => ({ at: closeStep.start(1), do: 'flow', el })),
					enter(closeStep.start(1) + 600, 'cost'),
					pulse(closeStep.start(1) + 1800, 'ptr'),
				),
			},
		},
	],
};
