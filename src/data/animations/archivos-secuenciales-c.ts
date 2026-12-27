import type { AnimationScript, MotionCue, Subtitle } from './types';

// "One record at a time": a short film (under two minutes) for the C lesson
// "Sequential file processing". It plays on a single persistent canvas
// (`data-scene="journey"` in `src/components/animaciones/archivos-secuenciales-c.astro`):
// the lesson's control break on the left, and on the right one continuous journey.
// `ventas.dat` is a strip of records on the disk; memory has room for one of them,
// each read brings a copy of the next one, and `hay` says whether the last read
// succeeded. Light blue is the flow, violet the break, magenta the problem.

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
const swap = (at: number, from: string, to: string): MotionCue[] => [
	{ at, do: 'exit', el: from, dur: 250 },
	{ at: at + 100, do: 'enter', el: to, dur: 350 },
];

/** Runs editor line `line`: the bar slides to it, the flow reaches its module. */
const run = (at: number, line: number): MotionCue[] => [
	{ at, do: 'move', el: 'hl', to: `ln-${line}`, dur: 350 },
	{ at, do: 'move', el: 'fx', to: `a-m${line}`, dur: 450 },
	pulse(at + 450, `m-${line}`),
];

const all = (prefix: string, count = 6) => Array.from({ length: count }, (_, i) => `${prefix}-${i}`);

/** A successful read of record `i`: its copy fills the slot and the file moves on. */
const read = (at: number, i: number): Cues[] => [
	enter(at, `fly-${i}`),
	{ at: at + 150, do: 'move', el: `fly-${i}`, to: 'a-v', dur: 700 },
	i > 0 ? clear(at + 600, `fly-${i - 1}`) : [],
	enter(at + 500, `used-${i}`),
	{ at: at + 500, do: 'move', el: 'pos', to: `a-p${i + 1}`, dur: 500 },
];

/** Steps between two instructions of the running program. */
const STEP = 600;

/** One pass of the inner loop: check, add, read the next record. */
const pass = (at: number, from: string, to: string, i: number): Cues[] => [
	run(at, 7),
	run(at + STEP, 8),
	swap(at + STEP + 400, from, to),
	run(at + 2 * STEP, 9),
	read(at + 2 * STEP + 300, i),
];

const fileStep = timed(
	say(
		'El archivo está en el disco y puede no caber en la memoria, donde hay lugar para un registro.',
		'The file is on disk and may not fit in memory, where there is room for one record.',
	),
	say(
		'Cada lectura trae un registro, lo consume y avanza. No se vuelve a mirar como en un arreglo.',
		'Each read brings one record, consumes it and moves on. You cannot look back as in an array.',
	),
);
const aheadStep = timed(
	say('Lectura anticipada: el primer registro se lee antes de entrar al ciclo.', 'Reading ahead: the first record is read before entering the loop.'),
	say(
		'`hay` indica si la última lectura tuvo éxito; el ciclo lo pregunta antes de tratar `v`.',
		'`more` tells whether the last read succeeded; the loop checks it before processing `s`.',
	),
	say('Y se lee otra vez al final de cada vuelta.', 'And it reads again at the end of each pass.'),
);
const breakStep = timed(
	say('Corte de control: mientras la sucursal sea la 1, suma el importe y lee otra venta.', 'Control break: while the branch is 1, add the amount and read another sale.'),
	say('Ahora `v` es de la sucursal 2: el ciclo interno se detiene y muestra $1000.', 'Now `s` belongs to branch 2: the inner loop stops and shows $1000.'),
	say(
		'La primera venta de la sucursal 2 ya está en `v`: no se pierde, abre el grupo siguiente.',
		'The first sale of branch 2 is already in `s`: it is not lost, it opens the next group.',
	),
);
const secondStep = timed(
	say('El grupo 2 comienza con esa venta, sin leer de nuevo: su subtotal es $700.', 'Group 2 starts with that sale, without reading again: its subtotal is $700.'),
	say('La lectura siguiente trae la sucursal 3: se cierra el grupo y el total llega a $1700.', 'The next read brings branch 3: the group closes and the total reaches $1700.'),
);
const lastStep = timed(
	say('En la sucursal 3 suma $100 y $650. La lectura que sigue falla: no quedan registros.', 'In branch 3 it adds $100 and $650. The next read fails: there are no records left.'),
	say('`hay` pasa a falso: se cierra el último grupo, $750, y el total general es $2450.', '`more` becomes false: the last group closes, $750, and the grand total is $2450.'),
);
const feofStep = timed(
	say(
		'Error clásico: `while (!feof(archivo))`. Tras la sexta venta, `feof` todavía es falso.',
		'Classic mistake: `while (!feof(file))`. After the sixth sale, `feof` is still false.',
	),
	say('La vuelta extra falla al leer, `v` no cambia y el último registro se suma dos veces.', 'The extra pass fails to read, `s` does not change and the last record is added twice.'),
	say(
		'`feof` es verdadero recién después de una lectura fallida: pregunta si la lectura tuvo éxito.',
		'`feof` turns true only after a failed read: ask whether the read succeeded.',
	),
);
const errorStep = timed(
	say('El ciclo también termina si falla el disco: `ferror` distingue ese error del final.', 'The loop also ends if the disk fails: `ferror` tells that error from the end.'),
	say(
		'Sin error se muestra el total; con error, se avisa: un archivo a medias parece uno corto.',
		'With no error the total is shown; otherwise it warns: a half-read file looks short.',
	),
);
const closeStep = timed(
	say('El corte de arreglos se traduce: `i < n` es `hay`, `ventas[i]` es `v` e `i++` es leer.', 'The array break translates: `i < n` is `more`, `sales[i]` is `s`, `i++` is a read.'),
	say(
		'Con seis registros o seis millones, la memoria es la misma: un registro y pocas variables.',
		'With six records or six million, memory is the same: one record and a few variables.',
	),
);

const trackIds = ['tk-main', 'tk-in', 'tk-out', 'tk-end'];
const moduleIds = ['m-1', 'm-3', 'm-4', 'm-5', 'm-6', 'm-7', 'm-8', 'm-9', 'm-11', 'm-12', 'm-end'];
const variables = ['cell-hay', 'name-hay', 'cell-act', 'name-act', 'cell-sub', 'name-sub', 'cell-tot', 'name-tot'];

export const script: AnimationScript = {
	chapters: [
		{ id: 'file', label: { es: 'El archivo', en: 'The file' } },
		{ id: 'ahead', label: { es: 'Leer antes', en: 'Reading ahead' } },
		{ id: 'break', label: { es: 'El corte', en: 'The break' } },
		{ id: 'groups', label: { es: 'Los otros grupos', en: 'The other groups' } },
		{ id: 'feof', label: { es: 'El error clásico', en: 'The classic mistake' } },
		{ id: 'close', label: { es: 'El cierre', en: 'Wrapping up' } },
	],
	steps: [
		// ─── Scene 1. The file does not fit in memory ───────────────────────
		{
			id: 'file',
			chapter: 'file',
			scene: 'journey',
			title: { es: 'Un registro por vez', en: 'One record at a time' },
			subtitles: fileStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-top', 1600),
					enter(100, 'disk'),
					all('r').map((el, i): MotionCue => ({ at: 300 + i * 180, do: 'enter', el, dur: 350 })),
					enter(1500, 'end'),
					enter(2400, 'plate'),
					enter(3000, 'slot'),
					enter(4000, 'one'),
					enter(fileStep.start(1), 'pos'),
					read(fileStep.start(1) + 600, 0),
					read(fileStep.start(1) + 2800, 1),
					pulse(fileStep.start(1) + 4600, 'r-0'),
				),
			},
		},

		// ─── Scene 2. Reading ahead ─────────────────────────────────────────
		{
			id: 'ahead',
			chapter: 'ahead',
			scene: 'journey',
			title: { es: 'Lectura anticipada', en: 'Reading ahead' },
			subtitles: aheadStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1800),
					// The program starts: nothing has been read yet.
					clear(0, 'one', 'fly-1', 'used-0', 'used-1'),
					{ at: 400, do: 'move', el: 'pos', to: 'a-p0', dur: 400 },
					{ at: 400, do: 'move', el: 'fly-0', to: 'a-s0', dur: 100 },
					{ at: 400, do: 'move', el: 'fly-1', to: 'a-s1', dur: 100 },
					enter(600, ...moduleIds),
					trackIds.map((el): MotionCue => ({ at: 900, do: 'draw', el, dur: 800 })),
					enter(1200, ...variables),
					enter(1800, 'hl', 'fx', 'cmd'),
					run(1900, 1),
					enter(2400, 'vt-0'),
					run(3000, 3),
					read(3300, 0),
					enter(4100, 'hay-t'),
					run(aheadStep.start(1) + 400, 4),
					pulse(aheadStep.start(1) + 1100, 'cell-hay'),
					run(aheadStep.start(1) + 2000, 5),
					enter(aheadStep.start(1) + 2500, 'va-1'),
					run(aheadStep.start(1) + 3200, 6),
					enter(aheadStep.start(1) + 3700, 'vs-0'),
					enter(aheadStep.start(2), 'ahead'),
					pulse(aheadStep.start(2) + 800, 'm-3'),
					pulse(aheadStep.start(2) + 2000, 'm-9'),
				),
			},
		},

		// ─── Scene 3. The control break of branch 1 ─────────────────────────
		{
			id: 'break',
			chapter: 'break',
			scene: 'journey',
			title: { es: 'El corte de la sucursal 1', en: 'The break of branch 1' },
			subtitles: breakStep.list,
			motion: {
				cues: seq(
					clear(0, 'ahead'),
					pass(200, 'vs-0', 'vs-500', 1),
					pass(2400, 'vs-500', 'vs-700', 2),
					pass(4600, 'vs-700', 'vs-1000', 3),
					run(breakStep.start(1) + 600, 7),
					enter(breakStep.start(1) + 1100, 'stop'),
					run(breakStep.start(1) + 2400, 11),
					enter(breakStep.start(1) + 2900, 'g-1'),
					{ at: breakStep.start(1) + 2900, do: 'type', el: 'out-1', dur: 700 },
					run(breakStep.start(1) + 3800, 12),
					swap(breakStep.start(1) + 4200, 'vt-0', 'vt-1000'),
					clear(breakStep.start(2), 'stop'),
					enter(breakStep.start(2) + 300, 'kept'),
					pulse(breakStep.start(2) + 1200, 'fly-3'),
					pulse(breakStep.start(2) + 2600, 'fly-3'),
				),
			},
		},

		// ─── Scene 4. Branches 2 and 3, and the read that fails ─────────────
		{
			id: 'second',
			chapter: 'groups',
			scene: 'journey',
			title: { es: 'La sucursal 2', en: 'Branch 2' },
			subtitles: secondStep.list,
			motion: {
				cues: seq(
					run(200, 4),
					run(800, 5),
					swap(1200, 'va-1', 'va-2'),
					run(1400, 6),
					swap(1800, 'vs-1000', 'vs-0'),
					pulse(2400, 'fly-3'),
					clear(3000, 'kept'),
					run(3200, 7),
					run(3800, 8),
					swap(4200, 'vs-0', 'vs-700'),
					run(secondStep.start(1), 9),
					read(secondStep.start(1) + 300, 4),
					run(secondStep.start(1) + 1500, 7),
					run(secondStep.start(1) + 2500, 11),
					enter(secondStep.start(1) + 3000, 'g-2'),
					{ at: secondStep.start(1) + 3000, do: 'type', el: 'out-2', dur: 700 },
					run(secondStep.start(1) + 3900, 12),
					swap(secondStep.start(1) + 4300, 'vt-1000', 'vt-1700'),
				),
			},
		},
		{
			id: 'last',
			chapter: 'groups',
			scene: 'journey',
			title: { es: 'La lectura que falla', en: 'The read that fails' },
			subtitles: lastStep.list,
			motion: {
				cues: seq(
					run(100, 4),
					run(700, 5),
					swap(1100, 'va-2', 'va-3'),
					run(1300, 6),
					swap(1700, 'vs-700', 'vs-0'),
					pass(1900, 'vs-0', 'vs-100', 5),
					run(4200, 7),
					run(4800, 8),
					swap(5200, 'vs-100', 'vs-750'),
					run(5600, 9),
					{ at: 6100, do: 'move', el: 'pos', to: 'a-p6', dur: 500 },
					pulse(6600, 'end'),
					enter(6700, 'fail'),
					swap(lastStep.start(1), 'hay-t', 'hay-f'),
					run(lastStep.start(1) + 1200, 7),
					run(lastStep.start(1) + 2400, 11),
					enter(lastStep.start(1) + 2900, 'g-3'),
					{ at: lastStep.start(1) + 2900, do: 'type', el: 'out-3', dur: 700 },
					run(lastStep.start(1) + 3800, 12),
					swap(lastStep.start(1) + 4200, 'vt-1700', 'vt-2450'),
					run(lastStep.start(1) + 4800, 4),
					{ at: lastStep.start(1) + 5500, do: 'move', el: 'fx', to: 'a-mend', dur: 500 },
					pulse(lastStep.start(1) + 6000, 'm-end'),
					pulse(lastStep.start(1) + 6200, 'cell-tot'),
				),
			},
		},

		// ─── Scene 5. The classic mistake ───────────────────────────────────
		{
			id: 'feof',
			chapter: 'feof',
			scene: 'journey',
			title: { es: 'feof no sirve de condición', en: 'feof is not a condition' },
			subtitles: feofStep.list,
			motion: {
				cues: seq(
					clear(0, 'fail', 'fx', 'hl', ...moduleIds, ...trackIds, 'g-1', 'g-2', 'g-3', 'cell-act', 'name-act', 'va-3', 'cell-sub', 'name-sub', 'vs-750', 'name-hay', 'hay-f'),
					enter(500, 'side-wrong'),
					enter(900, 'name-feof', 'feof-f'),
					pulse(2000, 'fly-5'),
					pulse(3000, 'cell-tot'),
					pulse(4200, 'feof-f'),
					// The extra pass: the read fails and the old record is added again.
					pulse(feofStep.start(1) + 200, 'end'),
					enter(feofStep.start(1) + 500, 'fail'),
					swap(feofStep.start(1) + 1200, 'feof-f', 'feof-t'),
					enter(feofStep.start(1) + 2300, 'same'),
					pulse(feofStep.start(1) + 2700, 'fly-5'),
					swap(feofStep.start(1) + 3600, 'vt-2450', 'vt-3100'),
					enter(feofStep.start(1) + 4000, 'wrong-sum'),
					pulse(feofStep.start(2) + 600, 'feof-t'),
					pulse(feofStep.start(2) + 2400, 'fail'),
				),
			},
		},

		// ─── Scene 6. The end or an error, and the translation ──────────────
		{
			id: 'error',
			chapter: 'close',
			scene: 'journey',
			title: { es: 'Final o error', en: 'End or error' },
			subtitles: errorStep.list,
			motion: {
				cues: seq(
					clear(0, 'side-wrong', 'same', 'wrong-sum', 'fail', 'name-feof', 'feof-t'),
					swap(300, 'vt-3100', 'vt-2450'),
					enter(400, 'name-hay', 'hay-f'),
					enter(700, 'side-check'),
					pulse(2000, 'side-check'),
					enter(errorStep.start(1), 'ok'),
					{ at: errorStep.start(1) + 600, do: 'type', el: 'out-4', dur: 700 },
					enter(errorStep.start(1) + 900, 'g-t'),
					enter(errorStep.start(1) + 2400, 'bad'),
					pulse(errorStep.start(1) + 3200, 'bad'),
				),
			},
		},
		{
			id: 'close',
			chapter: 'close',
			scene: 'journey',
			title: { es: 'Del arreglo al archivo', en: 'From array to file' },
			subtitles: closeStep.list,
			motion: {
				cues: seq(
					{ at: 0, do: 'camera', to: 'all', dur: 2200 },
					clear(0, 'ok', 'bad', 'g-t', 'side-check'),
					enter(500, 'table'),
					pulse(1800, 'cell-hay'),
					pulse(3000, 'fly-5'),
					enter(closeStep.start(1), 'memory'),
					pulse(closeStep.start(1) + 800, 'slot'),
					pulse(closeStep.start(1) + 1600, 'cell-hay'),
					pulse(closeStep.start(1) + 2400, 'cell-tot'),
					all('r').map((el, i) => pulse(closeStep.start(1) + 800 + i * 350, el)),
				),
			},
		},
	],
};
