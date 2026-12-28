import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: one lap at a time. The upper circuit is the `while` countdown: its condition
// decides each lap and `contador` brings it closer to false. The lower circuit is the
// `for` over a belt of numbers: `continue` is the shortcut back, `break` the way out.

/** One lap of the `while` circuit; `round` 0 prints 3, 1 prints 2, 2 prints 1. */
const lap = (at: number, round: number): Cues[] => [
	run(at, 3, 'while'),
	run(at + 700, 4, 'say'),
	type(at + 1100, `out-${round}`, 450),
	run(at + 1400, 5, 'minus'),
	swap(at + 1800, `counter-v${round}`, `counter-v${round + 1}`),
];

/** The `for` takes the next number from the belt. */
const take = (at: number, n: number): Cues[] => [
	run(at, 1, 'for', 400),
	n > 1 ? exit(at, `tile-${n - 1}`) : [],
	pulse(at + 100, `tile-${n}`),
	n > 1 ? swap(at + 250, `number-v${n - 2}`, `number-v${n - 1}`) : enter(at + 250, 'number-v0'),
];

/** An odd number crosses both checks and is printed. */
const odd = (at: number, n: number, row: number): Cues[] => [
	take(at, n),
	run(at + 700, 2, 'even', 400),
	run(at + 1300, 4, 'big', 400),
	run(at + 1900, 6, 'print', 400),
	type(at + 2350, `odd-${row}`, 250),
];

/** An even number takes the shortcut: `continue` goes straight back to the `for`. */
const even = (at: number, n: number): Cues[] => [take(at, n), run(at + 700, 2, 'even', 400), run(at + 1300, 3, 'continue', 400)];

const TILES = Array.from({ length: 10 }, (_, i) => i + 1);

export const film: Film = {
	slug: 'bucles-python',
	course: 'python',
	lesson: 'bucles',
	title: l('Una vuelta por vez: los bucles', 'One lap at a time: loops'),
	description: l(
		'Un corto que recorre dos circuitos: la condición de `while` que decide cada vuelta, los números que entrega `range`, el atajo de `continue` y la salida de `break`.',
		'A short film over two circuits: the `while` condition that decides each lap, the numbers `range` hands out, the `continue` shortcut and the `break` exit.',
	),
	language: 'python',
	programs: [
		{
			file: l('despegue.py', 'liftoff.py'),
			source: l(
				`contador = 3

while contador > 0:
    print(f"Quedan {contador}")
    contador -= 1

print("¡Despegue!")`,
				`counter = 3

while counter > 0:
    print(f"{counter} left")
    counter -= 1

print("Lift off!")`,
			),
		},
		{
			file: l('impares.py', 'odds.py'),
			source: l(
				`for numero in range(1, 10):
    if numero % 2 == 0:
        continue
    if numero > 6:
        break
    print(numero)`,
				`for number in range(1, 10):
    if number % 2 == 0:
        continue
    if number > 6:
        break
    print(number)`,
			),
		},
	],
	console: [
		{ id: 'out-0', row: 0, text: l('Quedan 3', '3 left') },
		{ id: 'out-1', row: 1, text: l('Quedan 2', '2 left') },
		{ id: 'out-2', row: 2, text: l('Quedan 1', '1 left') },
		{ id: 'out-3', row: 3, text: l('¡Despegue!', 'Lift off!') },
		{ id: 'odd-0', row: 0, text: '1' },
		{ id: 'odd-1', row: 1, text: '3' },
		{ id: 'odd-2', row: 2, text: '5' },
	],
	scene: [
		// The `while` circuit
		{ kind: 'track', id: 'ring', points: [[640, 96], [770, 176], [640, 256], [510, 176]], closed: true },
		{ kind: 'track', id: 'ring-out', points: [[640, 96], [836, 96]] },
		{ kind: 'box', id: 'while', x: 640, y: 88, w: 46, d: 24, top: '> 0 ?', front: '3' },
		{ kind: 'box', id: 'say', x: 770, y: 168, w: 46, d: 24, top: 'print', front: '4' },
		{ kind: 'box', id: 'minus', x: 640, y: 248, w: 46, d: 24, top: '- 1', front: '5' },
		{ kind: 'box', id: 'minus-gone', x: 640, y: 248, w: 46, d: 24, tone: 'ghost' },
		{ kind: 'box', id: 'liftoff', x: 838, y: 88, w: 46, d: 24, tone: 'violet', top: 'print', front: '7' },
		{ kind: 'box', id: 'counter', x: 452, y: 112, w: 44, d: 24, h: 18, tone: 'flow', name: l('contador', 'counter'), front: '1', values: ['3', '2', '1', '0'] },
		{ kind: 'chip', id: 'true', x: 640, y: 176, lines: [l('verdadera: otra vuelta', 'true: one more lap')], tone: 'flow' },
		{ kind: 'chip', id: 'false', x: 640, y: 176, lines: [l('falsa: sale', 'false: it leaves')], tone: 'violet' },
		{ kind: 'chip', id: 'endless', x: 640, y: 176, lines: [l('siempre 3: nunca termina', 'always 3: it never ends')], tone: 'magenta' },

		// The belt of numbers and the `for` circuit
		{ kind: 'track', id: 'belt', points: [[352, 384], [928, 384]] },
		...TILES.map((n) => ({
			kind: 'box' as const,
			id: `tile-${n}`,
			x: 304 + n * 62,
			y: 376,
			w: 28,
			d: 15,
			h: 10,
			top: String(n),
			tone: n === 10 ? ('ghost' as const) : ('steel' as const),
		})),
		{ kind: 'chip', id: 'excluded', x: 864, y: 334, lines: [l('10: no se incluye', '10: not included')], tone: 'magenta' },
		{ kind: 'track', id: 'path', points: [[400, 528], [760, 528], [760, 612], [400, 612]], closed: true },
		{ kind: 'track', id: 'shortcut', points: [[520, 528], [520, 612]], tone: 'violet' },
		{ kind: 'track', id: 'way-out', points: [[640, 528], [640, 456], [880, 456]], tone: 'magenta' },
		{ kind: 'box', id: 'for', x: 400, y: 520, w: 46, d: 24, top: 'for', front: '1' },
		{ kind: 'box', id: 'even', x: 520, y: 520, w: 46, d: 24, top: l('¿par?', 'even?'), front: '2' },
		{ kind: 'box', id: 'big', x: 640, y: 520, w: 46, d: 24, top: '> 6 ?', front: '4' },
		{ kind: 'box', id: 'print', x: 760, y: 520, w: 46, d: 24, top: 'print', front: '6' },
		{ kind: 'box', id: 'continue', x: 520, y: 604, w: 52, d: 24, tone: 'violet', top: 'continue', front: '3' },
		{ kind: 'box', id: 'break', x: 760, y: 448, w: 46, d: 24, tone: 'magenta', top: 'break', front: '5' },
		{ kind: 'text', id: 'end', x: 884, y: 456, text: l('fin', 'end'), align: 'start', tone: 'magenta' },
		{ kind: 'box', id: 'number', x: 890, y: 590, w: 44, d: 24, h: 18, tone: 'flow', name: l('numero', 'number'), values: TILES.slice(0, 7).map(String) },
		{ kind: 'chip', id: 'use-while', x: 640, y: 312, lines: [l('while: hasta que cambie la condición', 'while: until the condition changes')], tone: 'flow' },
		{ kind: 'chip', id: 'use-for', x: 640, y: 672, lines: [l('for: un elemento por vuelta', 'for: one element per lap')], tone: 'violet' },
	],
	shots: [
		{ id: 'shot-while', x: 646, y: 176, zoom: 1.3 },
		{ id: 'shot-for', x: 640, y: 500, zoom: 1.06 },
	],
	start: 'while',
	answers: [
		{ question: '¿Cuándo evalúa while su condición?', es: 'antes de cada vuelta', en: 'before each lap' },
		{ question: '¿Qué hace que un while termine?', es: 'acerca la condición a ser falsa', en: 'brings the condition closer to false' },
		{ question: '¿Qué pasa si nada cambia en el bloque?', es: 'el bucle no termina nunca', en: 'the loop never ends' },
		{ question: '¿range incluye el final?', es: 'el 10 no se incluye', en: '10 is not included' },
		{ question: '¿Qué hace continue?', es: 'pasa a la siguiente vuelta', en: 'moves on to the next lap' },
		{ question: '¿Qué hace break?', es: 'sale del bucle de inmediato', en: 'leaves the loop at once' },
	],
	chapters: [
		{ id: 'while', label: l('while', 'while') },
		{ id: 'endless', label: l('Sin fin', 'Endless') },
		{ id: 'range', label: l('for y range', 'for and range') },
		{ id: 'continue', label: l('continue', 'continue') },
		{ id: 'break', label: l('break', 'break') },
		{ id: 'close', label: l('Cuál usar', 'Which one to use') },
	],
	steps: [
		// ─── Scene 1. The condition decides each lap ────────────────────────
		step({
			id: 'condition',
			chapter: 'while',
			title: l('La condición decide', 'The condition decides'),
			captions: [
				say('`while` evalúa su condición antes de cada vuelta.', '`while` checks its condition before each lap.'),
				say('Si es verdadera, el flujo entra al bloque, lo ejecuta completo y vuelve a preguntar.', 'If it is true, the flow enters the block, runs all of it and asks once more.'),
			],
			cues: (at) => [
				shot(0, 'shot-while', 1600),
				draw(300, 'ring', 1200),
				enter(900, 'while', 'say', 'minus'),
				enter(1300, 'counter', 'counter-v0'),
				draw(1500, 'ring-out'),
				enter(1900, 'liftoff'),
				enter(2100, 'hl', 'fx'),
				run(2400, 3, 'while'),
				pulse(3100, 'counter-v0'),
				enter(at(1), 'true'),
				lap(at(1) + 500, 0),
				run(at(1) + 3200, 3, 'while'),
			],
		}),
		step({
			id: 'countdown',
			chapter: 'while',
			title: l('Hasta que sea falsa', 'Until it is false'),
			captions: [
				say('Restar 1 acerca la condición a ser falsa: 2, 1 y por fin 0.', 'Subtracting 1 brings the condition closer to false: 2, 1 and at last 0.'),
				say('Con 0 ya no se cumple: el flujo sale y sigue con la línea que está después.', 'With 0 it no longer holds: the flow leaves and goes on with the line after the block.'),
			],
			cues: (at) => [
				lap(200, 1),
				lap(2700, 2),
				run(at(1) + 200, 3, 'while'),
				swap(at(1) + 900, 'true', 'false'),
				run(at(1) + 2200, 7, 'liftoff', 800),
				type(at(1) + 3100, 'out-3', 600),
			],
		}),

		// ─── Scene 2. The missing update ────────────────────────────────────
		step({
			id: 'endless',
			chapter: 'endless',
			title: l('Si nada cambia', 'If nothing changes'),
			captions: [
				say('Quita la resta y `contador` vale 3 para siempre: el bucle no termina nunca.', 'Remove the subtraction and `counter` stays at 3 forever: the loop never ends.'),
				say('Cuando te pase, detén el programa con Ctrl+C y busca qué variable no cambia.', 'When it happens, stop the program with Ctrl+C and look for the variable that never changes.'),
			],
			cues: (at) => [
				exit(0, 'false', 'minus', 'out-0', 'out-1', 'out-2', 'out-3'),
				swap(200, 'counter-v3', 'counter-v0'),
				enter(400, 'minus-gone'),
				run(700, 3, 'while'),
				[0, 1, 2].map((i) => [
					run(1300 + i * 1500, 4, 'say', 400),
					type(1700 + i * 1500, 'out-0', 300),
					move(2000 + i * 1500, 'fx', 'a-minus', 350),
					run(2400 + i * 1500, 3, 'while', 350),
				]),
				enter(3000, 'endless'),
				pulse(at(1) + 300, 'counter'),
				pulse(at(1) + 1600, 'minus-gone'),
				exit(at(1) + 2800, 'fx'),
			],
		}),

		// ─── Scene 3. The belt of numbers ───────────────────────────────────
		step({
			id: 'range',
			chapter: 'range',
			title: l('Una cinta de números', 'A belt of numbers'),
			captions: [
				say('`for` recorre una secuencia: toma un elemento por vuelta y se detiene solo al final.', '`for` walks a sequence: it takes one element per lap and stops by itself at the end.'),
				say('`range(1, 10)` entrega del 1 al 9: el 10 no se incluye.', '`range(1, 10)` hands out 1 to 9: 10 is not included.'),
			],
			cues: (at) => [
				shot(0, 'shot-for', 2000),
				exit(0, 'endless', 'out-0', 'hl', 'ed', 'file'),
				enter(500, 'ed-2', 'file-2'),
				draw(900, 'belt', 900),
				TILES.slice(0, 9).map((n) => enter(1300 + n * 160, `tile-${n}`)),
				draw(2900, 'path', 1000),
				enter(3300, 'for', 'even', 'big', 'print', 'number'),
				line(at(1) - 200, 1),
				enter(at(1), 'hl'),
				pulse(at(1) + 700, 'tile-1'),
				pulse(at(1) + 1300, 'tile-9'),
				enter(at(1) + 2100, 'tile-10'),
				enter(at(1) + 2500, 'excluded'),
			],
		}),

		// ─── Scene 4. The shortcut ──────────────────────────────────────────
		step({
			id: 'odd-and-even',
			chapter: 'continue',
			title: l('El atajo de continue', 'The continue shortcut'),
			captions: [
				say('El 1 no es par ni mayor que 6: cruza las dos preguntas y se muestra.', '1 is neither even nor greater than 6: it crosses both checks and is printed.'),
				say('El 2 es par: `continue` pasa a la siguiente vuelta y no llega a `print`.', '2 is even: `continue` moves on to the next lap and never reaches `print`.'),
			],
			cues: (at) => [
				exit(0, 'excluded', 'tile-10'),
				move(0, 'fx', 'a-for', 100),
				enter(400, 'fx'),
				odd(700, 1, 0),
				draw(at(1) - 400, 'shortcut', 500),
				enter(at(1), 'continue'),
				even(at(1) + 600, 2),
				pulse(at(1) + 3400, 'print'),
			],
		}),
		step({
			id: 'three-to-six',
			chapter: 'continue',
			title: l('Impares sí, pares no', 'Odds yes, evens no'),
			captions: [
				say('El 3 y el 5 hacen el camino completo. El 4 y el 6 toman el atajo.', '3 and 5 take the whole way. 4 and 6 take the shortcut.'),
				say('El bucle sigue vivo: `continue` solo abandona la vuelta actual.', 'The loop is still alive: `continue` only gives up the current lap.'),
			],
			cues: (at) => [odd(100, 3, 1), even(2800, 4), odd(4800, 5, 2), even(at(1) + 2200, 6), run(at(1) + 4200, 1, 'for', 400)],
		}),

		// ─── Scene 5. The way out ───────────────────────────────────────────
		step({
			id: 'break',
			chapter: 'break',
			title: l('La salida de break', 'The break exit'),
			captions: [
				say('El 7 es impar, pero es mayor que 6: `break` sale del bucle de inmediato.', '7 is odd, but it is greater than 6: `break` leaves the loop at once.'),
				say('El 8 y el 9 quedan en la cinta: el bucle terminó antes de pedirlos.', '8 and 9 stay on the belt: the loop ended before asking for them.'),
			],
			cues: (at) => [
				draw(0, 'way-out', 700),
				enter(400, 'break', 'end'),
				take(900, 7),
				run(1700, 2, 'even', 400),
				run(2500, 4, 'big', 400),
				run(3400, 5, 'break', 700),
				pulse(at(1) + 500, 'tile-8'),
				pulse(at(1) + 1200, 'tile-9'),
			],
		}),

		// ─── Scene 6. The whole system ──────────────────────────────────────
		step({
			id: 'close',
			chapter: 'close',
			title: l('Dos circuitos', 'Two circuits'),
			captions: [
				say('Usa `for` cuando sabes qué vas a recorrer: una cadena, un `range`.', 'Use `for` when you know what you will walk through: a string, a `range`.'),
				say('Usa `while` cuando dependes de una condición que cambia dentro del bloque.', 'Use `while` when you depend on a condition that changes inside the block.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'fx', 'hl', 'minus-gone'),
				enter(400, 'minus'),
				enter(1200, 'use-for'),
				flow(1400, 'path'),
				enter(at(1), 'use-while'),
				flow(at(1) + 200, 'ring'),
				pulse(at(1) + 1800, 'counter'),
			],
		}),
	],
};
