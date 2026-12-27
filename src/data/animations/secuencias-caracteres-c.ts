import type { AnimationScript, MotionCue, Subtitle } from './types';

// "A text, character by character": a short film (under two minutes) for the C lesson
// "Character sequences". It plays on a single persistent canvas (`data-scene="journey"`
// in `src/components/animaciones/secuencias-caracteres-c.astro`): the lesson's word
// counting program on the left, and on the right one continuous journey. The line
// `el  sol` (`my  sun` in English) is an isometric tape, a window moves along it, a
// loop reads it, and a flag (a platform with an outside and an inside) decides when a
// word starts. Light blue is the flow, violet the flag, magenta the problem.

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
const run = (at: number, line: number, travel = 450): MotionCue[] => [
	{ at, do: 'move', el: 'hl', to: `ln-${line}`, dur: 350 },
	{ at, do: 'move', el: 'fx', to: `a-m${line}`, dur: travel },
	pulse(at + travel, `m-${line}`),
];

const all = (prefix: string, count = 8) => Array.from({ length: count }, (_, i) => `${prefix}-${i}`);

/** The window moves one tile forward and the character under it lands in `c`. */
const read = (at: number, i: number, intoC = true): Cues[] => [
	{ at, do: 'move', el: 'win', to: `a-t${i}`, dur: 500 },
	i > 0 ? [swap(at + 250, `gl-${i - 1}`, `sp-${i - 1}`), intoC ? swap(at + 400, `vc-${i - 1}`, `vc-${i}`) : [], enter(at + 350, `gl-${i}`)] : [],
];

/** Takes the window back to the first tile while hidden: a new run of the program. */
const rewind = (at: number, ...seen: string[]): Cues[] => [
	clear(at, 'win', ...seen),
	{ at: at + 400, do: 'move', el: 'win', to: 'a-t0', dur: 100 },
	enter(at + 600, 'win', 'gl-0'),
];

type Kind = 'start' | 'inside' | 'space' | 'space-out';

/**
 * One pass of the loop over tile `i`, then the next read. `words` is the counter
 * before the pass; the trace column of the character is filled at the end.
 */
const trace = (t: number, i: number, kind: Kind, words = 0): Cues[] => {
	const body: Cues[] =
		kind === 'start'
			? [
					run(t + 900, 12),
					run(t + 1400, 13),
					swap(t + 1800, `vw-${words}`, `vw-${words + 1}`),
					run(t + 1900, 14),
					{ at: t + 2000, do: 'move', el: 'mark', to: 'a-in', dur: 500 },
				]
			: kind === 'inside'
				? [run(t + 900, 12), pulse(t + 1600, 'mark')]
				: [
						run(t + 900, 11),
						kind === 'space' ? { at: t + 1400, do: 'move', el: 'mark', to: 'a-out', dur: 500 } : pulse(t + 1500, 'mark'),
					];
	return [run(t, 9), run(t + 450, 10), body, enter(t + 2100, `tc-${i}`, `tf-${i}`, `tw-${i}`), run(t + 2300, 16), read(t + 2500, i + 1)];
};

const windowStep = timed(
	say(
		'Un texto es una secuencia: una ventana muestra un solo carácter por vez, el actual.',
		'A text is a sequence: a window shows only one character at a time, the current one.',
	),
	say('Solo avanza, nunca retrocede, hasta el final: el salto de línea `\\n`.', 'It only moves forward, never back, until the end: the newline `\\n`.'),
);
const schemeStep = timed(
	say(
		'El recorrido lee antes del ciclo; luego evalúa la condición, trata `c` y vuelve a leer.',
		'It reads once before the loop; then it checks the condition, processes `c` and reads again.',
	),
	say(
		'`c` es un `int`: `getchar` devuelve cualquier carácter y además `EOF`, que no es un carácter.',
		'`c` is an `int`: `getchar` returns any character and also `EOF`, which is not a character.',
	),
);
const naiveStep = timed(
	say('Primera idea: contar los espacios y sumar 1. Aquí hay dos espacios seguidos.', 'First idea: count the spaces and add 1. Here there are two spaces in a row.'),
	say('Da 3, pero hay 2 palabras. No hay que contar espacios, sino comienzos de palabra.', 'It gives 3, but there are 2 words. Do not count spaces: count word starts.'),
);
const flagStep = timed(
	say(
		'La bandera `en_palabra` recuerda una sola cosa del pasado: si estás dentro o fuera.',
		'The flag `in_word` remembers just one thing from the past: are you inside or outside.',
	),
	say(
		'Una palabra comienza si `c` no es un espacio y la bandera es falsa: ahí se cuenta.',
		'A word starts if `c` is not a space and the flag is false: that is when it is counted.',
	),
);
const firstStep = timed(
	say('`e`: estabas fuera, así que `palabras` pasa a 1 y la bandera, a verdadero.', '`m`: you were outside, so `words` becomes 1 and the flag becomes true.'),
	say('`l`: ya estás dentro, no suma. El espacio baja la bandera a falso.', '`y`: already inside, nothing is added. The space sets the flag to false.'),
	[9600, say('El segundo espacio no cambia nada: ya estabas fuera.', 'The second space changes nothing: you were already outside.')],
);
const restStep = timed(
	say('`s` comienza otra palabra: `palabras` pasa a 2. La `o` y la `l` no suman.', '`s` starts another word: `words` becomes 2. The `u` and the `n` add nothing.'),
	[8800, say('Llega `\\n`: la condición es falsa, no se trata y el ciclo termina.', '`\\n` arrives: the condition is false, it is not processed and the loop ends.')],
	say('La última palabra ya estaba contada, porque se cuentan comienzos.', 'The last word was already counted, because starts are what get counted.'),
);
const casesStep = timed(
	say('Con una línea vacía, la condición es falsa desde el principio: muestra 0.', 'With an empty line the condition is false from the start: it shows 0.'),
	say('Los espacios al principio o al final no agregan palabras: `␣el␣sol␣` da 2.', 'Leading or trailing spaces add no words: `␣my␣sun␣` gives 2.'),
);
const closeStep = timed(
	say('Cada carácter se lee una sola vez y solo se guardan unas pocas variables.', 'Each character is read only once and only a few variables are kept.'),
	say(
		'Un texto diez veces más largo tarda diez veces más, con la misma memoria: constante.',
		'A text ten times longer takes ten times longer, with the same memory: constant.',
	),
);

const trackIds = ['lane-in', 'ring', 'lane-out', 'lane-space', 'lane-start'];
const moduleIds = ['m-8', 'm-9', 'm-10', 'm-11', 'm-12', 'm-13', 'm-14', 'm-16', 'm-19'];

export const script: AnimationScript = {
	chapters: [
		{ id: 'sequence', label: { es: 'La secuencia', en: 'The sequence' } },
		{ id: 'scheme', label: { es: 'El recorrido', en: 'The traversal' } },
		{ id: 'naive', label: { es: 'Contar espacios', en: 'Counting spaces' } },
		{ id: 'flag', label: { es: 'La bandera', en: 'The flag' } },
		{ id: 'trace', label: { es: 'Carácter por carácter', en: 'Character by character' } },
		{ id: 'edges', label: { es: 'Los casos límite', en: 'Edge cases' } },
	],
	steps: [
		// ─── Scene 1. The sequence ──────────────────────────────────────────
		{
			id: 'window',
			chapter: 'sequence',
			scene: 'journey',
			title: { es: 'Una ventana sobre el texto', en: 'A window over the text' },
			subtitles: windowStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-tape', 1800),
					all('t').map((el, i): MotionCue => ({ at: 200 + i * 140, do: 'enter', el, dur: 350 })),
					enter(1800, 'win', 'gl-0'),
					[1, 2, 3].map((i) => read(2600 + (i - 1) * 1100, i, false)),
					[4, 5, 6, 7].map((i) => read(windowStep.start(1) + 400 + (i - 4) * 900, i, false)),
					enter(windowStep.start(1), 'forward'),
					pulse(windowStep.start(1) + 4200, 't-7'),
				),
			},
		},

		// ─── Scene 2. The traversal scheme ──────────────────────────────────
		{
			id: 'scheme',
			chapter: 'scheme',
			scene: 'journey',
			title: { es: 'Leer, preguntar, tratar, leer', en: 'Read, check, process, read' },
			subtitles: schemeStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 2000),
					rewind(0, 'gl-7', ...all('sp', 7)),
					clear(0, 'forward'),
					enter(300, 'ed', 'file'),
					{ at: 600, do: 'draw', el: 'ring', dur: 1200 },
					enter(900, ...moduleIds),
					['lane-in', 'lane-out', 'lane-space', 'lane-start'].map((el): MotionCue => ({ at: 1200, do: 'draw', el, dur: 800 })),
					enter(1500, 'cell-c', 'name-c', 'vc-0'),
					enter(2200, 'hl', 'fx'),
					run(2300, 8),
					pulse(3000, 'vc-0'),
					run(3400, 9),
					run(4400, 10),
					run(5400, 16),
					read(5600, 1),
					run(6600, 9),
					pulse(schemeStep.start(1) + 600, 'name-c'),
					enter(schemeStep.start(1) + 1400, 'eof'),
					pulse(schemeStep.start(1) + 3200, 'eof'),
				),
			},
		},

		// ─── Scene 3. The naive idea ────────────────────────────────────────
		{
			id: 'naive',
			chapter: 'naive',
			scene: 'journey',
			title: { es: 'Espacios más uno', en: 'Spaces plus one' },
			subtitles: naiveStep.list,
			motion: {
				cues: seq(
					clear(0, 'win', 'gl-1', 'sp-0', 'vc-1', 'eof', 'hl', 'fx', 'cell-c', 'name-c'),
					enter(500, ...all('sp')),
					enter(1800, 'bad-2'),
					enter(2500, 'bad-3'),
					enter(3300, 'calc-spaces'),
					pulse(naiveStep.start(1), 'calc-spaces'),
					enter(naiveStep.start(1) + 900, 'word-1'),
					enter(naiveStep.start(1) + 1500, 'word-2'),
					enter(naiveStep.start(1) + 2100, 'calc-words'),
					pulse(naiveStep.start(1) + 3400, 'calc-words'),
				),
			},
		},

		// ─── Scene 4. The flag ──────────────────────────────────────────────
		{
			id: 'flag',
			chapter: 'flag',
			scene: 'journey',
			title: { es: 'Dentro o fuera de una palabra', en: 'Inside or outside a word' },
			subtitles: flagStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 2000),
					clear(0, 'bad-2', 'bad-3', 'calc-spaces', 'calc-words', 'word-1', 'word-2'),
					enter(400, 'cell-c', 'name-c'),
					enter(600, 'flag', 'gate'),
					enter(1200, 'cell-w', 'name-w'),
					enter(1600, 'mark'),
					enter(1800, 'vw-0'),
					enter(2000, 'hl'),
					{ at: 2100, do: 'move', el: 'hl', to: 'ln-5', dur: 400 },
					pulse(3000, 'mark'),
					{ at: 3800, do: 'move', el: 'mark', to: 'a-in', dur: 900 },
					{ at: 5200, do: 'move', el: 'mark', to: 'a-out', dur: 900 },
					enter(flagStep.start(1), 'fx'),
					run(flagStep.start(1), 12),
					enter(flagStep.start(1) + 700, 'rule'),
					run(flagStep.start(1) + 1900, 13),
					pulse(flagStep.start(1) + 2500, 'cell-w'),
					run(flagStep.start(1) + 3200, 14),
					pulse(flagStep.start(1) + 3900, 'gate'),
				),
			},
		},

		// ─── Scene 5. The trace ─────────────────────────────────────────────
		{
			id: 'trace-first',
			chapter: 'trace',
			scene: 'journey',
			title: { es: 'La primera palabra y los espacios', en: 'The first word and the spaces' },
			subtitles: firstStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-all', 1600),
					clear(0, 'rule'),
					enter(0, 'table', 'cmd-1'),
					{ at: 300, do: 'type', el: 'in-1', dur: 900 },
					rewind(200, ...all('sp')),
					swap(800, 'vc-1', 'vc-0'),
					run(900, 8),
					trace(1500, 0, 'start', 0),
					trace(firstStep.start(1), 1, 'inside'),
					trace(firstStep.start(1) + 3200, 2, 'space'),
					trace(firstStep.start(2), 3, 'space-out'),
				),
			},
		},
		{
			id: 'trace-rest',
			chapter: 'trace',
			scene: 'journey',
			title: { es: 'La segunda palabra y el final', en: 'The second word and the end' },
			subtitles: restStep.list,
			motion: {
				cues: seq(
					trace(200, 4, 'start', 1),
					trace(3100, 5, 'inside'),
					trace(6000, 6, 'inside'),
					run(restStep.start(1) + 400, 9, 700),
					enter(restStep.start(1) + 1200, 'false'),
					run(restStep.start(1) + 3200, 19, 900),
					{ at: restStep.start(1) + 4200, do: 'type', el: 'out-1', dur: 800 },
					pulse(restStep.start(2) + 600, 'vw-2'),
					pulse(restStep.start(2) + 1500, 'tw-4'),
				),
			},
		},

		// ─── Scene 6. Edge cases and close ──────────────────────────────────
		{
			id: 'cases',
			chapter: 'edges',
			scene: 'journey',
			title: { es: 'Línea vacía y espacios sueltos', en: 'Empty line and stray spaces' },
			subtitles: casesStep.list,
			motion: {
				cues: seq(
					shot(0, 'shot-near', 1800),
					clear(0, 'false', 'table', ...all('tc', 7), ...all('tf', 7), ...all('tw', 7), 'cmd-1', 'in-1', 'out-1', 'win', 'gl-7', ...all('sp', 7), 'vc-7', ...all('t'), 'cell-c', 'name-c'),
					swap(300, 'vw-2', 'vw-0'),
					{ at: 300, do: 'move', el: 'mark', to: 'a-out', dur: 500 },
					enter(500, 'case-empty', 'cmd-2'),
					{ at: 900, do: 'type', el: 'in-2', dur: 500 },
					run(1600, 8),
					run(2600, 9, 600),
					run(3800, 19, 800),
					{ at: 4700, do: 'type', el: 'out-2', dur: 600 },
					clear(casesStep.start(1), 'cmd-2', 'in-2', 'out-2'),
					enter(casesStep.start(1) + 400, 'case-edges', 'cmd-3'),
					{ at: casesStep.start(1) + 800, do: 'type', el: 'in-3', dur: 900 },
					run(casesStep.start(1) + 2000, 10),
					run(casesStep.start(1) + 2600, 11),
					run(casesStep.start(1) + 3400, 13),
					swap(casesStep.start(1) + 3800, 'vw-0', 'vw-2'),
					run(casesStep.start(1) + 4300, 19, 600),
					{ at: casesStep.start(1) + 5000, do: 'type', el: 'out-3', dur: 600 },
				),
			},
		},
		{
			id: 'close',
			chapter: 'edges',
			scene: 'journey',
			title: { es: 'Una lectura por carácter', en: 'One read per character' },
			subtitles: closeStep.list,
			motion: {
				cues: seq(
					{ at: 0, do: 'camera', to: 'all', dur: 2600 },
					clear(0, 'case-empty', 'case-edges', 'fx', 'hl'),
					enter(600, ...all('t'), ...all('sp'), 'cell-c', 'name-c'),
					enter(1600, 'once'),
					trackIds.map((el): MotionCue => ({ at: 2200, do: 'flow', el })),
					all('t').map((el, i) => pulse(2600 + i * 300, el)),
					enter(closeStep.start(1), 'memory'),
					pulse(closeStep.start(1) + 900, 'cell-c'),
					pulse(closeStep.start(1) + 1500, 'cell-w'),
					pulse(closeStep.start(1) + 2100, 'flag'),
				),
			},
		},
	],
};
