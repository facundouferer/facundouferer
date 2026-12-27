import type { AnimationScript, MotionCue, Subtitle } from './types';

// "From the key to the record": a short film (under two minutes) for the C lesson
// "Indexed Files". It plays on a single persistent canvas (`data-scene="journey"` in
// `src/components/animaciones/archivos-indexados-c.astro`): the lesson's `buscar` and
// `leer_en` on the left, and on the right the data file as blocks on disk, the sorted
// index in memory and a read head that jumps. Light blue is the flow, violet the
// binary search, magenta the problem.

const say = (es: string, en: string): Subtitle => ({ text: { es, en } });

/** Pins captions on the step timeline: each starts once the previous has been read. */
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

type Cues = MotionCue | Cues[];
const seq = (...cues: Cues[]): MotionCue[] =>
	(cues.flat(4) as MotionCue[])
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);

const shot = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'camera', to: [to], dur, pad: 0 });
const enter = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'enter' as const, el }));
const clear = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'exit' as const, el, dur: 350 }));
const pulse = (at: number, el: string): MotionCue => ({ at, do: 'pulse', el });
const move = (at: number, el: string, to: string, dur = 600): MotionCue => ({ at, do: 'move', el, to, dur });
const swap = (at: number, from: string, to: string): MotionCue[] => [
	{ at, do: 'exit', el: from, dur: 250 },
	{ at: at + 100, do: 'enter', el: to, dur: 350 },
];
/** The editor bar slides to line `n` of the excerpt. */
const line = (at: number, n: number): MotionCue => move(at, 'hl', `ln-${n}`, 350);

const questionStep = timed(
	say(
		'Nadie pide «el registro 2»: se pide el legajo 5120, y no se sabe en qué posición está.',
		'Nobody asks for “record 2”: they ask for ID 5120, and no one knows which position it has.',
	),
	say(
		'Leer desde el principio funciona, pero con un millón de alumnos puede costar un millón de lecturas.',
		'Reading from the start works, but with a million students it may cost a million reads.',
	),
);
const indexStep = timed(
	say(
		'Un índice es una tabla pequeña y ordenada: cada fila guarda una clave y su posición, como en un libro.',
		'An index is a small sorted table: each row keeps a key and its position, like in a book.',
	),
	say(
		'Los datos no se ordenan: quedan en el orden de carga. El orden lo aporta el índice, en memoria.',
		'The data is not sorted: it stays in loading order. The index, in memory, provides the order.',
	),
);
const searchStep = timed(
	say(
		'`buscar` recibe el 5120 y hace una búsqueda binaria en el índice: todavía no toca el archivo.',
		'`find` gets 5120 and runs a binary search in the index: it does not touch the file yet.',
	),
	say(
		'Como la tabla está ordenada, cada comparación descarta la mitad. Resultado: posición 2.',
		'As the table is sorted, each comparison discards half of it. Result: position 2.',
	),
);
const jumpStep = timed(
	say(
		'`leer_en` usa `fseek` para saltar a `2 * sizeof *a`: no lee a Ana ni a Luis.',
		'`read_at` uses `fseek` to jump to `2 * sizeof *s`: it reads neither Ana nor Luis.',
	),
	say(
		'Un solo `fread` trae a Marta: con el índice, buscar cuesta una lectura del archivo.',
		'A single `fread` brings Marta: with the index, a search costs one read of the file.',
	),
);
const missingStep = timed(
	say(
		'Ahora el 5300: la búsqueda binaria no lo encuentra en el índice y `buscar` devuelve -1.',
		'Now 5300: the binary search does not find it in the index, so `find` returns -1.',
	),
	say(
		'El índice alcanza para saber que no está: el disco ni se toca.',
		'The index is enough to know it is not there: the disk is not even touched.',
	),
);
const addStep = timed(
	say(
		'Alta del 5250, Julia: el registro se escribe al final del archivo, en la posición 4.',
		'Adding 5250, Julia: the record is written at the end of the file, at position 4.',
	),
	say(
		'Después se inserta su entrada entre 5200 y 5310: se desplazan las mayores, no los datos.',
		'Then its entry goes between 5200 and 5310: the larger entries shift, not the data.',
	),
);
const deleteStep = timed(
	say(
		'Baja lógica de Ana: se marca inactiva y sale del índice. Las demás posiciones no cambian.',
		'Logical deletion of Ana: marked inactive, out of the index. Other positions do not change.',
	),
	say(
		'Si en cambio se movieran los registros, el índice mentiría: en la posición 2 ya estaría Pedro.',
		'If records were moved instead, the index would lie: position 2 would now hold Pedro.',
	),
	say(
		'Por eso las altas van al final y las bajas son lógicas: ningún registro cambia de lugar.',
		'So additions go at the end and deletions are logical: no record ever changes place.',
	),
);
const closeStep = timed(
	say(
		'La ganancia: una lectura del archivo, contra hasta un millón si se recorre entero.',
		'The gain: one read of the file, against up to a million when scanning all of it.',
	),
	say(
		'Los datos mandan: el índice siempre se puede reconstruir desde ellos, nunca al revés.',
		'The data rules: the index can always be rebuilt from it, never the other way round.',
	),
	say(
		'Para rehacerlo se recorre el archivo, se saltan las bajas y se ordena por legajo.',
		'To rebuild it, scan the file, skip the deleted records and sort by ID.',
	),
);

const slots = (n: number) => Array.from({ length: n }, (_, i) => `slot-${i}`);
const cards = (n: number) => Array.from({ length: n }, (_, i) => `card-${i}`);

export const script: AnimationScript = {
	chapters: [
		{ id: 'question', label: { es: 'La pregunta', en: 'The question' } },
		{ id: 'index', label: { es: 'El índice', en: 'The index' } },
		{ id: 'search', label: { es: 'Buscar y saltar', en: 'Search and jump' } },
		{ id: 'missing', label: { es: 'La clave que falta', en: 'The missing key' } },
		{ id: 'update', label: { es: 'Altas y bajas', en: 'Additions and deletions' } },
		{ id: 'close', label: { es: 'Lo que se gana', en: 'What you gain' } },
	],
	steps: [
		// ─── Scene 1. The question ──────────────────────────────────────────
		{
			id: 'question',
			chapter: 'question',
			scene: 'journey',
			title: { es: 'Se pide un legajo, no una posición', en: 'You ask for an ID, not a position' },
			subtitles: questionStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-disk', 1800),
					enter(200, 'disk', ...slots(4)),
					cards(4).map((el, i): MotionCue => ({ at: 500 + i * 250, do: 'enter', el })),
					enter(1800, 'q-5120'),
					enter(2800, 'no-record'),
					pulse(3600, 'q-5120'),
					enter(questionStep.start(1), 'head', 'rd-0'),
					swap(questionStep.start(1) + 900, 'rd-0', 'rd-1'),
					pulse(questionStep.start(1) + 900, 'card-0'),
					move(questionStep.start(1) + 1900, 'head', 'a-h1'),
					swap(questionStep.start(1) + 2500, 'rd-1', 'rd-2'),
					pulse(questionStep.start(1) + 2500, 'card-1'),
					move(questionStep.start(1) + 3400, 'head', 'a-h2'),
					swap(questionStep.start(1) + 4000, 'rd-2', 'rd-3'),
					pulse(questionStep.start(1) + 4000, 'card-2'),
					enter(questionStep.start(1) + 4800, 'million'),
				),
			},
		},

		// ─── Scene 2. The index ─────────────────────────────────────────────
		{
			id: 'index',
			chapter: 'index',
			scene: 'journey',
			title: { es: 'Una tabla ordenada en memoria', en: 'A sorted table in memory' },
			subtitles: indexStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1800),
					clear(0, 'head', 'rd-3', 'no-record', 'million', 'q-5120'),
					enter(500, 'table'),
					enter(1600, 'row-5120'),
					pulse(1800, 'card-2'),
					enter(2700, 'row-5200'),
					pulse(2900, 'card-1'),
					enter(3800, 'row-5310'),
					pulse(4000, 'card-0'),
					enter(4900, 'row-5405'),
					pulse(5100, 'card-3'),
					enter(indexStep.start(1), 'order'),
					cards(4).map((el, i) => pulse(indexStep.start(1) + 800 + i * 500, el)),
					pulse(indexStep.start(1) + 3600, 'table'),
				),
			},
		},

		// ─── Scene 3. Search and jump ───────────────────────────────────────
		{
			id: 'search',
			chapter: 'search',
			scene: 'journey',
			title: { es: 'Búsqueda binaria en memoria', en: 'Binary search in memory' },
			subtitles: searchStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-index', 1600),
					clear(0, 'order'),
					enter(200, 'q-5120', 'ed', 'file', 'cmd', 'm-6', 'm-11'),
					enter(900, 'hl', 'fx'),
					line(1000, 1),
					line(1900, 2),
					line(2800, 6),
					move(2800, 'fx', 'a-m6', 900),
					pulse(3700, 'm-6'),
					enter(4200, 'binary'),
					line(searchStep.start(1), 7),
					pulse(searchStep.start(1) + 500, 'table'),
					move(searchStep.start(1) + 1800, 'fx', 'a-r0', 800),
					enter(searchStep.start(1) + 2600, 'found'),
					line(searchStep.start(1) + 3400, 8),
					enter(searchStep.start(1) + 4000, 'pos-2'),
				),
			},
		},
		{
			id: 'jump',
			chapter: 'search',
			scene: 'journey',
			title: { es: 'Un salto y una sola lectura', en: 'One jump and a single read' },
			subtitles: jumpStep.list,
			motion: {
				cues: seq(
					clear(0, 'binary'),
					enter(200, 'head', 'rd-0'),
					line(300, 11),
					move(300, 'fx', 'a-m11', 900),
					pulse(1200, 'm-11'),
					line(1700, 12),
					enter(2100, 'seek'),
					move(2600, 'head', 'a-h2', 900),
					move(3600, 'fx', 'a-got', 700),
					line(jumpStep.start(1), 13),
					swap(jumpStep.start(1) + 400, 'rd-0', 'rd-1'),
					enter(jumpStep.start(1) + 500, 'got'),
					pulse(jumpStep.start(1) + 1100, 'card-2'),
					{ at: jumpStep.start(1) + 2000, do: 'type', el: 'out-1', dur: 1200 },
				),
			},
		},

		// ─── Scene 4. The missing key ───────────────────────────────────────
		{
			id: 'missing',
			chapter: 'missing',
			scene: 'journey',
			title: { es: 'El índice sabe que no está', en: 'The index knows it is not there' },
			subtitles: missingStep.list,
			motion: {
				cues: seq(
					clear(0, 'seek', 'got', 'found', 'pos-2'),
					swap(0, 'rd-1', 'rd-0'),
					{ at: 200, do: 'type', el: 'out-2', dur: 900 },
					swap(600, 'q-5120', 'q-5300'),
					move(800, 'head', 'a-h0', 500),
					move(800, 'fx', 'a-q', 700),
					line(1500, 1),
					line(2400, 6),
					move(2400, 'fx', 'a-m6', 800),
					pulse(3200, 'm-6'),
					line(3700, 7),
					move(3700, 'fx', 'a-gap', 800),
					enter(4500, 'gap-line', 'gap'),
					line(5200, 8),
					enter(missingStep.start(1), 'untouched'),
					pulse(missingStep.start(1) + 900, 'disk'),
					{ at: missingStep.start(1) + 1600, do: 'type', el: 'out-3', dur: 800 },
				),
			},
		},

		// ─── Scene 5. Additions and deletions ───────────────────────────────
		{
			id: 'add',
			chapter: 'update',
			scene: 'journey',
			title: { es: 'Alta: al final del archivo', en: 'Addition: at the end of the file' },
			subtitles: addStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1800),
					clear(0, 'gap-line', 'gap', 'untouched', 'rd-0', 'hl', 'fx', 'q-5300', 'm-6', 'm-11'),
					enter(400, 'q-5250', 'slot-4'),
					enter(1200, 'check'),
					move(2400, 'head', 'a-h4', 1100),
					enter(3600, 'card-4'),
					pulse(4400, 'card-4'),
					move(addStep.start(1), 'row-5405', 'a-r4'),
					move(addStep.start(1) + 800, 'row-5310', 'a-r3'),
					enter(addStep.start(1) + 1700, 'row-5250'),
					pulse(addStep.start(1) + 2500, 'row-5250'),
					pulse(addStep.start(1) + 3300, 'card-4'),
				),
			},
		},
		{
			id: 'delete',
			chapter: 'update',
			scene: 'journey',
			title: { es: 'Baja lógica: nada se mueve', en: 'Logical deletion: nothing moves' },
			subtitles: deleteStep.list,
			motion: {
				cues: seq(
					clear(0, 'check', 'q-5250', 'head'),
					enter(700, 'dead-0'),
					pulse(1500, 'card-0'),
					clear(2200, 'row-5310'),
					move(2900, 'row-5405', 'a-r3'),
					clear(deleteStep.start(1), 'dead-0', 'card-0'),
					move(deleteStep.start(1) + 600, 'card-1', 'a-s0', 700),
					move(deleteStep.start(1) + 1400, 'card-2', 'a-s1', 700),
					move(deleteStep.start(1) + 2200, 'card-3', 'a-s2', 700),
					move(deleteStep.start(1) + 3000, 'card-4', 'a-s3', 700),
					enter(deleteStep.start(1) + 3900, 'found', 'bad-2', 'lie'),
					pulse(deleteStep.start(1) + 4700, 'card-3'),
					clear(deleteStep.start(2), 'found', 'bad-2', 'lie'),
					move(deleteStep.start(2) + 500, 'card-4', 'a-s4', 700),
					move(deleteStep.start(2) + 1300, 'card-3', 'a-s3', 700),
					move(deleteStep.start(2) + 2100, 'card-2', 'a-s2', 700),
					move(deleteStep.start(2) + 2900, 'card-1', 'a-s1', 700),
					enter(deleteStep.start(2) + 3700, 'card-0', 'dead-0'),
				),
			},
		},

		// ─── Scene 6. Close ─────────────────────────────────────────────────
		{
			id: 'close',
			chapter: 'close',
			scene: 'journey',
			title: { es: 'Una lectura, y los datos mandan', en: 'One read, and the data rules' },
			subtitles: closeStep.list,
			motion: {
				cues: seq(
					{ at: 0, do: 'camera', to: 'all', dur: 2000 },
					enter(600, 'scan'),
					enter(1600, 'direct'),
					clear(closeStep.start(1), 'row-5120', 'row-5200', 'row-5250', 'row-5405'),
					enter(closeStep.start(1) + 800, 'rule'),
					pulse(closeStep.start(1) + 1800, 'disk'),
					enter(closeStep.start(2), 'head'),
					move(closeStep.start(2), 'head', 'a-h0', 500),
					pulse(closeStep.start(2) + 500, 'dead-0'),
					move(closeStep.start(2) + 1000, 'head', 'a-h1', 500),
					enter(closeStep.start(2) + 1500, 'row-5200'),
					move(closeStep.start(2) + 1900, 'head', 'a-h2', 500),
					enter(closeStep.start(2) + 2400, 'row-5120'),
					move(closeStep.start(2) + 2800, 'head', 'a-h3', 500),
					enter(closeStep.start(2) + 3300, 'row-5405'),
					move(closeStep.start(2) + 3700, 'head', 'a-h4', 500),
					enter(closeStep.start(2) + 4200, 'row-5250'),
					pulse(closeStep.start(2) + 5000, 'table'),
				),
			},
		},
	],
};
