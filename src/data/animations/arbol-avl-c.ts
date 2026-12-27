import type { AnimationScript, MotionCue, Subtitle } from './types';

// "The tree that corrects itself": a short film (under two minutes) for the C lesson
// "Balanced trees (AVL)". It plays on a single persistent canvas (`data-scene="journey"`
// in `src/components/animaciones/arbol-avl-c.astro`): `rotar_izquierda` and `balancear`
// on the left, and on the right one tree that receives 10, 20, 30, 40, 50, 25.
// Every key owns a column (its in-order place), so a rotation only moves nodes up or
// down. Edges are pointers: they are erased before nodes slide and drawn afterwards.
// Light blue is the insertion flow, magenta a factor of 2 or -2, violet the node
// that rises to fix it.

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
	(cues.flat(6) as MotionCue[])
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);

/** Camera cue that frames one of the `shot-*` anchors exactly (they carry their own zoom). */
const shot = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'camera', to: [to], dur, pad: 0 });

const enter = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'enter' as const, el }));
const clear = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'exit' as const, el, dur: 300 }));
const pulse = (at: number, el: string): MotionCue => ({ at, do: 'pulse', el });

/** The bar slides to line `line` of the editor. */
const bar = (at: number, line: number): MotionCue => ({ at, do: 'move', el: 'hl', to: `ln-${line}`, dur: 300 });
/** The insertion flow visits nodes, one hop after the previous one ends. */
const walk = (at: number, ...nodes: [number, number][]): MotionCue[] =>
	nodes.map(([key, depth], i) => ({ at: at + i * 450, do: 'move' as const, el: 'fx', to: `p-${key}-${depth}`, dur: 400 }));
/** A node slides to another depth; its column never changes. */
const slide = (at: number, key: number, depth: number): MotionCue => ({ at, do: 'move', el: `n${key}`, to: `p-${key}-${depth}`, dur: 900 });
/** The pointer `parent -> child` appears, drawn between their current depths. */
const link = (at: number, parent: number, child: number, depth: number, childDepth = depth + 1): MotionCue => ({
	at,
	do: 'draw',
	el: `e-${parent}-${child}-${depth}-${childDepth}`,
	dur: 500,
});
/** Each edge is [parent, child, parent depth, child depth (parent depth + 1 if omitted)]. */
const unlink = (at: number, ...edges: [number, number, number, number?][]) =>
	clear(at, ...edges.map(([p, c, d, dc = d + 1]) => `e-${p}-${c}-${d}-${dc}`));

/** The stored height and the factor shown under a node, replaced when they change. */
const shown: Record<number, string> = {};
const label = (at: number, key: number, height: number, factor: number): MotionCue[] => {
	const next = `s-${key}-${height}-${factor < 0 ? `m${-factor}` : factor}`;
	const before = shown[key];
	if (before === next) return [pulse(at, `n${key}-box`)];
	shown[key] = next;
	return [...(before ? clear(at, before) : []), ...enter(at + (before ? 150 : 0), next)];
};
const hideLabel = (at: number, key: number): MotionCue[] => {
	const before = shown[key];
	delete shown[key];
	return before ? clear(at, before) : [];
};
/** A new node hangs from the tree: box, then its height 1 and factor 0. */
const born = (at: number, key: number): MotionCue[] => [...enter(at, `n${key}`), ...label(at + 300, key, 1, 0)];

const costStep = timed(
	say(
		'Insertar 10, 20, 30, 40 y 50 en orden deja el árbol común como una lista de altura 5.',
		'Inserting 10, 20, 30, 40 and 50 in order leaves a plain tree as a list of height 5.',
	),
	say(
		'Buscar el 50 recorre 5 nodos; en el balanceado, de altura 3, solo 3. El costo depende de la altura.',
		'Finding 50 visits 5 nodes; in the balanced one, of height 3, just 3. Cost depends on height.',
	),
);
const factorStep = timed(
	say(
		'Cada nodo guarda su altura. El factor es la altura izquierda menos la derecha.',
		'Each node stores its height. The factor is the left height minus the right height.',
	),
	say(
		'Llega el 20 y, al volver, se actualiza el 10: factor -1. Se permiten -1, 0 y 1.',
		'20 arrives and, on the way back, 10 is updated: factor -1. -1, 0 and 1 are allowed.',
	),
);
const thirdStep = timed(
	say(
		'Llega el 30. Al volver, el 20 queda en -1: está bien y se devuelve sin cambios.',
		'30 arrives. On the way back, 20 is at -1: that is fine, it is returned unchanged.',
	),
	say(
		'El 10 queda en -2: su lado derecho es dos niveles más alto. Hay que rotarlo a la izquierda.',
		'10 ends at -2: its right side is two levels taller. It has to be rotated left.',
	),
);
const rotationStep = timed(
	say(
		'El 20 sube y el 10 baja. Solo cambian punteros: ningún dato se copia.',
		'20 moves up and 10 moves down. Only pointers change: no data is copied.',
	),
	say(
		'Primero se actualiza la altura del que bajó, el 10, y después la del que subió, el 20.',
		'First the height of the one that went down, 10, is updated, then that of 20, which rose.',
	),
	say(
		'El orden se conserva: 10, 20 y 30 siguen de izquierda a derecha.',
		'The order is preserved: 10, 20 and 30 are still from left to right.',
	),
);
const climbStep = timed(
	say(
		'El 40 entra sin correcciones. Con el 50, se revisa cada nodo al volver, de abajo hacia arriba.',
		'40 needs no fix. With 50, every node is checked on the way back, from bottom to top.',
	),
	say(
		'El primer desbalanceado es el 30: se rota ahí y el 40 sube. El 20 ya queda bien.',
		'The first unbalanced one is 30: rotate there and 40 moves up. 20 is then fine.',
	),
);
const elbowStep = timed(
	say('El 25 baja por 20, 40 y 30, y queda a la izquierda del 30.', '25 goes down through 20, 40 and 30, and lands on the left of 30.'),
	say(
		'El 20 tiene factor -2, pero la rama creció a la izquierda del 40: es un codo.',
		'20 has factor -2, but the branch grew on the left of 40: it is an elbow.',
	),
);
const doubleStep = timed(
	say(
		'Primero se rota el hijo: el 40 a la derecha. El codo queda como una línea recta.',
		'First rotate the child: 40 to the right. The elbow becomes a straight line.',
	),
	say(
		'Después el nodo: el 20 a la izquierda. El 30 es la raíz y el 25 pasa a ser hijo del 20.',
		'Then the node: 20 to the left. 30 is the root and 25 becomes a child of 20.',
	),
);
const closeStep = timed(
	say(
		'Cada inserción necesita como máximo una corrección, simple o doble. Quedó de altura 3.',
		'Each insertion needs at most one fix, single or double. The final height is 3.',
	),
	say(
		'Buscar usa la misma función, pero ahora es siempre `O(log n)`: el árbol se mantiene bajo.',
		'Searching uses the same function, but now it is always `O(log n)`: the tree stays short.',
	),
);

const t0 = costStep.start(1);
const f1 = factorStep.start(1);
const t1 = thirdStep.start(1);
const r1 = rotationStep.start(1);
const r2 = rotationStep.start(2);
const c1 = climbStep.start(1);
const e1 = elbowStep.start(1);
const d1 = doubleStep.start(1);

export const script: AnimationScript = {
	chapters: [
		{ id: 'cost', label: { es: 'El problema', en: 'The problem' } },
		{ id: 'factor', label: { es: 'Altura y factor', en: 'Height and factor' } },
		{ id: 'rotation', label: { es: 'La rotación', en: 'The rotation' } },
		{ id: 'climb', label: { es: 'Al volver', en: 'On the way back' } },
		{ id: 'elbow', label: { es: 'El codo', en: 'The elbow' } },
		{ id: 'guarantee', label: { es: 'La garantía', en: 'The guarantee' } },
	],
	steps: [
		// ─── Scene 1. Shape decides cost ────────────────────────────────────
		{
			id: 'cost',
			chapter: 'cost',
			scene: 'journey',
			title: { es: 'La forma decide el costo', en: 'Shape decides the cost' },
			subtitles: costStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1200),
					[10, 20, 30, 40, 50].map((k, i) => enter(400 + i * 500, `plain-${k}`)),
					enter(3300, 'plain-label'),
					enter(t0, 'tall', 'tall-label'),
					enter(t0 + 800, 'probe'),
					[1, 2, 3, 4].map((i): MotionCue => ({ at: t0 + 1100 + i * 500, do: 'move', el: 'probe', to: `c-${i}`, dur: 450 })),
					enter(t0 + 3600, 'count-plain'),
					{ at: t0 + 4000, do: 'move', el: 'probe', to: 'b-20', dur: 100 },
					{ at: t0 + 4400, do: 'move', el: 'probe', to: 'b-40', dur: 450 },
					{ at: t0 + 4900, do: 'move', el: 'probe', to: 'b-50', dur: 450 },
					enter(t0 + 5500, 'count-tall'),
				),
			},
		},

		// ─── Scene 2. Height and balance factor ─────────────────────────────
		{
			id: 'factor',
			chapter: 'factor',
			scene: 'journey',
			title: { es: 'Altura y factor de balance', en: 'Height and balance factor' },
			subtitles: factorStep.list,
			motion: {
				cues: seq(
					clear(0, 'plain-10', 'plain-20', 'plain-30', 'plain-40', 'plain-50', 'plain-label', 'tall', 'tall-label', 'probe', 'count-plain', 'count-tall'),
					shot(100, 'shot-early', 1600),
					enter(300, 'ed', 'file', 'legend'),
					enter(900, 'ins-10'),
					born(1300, 10),
					enter(1700, 'root'),
					enter(2600, 'formula'),
					pulse(3500, 'n10-box'),
					clear(f1, 'ins-10', 'formula'),
					enter(f1 + 300, 'ins-20', 'fx'),
					walk(f1 + 600, [10, 0]),
					born(f1 + 1100, 20),
					link(f1 + 1400, 10, 20, 0),
					enter(f1 + 1900, 'hl'),
					bar(f1 + 1900, 11),
					label(f1 + 2300, 10, 2, -1),
					bar(f1 + 2600, 12),
					bar(f1 + 3000, 18),
					bar(f1 + 3400, 24),
					enter(f1 + 3800, 'allowed'),
				),
			},
		},
		{
			id: 'third',
			chapter: 'factor',
			scene: 'journey',
			title: { es: 'El tercer valor rompe el balance', en: 'The third value breaks the balance' },
			subtitles: thirdStep.list,
			motion: {
				cues: seq(
					clear(0, 'ins-20', 'allowed'),
					enter(300, 'ins-30'),
					walk(600, [10, 0], [20, 1]),
					born(1600, 30),
					link(1900, 20, 30, 1),
					walk(2600, [20, 1]),
					bar(2700, 11),
					label(3000, 20, 2, -1),
					bar(3500, 12),
					bar(3900, 18),
					bar(4300, 24),
					walk(t1, [10, 0]),
					bar(t1 + 100, 11),
					label(t1 + 500, 10, 3, -2),
					enter(t1 + 700, 'bad-10'),
					bar(t1 + 1100, 12),
					bar(t1 + 1800, 18),
					bar(t1 + 2600, 19),
					bar(t1 + 3400, 22),
					enter(t1 + 3600, 'case-line'),
				),
			},
		},

		// ─── Scene 3. The rotation ──────────────────────────────────────────
		{
			id: 'rotate',
			chapter: 'rotation',
			scene: 'journey',
			title: { es: 'Rotar a la izquierda', en: 'Rotating left' },
			subtitles: rotationStep.list,
			motion: {
				cues: seq(
					clear(0, 'ins-30', 'case-line', 'fx'),
					enter(200, 'ax', 'ax-10', 'ax-20', 'ax-30'),
					bar(300, 1),
					bar(800, 2),
					enter(900, 'up-20'),
					bar(1600, 3),
					unlink(1900, [10, 20, 0]),
					bar(2600, 4),
					// Pointers change, so the stored values of both are stale until recomputed.
					hideLabel(2900, 10),
					hideLabel(2900, 20),
					clear(2900, 'bad-10'),
					unlink(3000, [20, 30, 1]),
					slide(3400, 20, 0),
					slide(3400, 10, 1),
					slide(3400, 30, 1),
					{ at: 3400, do: 'move', el: 'root', to: 'r-20', dur: 900 },
					link(4400, 20, 10, 0),
					link(4600, 20, 30, 0),
					bar(r1, 5),
					label(r1 + 500, 10, 1, 0),
					bar(r1 + 2600, 6),
					label(r1 + 3100, 20, 2, 0),
					bar(r2, 7),
					enter(r2 + 500, 'kept'),
					pulse(r2 + 900, 'ax-10'),
					pulse(r2 + 1500, 'ax-20'),
					pulse(r2 + 2100, 'ax-30'),
				),
			},
		},

		// ─── Scene 4. Going back up ─────────────────────────────────────────
		{
			id: 'climb',
			chapter: 'climb',
			scene: 'journey',
			title: { es: 'El 40 y el 50', en: 'Inserting 40 and 50' },
			subtitles: climbStep.list,
			motion: {
				cues: seq(
					clear(0, 'kept', 'up-20', 'ax', 'ax-10', 'ax-20', 'ax-30'),
					shot(0, 'shot-all', 1500),
					enter(200, 'ins-40', 'fx'),
					walk(400, [20, 0], [30, 1]),
					born(1400, 40),
					link(1700, 30, 40, 1),
					walk(2100, [30, 1]),
					bar(2100, 11),
					label(2400, 30, 2, -1),
					bar(2500, 24),
					walk(2900, [20, 0]),
					label(3200, 20, 3, -1),
					clear(3600, 'ins-40'),
					enter(3900, 'ins-50'),
					walk(4100, [20, 0], [30, 1], [40, 2]),
					born(5400, 50),
					link(5650, 40, 50, 2),
					walk(5850, [40, 2]),
					bar(5850, 11),
					label(6050, 40, 2, -1),
					bar(6200, 24),
					walk(c1, [30, 1]),
					bar(c1, 11),
					label(c1 + 300, 30, 3, -2),
					enter(c1 + 500, 'bad-30'),
					bar(c1 + 700, 18),
					bar(c1 + 1100, 22),
					enter(c1 + 1200, 'up-40'),
					bar(c1 + 1600, 3),
					unlink(c1 + 1900, [30, 40, 1]),
					bar(c1 + 2200, 4),
					hideLabel(c1 + 2400, 30),
					hideLabel(c1 + 2400, 40),
					clear(c1 + 2400, 'bad-30', 'fx'),
					unlink(c1 + 2400, [20, 30, 0], [40, 50, 2]),
					slide(c1 + 2900, 40, 1),
					slide(c1 + 2900, 30, 2),
					slide(c1 + 2900, 50, 2),
					link(c1 + 3900, 40, 30, 1),
					link(c1 + 3900, 40, 50, 1),
					bar(c1 + 4000, 5),
					label(c1 + 4300, 30, 1, 0),
					label(c1 + 4300, 50, 1, 0),
					bar(c1 + 4700, 6),
					label(c1 + 5000, 40, 2, 0),
					bar(c1 + 5300, 7),
					link(c1 + 5600, 20, 40, 0),
					bar(c1 + 6000, 24),
					label(c1 + 6200, 20, 3, -1),
				),
			},
		},

		// ─── Scene 5. The elbow ─────────────────────────────────────────────
		{
			id: 'elbow',
			chapter: 'elbow',
			scene: 'journey',
			title: { es: 'El 25 forma un codo', en: '25 makes an elbow' },
			subtitles: elbowStep.list,
			motion: {
				cues: seq(
					clear(0, 'ins-50', 'up-40'),
					enter(200, 'ins-25', 'fx'),
					walk(400, [20, 0], [40, 1], [30, 2]),
					born(1900, 25),
					link(2200, 30, 25, 2),
					walk(2800, [30, 2]),
					bar(2800, 11),
					label(3100, 30, 2, 1),
					bar(3300, 24),
					walk(3600, [40, 1]),
					label(3900, 40, 3, 1),
					walk(e1, [20, 0]),
					bar(e1 + 100, 11),
					label(e1 + 400, 20, 4, -2),
					enter(e1 + 600, 'bad-20'),
					bar(e1 + 1100, 18),
					bar(e1 + 2000, 19),
					enter(e1 + 2400, 'elbow'),
					pulse(e1 + 3000, 'n40-box'),
					pulse(e1 + 3600, 'n30-box'),
				),
			},
		},
		{
			id: 'double',
			chapter: 'elbow',
			scene: 'journey',
			title: { es: 'Rotación doble', en: 'Double rotation' },
			subtitles: doubleStep.list,
			motion: {
				cues: seq(
					clear(0, 'elbow', 'ins-25', 'fx'),
					bar(200, 20),
					enter(300, 'mirror', 'up-30'),
					// rotar_derecha(40): 40->izquierdo = 30->derecho (empty), 30->derecho = 40.
					unlink(900, [40, 30, 1]),
					hideLabel(1200, 30),
					hideLabel(1200, 40),
					unlink(1200, [20, 40, 0], [40, 50, 1], [30, 25, 2]),
					slide(1600, 30, 1),
					slide(1600, 25, 2),
					slide(1600, 40, 2),
					slide(1600, 50, 3),
					link(2600, 30, 25, 1),
					link(2600, 30, 40, 1),
					link(2800, 40, 50, 2),
					label(3300, 40, 2, -1),
					label(3300, 50, 1, 0),
					label(3900, 30, 3, -1),
					label(3900, 25, 1, 0),
					link(4500, 20, 30, 0),
					clear(d1 - 400, 'mirror', 'up-30'),
					bar(d1, 22),
					enter(d1 + 200, 'up-30'),
					bar(d1 + 700, 3),
					unlink(d1 + 1100, [20, 30, 0]),
					link(d1 + 1500, 20, 25, 0, 2),
					bar(d1 + 2100, 4),
					hideLabel(d1 + 2300, 20),
					hideLabel(d1 + 2300, 30),
					clear(d1 + 2300, 'bad-20'),
					unlink(d1 + 2400, [20, 25, 0, 2], [20, 10, 0], [30, 25, 1], [30, 40, 1], [40, 50, 2]),
					slide(d1 + 2900, 30, 0),
					slide(d1 + 2900, 20, 1),
					slide(d1 + 2900, 10, 2),
					slide(d1 + 2900, 25, 2),
					slide(d1 + 2900, 40, 1),
					slide(d1 + 2900, 50, 2),
					{ at: d1 + 2900, do: 'move', el: 'root', to: 'r-30', dur: 900 },
					link(d1 + 3900, 30, 20, 0),
					link(d1 + 3900, 30, 40, 0),
					link(d1 + 3900, 20, 10, 1),
					link(d1 + 3900, 20, 25, 1),
					link(d1 + 3900, 40, 50, 1),
					bar(d1 + 4100, 5),
					label(d1 + 4400, 20, 2, 0),
					label(d1 + 4400, 10, 1, 0),
					label(d1 + 4400, 25, 1, 0),
					bar(d1 + 4900, 6),
					label(d1 + 5100, 30, 3, 0),
					label(d1 + 5100, 40, 2, -1),
					label(d1 + 5100, 50, 1, 0),
					bar(d1 + 5500, 7),
				),
			},
		},

		// ─── Scene 6. The guarantee ─────────────────────────────────────────
		{
			id: 'close',
			chapter: 'guarantee',
			scene: 'journey',
			title: { es: 'El árbol se mantiene bajo', en: 'The tree stays short' },
			subtitles: closeStep.list,
			motion: {
				cues: seq(
					{ at: 0, do: 'camera', to: 'all', dur: 1800 },
					clear(0, 'up-30', 'hl'),
					enter(400, 'ax', 'ax-10', 'ax-20', 'ax-25', 'ax-30', 'ax-40', 'ax-50'),
					enter(900, 'one'),
					['out-0', 'out-1', 'out-2', 'out-3', 'out-4', 'out-5', 'out-6'].map((el, i): MotionCue => ({ at: 1400 + i * 350, do: 'type', el, dur: 320 })),
					enter(closeStep.start(1), 'log', 'fx'),
					walk(closeStep.start(1) + 500, [30, 0], [20, 1], [25, 2]),
					pulse(closeStep.start(1) + 2200, 'n25-box'),
					['e-30-20-0-1', 'e-30-40-0-1', 'e-20-10-1-2', 'e-20-25-1-2', 'e-40-50-1-2'].map((el): MotionCue => ({ at: closeStep.start(1) + 2600, do: 'flow', el })),
				),
			},
		},
	],
};
