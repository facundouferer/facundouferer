import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: what you type arrives as text. A converter turns it into a number (`Parse`, or
// `TryParse` when it may come wrong), and only then can the operators work on it.

/** A piece of text leaves the keyboard, is read and reaches the converter. */
const keyIn = (at: number, chip: string): Cues[] => [
	pulse(at, 'keys'),
	enter(at, chip),
	move(at + 300, chip, 'at-read', 700),
	pulse(at + 1000, 'read'),
];

export const film: Film = {
	slug: 'operadores-y-entrada-de-datos-csharp',
	course: 'csharp',
	lesson: 'operadores-y-entrada-de-datos',
	title: l('Del teclado al cálculo', 'From the keyboard to the math'),
	description: l(
		'Un corto que sigue lo que escribes: llega como texto, `Parse` o `TryParse` lo convierten en número y los operadores calculan y comparan con él.',
		'A short film that follows what you type: it arrives as text, `Parse` or `TryParse` turn it into a number and the operators calculate and compare with it.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'app.cs',
			source: l(
				`Console.Write("¿Cómo te llamas? ");
string nombre = Console.ReadLine() ?? "";
Console.WriteLine($"Hola, {nombre}.");`,
				`Console.Write("What is your name? ");
string name = Console.ReadLine() ?? "";
Console.WriteLine($"Hello, {name}.");`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int cantidad = int.Parse(Console.ReadLine() ?? "0");
decimal precio = decimal.Parse(Console.ReadLine() ?? "0");

Console.WriteLine($"Total: {cantidad * precio:F2}");`,
				`int quantity = int.Parse(Console.ReadLine() ?? "0");
decimal price = decimal.Parse(Console.ReadLine() ?? "0");

Console.WriteLine($"Total: {quantity * price:F2}");`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`string texto = Console.ReadLine() ?? "";
bool esNumero = int.TryParse(texto, out int numero);

Console.WriteLine($"Conversión correcta: {esNumero}");
Console.WriteLine($"Valor obtenido: {numero}");`,
				`string text = Console.ReadLine() ?? "";
bool isNumber = int.TryParse(text, out int number);

Console.WriteLine($"Conversion succeeded: {isNumber}");
Console.WriteLine($"Value obtained: {number}");`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int total = int.Parse(Console.ReadLine() ?? "0");
int minutos = total / 60;
int segundos = total % 60;

Console.WriteLine($"{minutos} min {segundos} s");`,
				`int total = int.Parse(Console.ReadLine() ?? "0");
int minutes = total / 60;
int seconds = total % 60;

Console.WriteLine($"{minutes} min {seconds} s");`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`bool valido = int.TryParse(Console.ReadLine(), out int n);
bool enRango = valido && n >= 1 && n <= 10;

Console.WriteLine($"Válido: {valido}");
Console.WriteLine($"En rango: {enRango}");`,
				`bool valid = int.TryParse(Console.ReadLine(), out int n);
bool inRange = valid && n >= 1 && n <= 10;

Console.WriteLine($"Valid: {valid}");
Console.WriteLine($"In range: {inRange}");`,
			),
		},
	],
	console: [
		{ id: 'ask', row: 0, text: l('¿Cómo te llamas? ', 'What is your name? ') },
		{ id: 'hello', row: 0, text: l('¿Cómo te llamas? Hola, Lucía.', 'What is your name? Hello, Lucía.') },
		{ id: 'total', row: 0, text: 'Total: 7.50' },
		{ id: 'ok', row: 0, text: l('Conversión correcta: False', 'Conversion succeeded: False') },
		{ id: 'value', row: 1, text: l('Valor obtenido: 0', 'Value obtained: 0') },
		{ id: 'time', row: 0, text: '3 min 20 s' },
		{ id: 'valid', row: 0, text: l('Válido: True', 'Valid: True') },
		{ id: 'range', row: 1, text: l('En rango: True', 'In range: True') },
	],
	scene: [
		{ kind: 'track', id: 'in', points: [[640, 96], [640, 302]] },
		{ kind: 'box', id: 'keys', x: 640, y: 96, w: 60, d: 28, top: l('teclado', 'keyboard') },
		{ kind: 'box', id: 'read', x: 640, y: 192, w: 62, d: 30, tone: 'flow', top: 'ReadLine' },
		{ kind: 'box', id: 'name', x: 800, y: 214, w: 56, d: 28, tone: 'flow', name: l('nombre', 'name'), front: 'string', values: ['"Lucía"'] },
		{ kind: 'box', id: 'parse', x: 640, y: 304, w: 62, d: 30, h: 20, tone: 'violet', top: 'Parse' },
		{ kind: 'box', id: 'tryparse', x: 640, y: 304, w: 62, d: 30, h: 20, tone: 'violet', top: 'TryParse' },

		{ kind: 'box', id: 'quantity', x: 536, y: 420, w: 54, d: 28, tone: 'flow', name: l('cantidad', 'quantity'), front: 'int', values: ['3'] },
		{ kind: 'box', id: 'price', x: 744, y: 420, w: 54, d: 28, tone: 'flow', name: l('precio', 'price'), front: 'decimal', values: ['2.50'] },
		{ kind: 'box', id: 'product', x: 640, y: 512, w: 58, d: 28, tone: 'violet', top: '×', values: [] },
		{ kind: 'chip', id: 'sum', x: 640, y: 566, lines: ['3 × 2.50 = 7.50'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'glued', x: 808, y: 312, lines: [l('sin convertir:', 'not converted:'), '"2" + "3" = "23"'], tone: 'magenta' },

		{ kind: 'box', id: 'number', x: 536, y: 420, w: 54, d: 28, tone: 'flow', name: l('numero', 'number'), front: 'int', values: ['0'] },
		{ kind: 'box', id: 'flag', x: 744, y: 420, w: 54, d: 28, tone: 'magenta', name: l('esNumero', 'isNumber'), front: 'bool', values: ['False'] },
		{ kind: 'chip', id: 'no-stop', x: 640, y: 502, lines: [l('no detiene el programa', 'the program does not stop')], tone: 'violet' },

		{ kind: 'box', id: 'seconds-all', x: 640, y: 402, w: 54, d: 28, tone: 'flow', top: '200', front: 'total' },
		{ kind: 'track', id: 'to-min', points: [[600, 420], [536, 492]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'to-sec', points: [[680, 420], [744, 492]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'minutes', x: 532, y: 516, w: 58, d: 28, tone: 'violet', name: l('minutos', 'minutes'), front: '/ 60', values: ['3'] },
		{ kind: 'box', id: 'seconds', x: 748, y: 516, w: 58, d: 28, tone: 'violet', name: l('segundos', 'seconds'), front: '% 60', values: ['20'] },
		{ kind: 'chip', id: 'split', x: 640, y: 586, lines: ['200 = 3 × 60 + 20'], tone: 'flow', mono: true },

		{ kind: 'box', id: 'n', x: 640, y: 420, w: 54, d: 28, tone: 'flow', top: 'n = 7' },
		{ kind: 'box', id: 'c1', x: 500, y: 532, w: 54, d: 26, name: l('valido', 'valid'), values: ['True'] },
		{ kind: 'box', id: 'c2', x: 640, y: 532, w: 54, d: 26, name: 'n >= 1', values: ['True'] },
		{ kind: 'box', id: 'c3', x: 780, y: 532, w: 54, d: 26, name: 'n <= 10', values: ['True'] },
		{ kind: 'text', id: 'and1', x: 570, y: 540, text: '&&', look: 'char', tone: 'violet' },
		{ kind: 'text', id: 'and2', x: 710, y: 540, text: '&&', look: 'char', tone: 'violet' },
		{ kind: 'box', id: 'inrange', x: 640, y: 650, w: 58, d: 26, tone: 'violet', name: l('enRango', 'inRange'), values: ['True'] },
		{ kind: 'chip', id: 'short', x: 790, y: 618, lines: [l('si la primera es False,', 'if the first one is False,'), l('el resto no se evalúa', 'the rest is not evaluated')], tone: 'magenta' },

		{ kind: 'chip', id: 'k-name', x: 640, y: 96, lines: ['"Lucía"'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k-3', x: 640, y: 96, lines: ['"3"'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k-250', x: 640, y: 96, lines: ['"2.50"'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k-abc', x: 640, y: 96, lines: ['"abc"'], tone: 'magenta', mono: true, travels: true },
		{ kind: 'chip', id: 'k-200', x: 640, y: 96, lines: ['"200"'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'k-7', x: 640, y: 96, lines: ['"7"'], tone: 'flow', mono: true, travels: true },
	],
	anchors: [
		{ id: 'at-read', x: 640, y: 148 },
		{ id: 'at-parse', x: 640, y: 258 },
		{ id: 'at-name', x: 800, y: 214 },
	],
	shots: [
		{ id: 'shot-read', x: 672, y: 214, zoom: 1.5 },
		{ id: 'shot-parse', x: 660, y: 312, zoom: 1.2 },
		{ id: 'shot-ops', x: 640, y: 356, zoom: 1.1 },
		{ id: 'shot-check', x: 650, y: 378, zoom: 1.06 },
	],
	start: 'keys',
	answers: [
		{ question: '¿Qué devuelve `ReadLine`?', es: 'la devuelve como texto', en: 'returns it as text' },
		{ question: '¿Qué pasa si sumas textos?', es: 'une los textos', en: 'joins the texts' },
		{ question: '¿Qué hace `Parse` con un texto inválido?', es: 'el programa se detiene', en: 'the program stops' },
		{ question: '¿Qué devuelve `TryParse`?', es: 'devuelve `False` y deja 0', en: 'returns `False` and leaves 0' },
		{ question: '¿Qué dan `/` y `%` con enteros?', es: 'descarta los decimales', en: 'drops the decimals' },
		{ question: '¿Qué es el cortocircuito?', es: 'el segundo no se evalúa', en: 'the second one is not evaluated' },
	],
	chapters: [
		{ id: 'read', label: l('ReadLine', 'ReadLine') },
		{ id: 'convert', label: l('Texto y número', 'Text and number') },
		{ id: 'parse', label: l('Parse', 'Parse') },
		{ id: 'try', label: l('TryParse', 'TryParse') },
		{ id: 'divide', label: l('/ y %', '/ and %') },
		{ id: 'logic', label: l('Comparar', 'Compare') },
	],
	steps: [
		step({
			id: 'read',
			chapter: 'read',
			title: l('Lo que escribes es texto', 'What you type is text'),
			captions: [
				say('`Console.ReadLine` espera una línea y la devuelve como texto.', '`Console.ReadLine` waits for a line and returns it as text.'),
				say('Con `?? ""` usas una cadena vacía si no llega ningún texto.', 'With `?? ""` you get an empty string if no text arrives.'),
				say('El texto queda en `nombre` y el programa lo usa para saludar.', 'The text is stored in `name` and the program uses it to say hello.'),
			],
			cues: (at) => [
				shot(0, 'shot-read', 1400),
				draw(200, 'in', 900),
				enter(500, 'keys', 'read'),
				enter(1100, 'hl', 'fx'),
				line(1200, 1),
				type(1500, 'ask', 700),
				line(at(1) - 900, 2),
				keyIn(at(1) - 700, 'k-name'),
				pulse(at(1) + 1500, 'read'),
				enter(at(2) - 700, 'name'),
				move(at(2) - 300, 'k-name', 'at-name', 800),
				exit(at(2) + 500, 'k-name'),
				enter(at(2) + 600, 'name-v0'),
				line(at(2) + 1700, 3),
				swap(at(2) + 2100, 'ask', 'hello'),
			],
		}),
		step({
			id: 'not-a-number',
			chapter: 'convert',
			title: l('Texto no es número', 'Text is not a number'),
			captions: [
				say('Aunque escribas un 3, llega el texto `"3"`: con textos, `+` une los textos.', 'Even if you type a 3, the text `"3"` arrives: with text, `+` joins the texts.'),
				say('Para calcular, primero hay que convertir ese texto en un número.', 'To calculate, that text must first be converted into a number.'),
			],
			cues: (at) => [
				shot(0, 'shot-parse', 1700),
				exit(0, 'ed', 'file', 'hello', 'name', 'name-v0', 'fx'),
				enter(400, 'ed-2', 'file-2'),
				line(600, 1),
				keyIn(900, 'k-3'),
				enter(2500, 'glued'),
				pulse(3800, 'glued'),
				enter(at(1), 'parse'),
				pulse(at(1) + 800, 'parse'),
				move(at(1) + 1400, 'k-3', 'at-parse', 900),
				pulse(at(1) + 2400, 'parse'),
			],
		}),
		step({
			id: 'parse',
			chapter: 'parse',
			title: l('Parse convierte', 'Parse converts'),
			captions: [
				say('`int.Parse` saca el número 3 del texto; `decimal.Parse` hace lo mismo con 2.50.', '`int.Parse` takes the number 3 out of the text; `decimal.Parse` does the same with 2.50.'),
				say('Ahora sí puedes multiplicar: el total es 7.50, con dos decimales por `F2`.', 'Now you can multiply: the total is 7.50, with two decimals thanks to `F2`.'),
				say('Si el texto no es un número válido, `Parse` falla y el programa se detiene.', 'If the text is not a valid number, `Parse` fails and the program stops.'),
			],
			cues: (at) => [
				exit(0, 'glued', 'k-3'),
				enter(400, 'quantity'),
				enter(800, 'quantity-v0'),
				pulse(800, 'parse'),
				line(1900, 2),
				keyIn(2100, 'k-250'),
				move(3400, 'k-250', 'at-parse', 700),
				exit(4200, 'k-250'),
				enter(4200, 'price', 'price-v0'),
				line(at(1), 4),
				enter(at(1) + 300, 'product'),
				pulse(at(1) + 800, 'quantity', 'price'),
				enter(at(1) + 1300, 'sum'),
				type(at(1) + 2200, 'total', 500),
				pulse(at(2) + 600, 'parse'),
				pulse(at(2) + 2600, 'parse'),
			],
		}),
		step({
			id: 'try',
			chapter: 'try',
			title: l('TryParse no rompe', 'TryParse does not crash'),
			captions: [
				say('`TryParse` intenta convertir `"abc"` y avisa con un `bool` si pudo.', '`TryParse` tries to convert `"abc"` and reports with a `bool` whether it could.'),
				say('No pudo: devuelve `False` y deja 0 en la variable marcada con `out`.', 'It could not: it returns `False` and leaves 0 in the variable marked with `out`.'),
				say('El programa sigue en marcha, así que puedes controlar entradas que vienen mal.', 'The program keeps running, so you can handle input that comes in wrong.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'total', 'quantity', 'quantity-v0', 'price', 'price-v0', 'product', 'sum', 'parse'),
				enter(300, 'ed-3', 'file-3', 'tryparse'),
				line(600, 1),
				keyIn(900, 'k-abc'),
				line(2400, 2),
				move(2600, 'k-abc', 'at-parse', 800),
				pulse(3500, 'tryparse'),
				enter(at(1), 'flag', 'flag-v0'),
				exit(at(1), 'k-abc'),
				enter(at(1) + 1200, 'number', 'number-v0'),
				line(at(2) - 700, 4),
				type(at(2) - 300, 'ok', 600),
				line(at(2) + 600, 5),
				type(at(2) + 1000, 'value', 500),
				enter(at(2) + 1800, 'no-stop'),
			],
		}),
		step({
			id: 'divide',
			chapter: 'divide',
			title: l('División entera y resto', 'Integer division and remainder'),
			captions: [
				say('Con dos enteros, `/` descarta los decimales: 200 entre 60 da 3.', 'With two integers, `/` drops the decimals: 200 divided by 60 gives 3.'),
				say('`%` entrega lo que sobra de esa división: quedan 20 segundos.', '`%` gives what is left over from that division: 20 seconds remain.'),
				say('Así, 200 segundos son 3 minutos y 20 segundos.', 'So 200 seconds are 3 minutes and 20 seconds.'),
			],
			cues: (at) => [
				shot(0, 'shot-ops', 1700),
				exit(0, 'ed-3', 'file-3', 'ok', 'value', 'flag', 'flag-v0', 'number', 'number-v0', 'no-stop', 'tryparse'),
				enter(300, 'ed-4', 'file-4', 'parse'),
				line(600, 1),
				keyIn(800, 'k-200'),
				move(2100, 'k-200', 'at-parse', 700),
				exit(2900, 'k-200'),
				enter(2900, 'seconds-all'),
				line(at(1) - 2400, 2),
				draw(at(1) - 2200, 'to-min', 500),
				enter(at(1) - 1800, 'minutes', 'minutes-v0'),
				line(at(1), 3),
				draw(at(1) + 200, 'to-sec', 500),
				enter(at(1) + 700, 'seconds', 'seconds-v0'),
				enter(at(2), 'split'),
				line(at(2) + 800, 5),
				type(at(2) + 1200, 'time', 600),
			],
		}),
		step({
			id: 'logic',
			chapter: 'logic',
			title: l('Comparar y combinar', 'Compare and combine'),
			captions: [
				say('Cada comparación produce un `bool`: con `n` igual a 7, las dos son verdaderas.', 'Every comparison produces a `bool`: with `n` equal to 7, both are true.'),
				say('`&&` pide que todo sea verdadero, así que `enRango` queda en `True`.', '`&&` needs everything to be true, so `inRange` ends up `True`.'),
				say('Si `valido` fuera falso, ya está decidido: el segundo no se evalúa. Es el cortocircuito.', 'If `valid` were false, it is settled: the second one is not evaluated. That is short-circuiting.'),
			],
			cues: (at) => [
				shot(0, 'shot-check', 1700),
				exit(0, 'ed-4', 'file-4', 'time', 'seconds-all', 'to-min', 'to-sec', 'minutes', 'minutes-v0', 'seconds', 'seconds-v0', 'split'),
				enter(300, 'ed-5', 'file-5', 'tryparse'),
				exit(300, 'parse'),
				line(600, 1),
				keyIn(800, 'k-7'),
				move(2100, 'k-7', 'at-parse', 700),
				exit(2900, 'k-7'),
				enter(2900, 'n'),
				enter(3300, 'c1', 'c1-v0'),
				line(3900, 2),
				enter(4200, 'c2', 'c2-v0'),
				enter(4800, 'c3', 'c3-v0'),
				enter(at(1), 'and1', 'and2'),
				enter(at(1) + 900, 'inrange', 'inrange-v0'),
				line(at(1) + 2200, 4),
				type(at(1) + 2500, 'valid', 400),
				line(at(1) + 3200, 5),
				type(at(1) + 3500, 'range', 400),
				enter(at(2), 'short'),
				pulse(at(2) + 600, 'c1'),
				pulse(at(2) + 3000, 'c2', 'c3'),
			],
		}),
		step({
			id: 'recap',
			chapter: 'logic',
			title: l('Primero convertir, después operar', 'Convert first, operate after'),
			captions: [
				say('El recorrido es siempre el mismo: leer texto, convertirlo y recién entonces operar.', 'The path is always the same: read text, convert it and only then operate on it.'),
				say('Si la entrada puede venir mal, elige `TryParse` y revisa su respuesta.', 'If the input may come in wrong, choose `TryParse` and check its answer.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'short', 'hl'),
				flow(900, 'in'),
				pulse(900, 'keys'),
				pulse(1900, 'read'),
				pulse(2900, 'tryparse'),
				pulse(3900, 'n'),
				pulse(at(1) + 600, 'tryparse'),
				pulse(at(1) + 1900, 'c1'),
				pulse(at(1) + 2600, 'inrange'),
			],
		}),
	],
};
