import type { AnimationScript, MotionCue, Subtitle } from './types';

// "Two lists, one walk": a short film (under two minutes) for the C lesson "Matching and
// merging". It plays on a single persistent canvas (`data-scene="journey"` in
// `src/components/animaciones/apareo-mezcla-c.astro`): the lesson's merge function on the
// left, and on the right the two sorted lanes, one pointer on each, the comparison plate
// and the result lane. Light blue is the flow, violet the tie, magenta the lost element.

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
const swap = (at: number, from: string, to: string): MotionCue[] => [
	{ at, do: 'exit', el: from, dur: 250 },
	{ at: at + 100, do: 'enter', el: to, dur: 350 },
];
const move = (at: number, el: string, to: string, dur: number): MotionCue => ({ at, do: 'move', el, to, dur });

/** Runs editor line `line`: the bar slides to it, the flow reaches its module. */
const run = (at: number, line: number, travel = 350): Cues[] => [
	move(at, 'hl', `ln-${line}`, 300),
	move(at, 'fx', `a-m${line}`, travel),
	pulse(at + travel, `m-${line}`),
];
/** The flow takes a return track through its waypoints. */
const back = (at: number, first: number, second: number): Cues[] => [move(at, 'fx', `a-w${first}`, 200), move(at + 250, 'fx', `a-w${second}`, 250)];

type Turn = {
	/** Comparison shown on the plate. */
	cmp: number;
	from: 'a' | 'b';
	/** Index copied from that list. */
	i: number;
	/** Slot of `c` it lands in. */
	k: number;
};

/** One turn of the first loop (lines 7 to 15), then back to the condition. */
const turn = (t: number, { cmp, from, i, k }: Turn): Cues[] => {
	const [copy, advance] = from === 'a' ? [9, 10] : [12, 13];
	return [
		run(t, 7, 200),
		run(t + 350, 8),
		cmp > 0 ? swap(t + 700, `cmp-${cmp - 1}`, `cmp-${cmp}`) : enter(t + 700, 'cmp-0'),
		run(t + 1300, copy, 400),
		enter(t + 1500, `fly-${k}`),
		move(t + 1900, `fly-${k}`, `a-c${k}`, 700),
		enter(t + 2400, `used-${from}-${i}`),
		run(t + 2400, advance),
		move(t + 2700, from === 'a' ? 'ptr-i' : 'ptr-j', `a-${from}-p${i + 1}`, 450),
		run(t + 3100, 15),
		move(t + 3300, 'ptr-k', `a-k${k + 1}`, 450),
		back(t + 3650, 3, 4),
		run(t + 4200, 7, 300),
	];
};
const TURN_MS = 4500;

/** One turn of the matching walk: the plate, the group it belongs to, the pointers. */
const match = (t: number, cmp: number, values: string[], i?: number, j?: number): Cues[] => [
	cmp > 0 ? swap(t, `rel-${cmp - 1}`, `rel-${cmp}`) : enter(t, 'rel-0'),
	enter(t + 500, ...values),
	i === undefined ? [] : [move(t + 900, 'ptr-i', `a-a-p${i}`, 400)],
	j === undefined ? [] : [move(t + 900, 'ptr-j', `a-b-p${j}`, 400)],
];

const aTiles = [0, 1, 2, 3];
const bTiles = [0, 1, 2];
const moduleIds = [7, 8, 9, 10, 12, 13, 15, 17, 18, 19, 20, 22, 23, 24, 25].map((n) => `m-${n}`);
const trackIds = ['lane-loop', 'lane-else', 'lane-next', 'lane-exit', 'lane-rest-a', 'lane-turn-b', 'lane-rest-b'];

const listsStep = timed(
	say(
		'Dos listas ya ordenadas, `a` y `b`, y un índice sobre cada una: `i` sobre `a` y `j` sobre `b`.',
		'Two sorted lists, `a` and `b`, with one index on each: `i` on `a` and `j` on `b`.',
	),
	say(
		'Como están ordenadas, el menor de los que quedan es siempre uno de los dos señalados.',
		'Since they are sorted, the smallest one left is always one of the two pointed at.',
	),
);
const firstStep = timed(
	say('Se compara y se copia el menor: 2 <= 3, así que el 2 va a `c` y avanza solo `i`.', 'Compare and copy the smaller: 2 <= 3, so 2 goes to `c` and only `i` advances.'),
	[9200, say('Ahora 5 contra 3: se copia el 3 de `b` y avanza solo `j`.', 'Now 5 against 3: the 3 from `b` is copied and only `j` advances.')],
);
const tieStep = timed(
	say('Empate, 5 y 5: con `<=` sale primero el de `a`. Así la mezcla es estable.', 'A tie, 5 and 5: with `<=` the one from `a` goes first. So the merge is stable.'),
	[5000, say('En la vuelta siguiente, 8 contra 5: sale el 5 de `b`.', 'On the next turn, 8 against 5: the 5 from `b` goes out.')],
);
const drainStep = timed(
	say('Después, 8 contra 9 copia el 8, y 12 contra 9 copia el 9.', 'Next, 8 against 9 copies 8, and 12 against 9 copies 9.'),
	[9200, say('Con el 9 se agota `b`: `j` llega a `m` y el primer ciclo termina.', 'With 9, `b` runs out: `j` reaches `m` and the first loop ends.')],
);
const tailStep = timed(
	say('Queda el 12: se copia sin comparar, porque es mayor que todo lo copiado.', 'Only 12 is left: it is copied without comparing, as it exceeds everything copied.'),
	[6200, say('De los dos ciclos finales corre solo uno: el de `b` tiene la condición falsa.', 'Only one of the two final loops runs: the one for `b` has a false condition.')],
);
const missingStep = timed(
	say('Sin los ciclos finales, lo último de la lista más larga desaparece.', 'Without the final loops, the last items of the longer list disappear.'),
	say('Aquí se perdería el 12: `c` quedaría incompleto.', 'Here 12 would be lost: `c` would be left incomplete.'),
);
const matchStep = timed(
	say('La misma caminata aparea dos listas por su clave: aquí solo se clasifica.', 'The same walk matches two lists by key: here the values are only sorted out.'),
	say('Si la clave está en un solo lado, es la menor y avanza solo ese índice.', 'If a key is on one side only, it is the smaller one and only that index advances.'),
	say('Si son iguales, está en ambos: aquí avanzan los dos índices.', 'If both are equal, it is on both sides: here both indexes advance.'),
);
const closeStep = timed(
	say('Se copiaron 7 elementos, uno por vuelta, y ningún índice retrocedió.', '7 elements were copied, one per turn, and no index ever went back.'),
	say(
		'El costo es `O(n + m)`; la mezcla necesita además `n + m` lugares para el resultado.',
		'The cost is `O(n + m)`; the merge also needs `n + m` slots for the result.',
	),
);

const flyIds = [0, 1, 2, 3, 4, 5, 6].map((k) => `fly-${k}`);

export const script: AnimationScript = {
	chapters: [
		{ id: 'lists', label: { es: 'Dos listas', en: 'Two lists' } },
		{ id: 'compare', label: { es: 'Comparar y copiar', en: 'Compare and copy' } },
		{ id: 'tie', label: { es: 'El empate', en: 'The tie' } },
		{ id: 'drain', label: { es: 'Se agota una', en: 'One runs out' } },
		{ id: 'rest', label: { es: 'El resto', en: 'The rest' } },
		{ id: 'close', label: { es: 'Aparear y costo', en: 'Matching and cost' } },
	],
	steps: [
		// ─── Scene 1. Two sorted lists, one finger on each ─────────────────
		{
			id: 'lists',
			chapter: 'lists',
			scene: 'journey',
			title: { es: 'Un dedo en cada lista', en: 'One finger on each list' },
			subtitles: listsStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-lanes', 1800),
					enter(200, 'lane-a', 'lane-b'),
					aTiles.map((i): MotionCue[] => enter(500 + i * 250, `a-${i}`)),
					bTiles.map((j): MotionCue[] => enter(700 + j * 250, `b-${j}`)),
					enter(2000, 'ptr-i'),
					enter(2400, 'ptr-j'),
					pulse(listsStep.start(1), 'a-0'),
					pulse(listsStep.start(1) + 200, 'b-0'),
					enter(listsStep.start(1) + 1200, 'note-min'),
					pulse(listsStep.start(1) + 2600, 'ptr-i'),
					pulse(listsStep.start(1) + 2800, 'ptr-j'),
				),
			},
		},

		// ─── Scene 2. Compare, copy the smaller, advance ───────────────────
		{
			id: 'first',
			chapter: 'compare',
			scene: 'journey',
			title: { es: 'Comparar, copiar, avanzar', en: 'Compare, copy, advance' },
			subtitles: firstStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1800),
					clear(0, 'note-min'),
					enter(200, 'ed', 'file', 'plate', 'lane-c', 'ptr-k'),
					trackIds.map((el): MotionCue => ({ at: 600, do: 'draw', el, dur: 900 })),
					enter(900, ...moduleIds),
					enter(1500, 'hl', 'fx'),
					move(1600, 'hl', 'ln-3', 300),
					run(2200, 7),
					turn(3000, { cmp: 0, from: 'a', i: 0, k: 0 }),
					turn(firstStep.start(1), { cmp: 1, from: 'b', i: 0, k: 1 }),
				),
			},
		},

		// ─── Scene 3. The tie ──────────────────────────────────────────────
		{
			id: 'tie',
			chapter: 'tie',
			scene: 'journey',
			title: { es: 'Empate: primero el de a', en: 'A tie: the one from a first' },
			subtitles: tieStep.list,
			motion: {
				cues: seq(
					enter(300, 'tie-a-mark', 'tie-b-mark', 'tie-note'),
					turn(500, { cmp: 2, from: 'a', i: 1, k: 2 }),
					clear(tieStep.start(1), 'tie-a-mark', 'tie-b-mark', 'tie-note'),
					turn(tieStep.start(1) + 200, { cmp: 3, from: 'b', i: 1, k: 3 }),
				),
			},
		},

		// ─── Scene 4. Until b runs out ─────────────────────────────────────
		{
			id: 'drain',
			chapter: 'drain',
			scene: 'journey',
			title: { es: 'Hasta que b se agota', en: 'Until b runs out' },
			subtitles: drainStep.list,
			motion: {
				cues: seq(
					turn(100, { cmp: 4, from: 'a', i: 2, k: 4 }),
					turn(100 + TURN_MS + 100, { cmp: 5, from: 'b', i: 2, k: 5 }),
					pulse(drainStep.start(1) + 400, 'ptr-j'),
					enter(drainStep.start(1) + 1000, 'end-b'),
					pulse(drainStep.start(1) + 1800, 'm-7'),
					swap(drainStep.start(1) + 2600, 'cmp-5', 'cmp-end'),
				),
			},
		},

		// ─── Scene 5. The rest ─────────────────────────────────────────────
		{
			id: 'tail',
			chapter: 'rest',
			scene: 'journey',
			title: { es: 'El resto se copia sin comparar', en: 'The rest is copied unchecked' },
			subtitles: tailStep.list,
			motion: {
				cues: seq(
					clear(0, 'cmp-end', 'plate'),
					move(200, 'hl', 'ln-17', 300),
					move(200, 'fx', 'a-w1', 250),
					move(500, 'fx', 'a-w2', 300),
					move(850, 'fx', 'a-m17', 250),
					pulse(1100, 'm-17'),
					run(1500, 18),
					enter(1700, 'fly-6'),
					move(2100, 'fly-6', 'a-c6', 900),
					enter(3000, 'used-a-3'),
					run(2900, 19),
					move(3200, 'ptr-i', 'a-a-p4', 450),
					run(3700, 20),
					move(3900, 'ptr-k', 'a-k7', 450),
					back(4400, 5, 6),
					run(4900, 17, 250),
					enter(tailStep.start(1) + 400, 'end-a'),
					move(tailStep.start(1) + 900, 'hl', 'ln-22', 300),
					move(tailStep.start(1) + 900, 'fx', 'a-m22', 300),
					pulse(tailStep.start(1) + 1200, 'm-22'),
					enter(tailStep.start(1) + 2000, 'skip-b'),
					enter(tailStep.start(1) + 3400, 'cmd'),
					{ at: tailStep.start(1) + 3600, do: 'type', el: 'in', dur: 600 },
					{ at: tailStep.start(1) + 4300, do: 'type', el: 'out', dur: 900 },
				),
			},
		},
		{
			id: 'missing',
			chapter: 'rest',
			scene: 'journey',
			title: { es: '¿Y sin esos ciclos?', en: 'And without those loops?' },
			subtitles: missingStep.list,
			motion: {
				cues: seq(
					clear(0, 'skip-b', 'cmd', 'in', 'out', 'hl', 'fx', 'end-a', 'end-b'),
					enter(500, 'no-tail', 'cut'),
					clear(missingStep.start(0) + 1800, 'fly-6', 'used-a-3'),
					enter(missingStep.start(0) + 2200, 'gone'),
					enter(missingStep.start(1), 'note-gone'),
					pulse(missingStep.start(1) + 1000, 'gone'),
					pulse(missingStep.start(1) + 2000, 'a-3'),
				),
			},
		},

		// ─── Scene 6. Matching by key and the cost ─────────────────────────
		{
			id: 'match',
			chapter: 'close',
			scene: 'journey',
			title: { es: 'La misma caminata, para aparear', en: 'The same walk, to match' },
			subtitles: matchStep.list,
			motion: {
				cues: seq(
					clear(0, 'gone', 'cut', 'no-tail', 'note-gone', 'lane-c', 'ptr-k', ...flyIds.slice(0, 6), 'ptr-i', 'ptr-j'),
					clear(0, 'used-a-0', 'used-a-1', 'used-a-2', 'used-b-0', 'used-b-1', 'used-b-2', ...trackIds, ...moduleIds),
					move(400, 'ptr-i', 'a-a-p0', 100),
					move(400, 'ptr-j', 'a-b-p0', 100),
					enter(700, 'ptr-i', 'ptr-j', 'plate', 'bins'),
					match(1500, 0, ['only-a-0'], 1),
					match(matchStep.start(1), 1, ['only-b-0'], undefined, 1),
					match(matchStep.start(2), 2, ['both-0'], 2, 2),
					match(matchStep.start(2) + 2000, 3, ['only-a-1'], 3),
					match(matchStep.start(2) + 3600, 4, ['only-b-1'], undefined, 3),
					match(matchStep.start(2) + 5200, 5, ['only-a-2'], 4),
				),
			},
		},
		{
			id: 'close',
			chapter: 'close',
			scene: 'journey',
			title: { es: 'Una sola pasada', en: 'A single pass' },
			subtitles: closeStep.list,
			motion: {
				cues: seq(
					{ at: 0, do: 'camera', to: 'all', dur: 2000 },
					clear(0, 'rel-5', 'plate', 'bins', 'only-a-0', 'only-a-1', 'only-a-2', 'only-b-0', 'only-b-1', 'both-0'),
					enter(500, 'lane-c', 'cmd', 'in', 'out', ...flyIds, ...trackIds, ...moduleIds),
					move(500, 'ptr-k', 'a-k7', 100),
					enter(900, 'ptr-k'),
					flyIds.map((el, k): MotionCue => pulse(1800 + k * 300, el)),
					trackIds.map((el): MotionCue => ({ at: 2000, do: 'flow', el })),
					enter(closeStep.start(0) + 3000, 'count'),
					enter(closeStep.start(1), 'cost'),
					enter(closeStep.start(1) + 1500, 'space'),
					pulse(closeStep.start(1) + 3000, 'cost'),
				),
			},
		},
	],
};
