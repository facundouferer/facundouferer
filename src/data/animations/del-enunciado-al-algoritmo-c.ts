import type { AnimationScript, MotionCue, Subtitle } from './types';

// "From statement to algorithm": a short film (under two minutes) for the C lesson
// "Estrategias de Resolución de Problemas" (`estrategias-de-resolucion-de-problemas`). It
// follows one problem, the lesson's discount, on a single persistent canvas
// (`data-scene="journey"` in `src/components/animaciones/del-enunciado-al-algoritmo-c.astro`).
// The editor on the left holds the lesson's pseudocode. The world on the right holds the
// statement, the three trays, the subproblems and then the flowchart: each module is one
// flowchart shape, numbered with its editor line. A particle carrying a total runs through
// it and fills the desk check row by row. Light blue is the normal flow, magenta marks the
// edge and the mistake, violet marks what resolves it.

const say = (es: string, en: string): Subtitle => ({ text: { es, en } });

/**
 * Pins captions on the step timeline: each one starts once the previous has been
 * read (same formula as `subtitleReadingTime`, for the slower locale) plus a pause.
 */
const readingMs = (sub: Subtitle) => 1200 + Math.max(sub.text.es.length, sub.text.en.length) * 55;
function timed(...subs: Subtitle[]) {
	let at = 0;
	const starts: number[] = [];
	const list = subs.map((sub) => {
		starts.push(at);
		const placed: Subtitle = { ...sub, at };
		at += readingMs(sub) + 200;
		return placed;
	});
	return { list, start: (index: number) => starts[index] ?? 0 };
}

/** Cues in chronological order: later cues must be scheduled after the ones they override. */
const seq = (...cues: MotionCue[]): MotionCue[] =>
	cues
		.map((cue, index) => ({ cue, index }))
		.sort((a, b) => a.cue.at - b.cue.at || a.index - b.index)
		.map((entry) => entry.cue);

/** Camera cue that frames one of the `shot-*` anchors exactly (they carry their own zoom). */
const shot = (at: number, to: string, dur: number): MotionCue => ({ at, do: 'camera', to: [to], dur, pad: 0 });

const enter = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'enter' as const, el }));
const clear = (at: number, ...els: string[]): MotionCue[] => els.map((el) => ({ at, do: 'exit' as const, el, dur: 400 }));
const move = (at: number, el: string, to: string, dur = 700): MotionCue => ({ at, do: 'move', el, to, dur });

/** Types one pseudocode line, moves the bar to it and builds the module it stands for. */
const write = (at: number, line: number, module?: string): MotionCue[] => [
	move(at, 'hl', `ln-${line}`, 350),
	{ at: at + 100, do: 'type', el: `code-${line}`, dur: 600 },
	...(module ? enter(at + 500, `m-${module}`) : []),
];

/** Editor line of each flowchart module that comes from the pseudocode. */
const LINE_OF: Record<string, number> = { read: 1, dec: 2, ten: 3, zero: 5, sub: 6, show: 7 };

/** Gap between two stops of a run. */
const HOP = 750;

/**
 * Runs one purchase through the flowchart: the particle stops at each module of the path,
 * the module lights up in the run's tone and the editor bar follows its line.
 */
const run = (at: number, token: string, path: string[], tone: 'flow' | 'violet' | 'magenta'): MotionCue[] => [
	move(at, token, `a-${path[0]}`, 1),
	move(at, 'hl', `ln-${LINE_OF[path[0]]}`, 300),
	...enter(at + 50, token),
	...path.flatMap((module, index) => [
		...(index > 0
			? [move(at + index * HOP, token, `a-${module}`, 500), move(at + index * HOP, 'hl', `ln-${LINE_OF[module]}`, 300)]
			: []),
		...enter(at + index * HOP + 450, `on-${module}-${tone}`),
	]),
];

/** Fills one row of the desk check, cell after cell, in step with the run that started at `at`. */
const row = (at: number, index: number): MotionCue[] => [
	...enter(at + 100, `tr-${index}`, `td-${index}-0`),
	...enter(at + HOP + 500, `td-${index}-1`),
	...enter(at + 2 * HOP + 500, `td-${index}-2`),
	...enter(at + 3 * HOP + 500, `td-${index}-3`),
];

const PATH_YES = ['read', 'dec', 'ten', 'sub', 'show'];
const PATH_NO = ['read', 'dec', 'zero', 'sub', 'show'];
const lit = (path: string[], tone: string) => path.map((module) => `on-${module}-${tone}`);

// ─── Captions ───────────────────────────────────────────────────────────────
const statement = timed(
	say(
		'Antes del código, se separan los datos, los resultados y las restricciones.',
		'Before any code, separate the data, the results and the constraints.',
	),
	say(
		'Dato: `total`. Resultado: `a_pagar`. Restricciones: 10 % y desde $10 000 inclusive.',
		'Data: `total`. Result: `to_pay`. Constraints: 10% and from $10,000 inclusive.',
	),
);
const split = timed(
	say(
		'Dividir el problema en subproblemas aísla la dificultad en una sola parte.',
		'Splitting the problem into subproblems isolates the difficulty in one part.',
	),
	say(
		'Obtener el total, calcular el descuento, restar y mostrar: solo lo segundo es difícil.',
		'Get the total, compute the discount, subtract and show: only the second is hard.',
	),
);
const pseudo = timed(
	say(
		'El pseudocódigo escribe el algoritmo con palabras. Cada módulo lleva su línea.',
		'Pseudocode writes the algorithm in words. Each module carries its line number.',
	),
	say(
		'La flecha `←` se lee «toma el valor de»: calcula la derecha y guarda el resultado.',
		'The arrow `←` reads “takes the value of”: compute the right side and store it.',
	),
	say(
		'La sangría indica qué está dentro de la decisión. `a_pagar` ya quedó fuera.',
		'Indentation shows what is inside the decision. `to_pay` is already outside.',
	),
);
const flow = timed(
	say(
		'En el diagrama, el óvalo marca inicio o fin y el paralelogramo, entrada o salida.',
		'In the flowchart, an oval marks start or end; a parallelogram, input or output.',
	),
	say(
		'El rectángulo es una acción, el rombo una decisión y la flecha indica qué sigue.',
		'A rectangle is an action, a diamond a decision and an arrow shows what is next.',
	),
	say(
		'Las dos ramas se separan en el rombo y vuelven a unirse antes de restar.',
		'The two branches split at the diamond and join again before subtracting.',
	),
);
const cases = timed(
	say(
		'La prueba de escritorio ejecuta el algoritmo a mano. Con 12000 paga 10800.',
		'A desk check runs the algorithm by hand. With 12000 it pays 10800.',
	),
	say(
		'Con 8000 va por «no»: descuento 0 y paga 8000. Cada camino necesita un caso.',
		'With 8000 it takes “no”: discount 0, pays 8000. Each path needs a case.',
	),
);
const bug = timed(
	say(
		'Esos dos casos no ven un error posible: que la condición diga `total > 10000`.',
		'Those two cases miss a possible mistake: a condition saying `total > 10000`.',
	),
	say(
		'Se prueba el borde: con 10000 responde «no», descuento 0 y paga 10000. Está mal.',
		'Test the edge: with 10000 it says “no”, discount 0 and it pays 10000. Wrong.',
	),
);
const fix = timed(
	say(
		'El enunciado dice «o más»: la condición correcta es `total >= 10000`.',
		'The statement says “or more”: the right condition is `total >= 10000`.',
	),
	say(
		'Ahora 10000 va por «sí»: paga 9000. Por eso se prueban los bordes: ahí fallan.',
		'Now 10000 takes “yes”: it pays 9000. Test the edges: that is where it fails.',
	),
);
const method = timed(
	say(
		'El método: problema, estrategia, pseudocódigo, prueba de escritorio, C y costo.',
		'The method: problem, strategy, pseudocode, desk check, C and cost.',
	),
	say(
		'C se escribe recién en quinto lugar: con el algoritmo probado, solo se traduce.',
		'C comes fifth: once the algorithm is checked, you only have to translate it.',
	),
);

export const script: AnimationScript = {
	chapters: [
		{ id: 'statement', label: { es: 'El enunciado', en: 'The statement' } },
		{ id: 'split', label: { es: 'Dividir', en: 'Splitting' } },
		{ id: 'pseudocode', label: { es: 'Pseudocódigo', en: 'Pseudocode' } },
		{ id: 'flowchart', label: { es: 'Diagrama de flujo', en: 'Flowchart' } },
		{ id: 'deskcheck', label: { es: 'Prueba de escritorio', en: 'Desk check' } },
		{ id: 'method', label: { es: 'El método', en: 'The method' } },
	],
	steps: [
		// ─── Scene 1. The statement ─────────────────────────────────────────
		{
			id: 'statement',
			chapter: 'statement',
			scene: 'journey',
			title: { es: 'Leer el enunciado', en: 'Read the statement' },
			subtitles: statement.list,
			motion: {
				cues: seq(
					shot(0, 'shot-statement', 2500),
					...enter(100, 'st'),
					...enter(400, 'note-later'),
					...enter(1600, 'tray-data', 'tray-res', 'tray-con'),
					// The phrases light up in the text and each one lands in its tray.
					...enter(statement.start(1) + 100, 'hi-data', 'fly-data'),
					move(statement.start(1) + 500, 'fly-data', 'a-tray-data', 900),
					...enter(statement.start(1) + 1600, 'hi-res', 'fly-res'),
					move(statement.start(1) + 2000, 'fly-res', 'a-tray-res', 900),
					...enter(statement.start(1) + 3100, 'hi-rate', 'fly-rate'),
					move(statement.start(1) + 3500, 'fly-rate', 'a-tray-rate', 900),
					...enter(statement.start(1) + 4400, 'hi-edge', 'fly-edge'),
					move(statement.start(1) + 4800, 'fly-edge', 'a-tray-edge', 900),
					...enter(statement.start(1) + 5400, 'it-int', 'lb-edge'),
					{ at: statement.start(1) + 6100, do: 'pulse', el: 'lb-edge' },
				),
			},
		},

		// ─── Scene 2. Splitting ─────────────────────────────────────────────
		{
			id: 'split',
			chapter: 'split',
			scene: 'journey',
			title: { es: 'Dividir en subproblemas', en: 'Split into subproblems' },
			subtitles: split.list,
			motion: {
				cues: seq(
					...clear(0, 'st', 'hi-data', 'hi-res', 'hi-rate', 'hi-edge', 'lb-edge', 'tray-data', 'tray-res', 'tray-con'),
					...clear(0, 'fly-data', 'fly-res', 'fly-rate', 'fly-edge', 'it-int'),
					shot(100, 'shot-split', 2200),
					...enter(700, 'sp-all'),
					...enter(split.start(1) + 100, 'sp-1'),
					...enter(split.start(1) + 900, 'sp-2'),
					...enter(split.start(1) + 1700, 'sp-3'),
					...clear(split.start(1) + 500, 'sp-all'),
					...enter(split.start(1) + 3600, 'sp-hard', 'lb-hard'),
					{ at: split.start(1) + 4400, do: 'pulse', el: 'sp-hard' },
				),
			},
		},

		// ─── Scene 3. Pseudocode ────────────────────────────────────────────
		{
			id: 'pseudocode',
			chapter: 'pseudocode',
			scene: 'journey',
			title: { es: 'Escribir el pseudocódigo', en: 'Write the pseudocode' },
			subtitles: pseudo.list,
			motion: {
				cues: seq(
					...clear(0, 'sp-1', 'sp-2', 'sp-3', 'sp-hard', 'lb-hard', 'note-later'),
					shot(100, 'shot-code', 2400),
					...enter(600, 'hl'),
					...write(900, 1, 'read'),
					...write(2000, 2, 'dec'),
					...enter(2600, 'q-ok'),
					...write(3100, 3, 'ten'),
					...write(4200, 4),
					...write(5000, 5, 'zero'),
					...write(pseudo.start(1) + 200, 6, 'sub'),
					...enter(pseudo.start(1) + 1200, 'nt-arrow'),
					...write(pseudo.start(1) + 2400, 7, 'show'),
					...enter(pseudo.start(2) + 200, 'ind', 'nt-indent'),
					{ at: pseudo.start(2) + 1400, do: 'pulse', el: 'nt-indent' },
					move(pseudo.start(2) + 2600, 'hl', 'ln-6', 500),
					...enter(pseudo.start(2) + 3000, 'on-sub-flow'),
				),
			},
		},

		// ─── Scene 4. The flowchart ─────────────────────────────────────────
		{
			id: 'flowchart',
			chapter: 'flowchart',
			scene: 'journey',
			title: { es: 'El diagrama de flujo', en: 'The flowchart' },
			subtitles: flow.list,
			motion: {
				cues: seq(
					...clear(0, 'on-sub-flow', 'hl', 'ind'),
					shot(100, 'shot-flow', 2200),
					...enter(700, 'm-start', 'lb-oval'),
					...enter(1400, 'm-end'),
					{ at: 1900, do: 'pulse', el: 'm-end' },
					...enter(3000, 'lb-para'),
					{ at: 3400, do: 'pulse', el: 'm-read' },
					{ at: 3900, do: 'pulse', el: 'm-show' },
					...enter(flow.start(1) + 200, 'lb-rect'),
					{ at: flow.start(1) + 500, do: 'pulse', el: 'm-sub' },
					...enter(flow.start(1) + 1500, 'lb-rhombus'),
					{ at: flow.start(1) + 1800, do: 'pulse', el: 'm-dec' },
					{ at: flow.start(1) + 2900, do: 'draw', el: 'e-start', dur: 500 },
					{ at: flow.start(1) + 3400, do: 'draw', el: 'e-read', dur: 500 },
					{ at: flow.start(2) + 200, do: 'draw', el: 'e-yes', dur: 800 },
					{ at: flow.start(2) + 200, do: 'draw', el: 'e-no', dur: 800 },
					...enter(flow.start(2) + 700, 'lb-yes', 'lb-no'),
					{ at: flow.start(2) + 1600, do: 'draw', el: 'e-join', dur: 900 },
					...enter(flow.start(2) + 2300, 'lb-join'),
					{ at: flow.start(2) + 2700, do: 'draw', el: 'e-sub', dur: 500 },
					{ at: flow.start(2) + 3300, do: 'draw', el: 'e-show', dur: 500 },
				),
			},
		},

		// ─── Scene 5. Desk check: one case per path ─────────────────────────
		{
			id: 'cases',
			chapter: 'deskcheck',
			scene: 'journey',
			title: { es: 'Un caso por cada camino', en: 'One case per path' },
			subtitles: cases.list,
			motion: {
				cues: seq(
					...clear(0, 'lb-oval', 'lb-para', 'lb-rect', 'lb-rhombus', 'lb-join', 'nt-arrow', 'nt-indent'),
					shot(100, 'shot-desk', 1800),
					...enter(600, 'tb', 'hl'),
					...run(1500, 'tk-a', PATH_YES, 'flow'),
					...row(1500, 0),
					{ at: 1500 + 4 * HOP + 400, do: 'type', el: 'out-0', dur: 600 },
					...clear(cases.start(1), 'tk-a', ...lit(PATH_YES, 'flow')),
					...run(cases.start(1) + 500, 'tk-b', PATH_NO, 'flow'),
					...row(cases.start(1) + 500, 1),
					{ at: cases.start(1) + 500 + 4 * HOP + 400, do: 'type', el: 'out-1', dur: 600 },
				),
			},
		},

		// ─── Scene 5b. The edge finds the mistake ───────────────────────────
		{
			id: 'bug',
			chapter: 'deskcheck',
			scene: 'journey',
			title: { es: 'El borde descubre el error', en: 'The edge finds the mistake' },
			subtitles: bug.list,
			motion: {
				cues: seq(
					...clear(0, 'tk-b', ...lit(PATH_NO, 'flow')),
					move(200, 'hl', 'ln-2', 500),
					...clear(1200, 'code-2', 'q-ok'),
					...enter(1700, 'code-2-bad', 'q-bad', 'nt-bad'),
					{ at: 2800, do: 'pulse', el: 'q-bad' },
					...run(bug.start(1) + 200, 'tk-c', PATH_NO, 'magenta'),
					...row(bug.start(1) + 200, 2),
					{ at: bug.start(1) + 200 + 4 * HOP + 400, do: 'type', el: 'out-2', dur: 600 },
					{ at: bug.start(1) + 200 + 4 * HOP + 1200, do: 'pulse', el: 'td-2-3' },
				),
			},
		},

		// ─── Scene 5c. The fix ──────────────────────────────────────────────
		{
			id: 'fix',
			chapter: 'deskcheck',
			scene: 'journey',
			title: { es: 'Corregir y volver a probar', en: 'Fix it and check again' },
			subtitles: fix.list,
			motion: {
				cues: seq(
					...clear(0, 'tk-c', ...lit(PATH_NO, 'magenta')),
					move(200, 'hl', 'ln-2', 500),
					...clear(900, 'code-2-bad', 'q-bad', 'nt-bad'),
					...enter(1400, 'code-2', 'q-ok', 'nt-fix'),
					{ at: 2200, do: 'pulse', el: 'q-ok' },
					...run(fix.start(1) + 100, 'tk-d', PATH_YES, 'violet'),
					...row(fix.start(1) + 100, 3),
					{ at: fix.start(1) + 100 + 4 * HOP + 400, do: 'type', el: 'out-3', dur: 600 },
					{ at: fix.start(1) + 100 + 4 * HOP + 1200, do: 'pulse', el: 'td-3-3' },
				),
			},
		},

		// ─── Scene 6. The method ────────────────────────────────────────────
		{
			id: 'method',
			chapter: 'method',
			scene: 'journey',
			title: { es: 'Los seis pasos', en: 'The six steps' },
			subtitles: method.list,
			motion: {
				cues: seq(
					...clear(0, 'tk-d', 'hl', 'nt-fix', ...lit(PATH_YES, 'violet')),
					...clear(0, 'tb', ...[0, 1, 2, 3].flatMap((i) => [`tr-${i}`, `td-${i}-0`, `td-${i}-1`, `td-${i}-2`, `td-${i}-3`])),
					{ at: 100, do: 'camera', to: 'all', dur: 2600 },
					...enter(800, 'step-1'),
					...enter(1600, 'step-2'),
					...enter(2400, 'step-3'),
					...enter(3400, 'step-4'),
					...enter(4200, 'step-5'),
					...enter(5000, 'step-6'),
					...enter(method.start(1) + 200, 'step-c', 'lb-fifth'),
					{ at: method.start(1) + 1200, do: 'flow', el: 'e-start' },
					{ at: method.start(1) + 1200, do: 'flow', el: 'e-read' },
					{ at: method.start(1) + 1200, do: 'flow', el: 'e-sub' },
					{ at: method.start(1) + 1200, do: 'flow', el: 'e-show' },
					{ at: method.start(1) + 2000, do: 'pulse', el: 'step-c' },
				),
			},
		},
	],
};
