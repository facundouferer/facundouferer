import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: every value needs a box of its type, and the compiler checks it at the door.
// The same idea then explains precision (double against decimal), `var` (the value
// gives the box its stamp) and conversions (what is lost when the box is narrower).

/** A chip leaves its spot, crosses to the box and becomes its content. */
const deliver = (at: number, chip: string, to: string, value: string, travel = 1100): Cues[] => [
	enter(at, chip),
	move(at + 400, chip, to, travel),
	exit(at + 400 + travel, chip),
	enter(at + 500 + travel, value),
];

export const film: Film = {
	slug: 'variables-y-tipos-csharp',
	course: 'csharp',
	lesson: 'variables-y-tipos',
	title: l('Cada valor en su caja: tipos en C#', 'Every value in its box: types in C#'),
	description: l(
		'Un corto sobre cajas con tipo: el compilador revisa lo que entra, `decimal` guarda el dinero sin error, `var` deduce el tipo y `(int)` recorta los decimales.',
		'A short film about typed boxes: the compiler checks what goes in, `decimal` keeps money exact, `var` infers the type and `(int)` cuts off the decimals.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'app.cs',
			source: l(
				`int edad = 21;
Console.WriteLine(edad);

edad = 22;
Console.WriteLine(edad);`,
				`int age = 21;
Console.WriteLine(age);

age = 22;
Console.WriteLine(age);`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`long habitantes = 8_100_000_000L;
double temperatura = 36.6;
bool activo = true;
char inicial = 'M';
string ciudad = "Lima";`,
				`long population = 8_100_000_000L;
double temperature = 36.6;
bool active = true;
char initial = 'M';
string city = "Lima";`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`double a = 0.1;
double b = 0.2;
Console.WriteLine(a + b);

decimal precio = 0.1m;
decimal recargo = 0.2m;
Console.WriteLine(precio + recargo);`,
				`double a = 0.1;
double b = 0.2;
Console.WriteLine(a + b);

decimal price = 0.1m;
decimal surcharge = 0.2m;
Console.WriteLine(price + surcharge);`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`var cantidad = 3;          // int
var nombre = "Teclado";    // string
const decimal Impuesto = 0.21m;`,
				`var quantity = 3;          // int
var name = "Keyboard";     // string
const decimal TaxRate = 0.21m;`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int entero = 7;
double ampliado = entero;
double medida = 9.8;
int recortado = (int)medida;`,
				`int whole = 7;
double widened = whole;
double measure = 9.8;
int truncated = (int)measure;`,
			),
		},
	],
	console: [
		{ id: 'out-21', row: 0, text: '21' },
		{ id: 'out-22', row: 1, text: '22' },
		{ id: 'sum-d', row: 0, text: '0.30000000000000004' },
		{ id: 'sum-m', row: 1, text: '0.3' },
	],
	scene: [
		// Zone A: the door of the compiler
		{ kind: 'track', id: 'door-track', points: [[424, 132], [690, 132]] },
		{ kind: 'gate', id: 'door', x: 560, y: 160, height: 74 },
		{ kind: 'text', id: 'door-name', x: 560, y: 68, text: l('compilador', 'compiler'), tone: 'violet' },
		{ kind: 'box', id: 'age', x: 712, y: 122, w: 56, d: 30, h: 26, tone: 'flow', name: l('edad', 'age'), front: 'int', values: ['21', '22'] },
		{ kind: 'box', id: 'quantity', x: 712, y: 122, w: 56, d: 30, h: 26, tone: 'flow', name: l('cantidad', 'quantity'), values: ['3'] },
		{ kind: 'chip', id: 'c21', x: 446, y: 132, lines: ['21'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'c22', x: 446, y: 132, lines: ['22'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'c-text', x: 446, y: 132, lines: [l('"veinte"', '"twenty"')], tone: 'magenta', mono: true, travels: true },
		{ kind: 'chip', id: 'c-var', x: 446, y: 132, lines: ['3'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'stamp', x: 626, y: 190, lines: ['int'], tone: 'violet', mono: true, travels: true },
		{ kind: 'chip', id: 'no-text', x: 640, y: 214, lines: [l('un texto no entra en un int', 'a text does not fit in an int')], tone: 'magenta' },

		{ kind: 'chip', id: 'tax', x: 640, y: 272, lines: [l('const Impuesto = 0.21m', 'const TaxRate = 0.21m')], tone: 'violet', mono: true },

		// Zone B: one box per kind of data
		{ kind: 'box', id: 'long', x: 500, y: 272, w: 58, d: 28, tone: 'flow', name: l('habitantes', 'population'), front: 'long', values: ['8100000000'] },
		{ kind: 'box', id: 'double', x: 640, y: 272, w: 52, d: 28, tone: 'flow', name: l('temperatura', 'temperature'), front: 'double', values: ['36.6'] },
		{ kind: 'box', id: 'bool', x: 780, y: 272, w: 52, d: 28, tone: 'flow', name: l('activo', 'active'), front: 'bool', values: ['true'] },
		{ kind: 'box', id: 'char', x: 570, y: 366, w: 52, d: 28, tone: 'flow', name: l('inicial', 'initial'), front: 'char', values: ["'M'"] },
		{ kind: 'box', id: 'string', x: 710, y: 366, w: 52, d: 28, tone: 'flow', name: l('ciudad', 'city'), front: 'string', values: ['"Lima"'] },

		// Zone C: the same sum in two kinds of boxes
		{ kind: 'box', id: 'sum-double', x: 546, y: 488, w: 102, d: 34, tone: 'magenta', name: 'a + b', values: ['0.30000000000000004'] },
		{ kind: 'box', id: 'sum-decimal', x: 778, y: 488, w: 60, d: 34, tone: 'violet', name: l('precio + recargo', 'price + surcharge'), values: ['0.3'] },
		{ kind: 'chip', id: 'base2', x: 542, y: 554, lines: [l('double, base 2: aproximado', 'double, base 2: approximate')], tone: 'magenta' },
		{ kind: 'chip', id: 'base10', x: 764, y: 554, lines: [l('decimal, base 10: exacto', 'decimal, base 10: exact')], tone: 'violet' },

		// Zone D: from one box to another
		{ kind: 'track', id: 'widen', points: [[462, 632], [594, 632]], arrow: true, look: 'wire' },
		{ kind: 'track', id: 'narrow', points: [[722, 632], [854, 632]], arrow: true, look: 'wire' },
		{ kind: 'box', id: 'whole', x: 442, y: 630, w: 46, d: 26, tone: 'flow', name: l('entero', 'whole'), front: 'int', values: ['7'] },
		{ kind: 'box', id: 'widened', x: 572, y: 630, w: 46, d: 26, tone: 'flow', name: l('ampliado', 'widened'), front: 'double', values: ['7'] },
		{ kind: 'box', id: 'measure', x: 712, y: 630, w: 46, d: 26, tone: 'flow', name: l('medida', 'measure'), front: 'double', values: ['9.8'] },
		{ kind: 'box', id: 'truncated', x: 858, y: 630, w: 46, d: 26, tone: 'violet', name: l('recortado', 'truncated'), front: 'int', values: ['9'] },
		{ kind: 'gate', id: 'cast', x: 785, y: 652, height: 46, tone: 'violet' },
		{ kind: 'text', id: 'cast-name', x: 785, y: 676, text: '(int)', look: 'mono', tone: 'violet' },
		{ kind: 'chip', id: 'c7', x: 442, y: 626, lines: ['7'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'c98', x: 712, y: 626, lines: ['9.8'], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'c9', x: 785, y: 626, lines: ['9'], tone: 'violet', mono: true, travels: true },
		{ kind: 'chip', id: 'cut', x: 785, y: 626, lines: ['.8'], tone: 'magenta', mono: true, travels: true },
	],
	anchors: [
		{ id: 'in-age', x: 712, y: 122 },
		{ id: 'at-door', x: 532, y: 132 },
		{ id: 'back', x: 446, y: 132 },
		{ id: 'on-quantity', x: 712, y: 204 },
		{ id: 'in-widened', x: 572, y: 626 },
		{ id: 'at-cast', x: 785, y: 626 },
		{ id: 'in-truncated', x: 858, y: 626 },
		{ id: 'dropped', x: 785, y: 578 },
	],
	shots: [
		{ id: 'shot-door', x: 604, y: 144, zoom: 1.45 },
		{ id: 'shot-types', x: 640, y: 318, zoom: 1.42 },
		{ id: 'shot-sum', x: 646, y: 486, zoom: 1.4 },
		{ id: 'shot-cast', x: 650, y: 614, zoom: 1.23 },
	],
	start: 'age',
	answers: [
		{ question: '¿Qué hace el signo `=`?', es: 'guarda el valor de la derecha', en: 'stores the value on the right' },
		{ question: '¿Puede cambiar el tipo de una variable?', es: 'el tipo no cambia nunca', en: 'the type never changes' },
		{ question: '¿Cómo se elige el tipo?', es: 'cada dato tiene su tipo', en: 'each kind of data has its type' },
		{ question: '¿Qué tipo se usa para el dinero?', es: 'para dinero usa `decimal`', en: 'for money use `decimal`' },
		{ question: '¿Qué hace `var`?', es: 'el compilador deduce el tipo', en: 'the compiler infers the type' },
		{ question: '¿`(int)` redondea?', es: 'no redondea', en: 'it does not round' },
	],
	chapters: [
		{ id: 'assign', label: l('Asignar', 'Assign') },
		{ id: 'check', label: l('El tipo', 'The type') },
		{ id: 'kinds', label: l('Tipos básicos', 'Basic types') },
		{ id: 'money', label: l('decimal', 'decimal') },
		{ id: 'infer', label: l('var y const', 'var and const') },
		{ id: 'convert', label: l('Convertir', 'Convert') },
	],
	steps: [
		step({
			id: 'assign',
			chapter: 'assign',
			title: l('Un nombre y un valor', 'A name and a value'),
			captions: [
				say('Una variable es un nombre asociado a un valor, y lleva un tipo: aquí, `int`.', 'A variable is a name tied to a value, and it has a type: here, `int`.'),
				say('El signo `=` guarda el valor de la derecha en la variable de la izquierda.', 'The `=` sign stores the value on the right in the variable on the left.'),
				say('Al reasignar, la misma caja cambia de contenido: ahora `edad` vale 22.', 'Reassigning changes what the same box holds: now `age` is 22.'),
			],
			cues: (at) => [
				shot(0, 'shot-door', 1600),
				draw(300, 'door-track', 900),
				enter(800, 'age', 'door', 'door-name'),
				enter(1500, 'hl', 'fx'),
				line(1600, 1),
				move(1600, 'fx', 'a-age', 500),
				deliver(at(1) - 500, 'c21', 'in-age', 'age-v0'),
				line(at(1) + 2000, 2),
				type(at(1) + 2500, 'out-21', 400),
				line(at(2), 4),
				enter(at(2) + 200, 'c22'),
				move(at(2) + 600, 'c22', 'in-age', 1100),
				exit(at(2) + 1700, 'c22'),
				swap(at(2) + 1750, 'age-v0', 'age-v1'),
				line(at(2) + 2800, 5),
				type(at(2) + 3200, 'out-22', 400),
			],
		}),
		step({
			id: 'check',
			chapter: 'check',
			title: l('El tipo no cambia', 'The type does not change'),
			captions: [
				say('Después de `int edad`, el tipo no cambia nunca: un texto no puede entrar ahí.', 'After `int age`, the type never changes: a text cannot get in there.'),
				say('El compilador lo detecta antes de ejecutar. A esto se le llama tipado estático.', 'The compiler catches it before the program runs. This is called static typing.'),
			],
			cues: (at) => [
				exit(0, 'hl', 'fx'),
				pulse(400, 'age'),
				enter(900, 'c-text'),
				move(1500, 'c-text', 'at-door', 900),
				pulse(2400, 'door'),
				enter(2600, 'no-text'),
				move(3600, 'c-text', 'back', 800),
				pulse(at(1) + 300, 'door'),
				pulse(at(1) + 1600, 'age'),
				pulse(at(1) + 3000, 'age-v1'),
			],
		}),
		step({
			id: 'kinds',
			chapter: 'kinds',
			title: l('Una caja para cada dato', 'A box for each kind of data'),
			captions: [
				say('En C#, cada dato tiene su tipo: `long` guarda enteros grandes y `double`, decimales.', 'In C#, each kind of data has its type: `long` holds big integers, `double` decimals.'),
				say('`bool` es verdadero o falso, `char` un solo carácter y `string` un texto.', '`bool` is true or false, `char` a single character and `string` a text.'),
				say('Fíjate en las comillas: simples para `char`, dobles para `string`.', 'Look at the quotes: single ones for `char`, double ones for `string`.'),
			],
			cues: (at) => [
				shot(0, 'shot-types', 1600),
				exit(0, 'no-text', 'c-text', 'ed', 'file', 'out-21', 'out-22', 'door', 'door-name', 'door-track', 'age', 'age-v1'),
				enter(400, 'ed-2', 'file-2', 'hl'),
				line(800, 1),
				enter(900, 'long'),
				enter(1400, 'long-v0'),
				line(2800, 2),
				enter(3000, 'double'),
				enter(3500, 'double-v0'),
				line(at(1), 3),
				enter(at(1) + 200, 'bool'),
				enter(at(1) + 600, 'bool-v0'),
				line(at(1) + 1600, 4),
				enter(at(1) + 1800, 'char'),
				enter(at(1) + 2200, 'char-v0'),
				line(at(1) + 3000, 5),
				enter(at(1) + 3200, 'string'),
				enter(at(1) + 3600, 'string-v0'),
				pulse(at(2) + 400, 'char-v0'),
				pulse(at(2) + 2000, 'string-v0'),
			],
		}),
		step({
			id: 'money',
			chapter: 'money',
			title: l('La misma suma, dos cajas', 'The same sum, two boxes'),
			captions: [
				say('`double` trabaja en base 2 y no representa 0.1 exactamente: la suma sale con un resto.', '`double` works in base 2 and cannot hold 0.1 exactly: the sum comes out with a remainder.'),
				say('`decimal` trabaja en base 10 y da 0.3. Por eso, para dinero usa `decimal`.', '`decimal` works in base 10 and gives 0.3. That is why for money use `decimal`.'),
			],
			cues: (at) => [
				shot(0, 'shot-sum', 1600),
				exit(0, 'ed-2', 'file-2', 'long', 'long-v0', 'double', 'double-v0', 'bool', 'bool-v0', 'char', 'char-v0', 'string', 'string-v0'),
				enter(300, 'ed-3', 'file-3'),
				line(600, 1),
				enter(900, 'sum-double'),
				line(1900, 2),
				line(3000, 3),
				enter(3300, 'sum-double-v0'),
				type(3600, 'sum-d', 800),
				enter(4600, 'base2'),
				line(at(1), 5),
				enter(at(1) + 200, 'sum-decimal'),
				line(at(1) + 1000, 6),
				line(at(1) + 1800, 7),
				enter(at(1) + 2100, 'sum-decimal-v0'),
				type(at(1) + 2400, 'sum-m', 400),
				enter(at(1) + 3100, 'base10'),
			],
		}),
		step({
			id: 'infer',
			chapter: 'infer',
			title: l('El valor pone la etiqueta', 'The value stamps the box'),
			captions: [
				say('Con `var`, el compilador deduce el tipo a partir del valor inicial: 3 es un `int`.', 'With `var`, the compiler infers the type from the first value: 3 is an `int`.'),
				say('La caja queda con ese tipo para siempre: `var` no permite cambiarlo después.', 'The box keeps that type for good: `var` does not let you change it later.'),
				say('`const` va más lejos: fija un valor que ya se conoce al compilar y no cambia.', '`const` goes further: it fixes a value known at compile time that never changes.'),
			],
			cues: (at) => [
				shot(0, 'shot-door', 1700),
				exit(0, 'ed-3', 'file-3', 'sum-d', 'sum-m', 'sum-double', 'sum-double-v0', 'sum-decimal', 'sum-decimal-v0', 'base2', 'base10'),
				enter(400, 'ed-4', 'file-4', 'quantity', 'door', 'door-name'),
				draw(500, 'door-track', 600),
				line(700, 1),
				enter(1200, 'c-var'),
				move(1600, 'c-var', 'at-door', 700),
				pulse(2300, 'door'),
				enter(2400, 'stamp'),
				move(2500, 'c-var', 'in-age', 900),
				exit(3400, 'c-var'),
				enter(3500, 'quantity-v0'),
				move(3900, 'stamp', 'on-quantity', 800),
				pulse(at(1) + 400, 'stamp'),
				pulse(at(1) + 1800, 'quantity'),
				line(at(2), 3),
				enter(at(2) + 600, 'tax'),
				pulse(at(2) + 1500, 'door'),
				pulse(at(2) + 3000, 'quantity-v0'),
			],
		}),
		step({
			id: 'widen',
			chapter: 'convert',
			title: l('A una caja más amplia', 'Into a wider box'),
			captions: [
				say('Pasar de `int` a `double` es automático: en la caja más amplia no se pierde nada.', 'Going from `int` to `double` is automatic: nothing is lost in the wider box.'),
				say('El 7 llega entero a `ampliado`, y `entero` conserva su valor.', 'The 7 arrives whole in `widened`, and `whole` keeps its value.'),
			],
			cues: (at) => [
				shot(0, 'shot-cast', 1800),
				exit(0, 'ed-4', 'file-4', 'hl', 'stamp', 'tax', 'door', 'door-name', 'door-track', 'quantity', 'quantity-v0'),
				enter(400, 'ed-5', 'file-5', 'hl'),
				line(800, 1),
				enter(900, 'whole', 'whole-v0'),
				line(2200, 2),
				enter(2400, 'widened'),
				draw(2600, 'widen', 600),
				deliver(at(1) - 1200, 'c7', 'in-widened', 'widened-v0'),
				pulse(at(1) + 1600, 'whole-v0'),
			],
		}),
		step({
			id: 'truncate',
			chapter: 'convert',
			title: l('Recortar con (int)', 'Cutting with (int)'),
			captions: [
				say('Hacia un tipo más estrecho debes pedirlo: `(int)` delante del valor.', 'Toward a narrower type you have to ask for it: `(int)` in front of the value.'),
				say('`(int)` descarta los decimales, no redondea: de 9.8 queda 9.', '`(int)` drops the decimals, it does not round: 9.8 becomes 9.'),
				say('`medida` sigue valiendo 9.8: la conversión produce un valor nuevo.', '`measure` is still 9.8: the conversion produces a new value.'),
			],
			cues: (at) => [
				line(0, 3),
				enter(300, 'measure', 'measure-v0'),
				line(1900, 4),
				enter(2000, 'truncated', 'cast', 'cast-name'),
				draw(2200, 'narrow', 600),
				enter(at(1) - 800, 'c98'),
				move(at(1) - 400, 'c98', 'at-cast', 900),
				exit(at(1) + 600, 'c98'),
				enter(at(1) + 700, 'c9', 'cut'),
				pulse(at(1) + 700, 'cast'),
				move(at(1) + 1200, 'cut', 'dropped', 900),
				move(at(1) + 1600, 'c9', 'in-truncated', 900),
				exit(at(1) + 2500, 'c9'),
				enter(at(1) + 2600, 'truncated-v0'),
				exit(at(1) + 3400, 'cut'),
				pulse(at(2) + 700, 'measure-v0'),
				pulse(at(2) + 2200, 'truncated'),
			],
		}),
		step({
			id: 'recap',
			chapter: 'convert',
			title: l('Todas las cajas', 'All the boxes'),
			captions: [
				say('Cada caja tiene su tipo, y el compilador lo comprueba antes de ejecutar.', 'Every box has its type, and the compiler checks it before the program runs.'),
				say('Cuando una conversión puede perder datos, la escribes tú de forma explícita.', 'When a conversion can lose data, you write it explicitly yourself.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl'),
				enter(300, 'door', 'door-name', 'quantity', 'quantity-v0', 'long', 'long-v0', 'double', 'double-v0', 'bool', 'bool-v0', 'char', 'char-v0', 'string', 'string-v0', 'sum-double', 'sum-double-v0', 'sum-decimal', 'sum-decimal-v0', 'base2', 'base10'),
				draw(400, 'door-track', 500),
				flow(1000, 'door-track'),
				pulse(1600, 'long-v0', 'double-v0', 'bool-v0'),
				pulse(2600, 'char-v0', 'string-v0'),
				pulse(3400, 'sum-decimal'),
				flow(at(1) + 200, 'narrow'),
				pulse(at(1) + 1400, 'cast'),
				pulse(at(1) + 2600, 'truncated-v0'),
			],
		}),
	],
};
