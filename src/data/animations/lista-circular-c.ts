import type { AnimationScript, MotionCue, Subtitle } from './types';

// "The ring that never ends": a short film (under two minutes) for the C lesson
// "Circular and doubly linked lists". It plays on a single persistent canvas
// (`data-scene="journey"` in `src/components/animaciones/lista-circular-c.astro`):
// the lesson's code on the left, and on the right five nodes on a ring. Every arrow
// on the canvas is a pointer of the program at that moment. Light blue is the `next`
// link and the walk, violet the marker of the last node, magenta the node that leaves.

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
const draw = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'draw' as const, el, dur: 700 }));
const pulse = (at: number, el: string): MotionCue => ({ at, do: 'pulse', el });
const type = (at: number, el: string, dur = 600): MotionCue => ({ at, do: 'type', el, dur });
const move = (at: number, el: string, to: string, dur = 600): MotionCue => ({ at, do: 'move', el, to, dur });
/** The bar slides to editor row `row`. */
const bar = (at: number, row: number): MotionCue => move(at, 'hl', `ln-${row}`, 350);

/**
 * One turn of the final loop: the condition holds, `ultimo` moves one node (`to`),
 * and `quitar_primero` takes `gone` out: `relink` is the arrow that now leaves the
 * last node, `old` the one it replaces and `tail` the arrow of the freed node.
 */
const removal = (t: number, o: { to: number; gone: number; old: string; relink: string; tail: string; out: number; pace: number }): Cues[] => {
	const p = o.pace;
	return [
		bar(t, 14),
		bar(t + p, 16),
		move(t + p + 300, 'last', `a-u${o.to}`, 600),
		bar(t + p * 2 + 300, 18),
		bar(t + p * 3 + 300, 3),
		move(t + p * 3 + 300, 'first', `a-p${o.gone}`, 100),
		enter(t + p * 3 + 500, 'first'),
		pulse(t + p * 3 + 1100, `n-${o.gone}`),
		bar(t + p * 4 + 500, 8),
		clear(t + p * 4 + 800, o.old),
		draw(t + p * 4 + 800, o.relink),
		bar(t + p * 5 + 900, 10),
		clear(t + p * 5 + 1200, `n-${o.gone}`, o.tail, 'first'),
		enter(t + p * 5 + 1300, `g-${o.gone}`),
		bar(t + p * 6 + 1300, 18),
		type(t + p * 6 + 1500, `out-${o.out}`, 500),
	];
};

const hookStep = timed(
	say(
		'En una lista lineal el último nodo apunta a `NULL`. Aquí, en cambio, apunta al primero.',
		'In a linear list the last node points to `NULL`. Here it points to the first one instead.',
	),
	say(
		'Con un solo puntero al último tienes los dos extremos: el primero está un paso adelante.',
		'With a single pointer to the last you have both ends: the first is one step ahead.',
	),
);
const walkStep = timed(
	say(
		'Recorrer con `while (actual != NULL)` nunca termina: en el anillo ningún enlace es `NULL`.',
		'A `while (current != NULL)` walk never ends: in the ring no link is `NULL`.',
	),
	say(
		'Con `do-while` das el primer paso, preguntas después y paras al volver al inicio.',
		'With `do-while` you take the first step, ask afterwards and stop when back at the start.',
	),
);
const firstStep = timed(
	say(
		'Para contar de a 2, `ultimo` avanza un nodo: el anillo gira y ningún dato se mueve.',
		'To count by 2, `last` moves one node: the ring turns and no data moves.',
	),
	say('Ahora el primero es el 2: `ultimo` enlaza con el siguiente de `primero`.', 'Now the first one is 2: `last` links to the node that follows `first`.'),
	[9400, say('El nodo 2 se libera. Nadie lo apunta y la ronda sigue cerrada.', 'Node 2 is freed. Nothing points to it and the ring stays closed.')],
);
const fourStep = timed(
	say('Se repite igual: un giro, un enlace nuevo y un `free`. Ahora sale el 4.', 'The same again: one turn, one new link and one `free`. Now 4 leaves.'),
	say('Como no hay final, contar desde cualquier nodo nunca requiere un caso aparte.', 'There is no end, so counting from any node never needs a special case.'),
);
const moreStep = timed(
	say('Desde el 5 se cuenta 5, 1: sale el 1. Quedan dos nodos, enlazados entre sí.', 'From 5 you count 5, 1: 1 leaves. Two nodes remain, linked to each other.'),
	[8800, say('Se cuenta 3, 5: sale el 5. El 3 queda apuntándose a sí mismo.', 'You count 3, 5: 5 leaves. Node 3 is left pointing to itself.')],
);
const oneStep = timed(
	say(
		'Un solo nodo se apunta a sí mismo: la condición del ciclo es falsa y queda el 3.',
		'A single node points to itself: the loop condition is false and 3 remains.',
	),
	[
		6200,
		say(
			'Al quitar el único nodo no hay a quién enlazar: `ultimo` pasa a valer `NULL`.',
			'Removing the only node leaves nothing to link: `last` becomes `NULL`.',
		),
	],
);
const linkStep = timed(
	say(
		'Una lista doble con centinela: todo nodo tiene siempre un anterior y un siguiente.',
		'A doubly linked list with a sentinel: every node always has a previous and a next one.',
	),
	say('Insertar el 20 es ponerlo entre dos vecinos: cuatro asignaciones y ningún `if`.', 'Inserting 20 is placing it between two neighbors: four assignments and no `if`.'),
);
const unlinkStep = timed(
	say('Quitar el 10 es unir a sus vecinos: dos asignaciones, sin buscar nada.', 'Removing 10 is joining its neighbors: two assignments, no searching.'),
	say(
		'Sin casos especiales: insertar o quitar junto a un nodo conocido cuesta `O(1)`.',
		'No special cases: inserting or removing next to a known node costs `O(1)`.',
	),
);

const nodes = [1, 2, 3, 4, 5].map((i) => `n-${i}`);
const values = [1, 2, 3, 4, 5].map((i) => `v-${i}`);

export const script: AnimationScript = {
	chapters: [
		{ id: 'ring', label: { es: 'La ronda', en: 'The ring' } },
		{ id: 'walk', label: { es: 'Recorrerla', en: 'Walking it' } },
		{ id: 'first', label: { es: 'Sale el 2', en: '2 leaves' } },
		{ id: 'rest', label: { es: 'Las demás salidas', en: 'The other removals' } },
		{ id: 'one', label: { es: 'Queda uno', en: 'One remains' } },
		{ id: 'double', label: { es: 'Doble con centinela', en: 'Doubly with sentinel' } },
	],
	steps: [
		// ─── Scene 1. The hook ──────────────────────────────────────────────
		{
			id: 'hook',
			chapter: 'ring',
			scene: 'journey',
			title: { es: 'El último apunta al primero', en: 'The last points to the first' },
			subtitles: hookStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-ring', 1800),
					nodes.map((el, i): MotionCue => ({ at: 200 + i * 180, do: 'enter', el, dur: 350 })),
					values.map((el, i): MotionCue => ({ at: 250 + i * 180, do: 'enter', el, dur: 350 })),
					['l-12', 'l-23', 'l-34', 'l-45'].map((el, i) => draw(1300 + i * 300, el)),
					enter(2900, 'null'),
					draw(2900, 'l-5n'),
					pulse(3900, 'null'),
					clear(4800, 'l-5n', 'null'),
					draw(5200, 'l-51'),
					enter(hookStep.start(1), 'last'),
					pulse(hookStep.start(1) + 900, 'last'),
					enter(hookStep.start(1) + 1800, 'first'),
					pulse(hookStep.start(1) + 2800, 'first'),
				),
			},
		},

		// ─── Scene 2. Walking a ring ────────────────────────────────────────
		{
			id: 'walk',
			chapter: 'walk',
			scene: 'journey',
			title: { es: '¿Cuándo termina el recorrido?', en: 'When does the walk end?' },
			subtitles: walkStep.list,
			motion: {
				cues: seq(
					clear(0, 'first'),
					move(0, 'fx', 'a-n1', 100),
					enter(400, 'fx', 'code-while'),
					[2, 3, 4, 5, 1, 2, 3].map((n, i) => move(700 + i * 700, 'fx', `a-n${n}`, 650)),
					enter(5200, 'never'),
					clear(walkStep.start(1), 'code-while', 'never', 'fx'),
					move(walkStep.start(1) + 400, 'fx', 'a-n1', 100),
					enter(walkStep.start(1) + 600, 'fx', 'start', 'code-do'),
					[2, 3, 4, 5, 1].map((n, i) => move(walkStep.start(1) + 1100 + i * 700, 'fx', `a-n${n}`, 650)),
					pulse(walkStep.start(1) + 4700, 'start'),
				),
			},
		},

		// ─── Scene 3. The first removal ─────────────────────────────────────
		{
			id: 'first',
			chapter: 'first',
			scene: 'journey',
			title: { es: 'Gira la ronda y sale el 2', en: 'The ring turns and 2 leaves' },
			subtitles: firstStep.list,
			motion: {
				cues: seq(
					clear(0, 'fx', 'start', 'code-do'),
					enter(200, 'ed', 'file', 'cmd'),
					enter(600, 'hl'),
					bar(700, 14),
					bar(1600, 15),
					bar(2400, 16),
					move(2900, 'last', 'a-u1', 900),
					enter(3900, 'no-data'),
					pulse(4600, 'v-1'),
					clear(firstStep.start(1) - 300, 'no-data'),
					bar(firstStep.start(1), 18),
					bar(firstStep.start(1) + 600, 3),
					move(firstStep.start(1) + 600, 'first', 'a-p2', 100),
					enter(firstStep.start(1) + 900, 'first'),
					bar(firstStep.start(1) + 1700, 4),
					bar(firstStep.start(1) + 2300, 5),
					enter(firstStep.start(1) + 2500, 'not-only'),
					bar(firstStep.start(1) + 3500, 8),
					clear(firstStep.start(1) + 3900, 'l-12'),
					draw(firstStep.start(1) + 3900, 'l-13'),
					bar(firstStep.start(2), 10),
					clear(firstStep.start(2) + 500, 'n-2', 'v-2', 'l-23', 'first', 'not-only'),
					enter(firstStep.start(2) + 700, 'g-2'),
					bar(firstStep.start(2) + 1700, 11),
					bar(firstStep.start(2) + 2500, 18),
					type(firstStep.start(2) + 2800, 'out-1'),
				),
			},
		},

		// ─── Scene 4. The remaining removals ────────────────────────────────
		{
			id: 'four',
			chapter: 'rest',
			scene: 'journey',
			title: { es: 'Sale el 4', en: '4 leaves' },
			subtitles: fourStep.list,
			motion: {
				cues: seq(
					removal(200, { to: 3, gone: 4, old: 'l-34', relink: 'l-35', tail: 'l-45', out: 2, pace: 900 }),
					clear(200 + 900 * 5 + 1200, 'v-4'),
					pulse(fourStep.start(1) + 2200, 'last'),
				),
			},
		},
		{
			id: 'more',
			chapter: 'rest',
			scene: 'journey',
			title: { es: 'Salen el 1 y el 5', en: '1 and 5 leave' },
			subtitles: moreStep.list,
			motion: {
				cues: seq(
					removal(200, { to: 5, gone: 1, old: 'l-51', relink: 'l-53', tail: 'l-13', out: 3, pace: 800 }),
					clear(200 + 800 * 5 + 1200, 'v-1'),
					removal(moreStep.start(1), { to: 3, gone: 5, old: 'l-35', relink: 'l-33', tail: 'l-53', out: 4, pace: 800 }),
					clear(moreStep.start(1) + 800 * 5 + 1200, 'v-5'),
				),
			},
		},

		// ─── Scene 5. One node left ─────────────────────────────────────────
		{
			id: 'one',
			chapter: 'one',
			scene: 'journey',
			title: { es: 'Queda un solo nodo', en: 'A single node remains' },
			subtitles: oneStep.list,
			motion: {
				cues: seq(
					pulse(200, 'l-33'),
					bar(400, 14),
					enter(1100, 'false'),
					bar(2600, 20),
					bar(oneStep.start(1), 3),
					move(oneStep.start(1), 'first', 'a-p3', 100),
					enter(oneStep.start(1) + 300, 'first'),
					clear(oneStep.start(1) + 500, 'false'),
					bar(oneStep.start(1) + 900, 5),
					enter(oneStep.start(1) + 1200, 'only'),
					bar(oneStep.start(1) + 2000, 6),
					clear(oneStep.start(1) + 2400, 'last'),
					enter(oneStep.start(1) + 2600, 'last-null'),
					bar(oneStep.start(1) + 3400, 10),
					clear(oneStep.start(1) + 3700, 'n-3', 'v-3', 'l-33', 'first', 'only'),
					enter(oneStep.start(1) + 3900, 'g-3'),
					bar(oneStep.start(1) + 4600, 20),
					type(oneStep.start(1) + 4800, 'out-5'),
				),
			},
		},

		// ─── Scene 6. Doubly linked list with a sentinel ────────────────────
		{
			id: 'link',
			chapter: 'double',
			scene: 'journey',
			title: { es: 'Insertar sin casos especiales', en: 'Inserting with no special cases' },
			subtitles: linkStep.list,
			motion: {
				cues: seq(
					clear(0, 'g-1', 'g-2', 'g-3', 'g-4', 'g-5', 'last-null', 'hl', 'ed', 'file', 'cmd', 'out-1', 'out-2', 'out-3', 'out-4', 'out-5'),
					enter(500, 'ed2', 'file2'),
					enter(700, 'd-s', 'd-a', 'd-c'),
					draw(1300, 'nx-sa', 'nx-ac', 'nx-cs'),
					draw(2400, 'pv-as', 'pv-ca', 'pv-sc'),
					enter(3300, 'legend'),
					enter(linkStep.start(1), 'd-b'),
					enter(linkStep.start(1) + 300, 'hl'),
					bar(linkStep.start(1) + 300, 3),
					draw(linkStep.start(1) + 600, 'pv-ba'),
					bar(linkStep.start(1) + 1500, 4),
					draw(linkStep.start(1) + 1800, 'nx-bc'),
					bar(linkStep.start(1) + 2800, 5),
					clear(linkStep.start(1) + 3100, 'pv-ca'),
					draw(linkStep.start(1) + 3100, 'pv-cb'),
					bar(linkStep.start(1) + 4100, 6),
					clear(linkStep.start(1) + 4400, 'nx-ac'),
					draw(linkStep.start(1) + 4400, 'nx-ab'),
				),
			},
		},
		{
			id: 'unlink',
			chapter: 'double',
			scene: 'journey',
			title: { es: 'Quitar en tiempo constante', en: 'Removing in constant time' },
			subtitles: unlinkStep.list,
			motion: {
				cues: seq(
					pulse(200, 'd-a'),
					bar(600, 11),
					clear(1100, 'nx-sa'),
					draw(1100, 'nx-sb'),
					bar(2400, 12),
					clear(2900, 'pv-ba'),
					draw(2900, 'pv-bs'),
					enter(3800, 'loose'),
					clear(unlinkStep.start(1), 'hl'),
					shot(unlinkStep.start(1), 'shot-all', 2200),
					enter(unlinkStep.start(1) + 1200, 'sum-ring'),
					enter(unlinkStep.start(1) + 2400, 'sum-double'),
				),
			},
		},
	],
};
