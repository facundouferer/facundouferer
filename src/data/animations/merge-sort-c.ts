import type { AnimationScript, MotionCue, Subtitle } from './types';

// "Divide, sort, merge": a short film (under two minutes) for the C lesson "Efficient
// Sorting". It plays on a single persistent canvas (`data-scene="journey"` in
// `src/components/animaciones/merge-sort-c.astro`): the lesson's `mezclar` and
// `merge_sort` functions on the left, and on the right the array as eight values that
// travel down the levels of the call tree and come back up through the auxiliary
// array. The merges below are simulated on the lesson's data, so every value and every
// highlighted line is the one the program really uses.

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
	(cues.flat(5) as MotionCue[])
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);

/** Camera cue that frames one of the `shot-*` anchors exactly (they carry their own zoom). */
const shot = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'camera', to: [to], dur, pad: 0 });

const enter = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'enter' as const, el }));
const clear = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'exit' as const, el, dur: 350 }));
const pulse = (at: number, el: string): MotionCue => ({ at, do: 'pulse', el });
const move = (at: number, el: string, to: string, dur = 500): MotionCue => ({ at, do: 'move', el, to, dur });
const draw = (at: number, el: string): MotionCue => ({ at, do: 'draw', el, dur: 450 });

/** Instruction modules in the scene; any other line only moves the editor bar. */
const modules = [7, 8, 11, 16, 22, 23, 25, 26, 27, 28];

/** Runs editor line `line`: the bar slides to it, the flow reaches its module. */
const run = (at: number, line: number): MotionCue[] => [
	{ at, do: 'move', el: 'hl', to: `ln-${line}`, dur: 250 },
	...(modules.includes(line) ? [move(at, 'fx', `a-m${line}`, 300), pulse(at + 300, `m-${line}`)] : []),
];

export const VALUES = [5, 2, 8, 1, 9, 3, 7, 4];

/** The array as the program changes it, to know what every merge reads and writes. */
const v = [...VALUES];

/** A call on a range that still has to split: its elements go down one level. */
const split = (at: number, level: number, from: number, to: number): Cues[] => [
	draw(at, `e-${level}-${from}`),
	enter(at + 100, `fr-${level}-${from}`),
	v.slice(from, to).map((value, k) => move(at + 150, `n${value}`, `a-${level}-${from + k}`)),
];

/** The call on one element: the `if` is true and it returns at once. */
const base = (at: number): Cues[] => [run(at, 22), run(at + 500, 23)];

/** `if`, `medio` and the recursive call written on line `call` (26 left, 27 right). */
const recurse = (at: number, call: number): Cues[] => [run(at, 22), run(at + 450, 25), run(at + 900, call)];

/**
 * `mezclar` on [from, to), returning to the level of the caller: each value is copied
 * to `aux` (line 8 from the left half, line 11 from the right one) while the array
 * keeps its own copy, and then line 16 copies `aux` back.
 */
function merge(at: number, level: number, from: number, to: number, gap: number, chips: string[] = []): Cues[] {
	const mid = from + Math.floor((to - from) / 2);
	const left = v.slice(from, mid);
	const right = v.slice(mid, to);
	const out: number[] = [];
	const cues: Cues[] = [run(at, 28), run(at + 500, 7)];
	let i = 0;
	let j = 0;
	for (let k = from; k < to; k += 1) {
		const fromLeft = j >= right.length || (i < left.length && left[i] <= right[j]);
		const source = fromLeft ? from + i : mid + j;
		const value = fromLeft ? left[i++] : right[j++];
		const t = at + 1000 + (k - from) * gap;
		if (chips.length) cues.push(k > from ? clear(t, chips[k - from - 1]) : [], enter(t + 100, chips[k - from]));
		cues.push(run(t, fromLeft ? 8 : 11), enter(t + 150, `gh-${level + 1}-${source}-${value}`), move(t + 150, `n${value}`, `a-x-${k}`, Math.min(500, gap - 200)));
		out.push(value);
	}
	const back = at + 1100 + (to - from) * gap;
	cues.push(run(back, 16), clear(back + 100, ...out.map((value) => `gh-${level + 1}-${v.indexOf(value)}-${value}`), ...(chips.length ? [chips[to - from - 1]] : [])));
	cues.push(out.map((value, k) => move(back + 200, `n${value}`, `a-${level}-${from + k}`)));
	cues.push(clear(back + 500, `fr-${level + 1}-${from}`, `fr-${level + 1}-${mid}`));
	v.splice(from, to - from, ...out);
	return cues;
}

/** How long `merge` takes until its values are back. */
const mergeMs = (size: number, gap: number) => 1100 + size * gap + 800;

const slots = ['slots', 'aux-slots', 'lbl-v', 'lbl-aux'];
const tokens = VALUES.map((value) => `n${value}`);
const moduleIds = modules.map((line) => `m-${line}`);
const trackIds = ['tr-main', 'tr-base', 'tr-call', 'tr-merge', 'tr-copy'];
const edges = [1, 2, 3].flatMap((level) => Array.from({ length: 2 ** level }, (_, i) => `e-${level}-${i * (8 >> level)}`));

const costStep = timed(
	say('Con un millón de datos, un orden `n²` hace cerca de un millón de millones de pasos.', 'With a million values, an `n²` sort takes about a million million steps.'),
	say('Merge sort hace unos 20 millones: `n log n`. La idea es divide y vencerás.', 'Merge sort takes about 20 million: `n log n`. The idea is divide and conquer.'),
);
const divideStep = timed(
	say('`merge_sort` ordena un tramo: lo parte por la mitad y primero resuelve la izquierda.', '`merge_sort` sorts a range: it splits it in half and solves the left half first.'),
	say('Cada tramo se parte hasta tener un elemento: es el caso base, ya está ordenado.', 'Each range is split until it holds one element: the base case, already sorted.'),
	say('Dividir no compara ni reordena nada: solo cambian los límites del tramo.', 'Dividing compares and reorders nothing: only the limits of the range change.'),
);
const backStep = timed(
	say('El orden nace al volver: `mezclar` une 5 y 2 usando `aux`, y queda 2 5.', 'Order appears on the way back: `merge` joins 5 and 2 using `aux`, leaving 2 5.'),
	say('Recién entonces se resuelve la otra mitad: 8 y 1 se separan y se mezclan en 1 8.', 'Only then is the other half solved: 8 and 1 are split and merged into 1 8.'),
);
const placeStep = timed(
	say('Ahora toca mezclar 2 5 con 1 8. ¿Por qué no escribir sobre el mismo arreglo?', 'Next, 2 5 and 1 8 must be merged. Why not write on the same array?'),
	say('El 1 va en la posición 0: pisaría al 2, que todavía no se usó.', 'The 1 goes to position 0: it would overwrite the 2, which was not used yet.'),
);
const auxStep = timed(
	say('Por eso el resultado va a `aux`: se compara el primero de cada mitad y sale el menor.', 'So the result goes to `aux`: compare the first of each half and take the smaller.'),
	say('Agotada la izquierda, sale el 8. Luego `aux` se copia de vuelta: 1 2 5 8.', 'With the left side used up, the 8 comes out. Then `aux` is copied back: 1 2 5 8.'),
);
const rightStep = timed(
	say('Con la izquierda ya ordenada empieza la derecha: 9 3 7 4 se divide igual.', 'With the left half sorted, the right one starts: 9 3 7 4 splits the same way.'),
	say('Al volver se mezclan 9 con 3, 7 con 4 y, al final, esos dos pares.', 'On the way back, 9 merges with 3, 7 with 4 and, finally, those two pairs.'),
);
const lastStep = timed(
	say('La última mezcla recorre las dos mitades una sola vez y deja todo ordenado.', 'The last merge walks the two halves only once and leaves everything sorted.'),
	say('Por el `<=`, entre dos iguales sale primero el de la izquierda: es estable.', 'Thanks to `<=`, of two equal values the left one goes first: it is stable.'),
);
const closeStep = timed(
	say('En cada nivel se mezclan los 8 elementos: `n` pasos. Hay 3 niveles: `log n`.', 'Each level merges all 8 elements: `n` steps. There are 3 levels: `log n`.'),
	say('En total, `n log n`. Su precio es el arreglo auxiliar: `O(n)` de memoria.', 'In total, `n log n`. Its price is the auxiliary array: `O(n)` of memory.'),
);

// Built in the order of the program, so each merge sees the array as it is by then.
const divideCues = (): Cues[] => {
	const b = divideStep.start(1);
	return [
		recurse(700, 26),
		split(1900, 1, 0, 4),
		recurse(3200, 26),
		split(4400, 2, 0, 2),
		recurse(b, 26),
		split(b + 1200, 3, 0, 1),
		base(b + 2400),
		run(b + 3600, 27),
		split(b + 3900, 3, 1, 2),
		base(b + 5000),
		pulse(divideStep.start(2) + 400, 'n5'),
		pulse(divideStep.start(2) + 700, 'n2'),
		pulse(divideStep.start(2) + 1000, 'n8'),
		pulse(divideStep.start(2) + 1300, 'n1'),
	];
};

const backCues = (): Cues[] => {
	const first = [run(300, 28), merge(800, 2, 0, 2, 900)];
	const b = Math.max(backStep.start(1), 800 + mergeMs(2, 900));
	return [
		first,
		run(b, 27),
		split(b + 300, 2, 2, 4),
		recurse(b + 1100, 26),
		split(b + 2300, 3, 2, 3),
		base(b + 3000),
		run(b + 4000, 27),
		split(b + 4300, 3, 3, 4),
		base(b + 5000),
		merge(b + 6100, 2, 2, 4, 800),
	];
};

const placeCues = (): Cues[] => {
	const b = placeStep.start(1);
	return [
		shot(0, 'shot-all', 800),
		run(400, 28),
		run(1400, 6),
		run(2400, 7),
		pulse(3000, 'n2'),
		pulse(3400, 'n1'),
		enter(b, 'over'),
		run(b + 200, 11),
		pulse(b + 1000, 'n2'),
		pulse(b + 1800, 'over'),
		pulse(b + 2800, 'n2'),
	];
};

const auxCues = (): Cues[] => [
	shot(0, 'shot-all', 1600),
	clear(0, 'over'),
	pulse(600, 'aux-slots'),
	merge(1200, 1, 0, 4, 1700, ['cmp-1', 'cmp-2', 'cmp-3', 'cmp-4']),
	pulse(auxStep.start(1) + 3500, 'fr-1-0'),
];

const rightCues = (): Cues[] => {
	const b = rightStep.start(1);
	return [
		run(200, 27),
		split(500, 1, 4, 8),
		recurse(1300, 26),
		split(2500, 2, 4, 6),
		split(3400, 3, 4, 5),
		base(3900),
		split(4300, 3, 5, 6),
		base(4800),
		b > 0 ? merge(b, 2, 4, 6, 600) : [],
		split(b + 3300, 2, 6, 8),
		split(b + 3900, 3, 6, 7),
		split(b + 4500, 3, 7, 8),
		merge(b + 5100, 2, 6, 8, 600),
		merge(b + 5100 + mergeMs(2, 600), 1, 4, 8, 700),
	];
};

const lastCues = (): Cues[] => {
	const b = Math.max(lastStep.start(1), 400 + mergeMs(8, 800));
	return [
		merge(400, 0, 0, 8, 800),
		enter(b, 'cmd'),
		{ at: b + 200, do: 'type', el: 'out', dur: 1200 },
		run(b + 600, 7),
		enter(b + 1000, 'stable'),
		pulse(b + 2400, 'stable'),
	];
};

const divide = divideCues();
const back = backCues();
const place = placeCues();
const aux = auxCues();
const right = rightCues();
const last = lastCues();

export const script: AnimationScript = {
	chapters: [
		{ id: 'cost', label: { es: 'El costo', en: 'The cost' } },
		{ id: 'divide', label: { es: 'Dividir', en: 'Divide' } },
		{ id: 'back', label: { es: 'Al volver', en: 'On the way back' } },
		{ id: 'aux', label: { es: 'El auxiliar', en: 'The auxiliary' } },
		{ id: 'final', label: { es: 'La otra mitad', en: 'The other half' } },
		{ id: 'close', label: { es: 'n log n', en: 'n log n' } },
	],
	steps: [
		// ─── Scene 1. Why another method ────────────────────────────────────
		{
			id: 'cost',
			chapter: 'cost',
			scene: 'journey',
			title: { es: 'Un millón de datos', en: 'A million values' },
			subtitles: costStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-cost', 100),
					enter(200, 'ed', 'file'),
					enter(500, 'cost-head'),
					enter(1400, 'cost-sq'),
					pulse(3200, 'cost-sq'),
					enter(costStep.start(1) + 200, 'cost-log'),
					pulse(costStep.start(1) + 1500, 'cost-log'),
					enter(costStep.start(1) + 2800, 'cost-idea'),
					pulse(costStep.start(1) + 4200, 'cost-idea'),
					pulse(costStep.start(1) + 5000, 'cost-head'),
				),
			},
		},

		// ─── Scene 2. Divide ────────────────────────────────────────────────
		{
			id: 'divide',
			chapter: 'divide',
			scene: 'journey',
			title: { es: 'Dividir hasta un elemento', en: 'Divide down to one element' },
			subtitles: divideStep.list,
			motion: {
				cues: seq(
					clear(0, 'cost-head', 'cost-sq', 'cost-log', 'cost-idea'),
					shot(0, 'shot-all', 1400),
					enter(300, ...slots, ...tokens, 'fr-0-0'),
					enter(500, 'hl', 'fx', 'fn-names', ...moduleIds),
					trackIds.map((el) => draw(500, el)),
					divide,
				),
			},
		},

		// ─── Scene 3. The first merges ──────────────────────────────────────
		{
			id: 'back',
			chapter: 'back',
			scene: 'journey',
			title: { es: 'Las primeras mezclas', en: 'The first merges' },
			subtitles: backStep.list,
			motion: { cues: seq(shot(0, 'shot-all', 800), back) },
		},

		// ─── Scene 4. The auxiliary array ───────────────────────────────────
		{
			id: 'place',
			chapter: 'aux',
			scene: 'journey',
			title: { es: 'No se puede en el lugar', en: 'It cannot be done in place' },
			subtitles: placeStep.list,
			motion: { cues: seq(place) },
		},
		{
			id: 'merge-four',
			chapter: 'aux',
			scene: 'journey',
			title: { es: 'Mezclar en el auxiliar', en: 'Merge into the auxiliary' },
			subtitles: auxStep.list,
			motion: { cues: seq(aux) },
		},

		// ─── Scene 5. The right half and the last merge ─────────────────────
		{
			id: 'right',
			chapter: 'final',
			scene: 'journey',
			title: { es: 'Recién ahora, la derecha', en: 'Now, the right half' },
			subtitles: rightStep.list,
			motion: { cues: seq(right) },
		},
		{
			id: 'last-merge',
			chapter: 'final',
			scene: 'journey',
			title: { es: 'La última mezcla', en: 'The last merge' },
			subtitles: lastStep.list,
			motion: { cues: seq(last) },
		},

		// ─── Scene 6. Close ─────────────────────────────────────────────────
		{
			id: 'close',
			chapter: 'close',
			scene: 'journey',
			title: { es: 'n pasos por nivel, log n niveles', en: 'n steps per level, log n levels' },
			subtitles: closeStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1200),
					clear(0, 'fx', 'hl', 'stable', 'fr-0-0', ...edges),
					enter(600, 'lv-1'),
					enter(1700, 'lv-2'),
					enter(2800, 'lv-3'),
					enter(4200, 'lv-count'),
					enter(closeStep.start(1) + 200, 'lv-total'),
					pulse(closeStep.start(1) + 1500, 'aux-slots'),
					enter(closeStep.start(1) + 2000, 'lv-memory'),
					trackIds.map((el): MotionCue => ({ at: closeStep.start(1) + 2500, do: 'flow', el })),
					tokens.map((el, i) => pulse(closeStep.start(1) + 3000 + i * 200, el)),
				),
			},
		},
	],
};
