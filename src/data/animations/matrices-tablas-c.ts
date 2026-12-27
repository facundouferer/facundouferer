import type { AnimationScript, MotionCue, Subtitle } from './types';

// "From a list to a table": a short film (under two minutes) for the C lesson
// "Matrices and statistical tables". It plays on a single persistent canvas
// (`data-scene="journey"` in `src/components/animaciones/matrices-tablas-c.astro`):
// the lesson's two-way table fragment on the left, and on the right the twelve
// enrolments as cards, an isometric 3x3 grid of counters, the totals and the
// invalid tray. Light blue is the flow, violet the validation, magenta the problem.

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
	(cues.flat(8) as MotionCue[])
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);

/** Camera cue that frames one of the `shot-*` anchors exactly (they carry their own zoom). */
const shot = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'camera', to: [to], dur, pad: 0 });

const enter = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'enter' as const, el }));
const clear = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'exit' as const, el, dur: 300 }));
const pulse = (at: number, el: string): MotionCue => ({ at, do: 'pulse', el });
const swap = (at: number, from: string, to: string): MotionCue[] => [
	{ at, do: 'exit', el: from, dur: 200 },
	{ at: at + 100, do: 'enter', el: to, dur: 300 },
];
const move = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'move', el: 'fx', to, dur });

/** Editor lines that have a module in the world, labelled with the same number. */
const modules = [8, 9, 11, 22, 24];

/** Runs editor line `line`: the bar slides to it and its module, if any, answers. */
const run = (at: number, line: number, dur = 300): Cues[] => [
	{ at, do: 'move', el: 'hl', to: `ln-${line}`, dur },
	modules.includes(line) ? [pulse(at + dur, `m-${line}`)] : [],
];

/** The lesson's data, in order: `[major, shift]`. The last major, 7, is invalid. */
const data: [number, number][] = [
	[0, 2], [1, 0], [0, 2], [2, 1], [1, 2], [0, 0], [1, 0], [1, 2], [2, 1], [0, 2], [1, 1], [7, 0],
];
/** Value of the cell of datum `i` before it is counted. */
const before = (i: number) => data.slice(0, i).filter(([f, c]) => f === data[i][0] && c === data[i][1]).length;
const count = (i: number): MotionCue[] => {
	const [f, c] = data[i];
	return [...swap(0, `v${f}${c}-${before(i)}`, `v${f}${c}-${before(i) + 1}`)];
};
const shiftCues = (cues: MotionCue[], by: number): MotionCue[] => cues.map((cue) => ({ ...cue, at: cue.at + by }));

/** One valid datum at reading pace: card, gate, cell. */
const slow = (t: number, i: number): Cues[] => {
	const [f, c] = data[i];
	return [
		move(t, `a-k${i}`, 300),
		enter(t, `sel-${i}`),
		run(t, 6),
		run(t + 350, 7),
		run(t + 700, 8),
		move(t + 700, 'a-gate', 450),
		run(t + 1250, 9),
		move(t + 1250, `a-g${f}${c}`, 500),
		shiftCues(count(i), t + 1800),
		clear(t + 1900, `sel-${i}`),
		enter(t + 1900, `used-${i}`),
	];
};

/** The same pass, faster: the bar only visits the condition and the count. */
const fast = (t: number, i: number): Cues[] => {
	const [f, c] = data[i];
	return [
		move(t, `a-k${i}`, 200),
		enter(t, `sel-${i}`),
		run(t, 8, 250),
		move(t + 250, 'a-gate', 300),
		run(t + 600, 9, 250),
		move(t + 600, `a-g${f}${c}`, 350),
		shiftCues(count(i), t + 950),
		clear(t + 1050, `sel-${i}`),
		enter(t + 1050, `used-${i}`),
	];
};

const cells = [0, 1, 2].flatMap((f) => [0, 1, 2].map((c) => `${f}${c}`));

const criteria = timed(
	say(
		'Cada inscripción tiene dos criterios: carrera y turno. La respuesta es una tabla.',
		'Each enrolment has two criteria: major and shift. The answer is a table.',
	),
	say('Una fila por carrera y una columna por turno. Los contadores empiezan en 0.', 'One row per major and one column per shift. The counters start at 0.'),
);
const first = timed(
	say(
		'El primer dato es carrera 0 y turno 2: esos valores son los índices, `f` y `c`.',
		'The first datum is major 0, shift 2: those values are the indexes, `f` and `c`.',
	),
	say(
		'Suma 1 en `tabla[0][2]` sin ninguna cadena de `if`: el dato dice dónde contarse.',
		'It adds 1 to `table[0][2]` with no chain of `if`s: the datum says where to count it.',
	),
);
const several = timed(
	say('Con cada inscripción pasa lo mismo: crece solo el contador de su celda.', 'Every enrolment works the same way: only the counter of its own cell grows.'),
	say('No hace falta un `if` por combinación: hay uno solo, el que valida.', 'No need for one `if` per combination: there is a single one, and it validates.'),
);
const rest = timed(
	say('El ciclo sigue igual: cada dato se lee, se suma en su lugar y no se vuelve a mirar.', 'The loop goes on: each datum is read, added in its place and never looked at again.'),
	say('Ya se contaron 11 inscripciones. Falta la última.', 'Eleven enrolments have been counted. One is left.'),
);
const invalid = timed(
	say('La última dice carrera 7. Sin validar, escribiría fuera del arreglo.', 'The last one says major 7. Without validation, it would write outside the array.'),
	say(
		'La condición la detiene antes de usarla como índice y la cuenta entre las inválidas.',
		'The condition stops it before it is used as an index and counts it as invalid.',
	),
);
const rows = timed(
	say(
		'Segunda etapa: ya no importan los datos, solo la tabla. Se fija la fila y avanza `c`.',
		'Second stage: the data no longer matter, only the table. Fix the row, advance `c`.',
	),
	say('Así salen los totales de cada fila: 4, 5 y 2.', 'That gives the total of each row: 4, 5 and 2.'),
);
const columns = timed(
	say(
		'Si se fija la columna y avanza la fila, salen los totales de columna: 3, 3 y 5.',
		'Fixing the column and advancing the row gives the column totals: 3, 3 and 5.',
	),
	say('El programa no los imprime, pero sirven de control: filas y columnas suman 11.', 'The program does not print them, but they check: rows and columns both add to 11.'),
);
const close = timed(
	say('El porcentaje de noche se calcula sobre el total de la fila: 75.0, 40.0 y 0.0.', 'The night percentage is taken over the row total: 75.0, 40.0 and 0.0.'),
	say('Preguntar `total > 0` evita dividir por cero si una carrera no tiene inscripciones.', 'Asking `total > 0` avoids dividing by zero when a major has no enrolments.'),
	say(
		'Primero se construye la tabla y luego se le hacen preguntas: cada dato, una sola vez.',
		'First build the table, then ask it questions: each datum is handled just once.',
	),
);

export const script: AnimationScript = {
	chapters: [
		{ id: 'criteria', label: { es: 'Dos criterios', en: 'Two criteria' } },
		{ id: 'index', label: { es: 'El dato es el índice', en: 'The datum is the index' } },
		{ id: 'fill', label: { es: 'Llenar la tabla', en: 'Filling the table' } },
		{ id: 'validate', label: { es: 'Validar', en: 'Validating' } },
		{ id: 'totals', label: { es: 'Totales', en: 'Totals' } },
		{ id: 'questions', label: { es: 'Preguntas', en: 'Questions' } },
	],
	steps: [
		// ─── Scene 1. Two criteria ──────────────────────────────────────────
		{
			id: 'two-criteria',
			chapter: 'criteria',
			scene: 'journey',
			title: { es: 'Una lista y una tabla vacía', en: 'A list and an empty table' },
			subtitles: criteria.list,
			motion: {
				cues: seq(
					shot(0, 'shot-top', 1800),
					enter(200, 'list-name'),
					data.map((_, i): MotionCue => ({ at: 400 + i * 150, do: 'enter', el: `card-${i}`, dur: 350 })),
					shot(criteria.start(1), 'shot-all', 1800),
					cells.map((id, i): MotionCue => ({ at: criteria.start(1) + i * 100, do: 'enter', el: `cell-${id}`, dur: 350 })),
					enter(criteria.start(1) + 600, 'row-0', 'row-1', 'row-2'),
					enter(criteria.start(1) + 1200, 'col-0', 'col-1', 'col-2'),
					enter(criteria.start(1) + 2000, 'hl'),
					run(criteria.start(1) + 2200, 1),
					enter(criteria.start(1) + 2600, ...cells.map((id) => `v${id}-0`)),
					run(criteria.start(1) + 3600, 2),
					enter(criteria.start(1) + 4000, 'm-11', 'tray', 'inv-0'),
				),
			},
		},

		// ─── Scene 2. The datum is the index ────────────────────────────────
		{
			id: 'index',
			chapter: 'index',
			scene: 'journey',
			title: { es: 'El dato elige su celda', en: 'The datum picks its cell' },
			subtitles: first.list,
			motion: {
				cues: seq(
					shot(0, 'shot-top', 1600),
					enter(200, 'm-8', 'm-9'),
					enter(600, 'fx', 'sel-0'),
					pulse(1200, 'card-0'),
					run(1400, 5),
					run(2600, 6),
					enter(2900, 'idx-f'),
					run(4000, 7),
					enter(4300, 'idx-c'),
					run(first.start(1), 8),
					move(first.start(1), 'a-gate', 700),
					run(first.start(1) + 1500, 9),
					move(first.start(1) + 1500, 'a-g02', 800),
					enter(first.start(1) + 2300, 'write'),
					shiftCues(count(0), first.start(1) + 2500),
					clear(first.start(1) + 2800, 'sel-0'),
					enter(first.start(1) + 2800, 'used-0'),
					pulse(first.start(1) + 3400, 'cell-02'),
				),
			},
		},

		// ─── Scene 3. Filling the table ─────────────────────────────────────
		{
			id: 'several',
			chapter: 'fill',
			scene: 'journey',
			title: { es: 'Cada par, a su celda', en: 'Each pair to its cell' },
			subtitles: several.list,
			motion: {
				cues: seq(
					clear(0, 'idx-f', 'idx-c', 'write'),
					shot(0, 'shot-all', 1600),
					[1, 2, 3, 4].map((i) => slow(600 + (i - 1) * 2500, i)),
				),
			},
		},
		{
			id: 'rest',
			chapter: 'fill',
			scene: 'journey',
			title: { es: 'El resto, más rápido', en: 'The rest, faster' },
			subtitles: rest.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1200),
					[5, 6, 7, 8, 9, 10].map((i) => fast(500 + (i - 5) * 1200, i)),
					pulse(rest.start(1) + 600, 'card-11'),
					enter(rest.start(1) + 600, 'sel-11'),
				),
			},
		},

		// ─── Scene 4. Validation ────────────────────────────────────────────
		{
			id: 'invalid',
			chapter: 'validate',
			scene: 'journey',
			title: { es: 'Una carrera que no existe', en: 'A major that does not exist' },
			subtitles: invalid.list,
			motion: {
				cues: seq(
					shot(0, 'shot-low', 1800),
					move(200, 'a-k11', 300),
					run(400, 6),
					run(1000, 7),
					enter(2200, 'ghost'),
					pulse(3200, 'ghost'),
					run(invalid.start(1), 8),
					move(invalid.start(1), 'a-gate', 700),
					enter(invalid.start(1) + 800, 'deny'),
					clear(invalid.start(1) + 800, 'ghost'),
					run(invalid.start(1) + 1700, 10),
					run(invalid.start(1) + 2300, 11),
					move(invalid.start(1) + 2300, 'a-tray', 900),
					swap(invalid.start(1) + 3300, 'inv-0', 'inv-1'),
					clear(invalid.start(1) + 3400, 'sel-11'),
					enter(invalid.start(1) + 3400, 'bad-11'),
				),
			},
		},

		// ─── Scene 5. Second stage: totals ──────────────────────────────────
		{
			id: 'rows',
			chapter: 'totals',
			scene: 'journey',
			title: { es: 'Fila fija, avanza la columna', en: 'Fixed row, advancing column' },
			subtitles: rows.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1800),
					clear(0, 'deny', 'fx'),
					run(300, 16),
					enter(700, 'out-0', 'm-22', 'sum-name-row'),
					[0, 1, 2].map((f): Cues[] => {
						const t = 1500 + f * 2600;
						return [
							run(t, 17),
							run(t + 350, 18),
							run(t + 700, 20),
							[0, 1, 2].map((c): Cues[] => [run(t + 1050 + c * 350, 22), pulse(t + 1050 + c * 350, `cell-${f}${c}`)]),
							run(t + 2100, 25),
							enter(t + 2100, `rt-${f}`, `out-${f + 1}`),
						];
					}),
					run(9600, 27),
					enter(9900, 'out-4'),
					[0, 1, 2].map((f) => pulse(rows.start(1) + 600 + f * 400, `rt-${f}`)),
				),
			},
		},
		{
			id: 'columns',
			chapter: 'totals',
			scene: 'journey',
			title: { es: 'Columna fija, avanza la fila', en: 'Fixed column, advancing row' },
			subtitles: columns.list,
			motion: {
				cues: seq(
					clear(0, 'hl'),
					shot(0, 'shot-low', 1800),
					enter(400, 'sum-name-col'),
					[0, 1, 2].map((c): Cues[] => {
						const t = 900 + c * 1500;
						return [[0, 1, 2].map((f) => pulse(t + f * 250, `cell-${f}${c}`)), enter(t + 900, `ct-${c}`)];
					}),
					enter(columns.start(1) + 800, 'check-row'),
					enter(columns.start(1) + 1800, 'check-col'),
					pulse(columns.start(1) + 3200, 'check-row'),
					pulse(columns.start(1) + 3200, 'check-col'),
				),
			},
		},

		// ─── Scene 6. Questions on the table ────────────────────────────────
		{
			id: 'close',
			chapter: 'questions',
			scene: 'journey',
			title: { es: 'Preguntar a la tabla', en: 'Asking the table' },
			subtitles: close.list,
			motion: {
				cues: seq(
					{ at: 0, do: 'camera', to: 'all', dur: 2000 },
					clear(0, 'check-row', 'check-col'),
					enter(200, 'hl', 'm-24'),
					run(300, 24),
					[0, 1, 2].map((f): Cues[] => [enter(1000 + f * 1400, `pc-${f}`), pulse(1000 + f * 1400, `cell-${f}2`), pulse(1300 + f * 1400, `rt-${f}`)]),
					enter(close.start(1), 'guard'),
					pulse(close.start(1) + 1200, 'm-24'),
					clear(close.start(2), 'hl'),
					enter(close.start(2) + 400, 'stages'),
					data.map((_, i) => pulse(close.start(2) + 800 + i * 120, `card-${i}`)),
					cells.map((id) => pulse(close.start(2) + 2800, `cell-${id}`)),
				),
			},
		},
	],
};
