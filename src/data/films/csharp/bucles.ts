import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film, SceneItem } from '../types';

// Story: taking 4825 apart. Each lap of a `while` cuts the last digit off the number
// and adds it to an accumulator, and a trace table writes down every lap. Then the
// same accumulator is filled by a `do while`, which checks only after the body.

/** One digit of the number: its own tile, so a lap can cut it off. */
const tile = (digit: number, x: number): SceneItem => ({ kind: 'box', id: `d${digit}`, x, y: 134, w: 28, d: 17, h: 18, tone: 'flow', top: String(digit) });

/** One lap: check, take the last digit, add it, print, shorten the number. */
const lap = (at: number, i: number, digit: number, pace = 1): Cues[] => {
	const t = (ms: number) => at + ms * pace;
	return [
		run(t(0), 4, 'cond', 350),
		run(t(700), 6, 'mod', 350),
		pulse(t(900), `d${digit}`),
		enter(t(1100), `c${digit}`),
		move(t(1300), `c${digit}`, 'at-digit', 600),
		exit(t(1900), `c${digit}`),
		i === 0 ? enter(t(1950), 'digit-v0') : swap(t(1950), `digit-v${i - 1}`, `digit-v${i}`),
		run(t(2500), 7, 'add', 350),
		pulse(t(2700), 'digit'),
		swap(t(2950), `total-v${i}`, `total-v${i + 1}`),
		run(t(3500), 8, 'add', 100),
		type(t(3650), `out-${i}`, 300),
		run(t(4200), 9, 'shrink', 350),
		exit(t(4500), `d${digit}`),
		enter(t(4800), `trace-r${i}`),
	];
};

export const film: Film = {
	slug: 'bucles-csharp',
	course: 'csharp',
	lesson: 'bucles',
	title: l('Desarmar un número vuelta por vuelta', 'Taking a number apart, lap by lap'),
	description: l(
		'Un corto donde un `while` le quita la última cifra a 4825 en cada vuelta y la suma en un acumulador, con una tabla de seguimiento; después entra `do while`.',
		'A short film where a `while` cuts the last digit off 4825 on every lap and adds it to an accumulator, with a trace table; then `do while` takes over.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'app.cs',
			source: l(
				`int numero = 4825;
int suma = 0;

while (numero > 0)
{
    int digito = numero % 10;
    suma += digito;
    Console.WriteLine($"{digito} -> {suma}");
    numero /= 10;
}`,
				`int number = 4825;
int sum = 0;

while (number > 0)
{
    int digit = number % 10;
    sum += digit;
    Console.WriteLine($"{digit} -> {sum}");
    number /= 10;
}`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int suma = 0;
int numero;

do
{
    int.TryParse(Console.ReadLine(), out numero);
    suma += numero;
}
while (numero != 0);

Console.WriteLine($"Total: {suma}");`,
				`int sum = 0;
int number;

do
{
    int.TryParse(Console.ReadLine(), out number);
    sum += number;
}
while (number != 0);

Console.WriteLine($"Total: {sum}");`,
			),
		},
	],
	console: [
		{ id: 'out-0', row: 0, text: '5 -> 5' },
		{ id: 'out-1', row: 1, text: '2 -> 7' },
		{ id: 'out-2', row: 2, text: '8 -> 15' },
		{ id: 'out-3', row: 3, text: '4 -> 19' },
		{ id: 'out-total', row: 0, text: 'Total: 20' },
	],
	scene: [
		{ kind: 'track', id: 'body', points: [[484, 244], [484, 524]] },
		{ kind: 'track', id: 'back', points: [[484, 524], [386, 524], [386, 244], [484, 244]], tone: 'violet', look: 'wire', arrow: true },
		{ kind: 'text', id: 'num-name', x: 520, y: 138, text: l('numero', 'number'), tone: 'flow' },
		tile(4, 596),
		tile(8, 656),
		tile(2, 716),
		tile(5, 776),
		{ kind: 'box', id: 'zero', x: 776, y: 134, w: 28, d: 17, h: 18, tone: 'magenta', top: '0' },

		{ kind: 'box', id: 'cond', x: 484, y: 240, w: 58, d: 29, tone: 'violet', top: '> 0 ?', front: '4' },
		{ kind: 'box', id: 'mod', x: 484, y: 334, w: 58, d: 29, top: '% 10', front: '6' },
		{ kind: 'box', id: 'add', x: 484, y: 428, w: 58, d: 29, top: '+=', front: '7' },
		{ kind: 'box', id: 'shrink', x: 484, y: 522, w: 58, d: 29, top: '/ 10', front: '9' },

		{ kind: 'box', id: 'digit', x: 640, y: 334, w: 44, d: 26, tone: 'flow', name: l('digito', 'digit'), values: ['5', '2', '8', '4'] },
		{ kind: 'box', id: 'total', x: 780, y: 270, w: 56, d: 32, h: 26, tone: 'violet', name: l('suma', 'sum'), values: ['0', '5', '7', '15', '19'] },
		{ kind: 'table', id: 'trace', x: 612, y: 424, cols: [74, 66, 86], rowH: 28, header: [l('digito', 'digit'), l('suma', 'sum'), l('numero', 'number')], rows: [['5', '5', '482'], ['2', '7', '48'], ['8', '15', '4'], ['4', '19', '0']] },

		// `do while`: the same accumulator, but the question comes last
		{ kind: 'box', id: 'read', x: 484, y: 334, w: 62, d: 29, tone: 'flow', top: 'ReadLine', front: '6' },
		{ kind: 'box', id: 'add2', x: 484, y: 428, w: 58, d: 29, top: '+=', front: '7' },
		{ kind: 'box', id: 'cond2', x: 484, y: 522, w: 58, d: 29, tone: 'violet', top: '!= 0 ?', front: '9' },
		{ kind: 'box', id: 'total2', x: 780, y: 334, w: 56, d: 32, h: 26, tone: 'violet', name: l('suma', 'sum'), values: ['0', '4', '10', '20'] },
		{ kind: 'box', id: 'input', x: 640, y: 236, w: 58, d: 29, top: l('teclado', 'keyboard') },

		{ kind: 'chip', id: 'true', x: 602, y: 240, lines: [l('verdadera', 'true')], tone: 'flow' },
		{ kind: 'chip', id: 'false', x: 620, y: 240, lines: [l('falsa: sale', 'false: exits')], tone: 'violet' },
		{ kind: 'chip', id: 'never', x: 700, y: 598, lines: [l('con 0 desde el inicio: no entra', 'starting at 0: it never enters'), l('suma queda en 0', 'sum stays 0')], tone: 'violet' },
		{ kind: 'chip', id: 'forever', x: 700, y: 598, lines: [l('sin /= 10 el número no cambia:', 'without /= 10 the number stays:'), l('ciclo infinito', 'infinite loop')], tone: 'magenta' },
		{ kind: 'chip', id: 'outside', x: 780, y: 356, lines: [l('declarada fuera', 'declared outside')], tone: 'violet' },
		{ kind: 'chip', id: 'c5', x: 776, y: 132, lines: ['5'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'c2', x: 716, y: 132, lines: ['2'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'c8', x: 656, y: 132, lines: ['8'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'c4', x: 596, y: 132, lines: ['4'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k4', x: 640, y: 232, lines: ['4'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k6', x: 640, y: 232, lines: ['6'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k10', x: 640, y: 232, lines: ['10'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k0', x: 640, y: 232, lines: ['0'], tone: 'magenta', mono: true, travels: true },
	],
	anchors: [
		{ id: 'at-digit', x: 640, y: 334 },
		{ id: 'at-read', x: 556, y: 312 },
		{ id: 'at-total', x: 780, y: 334 },
	],
	shots: [
		{ id: 'shot-top', x: 614, y: 260, zoom: 1.36 },
		{ id: 'shot-loop', x: 614, y: 362, zoom: 1.27 },
	],
	start: 'cond',
	answers: [
		{ question: '¿Cuándo evalúa `while` su condición?', es: 'antes de cada vuelta', en: 'before each lap' },
		{ question: '¿Qué hacen `% 10` y `/= 10`?', es: 'obtiene la última cifra', en: 'gets the last digit' },
		{ question: '¿Dónde se declara un acumulador?', es: 'fuera del bucle', en: 'outside the loop' },
		{ question: '¿Cuándo termina el bucle?', es: 'la condición ya es falsa', en: 'the condition is now false' },
		{ question: '¿Qué causa un ciclo infinito?', es: 'no modificar la variable de la condición', en: 'not changing the variable in the condition' },
		{ question: '¿En qué se diferencia `do while`?', es: 'al menos una vez', en: 'at least once' },
	],
	chapters: [
		{ id: 'check', label: l('while', 'while') },
		{ id: 'lap', label: l('Una vuelta', 'One lap') },
		{ id: 'sum', label: l('Acumular', 'Accumulate') },
		{ id: 'end', label: l('El final', 'The end') },
		{ id: 'traps', label: l('Casos límite', 'Edge cases') },
		{ id: 'dowhile', label: l('do while', 'do while') },
	],
	steps: [
		step({
			id: 'check',
			chapter: 'check',
			title: l('La pregunta va primero', 'The question comes first'),
			captions: [
				say('Tenemos 4825 y queremos sumar sus cifras sin saber de antemano cuántas son.', 'We have 4825 and want to add up its digits without knowing in advance how many there are.'),
				say('`suma` es un acumulador: empieza en 0 y se declara fuera del bucle.', '`sum` is an accumulator: it starts at 0 and is declared outside the loop.'),
				say('`while` comprueba la condición antes de cada vuelta: 4825 es mayor que 0.', '`while` checks the condition before each lap: 4825 is greater than 0.'),
			],
			cues: (at) => [
				shot(0, 'shot-top', 1400),
				enter(300, 'num-name', 'd4', 'd8', 'd2', 'd5'),
				enter(900, 'hl'),
				line(900, 1),
				pulse(2200, 'd5'),
				line(at(1), 2),
				enter(at(1) + 200, 'total', 'total-v0'),
				enter(at(1) + 1400, 'outside'),
				line(at(2), 4),
				draw(at(2), 'body', 900),
				enter(at(2) + 400, 'cond'),
				enter(at(2) + 700, 'fx'),
				run(at(2) + 900, 4, 'cond', 600),
				enter(at(2) + 2200, 'true'),
			],
		}),
		step({
			id: 'first-lap',
			chapter: 'lap',
			title: l('Cortar la última cifra', 'Cutting the last digit'),
			captions: [
				say('`% 10` obtiene la última cifra, 5, y la deja en `digito`.', '`% 10` gets the last digit, 5, and leaves it in `digit`.'),
				say('Se suma al acumulador y se muestra: `5 -> 5`.', 'It is added to the accumulator and printed: `5 -> 5`.'),
				say('`/= 10` elimina esa cifra del número: ahora quedan 482.', '`/= 10` removes that digit from the number: now 482 is left.'),
			],
			cues: (at) => [
				shot(0, 'shot-loop', 1500),
				exit(0, 'outside', 'true'),
				enter(300, 'mod', 'digit', 'add', 'shrink', 'trace'),
				draw(700, 'back', 900),
				lap(1200, 0, 5, 1.45),
				pulse(at(2) + 1200, 'd2'),
				flow(at(2) + 2000, 'back'),
			],
		}),
		step({
			id: 'two-laps',
			chapter: 'sum',
			title: l('El acumulador crece', 'The accumulator grows'),
			captions: [
				say('Otra vuelta: sale el 2 y `suma` pasa de 5 a 7.', 'Another lap: 2 comes out and `sum` goes from 5 to 7.'),
				say('Y otra: sale el 8 y `suma` llega a 15. La tabla anota cada vuelta.', 'And another: 8 comes out and `sum` reaches 15. The table records each lap.'),
				say('Si `suma` se declarara dentro del bucle, se reiniciaría en cada vuelta.', 'If `sum` were declared inside the loop, it would reset on every lap.'),
			],
			cues: (at) => [
				lap(0, 1, 2),
				lap(at(1), 2, 8, 0.95),
				pulse(at(2) + 400, 'total'),
				pulse(at(2) + 2200, 'add'),
				pulse(at(2) + 3600, 'trace'),
			],
		}),
		step({
			id: 'exit',
			chapter: 'end',
			title: l('La condición se vuelve falsa', 'The condition turns false'),
			captions: [
				say('Queda el 4: se suma, `suma` llega a 19 y el número queda en 0.', 'Only 4 is left: it is added, `sum` reaches 19 and the number becomes 0.'),
				say('Ahora 0 no es mayor que 0: la condición ya es falsa y el bucle termina.', 'Now 0 is not greater than 0: the condition is now false and the loop ends.'),
			],
			cues: (at) => [
				lap(0, 3, 4),
				enter(5200, 'zero'),
				run(at(1) + 600, 4, 'cond', 600),
				enter(at(1) + 1400, 'false'),
				pulse(at(1) + 2600, 'zero'),
				pulse(at(1) + 3600, 'total-v4'),
			],
		}),
		step({
			id: 'traps',
			chapter: 'traps',
			title: l('Cero vueltas o infinitas', 'Zero laps or endless laps'),
			captions: [
				say('Si el número fuera 0 desde el principio, el cuerpo no se ejecutaría nunca.', 'If the number were 0 from the start, the body would never run.'),
				say('El error opuesto es no modificar la variable de la condición: el bucle no termina.', 'The opposite mistake is not changing the variable in the condition: the loop never ends.'),
			],
			cues: (at) => [
				exit(0, 'false', 'hl', 'fx'),
				enter(400, 'never'),
				pulse(1200, 'cond'),
				pulse(2400, 'zero'),
				pulse(3600, 'total'),
				exit(at(1), 'never'),
				enter(at(1) + 300, 'forever'),
				pulse(at(1) + 900, 'shrink'),
				flow(at(1) + 1500, 'back'),
				pulse(at(1) + 2600, 'cond'),
				flow(at(1) + 3400, 'back'),
				pulse(at(1) + 4400, 'cond'),
			],
		}),
		step({
			id: 'do-first',
			chapter: 'dowhile',
			title: l('Primero el cuerpo', 'The body goes first'),
			captions: [
				say('`do while` pregunta al final, así que el cuerpo se ejecuta al menos una vez.', '`do while` asks at the end, so the body runs at least once.'),
				say('Primero lee el 4 y lo suma; recién después pregunta si es distinto de 0.', 'First it reads the 4 and adds it; only then does it ask whether it differs from 0.'),
				say('Lo es, así que vuelve arriba y lee otro número.', 'It does, so it goes back up and reads another number.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'forever', 'num-name', 'zero', 'cond', 'mod', 'add', 'shrink', 'digit', 'digit-v3', 'total', 'total-v4', 'trace', 'trace-r0', 'trace-r1', 'trace-r2', 'trace-r3', 'out-0', 'out-1', 'out-2', 'out-3'),
				enter(400, 'ed-2', 'file-2', 'read', 'add2', 'cond2', 'total2', 'total2-v0', 'input'),
				line(600, 1),
				enter(900, 'hl'),
				line(2000, 4),
				enter(at(1) - 1200, 'fx'),
				run(at(1) - 900, 6, 'read', 500),
				enter(at(1), 'k4'),
				move(at(1) + 300, 'k4', 'at-read', 700),
				exit(at(1) + 1100, 'k4'),
				run(at(1) + 1400, 7, 'add2', 400),
				swap(at(1) + 1900, 'total2-v0', 'total2-v1'),
				run(at(1) + 3200, 9, 'cond2', 500),
				flow(at(2) + 600, 'back'),
				line(at(2) + 1200, 4),
			],
		}),
		step({
			id: 'do-rest',
			chapter: 'dowhile',
			title: l('Hasta recibir un cero', 'Until a zero arrives'),
			captions: [
				say('Con 6 y con 10 pasa lo mismo: `suma` sube a 10 y después a 20.', 'With 6 and with 10 the same happens: `sum` rises to 10 and then to 20.'),
				say('Llega el 0: suma 0, la condición es falsa y el programa muestra `Total: 20`.', 'Then 0 arrives: it adds 0, the condition is false and the program prints `Total: 20`.'),
				say('Usa `while` para preguntar antes y `do while` cuando necesitas una primera vuelta.', 'Use `while` to ask first, and `do while` when you need a first lap.'),
			],
			cues: (at) => [
				[['k6', 'total2-v1', 'total2-v2'], ['k10', 'total2-v2', 'total2-v3']].map(([key, from, to], i) => [
					run(i * 2500, 6, 'read', 300),
					enter(i * 2500 + 200, key),
					move(i * 2500 + 400, key, 'at-read', 500),
					exit(i * 2500 + 1000, key),
					run(i * 2500 + 1100, 7, 'add2', 300),
					swap(i * 2500 + 1500, from, to),
					run(i * 2500 + 2000, 9, 'cond2', 300),
				]),
				run(at(1), 6, 'read', 300),
				enter(at(1) + 200, 'k0'),
				move(at(1) + 400, 'k0', 'at-read', 600),
				exit(at(1) + 1100, 'k0'),
				run(at(1) + 1500, 7, 'add2', 300),
				run(at(1) + 2500, 9, 'cond2', 300),
				run(at(1) + 3600, 11, 'total2', 700),
				type(at(1) + 4400, 'out-total', 500),
				shot(at(2), 'shot-loop', 1200),
				pulse(at(2) + 1800, 'cond2'),
				pulse(at(2) + 3200, 'read'),
			],
		}),
	],
};
