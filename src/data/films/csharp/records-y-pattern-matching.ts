import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: data declared in one line, a `record`, is equal when its values are, and copied
// with `with`. Then values go down a `switch`, branch by branch: the first shape that
// fits wins.

const branch = { kind: 'box' as const, w: 66, d: 28, h: 14, tone: 'violet' as const };
const rule = { kind: 'box' as const, w: 76, d: 26, h: 12, tone: 'violet' as const };
const result = { kind: 'text' as const, look: 'mono' as const, align: 'start' as const, tone: 'violet' as const };

export const film: Film = {
	slug: 'records-y-pattern-matching-csharp',
	course: 'csharp',
	lesson: 'records-y-pattern-matching',
	title: l('Igual por valor, elegido por forma', 'Equal by value, chosen by shape'),
	description: l(
		'Un corto con dos records de los mismos datos que son iguales, una copia con `with` y los valores que bajan por un `switch` hasta el primer patrón que encaja.',
		'A short film with two records of equal data that are equal, a copy made with `with` and values going down a `switch` to the first pattern that fits.',
	),
	language: 'csharp',
	programs: [
		{ file: l('puntos.cs', 'points.cs'), source: l(`var a = new Punto(2, 3);
var b = new Punto(2, 3);

Console.WriteLine(a);
Console.WriteLine(a == b);
Console.WriteLine(ReferenceEquals(a, b));

var c = a with { Y = 10 };
Console.WriteLine(c);
Console.WriteLine(a);

var (x, y) = c;
Console.WriteLine(x + y);

record Punto(int X, int Y);`, `var a = new Point(2, 3);
var b = new Point(2, 3);

Console.WriteLine(a);
Console.WriteLine(a == b);
Console.WriteLine(ReferenceEquals(a, b));

var c = a with { Y = 10 };
Console.WriteLine(c);
Console.WriteLine(a);

var (x, y) = c;
Console.WriteLine(x + y);

record Point(int X, int Y);`) },
		{ file: l('temperatura.cs', 'temperature.cs'), source: l(`static string Clasificar(int grados) => grados switch
{
    < 10 => "frío",
    >= 10 and < 25 => "templado",
    _ => "cálido"
};

Console.WriteLine(Clasificar(4));
Console.WriteLine(Clasificar(18));
Console.WriteLine(Clasificar(31));`, `static string Classify(int degrees) => degrees switch
{
    < 10 => "cold",
    >= 10 and < 25 => "mild",
    _ => "warm"
};

Console.WriteLine(Classify(4));
Console.WriteLine(Classify(18));
Console.WriteLine(Classify(31));`) },
		{ file: l('envio.cs', 'shipping.cs'), source: l(`string envio = pedido switch
{
    { Cliente.Pais: "PE" or "EC", Total: >= 100m } => "gratis",
    { Total: >= 500m } => "gratis",
    { Cliente.Pais: not "PE" } => "internacional",
    _ => "estándar"
};`, `string shipping = order switch
{
    { Customer.Country: "PE" or "EC", Total: >= 100m } => "free",
    { Total: >= 500m } => "free",
    { Customer.Country: not "PE" } => "international",
    _ => "standard"
};`) },
	],
	console: [
		{ id: 'pa', row: 0, text: l('Punto { X = 2, Y = 3 }', 'Point { X = 2, Y = 3 }') },
		{ id: 'true', row: 1, text: 'True' },
		{ id: 'false', row: 2, text: 'False' },
		{ id: 'pc', row: 0, text: l('Punto { X = 2, Y = 10 }', 'Point { X = 2, Y = 10 }') },
		{ id: 'pa-again', row: 1, text: l('Punto { X = 2, Y = 3 }', 'Point { X = 2, Y = 3 }') },
		{ id: 'sum', row: 2, text: '12' },
		{ id: 'cold', row: 0, text: l('frío', 'cold') },
		{ id: 'mild', row: 1, text: l('templado', 'mild') },
		{ id: 'warm', row: 2, text: l('cálido', 'warm') },
		{ id: 'free', row: 0, text: l('gratis', 'free') },
	],
	scene: [
		// Records
		{ kind: 'box', id: 'a', x: 510, y: 264, w: 62, d: 30, h: 20, tone: 'flow', name: 'a', top: 'X=2 Y=3' },
		{ kind: 'box', id: 'b', x: 730, y: 264, w: 62, d: 30, h: 20, tone: 'flow', name: 'b', top: 'X=2 Y=3' },
		{ kind: 'box', id: 'c', x: 730, y: 500, w: 66, d: 30, h: 20, tone: 'violet', name: 'c', top: 'X=2 Y=10' },
		{ kind: 'box', id: 'clone', x: 510, y: 264, w: 62, d: 30, h: 20, tone: 'ghost', travels: true, top: 'X=2 Y=3' },
		{ kind: 'chip', id: 'same', x: 620, y: 352, lines: ['a == b: True'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'two', x: 620, y: 392, lines: ['ReferenceEquals: False'], tone: 'magenta', mono: true },
		{ kind: 'chip', id: 'change', x: 570, y: 470, lines: ['with { Y = 10 }'], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'parts', x: 620, y: 580, lines: ['x = 2, y = 10 → 12'], tone: 'violet', mono: true },

		// The temperature ladder
		{ kind: 'track', id: 'fall', points: [[570, 190], [570, 484]], look: 'dashed' },
		{ ...branch, id: 'r1', x: 720, y: 262, top: '< 10', front: '3' },
		{ ...branch, id: 'r2', x: 720, y: 372, top: '10..24', front: '4' },
		{ ...branch, id: 'r3', x: 720, y: 482, top: '_', front: '5' },
		{ ...result, id: 't1', x: 812, y: 262, text: l('frío', 'cold') },
		{ ...result, id: 't2', x: 812, y: 372, text: l('templado', 'mild') },
		{ ...result, id: 't3', x: 812, y: 482, text: l('cálido', 'warm') },
		{ kind: 'orb', id: 'v4', x: 570, y: 168, r: 22, text: '4', travels: true },
		{ kind: 'orb', id: 'v18', x: 570, y: 168, r: 22, text: '18', travels: true },
		{ kind: 'orb', id: 'v31', x: 570, y: 168, r: 22, text: '31', travels: true },

		// The nested patterns
		{ ...rule, id: 's1', x: 746, y: 190, top: 'PE|EC 100', front: '3' },
		{ ...rule, id: 's2', x: 746, y: 290, top: '>= 500', front: '4' },
		{ ...rule, id: 's3', x: 746, y: 390, top: 'not PE', front: '5' },
		{ ...rule, id: 's4', x: 746, y: 490, top: '_', front: '6' },
		{ ...result, id: 'u1', x: 836, y: 190, text: l('gratis', 'free') },
		{ ...result, id: 'u2', x: 836, y: 290, text: l('gratis', 'free') },
		{ ...result, id: 'u3', x: 836, y: 390, text: l('internacional', 'international') },
		{ ...result, id: 'u4', x: 836, y: 490, text: l('estándar', 'standard') },
		{ kind: 'box', id: 'order', x: 500, y: 320, w: 56, d: 28, h: 20, tone: 'flow', travels: true, top: '120m', name: l('pedido', 'order'), label: l('Ana · PE', 'Anna · PE') },
		{ kind: 'chip', id: 'recap', x: 640, y: 610, lines: [l('records: iguales por valor', 'records: equal by value'), l('switch: gana el primer patrón que encaja', 'switch: the first matching pattern wins')], tone: 'violet' },
	],
	anchors: [
		{ id: 'to-c', x: 730, y: 500 },
		{ id: 'in-1', x: 570, y: 262 },
		{ id: 'in-2', x: 570, y: 372 },
		{ id: 'in-3', x: 570, y: 482 },
		{ id: 'hit-1', x: 644, y: 262 },
		{ id: 'hit-2', x: 644, y: 372 },
		{ id: 'hit-3', x: 644, y: 482 },
		{ id: 'order-hit', x: 610, y: 190 },
	],
	shots: [
		{ id: 'shot-records', x: 626, y: 400, zoom: 1.3 },
		{ id: 'shot-ladder', x: 690, y: 345, zoom: 1.35 },
		{ id: 'shot-order', x: 690, y: 345, zoom: 1.18 },
	],
	start: 'a',
	answers: [
		{ question: '¿Cuándo son iguales dos records?', es: 'sus valores coinciden', en: 'their values match' },
		{ question: '¿Qué hace with?', es: 'una copia modificada', en: 'a modified copy' },
		{ question: '¿Qué rama gana en un switch?', es: 'gana la primera que encaja', en: 'the first one that fits wins' },
		{ question: '¿Para qué sirve _?', es: 'recoge todo lo demás', en: 'catches everything else' },
		{ question: '¿Puede un patrón mirar propiedades anidadas?', es: 'propiedades de otras propiedades', en: 'properties of other properties' },
		{ question: '¿Importa el orden?', es: 'las ramas específicas van antes', en: 'specific branches go first' },
	],
	chapters: [
		{ id: 'record', label: l('record', 'record') },
		{ id: 'equal', label: l('Igualdad', 'Equality') },
		{ id: 'with', label: l('with', 'with') },
		{ id: 'switch', label: l('switch', 'switch') },
		{ id: 'nested', label: l('Anidados', 'Nested') },
		{ id: 'close', label: l('Orden', 'Order') },
	],
	steps: [
		step({
			id: 'record',
			chapter: 'record',
			title: l('Datos en una línea', 'Data in one line'),
			captions: [
				say('`record Punto(int X, int Y)` declara en una línea constructor, propiedades y más.', '`record Point(int X, int Y)` declares constructor, properties and more in one line.'),
				say('`new` crea dos objetos distintos, `a` y `b`, con exactamente los mismos datos.', '`new` creates two different objects, `a` and `b`, with exactly the same data.'),
			],
			cues: (at) => [
				shot(0, 'shot-records', 1600),
				enter(300, 'hl'),
				line(300, 15),
				pulse(1500, 'hl'),
				line(at(1) - 1800, 1),
				enter(at(1) - 1600, 'a'),
				enter(at(1) - 1200, 'fx'),
				line(at(1), 2),
				enter(at(1) + 200, 'b'),
				move(at(1) + 700, 'fx', 'a-b', 800),
				pulse(at(1) + 1600, 'a'),
				pulse(at(1) + 2400, 'b'),
				line(at(1) + 3400, 4),
				type(at(1) + 3600, 'pa', 900),
			],
		}),
		step({
			id: 'equal',
			chapter: 'equal',
			title: l('Iguales, aunque sean dos', 'Equal, though two'),
			captions: [
				say('Dos records son iguales si sus valores coinciden: `a == b` devuelve `True`.', 'Two records are equal if their values match: `a == b` returns `True`.'),
				say('Y sin embargo son dos objetos: `ReferenceEquals(a, b)` devuelve `False`.', 'And yet they are two objects: `ReferenceEquals(a, b)` returns `False`.'),
			],
			cues: (at) => [
				line(0, 5),
				pulse(400, 'a'),
				pulse(1200, 'b'),
				enter(2000, 'same'),
				type(2800, 'true', 400),
				pulse(4300, 'same'),
				line(at(1), 6),
				pulse(at(1) + 300, 'a'),
				pulse(at(1) + 1000, 'b'),
				enter(at(1) + 1700, 'two'),
				type(at(1) + 2500, 'false', 400),
				pulse(at(1) + 3900, 'two'),
			],
		}),
		step({
			id: 'with',
			chapter: 'with',
			title: l('Copiar cambiando', 'Copy with a change'),
			captions: [
				say('`with` crea una copia modificada: parte de `a` y cambia solo `Y` por 10.', '`with` creates a modified copy: it starts from `a` and changes only `Y` to 10.'),
				say('El original no se toca, y `var (x, y) = c` separa sus partes: 2 más 10 son 12.', 'The original is untouched, and `var (x, y) = c` splits it apart: 2 plus 10 is 12.'),
			],
			cues: (at) => [
				exit(0, 'same', 'two', 'pa', 'true', 'false'),
				line(100, 8),
				exit(100, 'fx'),
				enter(300, 'clone'),
				enter(700, 'change'),
				move(1400, 'clone', 'to-c', 1400),
				swap(3100, 'clone', 'c'),
				line(3800, 9),
				type(4000, 'pc', 900),
				line(at(1), 10),
				pulse(at(1) + 100, 'a'),
				type(at(1) + 300, 'pa-again', 900),
				line(at(1) + 2000, 12),
				enter(at(1) + 2200, 'parts'),
				pulse(at(1) + 3000, 'c'),
				line(at(1) + 3600, 13),
				type(at(1) + 3800, 'sum', 300),
			],
		}),
		step({
			id: 'ladder',
			chapter: 'switch',
			title: l('Bajar rama por rama', 'Down branch by branch'),
			captions: [
				say('Un `switch` prueba sus ramas de arriba abajo, y gana la primera que encaja.', 'A `switch` tries its branches from top to bottom, and the first one that fits wins.'),
				say('4 encaja en `< 10`: es "frío". 18 no, pero sí cumple `>= 10 and < 25`.', '4 fits `< 10`: it is "cold". 18 does not, but it meets `>= 10 and < 25`.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'a', 'b', 'c', 'change', 'parts', 'pc', 'pa-again', 'sum'),
				enter(200, 'ed-2', 'file-2'),
				shot(200, 'shot-ladder', 1600),
				line(600, 3),
				enter(800, 'r1', 't1'),
				line(1500, 4),
				enter(1600, 'r2', 't2'),
				line(2400, 5),
				enter(2500, 'r3', 't3'),
				draw(3200, 'fall', 800),
				enter(4200, 'v4'),
				line(at(1), 3),
				move(at(1), 'v4', 'in-1', 600),
				pulse(at(1) + 700, 'r1'),
				move(at(1) + 900, 'v4', 'hit-1', 400),
				type(at(1) + 1400, 'cold', 300),
				exit(at(1) + 2000, 'v4'),
				enter(at(1) + 2300, 'v18'),
				move(at(1) + 2500, 'v18', 'in-1', 400),
				pulse(at(1) + 3000, 'r1'),
				line(at(1) + 3600, 4),
				move(at(1) + 3600, 'v18', 'in-2', 500),
				pulse(at(1) + 4200, 'r2'),
				move(at(1) + 4400, 'v18', 'hit-2', 400),
				type(at(1) + 4900, 'mild', 400),
			],
		}),
		step({
			id: 'default',
			chapter: 'switch',
			title: l('La rama que recoge todo', 'The catch-all branch'),
			captions: [
				say('31 no es menor que 10 ni está entre 10 y 24: pasa de largo por las dos.', '31 is not under 10 nor between 10 and 24: it goes past both of them.'),
				say('La rama `_` recoge todo lo demás, y por eso el resultado es "cálido".', 'The `_` branch catches everything else, so the result is "warm".'),
			],
			cues: (at) => [
				exit(0, 'v18'),
				enter(200, 'v31'),
				line(700, 3),
				move(700, 'v31', 'in-1', 600),
				pulse(1500, 'r1'),
				line(2500, 4),
				move(2500, 'v31', 'in-2', 600),
				pulse(3300, 'r2'),
				line(at(1), 5),
				move(at(1), 'v31', 'in-3', 600),
				pulse(at(1) + 700, 'r3'),
				move(at(1) + 900, 'v31', 'hit-3', 500),
				type(at(1) + 1600, 'warm', 400),
				pulse(at(1) + 3000, 'r3'),
				exit(at(1) + 3800, 'v31'),
			],
		}),
		step({
			id: 'nested',
			chapter: 'nested',
			title: l('Mirar dentro', 'Looking inside'),
			captions: [
				say('Un patrón puede mirar propiedades de otras propiedades, como `Cliente.Pais`.', 'A pattern can look at properties of other properties, such as `Customer.Country`.'),
				say('El pedido es de Perú y suma 120: cumple `"PE" or "EC"` y `>= 100m`.', 'The order is from Peru and totals 120: it meets `"PE" or "EC"` and `>= 100m`.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'cold', 'mild', 'warm', 'r1', 'r2', 'r3', 't1', 't2', 't3', 'fall'),
				enter(200, 'ed-3', 'file-3'),
				shot(200, 'shot-order', 1600),
				line(600, 1),
				enter(700, 'order'),
				line(1800, 3),
				enter(1900, 's1', 'u1'),
				line(2700, 4),
				enter(2800, 's2', 'u2'),
				line(3500, 5),
				enter(3600, 's3', 'u3'),
				line(4300, 6),
				enter(4400, 's4', 'u4'),
				line(at(1), 3),
				move(at(1), 'order', 'order-hit', 1000),
				pulse(at(1) + 1200, 's1'),
				pulse(at(1) + 2400, 'order'),
				pulse(at(1) + 3600, 's1'),
				pulse(at(1) + 4600, 'u1'),
			],
		}),
		step({
			id: 'order-matters',
			chapter: 'close',
			title: l('El orden importa', 'Order matters'),
			captions: [
				say('Ganó la primera rama, así que las demás ni se prueban: el envío es "gratis".', 'The first branch won, so the others are not even tried: shipping is "free".'),
				say('Por eso las ramas específicas van antes que las generales, y `_` va al final.', 'That is why specific branches go first and `_` goes last.'),
			],
			cues: (at) => [
				line(0, 3),
				pulse(300, 's1'),
				type(1200, 'free', 500),
				pulse(2600, 'u1'),
				pulse(3800, 's2', 's3', 's4'),
				line(at(1), 4),
				pulse(at(1) + 300, 's2'),
				line(at(1) + 1200, 5),
				pulse(at(1) + 1400, 's3'),
				line(at(1) + 2300, 6),
				pulse(at(1) + 2500, 's4'),
				pulse(at(1) + 4000, 's1'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Datos y decisiones', 'Data and decisions'),
			captions: [
				say('Un record da igualdad por valor y copias con `with` escribiendo muy poco código.', 'A record gives value equality and `with` copies while you write very little code.'),
				say('Con patrones, un `switch` se lee como una tabla: forma de los datos y resultado.', 'With patterns, a `switch` reads like a table: shape of the data and result.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl'),
				pulse(900, 'order'),
				enter(1500, 'recap'),
				pulse(3000, 'recap'),
				pulse(at(1), 's1'),
				pulse(at(1) + 900, 's2'),
				pulse(at(1) + 1800, 's3'),
				pulse(at(1) + 2700, 's4'),
				pulse(at(1) + 3900, 'recap'),
			],
		}),
	],
};
