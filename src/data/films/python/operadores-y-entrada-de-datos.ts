import { draw, enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text, Tone } from '../types';

// Story: what you type is born as text. `input` hands out a `str`, `+` would only glue it,
// `int` turns it into a number you can calculate with, `//` and `%` share things out and
// comparisons turn numbers into `True` or `False`.

const value = (id: string, x: number, y: number, top: Text, label?: Text, tone: Tone = 'flow', w = 56): SceneItem => ({
	kind: 'box',
	id,
	x,
	y,
	w,
	d: 26,
	h: 16,
	tone,
	top,
	label,
});

/** 17 candies, one orb each. Fifteen go to the plates, two stay. */
const CANDIES = Array.from({ length: 17 }, (_, i) => i);
const candyX = (i: number) => 440 + (i % 9) * 50 + (i >= 9 ? 25 : 0);
const candyY = (i: number) => (i < 9 ? 150 : 200);
const PLATES = [440, 540, 640, 740, 840];
/** Where candy `i` (0 to 14) lands: three per plate, side by side. */
const seat = (i: number) => ({ x: PLATES[i % 5] - 22 + Math.floor(i / 5) * 22, y: 368 });

const assign = (at: number, n: number, item: string): Cues[] => [line(at, n), move(at, 'fx', `a-${item}`, 500), enter(at + 300, item), pulse(at + 700, item)];

export const film: Film = {
	slug: 'operadores-y-entrada-de-datos-python',
	course: 'python',
	lesson: 'operadores-y-entrada-de-datos',
	title: l('Lo que escribes llega como texto', 'What you type arrives as text'),
	description: l(
		'Un corto que sigue lo que escribes en `input`: llega como texto, `int` lo convierte en número, `//` y `%` reparten y las comparaciones responden verdadero o falso.',
		'A short film following what you type into `input`: it arrives as text, `int` turns it into a number, `//` and `%` share out and comparisons answer true or false.',
	),
	language: 'python',
	programs: [
		{
			file: l('edad.py', 'age.py'),
			source: l(
				`nombre = input("Nombre: ")
nacimiento = int(input("Año de nacimiento: "))
edad = 2026 - nacimiento
print()
print(f"{nombre}, en 2026 cumples {edad} años")`,
				`name = input("Name: ")
birth_year = int(input("Year of birth: "))
age = 2026 - birth_year
print()
print(f"{name}, in 2026 you turn {age}")`,
			),
		},
		{
			file: l('sin convertir', 'without converting'),
			source: l(`"2" + "3"`, `"2" + "3"`),
		},
		{
			file: l('cuentas.py', 'math.py'),
			source: l(
				`a = 17
b = 5

print(f"Suma: {a + b}")
print(f"Resta: {a - b}")
print(f"Producto: {a * b}")
print(f"División: {a / b}")
print(f"División entera: {a // b}")
print(f"Resto: {a % b}")`,
				`a = 17
b = 5

print(f"Sum: {a + b}")
print(f"Difference: {a - b}")
print(f"Product: {a * b}")
print(f"Division: {a / b}")
print(f"Floor division: {a // b}")
print(f"Remainder: {a % b}")`,
			),
		},
		{
			file: l('acceso.py', 'access.py'),
			source: l(
				`edad = 20
tiene_entrada = False

print(edad >= 18)
print(edad >= 18 and tiene_entrada)
print(edad >= 18 or tiene_entrada)`,
				`age = 20
has_ticket = False

print(age >= 18)
print(age >= 18 and has_ticket)
print(age >= 18 or has_ticket)`,
			),
		},
	],
	console: [
		{ id: 'i-0', row: 0, text: l('Nombre: Lucía', 'Name: Lucy'), look: 'cmd' },
		{ id: 'i-1', row: 1, text: l('Año de nacimiento: 1995', 'Year of birth: 1995'), look: 'cmd' },
		{ id: 'i-2', row: 3, text: l('Lucía, en 2026 cumples 31 años', 'Lucy, in 2026 you turn 31') },
		{ id: 'g-0', row: 0, text: '>>> "2" + "3"', look: 'cmd' },
		{ id: 'g-1', row: 1, text: "'23'" },
		{ id: 'm-0', row: 0, text: l('División: 3.4', 'Division: 3.4') },
		{ id: 'm-1', row: 1, text: l('División entera: 3', 'Floor division: 3') },
		{ id: 'm-2', row: 2, text: l('Resto: 2', 'Remainder: 2') },
		{ id: 'c-0', row: 0, text: 'True' },
		{ id: 'c-1', row: 1, text: 'False' },
		{ id: 'c-2', row: 2, text: 'True' },
	],
	scene: [
		// The pipe: keyboard, text, int, number, result
		{ kind: 'track', id: 'pipe-1', points: [[640, 118], [640, 222]], arrow: true },
		{ kind: 'track', id: 'pipe-2', points: [[640, 324], [640, 372]], arrow: true },
		{ kind: 'track', id: 'pipe-3', points: [[640, 442], [640, 508]], arrow: true },
		{ kind: 'box', id: 'keys', x: 640, y: 118, w: 60, d: 30, tone: 'steel', top: 'input()' },
		{ kind: 'text', id: 'keys-name', x: 726, y: 118, text: l('lo que tecleas', 'what you type'), align: 'start', tone: 'steel' },
		value('raw', 640, 252, '"1995"', 'str', 'magenta'),
		value('cast', 640, 402, 'int()', undefined, 'violet'),
		value('number', 640, 540, '1995', 'int'),
		value('age', 830, 540, '31', l('edad', 'age'), 'violet'),
		value('year', 450, 540, '2026', 'int', 'steel'),
		{ kind: 'chip', id: 'always', x: 820, y: 252, lines: [l('siempre str', 'always a str')], tone: 'magenta' },
		{ kind: 'chip', id: 'minus', x: 640, y: 650, lines: ['2026 - 1995 = 31'], tone: 'violet', mono: true },

		// Gluing two texts
		value('two', 520, 250, '"2"', 'str', 'magenta', 46),
		value('three', 760, 250, '"3"', 'str', 'magenta', 46),
		{ kind: 'track', id: 'glue-l', points: [[520, 326], [520, 402], [574, 402]], tone: 'magenta' },
		{ kind: 'track', id: 'glue-r', points: [[760, 326], [760, 402], [706, 402]], tone: 'magenta' },
		value('plus', 640, 402, '+', undefined, 'steel', 56),
		{ kind: 'track', id: 'glue-out', points: [[640, 442], [640, 510]], tone: 'magenta', arrow: true },
		value('glued', 640, 540, '"23"', 'str', 'magenta'),
		{ kind: 'chip', id: 'not-five', x: 640, y: 650, lines: [l('une textos: no da 5', 'joins text: not 5')], tone: 'magenta' },

		// Sharing candies
		{ kind: 'text', id: 'candies-name', x: 640, y: 96, text: l('17 caramelos, 5 personas', '17 candies, 5 people'), tone: 'flow' },
		...PLATES.map((x, i): SceneItem => ({ kind: 'box', id: `plate-${i}`, x, y: 378, w: 46, d: 24, h: 12, tone: 'steel', front: l(`persona ${i + 1}`, `person ${i + 1}`) })),
		...CANDIES.map((i): SceneItem => ({ kind: 'orb', id: `candy-${i}`, x: candyX(i), y: candyY(i), r: 9, tone: i < 15 ? 'flow' : 'magenta', travels: true })),
		{ kind: 'chip', id: 'each', x: 640, y: 450, lines: [l('17 // 5 = 3 para cada uno', '17 // 5 = 3 for each')], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'rest', x: 800, y: 256, lines: [l('17 % 5 = 2 sobran', '17 % 5 = 2 left over')], tone: 'magenta', mono: true },
		{ kind: 'chip', id: 'exact', x: 640, y: 510, lines: [l('/ siempre devuelve float: 3.4', '/ always returns a float: 3.4')], tone: 'violet', mono: true },

		// Comparisons
		value('adult', 500, 210, 'True', l('edad >= 18', 'age >= 18')),
		value('ticket', 780, 210, 'False', l('tiene_entrada', 'has_ticket'), 'magenta'),
		{ kind: 'track', id: 'w-adult', points: [[500, 288], [500, 390], [574, 390]] },
		{ kind: 'track', id: 'w-ticket', points: [[780, 288], [780, 390], [706, 390]], tone: 'magenta' },
		value('and', 640, 390, 'and', l('ambas', 'both'), 'violet'),
		value('or', 640, 390, 'or', l('al menos una', 'at least one'), 'violet'),
		{ kind: 'track', id: 'w-out', points: [[640, 466], [640, 522]], arrow: true },
		value('no', 640, 558, 'False', undefined, 'magenta'),
		value('yes', 640, 558, 'True'),
		{ kind: 'chip', id: 'bools', x: 640, y: 120, lines: [l('cada comparación da un bool', 'each comparison gives a bool')], tone: 'flow' },

		// The whole route
		{ kind: 'chip', id: 'r-1', x: 830, y: 252, lines: [l('1. llega texto', '1. text arrives')], tone: 'magenta' },
		{ kind: 'chip', id: 'r-2', x: 830, y: 402, lines: [l('2. conviertes', '2. you convert')], tone: 'violet' },
		{ kind: 'chip', id: 'r-3', x: 830, y: 620, lines: [l('3. calculas', '3. you calculate')], tone: 'flow' },
	],
	anchors: CANDIES.slice(0, 15).map((i) => ({ id: `seat-${i}`, ...seat(i) })),
	shots: [
		{ id: 'shot-pipe', x: 640, y: 320, zoom: 1.2 },
		{ id: 'shot-calc', x: 640, y: 440, zoom: 1.2 },
		{ id: 'shot-share', x: 640, y: 300, zoom: 1.22 },
		{ id: 'shot-bool', x: 640, y: 360, zoom: 1.18 },
	],
	start: 'keys',
	answers: [
		{ question: '¿De qué tipo es lo que devuelve input?', es: 'siempre devuelve texto', en: 'always returns text' },
		{ question: '¿Cuánto da "2" + "3"?', es: 'da "23" y no 5', en: 'gives "23", not 5' },
		{ question: '¿Para qué sirve int?', es: 'convierte el texto en número', en: 'turns the text into a number' },
		{ question: '¿Qué hacen // y %?', es: 'y `%` da el resto', en: 'and `%` gives the remainder' },
		{ question: '¿Qué devuelve una comparación?', es: 'produce `True` o `False`', en: 'produces `True` or `False`' },
		{ question: '¿Cuándo es verdadero and?', es: 'exige que las dos sean verdaderas', en: 'needs both to be true' },
	],
	chapters: [
		{ id: 'input', label: l('input', 'input') },
		{ id: 'glue', label: l('Sin convertir', 'Unconverted') },
		{ id: 'convert', label: l('Convertir', 'Convert') },
		{ id: 'share', label: l('// y %', '// and %') },
		{ id: 'compare', label: l('Comparar', 'Compare') },
		{ id: 'close', label: l('El recorrido', 'The route') },
	],
	steps: [
		// ─── Scene 1. input hands out text ──────────────────────────────────
		step({
			id: 'input',
			chapter: 'input',
			title: l('Lo que tecleas es texto', 'What you type is text'),
			captions: [
				say('`input` muestra un mensaje, espera tu respuesta y devuelve lo escrito.', '`input` shows a message, waits for your answer and returns what you typed.'),
				say('Aunque escribas un año, siempre devuelve texto: un `str`.', 'Even if you type a year, it always returns text: a `str`.'),
				say('La persona escribe, presiona Enter y lo escrito vuelve al programa.', 'The person types, presses Enter and the typed text returns to the program.'),
			],
			cues: (at) => [
				shot(0, 'shot-pipe', 1500),
				enter(300, 'hl', 'fx', 'keys', 'keys-name'),
				line(400, 1),
				type(900, 'i-0', 900),
				line(at(1), 2),
				pulse(at(1) + 100, 'keys'),
				type(at(1) + 300, 'i-1', 900),
				draw(at(1) + 1300, 'pipe-1', 500),
				enter(at(1) + 1800, 'raw'),
				move(at(1) + 1900, 'fx', 'a-raw', 500),
				enter(at(1) + 2600, 'always'),
				pulse(at(2) + 300, 'keys'),
				pulse(at(2) + 1600, 'raw'),
				pulse(at(2) + 2800, 'always'),
			],
		}),

		// ─── Scene 2. Gluing is not adding ──────────────────────────────────
		step({
			id: 'glue',
			chapter: 'glue',
			title: l('Unir no es sumar', 'Joining is not adding'),
			captions: [
				say('Con texto, `+` une cadenas: `"2" + "3"` da `"23"` y no 5.', 'With text, `+` joins strings: `"2" + "3"` gives `"23"`, not 5.'),
				say('Por eso, si vas a calcular, primero hay que convertir.', 'That is why, to calculate, you have to convert first.'),
				say('Y `+` tampoco mezcla tipos: `"Total: " + 5` produce `TypeError`.', 'And `+` does not mix types: `"Total: " + 5` produces `TypeError`.'),
			],
			cues: (at) => [
				exit(0, 'pipe-1', 'raw', 'always', 'keys', 'keys-name', 'i-0', 'i-1', 'ed', 'file', 'hl', 'fx'),
				shot(0, 'shot-calc', 1500),
				enter(400, 'ed-2', 'file-2', 'two', 'three'),
				enter(800, 'hl'),
				line(800, 1),
				draw(1100, 'glue-l', 600),
				draw(1100, 'glue-r', 600),
				enter(1700, 'plus'),
				type(2000, 'g-0', 600),
				pulse(2700, 'plus'),
				draw(2900, 'glue-out', 400),
				enter(3400, 'glued'),
				type(3500, 'g-1', 300),
				enter(3900, 'not-five'),
				pulse(at(1) + 400, 'glued'),
				pulse(at(1) + 1500, 'not-five'),
				pulse(at(2) + 500, 'plus'),
				pulse(at(2) + 1700, 'two', 'three'),
				pulse(at(2) + 2900, 'glued'),
			],
		}),

		// ─── Scene 3. int and the calculation ───────────────────────────────
		step({
			id: 'convert',
			chapter: 'convert',
			title: l('int lo vuelve número', 'int makes it a number'),
			captions: [
				say('`int` convierte el texto en número: de `"1995"` sale 1995.', '`int` turns the text into a number: from `"1995"` comes 1995.'),
				say('Ahora sí puedes restar: 2026 menos 1995 es 31.', 'Now you can subtract: 2026 minus 1995 is 31.'),
				say('Si escribes algo que no es un número, `int` falla con `ValueError`.', 'If you type something that is not a number, `int` fails with `ValueError`.'),
			],
			cues: (at) => [
				exit(0, 'two', 'three', 'glue-l', 'glue-r', 'plus', 'glue-out', 'glued', 'not-five', 'g-0', 'g-1', 'ed-2', 'file-2', 'hl'),
				shot(0, 'shot-pipe', 1400),
				enter(300, 'ed', 'file', 'raw', 'pipe-1', 'keys', 'i-0', 'i-1'),
				enter(600, 'hl', 'fx'),
				line(700, 2),
				draw(900, 'pipe-2', 400),
				enter(1200, 'cast'),
				move(1400, 'fx', 'a-cast', 500),
				pulse(2000, 'cast'),
				shot(2200, 'shot-calc', 1500),
				draw(2200, 'pipe-3', 400),
				enter(2700, 'number'),
				line(at(1), 3),
				enter(at(1) + 200, 'year', 'minus'),
				enter(at(1) + 900, 'age'),
				move(at(1) + 900, 'fx', 'a-age', 700),
				line(at(1) + 2000, 5),
				type(at(1) + 2100, 'i-2', 700),
				pulse(at(2) + 500, 'cast'),
				pulse(at(2) + 1800, 'raw'),
			],
		}),

		// ─── Scene 4. Sharing out ───────────────────────────────────────────
		step({
			id: 'share',
			chapter: 'share',
			title: l('Repartir 17 entre 5', 'Sharing 17 among 5'),
			captions: [
				say('`//` divide y redondea hacia abajo: a cada persona le tocan 3.', '`//` divides and rounds down: each person gets 3.'),
				say('Y `%` da el resto: después de repartir sobran 2 caramelos.', 'And `%` gives the remainder: after sharing, 2 candies are left.'),
				say('En cambio, `/` siempre devuelve un `float`: aquí, 3.4.', 'In contrast, `/` always returns a `float`: here, 3.4.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'raw', 'pipe-1', 'pipe-2', 'pipe-3', 'keys', 'cast', 'number', 'age', 'year', 'minus', 'i-0', 'i-1', 'i-2', 'hl', 'fx'),
				shot(0, 'shot-share', 1500),
				enter(300, 'ed-3', 'file-3', 'candies-name', ...PLATES.map((_, i) => `plate-${i}`)),
				enter(600, ...CANDIES.map((i) => `candy-${i}`)),
				enter(700, 'hl'),
				line(800, 8),
				...[0, 1, 2].map((round) =>
					CANDIES.slice(round * 5, round * 5 + 5).map((i) => move(1100 + round * 1100 + (i % 5) * 120, `candy-${i}`, `seat-${i}`, 500)),
				),
				enter(4200, 'each'),
				type(4400, 'm-1', 500),
				line(at(1), 9),
				enter(at(1) + 300, 'rest'),
				pulse(at(1) + 900, 'candy-15', 'candy-16'),
				type(at(1) + 1200, 'm-2', 400),
				pulse(at(1) + 2200, 'candy-15', 'candy-16'),
				line(at(2), 7),
				enter(at(2) + 600, 'exact'),
				type(at(2) + 900, 'm-0', 500),
				pulse(at(2) + 1900, 'exact'),
			],
		}),

		// ─── Scene 5. Comparisons ───────────────────────────────────────────
		step({
			id: 'compare',
			chapter: 'compare',
			title: l('Preguntas de sí o no', 'Yes or no questions'),
			captions: [
				say('Una comparación como `edad >= 18` produce `True` o `False`.', 'A comparison such as `age >= 18` produces `True` or `False`.'),
				say('`and` exige que las dos sean verdaderas: sin entrada, da `False`.', '`and` needs both to be true: with no ticket, it gives `False`.'),
			],
			cues: (at) => [
				exit(0, 'candies-name', 'each', 'rest', 'exact', 'm-0', 'm-1', 'm-2', 'ed-3', 'file-3', 'hl', ...PLATES.map((_, i) => `plate-${i}`), ...CANDIES.map((i) => `candy-${i}`)),
				shot(0, 'shot-bool', 1500),
				enter(300, 'ed-4', 'file-4', 'bools'),
				enter(600, 'hl'),
				line(700, 4),
				enter(900, 'adult'),
				type(1500, 'c-0', 300),
				enter(2000, 'ticket'),
				line(at(1), 5),
				draw(at(1) + 100, 'w-adult', 700),
				draw(at(1) + 100, 'w-ticket', 700),
				enter(at(1) + 800, 'and'),
				draw(at(1) + 1400, 'w-out', 400),
				enter(at(1) + 1900, 'no'),
				type(at(1) + 2100, 'c-1', 300),
				pulse(at(1) + 3000, 'ticket'),
			],
		}),
		step({
			id: 'or',
			chapter: 'compare',
			title: l('Con una alcanza', 'One is enough'),
			captions: [
				say('Con `or` basta con que una sea verdadera: la misma entrada ahora da `True`.', 'With `or`, one true value is enough: the same inputs now give `True`.'),
				say('Y `not` devuelve lo contrario de un valor.', 'And `not` gives back the opposite of a value.'),
				say('Además, `and` y `or` se detienen apenas conocen el resultado.', 'Also, `and` and `or` stop as soon as the result is known.'),
			],
			cues: (at) => [
				line(200, 6),
				swap(600, 'and', 'or'),
				swap(1500, 'no', 'yes'),
				type(1900, 'c-2', 300),
				pulse(2600, 'adult'),
				pulse(3400, 'yes'),
				pulse(at(1) + 200, 'ticket'),
				pulse(at(1) + 1200, 'or'),
				pulse(at(2) + 500, 'adult'),
				pulse(at(2) + 1900, 'yes'),
			],
		}),

		// ─── Scene 6. The whole route ───────────────────────────────────────
		step({
			id: 'close',
			chapter: 'close',
			title: l('Pedir, convertir, calcular', 'Ask, convert, calculate'),
			captions: [
				say('El recorrido: `input` entrega texto y lo conviertes con `int` o `float`.', 'The route: `input` hands over text and you convert it with `int` or `float`.'),
				say('Con el número en la mano, calculas y comparas para saber qué pasa.', 'With the number in hand, you calculate and compare to know what happens.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'bools', 'adult', 'ticket', 'w-adult', 'w-ticket', 'or', 'w-out', 'yes', 'c-0', 'c-1', 'c-2', 'ed-4', 'file-4', 'hl'),
				enter(400, 'ed', 'file', 'keys', 'keys-name'),
				draw(900, 'pipe-1', 400),
				enter(1300, 'raw', 'r-1'),
				draw(1900, 'pipe-2', 400),
				enter(2300, 'cast', 'r-2'),
				draw(2900, 'pipe-3', 400),
				enter(3300, 'number', 'year', 'age', 'r-3'),
				enter(at(1) + 100, 'hl', 'fx'),
				line(at(1) + 300, 1),
				move(at(1) + 300, 'fx', 'a-keys', 300),
				line(at(1) + 900, 2),
				move(at(1) + 900, 'fx', 'a-cast', 500),
				line(at(1) + 1600, 3),
				move(at(1) + 1600, 'fx', 'a-age', 500),
				line(at(1) + 2200, 5),
				type(at(1) + 300, 'i-0', 400),
				type(at(1) + 800, 'i-1', 400),
				type(at(1) + 2000, 'i-2', 600),
			],
		}),
	],
};
