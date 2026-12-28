import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: a rule written as a lambda becomes a station of a pipeline. Writing the query
// only builds the stations; running it sends copies of the products through them. A
// second, smaller pipeline shows that a query runs again each time and `ToList` does not.

const XS = [460, 580, 700, 820];
const card = { kind: 'box' as const, w: 52, d: 26, h: 16 };
const PRODUCTS = [
	{ id: 'key', name: l('Teclado', 'Keyboard'), price: '25m' },
	{ id: 'mon', name: l('Monitor', 'Monitor'), price: '180m' },
	{ id: 'mou', name: l('Mouse', 'Mouse'), price: '12m' },
	{ id: 'pro', name: l('Proyector', 'Projector'), price: '320m' },
];
const number = { kind: 'box' as const, w: 34, d: 20, h: 14 };

export const film: Film = {
	slug: 'delegados-lambdas-y-linq-csharp',
	course: 'csharp',
	lesson: 'delegados-lambdas-y-linq',
	title: l('La regla que viaja: lambdas y LINQ', 'The rule that travels: lambdas and LINQ'),
	description: l(
		'Un corto en el que cada lambda se vuelve una estación: `Where` filtra, `OrderBy` ordena, `Select` transforma, y la consulta espera a que la recorras para ejecutarse.',
		'A short film where each lambda becomes a station: `Where` filters, `OrderBy` sorts, `Select` transforms, and the query waits until you walk it to run.',
	),
	language: 'csharp',
	programs: [
		{ file: l('tienda.cs', 'shop.cs'), source: l(`var productos = new List<Producto>
{
    new("Teclado", "periféricos", 25m),
    new("Monitor", "pantallas", 180m),
    new("Mouse", "periféricos", 12m),
    new("Proyector", "pantallas", 320m)
};

var baratos = productos
    .Where(p => p.Precio < 100m)
    .OrderBy(p => p.Precio)
    .Select(p => p.Nombre);

Console.WriteLine(string.Join(", ", baratos));`, `var products = new List<Product>
{
    new("Keyboard", "peripherals", 25m),
    new("Monitor", "screens", 180m),
    new("Mouse", "peripherals", 12m),
    new("Projector", "screens", 320m)
};

var cheap = products
    .Where(p => p.Price < 100m)
    .OrderBy(p => p.Price)
    .Select(p => p.Name);

Console.WriteLine(string.Join(", ", cheap));`) },
		{ file: l('diferida.cs', 'deferred.cs'), source: l(`var numeros = new List<int> { 1, 2, 3 };
var mayores = numeros.Where(n => n > 1);
var copia = numeros.Where(n => n > 1).ToList();

numeros.Add(10);

Console.WriteLine(string.Join(" ", mayores));
Console.WriteLine(string.Join(" ", copia));
Console.WriteLine(mayores.Count());`, `var numbers = new List<int> { 1, 2, 3 };
var larger = numbers.Where(n => n > 1);
var copy = numbers.Where(n => n > 1).ToList();

numbers.Add(10);

Console.WriteLine(string.Join(" ", larger));
Console.WriteLine(string.Join(" ", copy));
Console.WriteLine(larger.Count());`) },
	],
	console: [
		{ id: 'cheap', row: 0, text: l('Mouse, Teclado', 'Mouse, Keyboard') },
		{ id: 'larger', row: 0, text: '2 3 10' },
		{ id: 'copy-out', row: 1, text: '2 3' },
		{ id: 'count', row: 2, text: '3' },
	],
	scene: [
		// The pipeline over the products
		{ kind: 'track', id: 'flow', points: [[640, 196], [640, 574]], look: 'dashed' },
		...PRODUCTS.map((p, i) => ({ ...card, id: `src-${p.id}`, x: XS[i], y: 150, top: p.name, label: p.price })),
		{ kind: 'chip', id: 'rule', x: 640, y: 234, lines: [l('p => p.Precio < 100m', 'p => p.Price < 100m')], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'by', x: 640, y: 376, lines: [l('p => p.Precio', 'p => p.Price')], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'to', x: 640, y: 504, lines: [l('p => p.Nombre', 'p => p.Name')], tone: 'violet', mono: true },
		{ kind: 'text', id: 'st-where', x: 336, y: 300, text: 'Where', align: 'start', tone: 'violet', look: 'mono' },
		{ kind: 'text', id: 'st-order', x: 336, y: 432, text: 'OrderBy', align: 'start', tone: 'violet', look: 'mono' },
		{ kind: 'text', id: 'st-select', x: 336, y: 560, text: 'Select', align: 'start', tone: 'violet', look: 'mono' },
		{ kind: 'track', id: 'bar-where', points: [[408, 344], [872, 344]], look: 'wire', tone: 'violet' },
		{ kind: 'track', id: 'bar-order', points: [[408, 476], [872, 476]], look: 'wire', tone: 'violet' },
		{ kind: 'track', id: 'bar-select', points: [[408, 604], [872, 604]], look: 'wire', tone: 'violet' },
		...PRODUCTS.map((p, i) => ({ ...card, id: `go-${p.id}`, x: XS[i], y: 150, top: p.name, label: p.price, tone: 'flow' as const, travels: true })),
		{ kind: 'box', id: 'name-mou', x: 580, y: 560, w: 52, d: 26, h: 16, tone: 'violet', top: 'Mouse' },
		{ kind: 'box', id: 'name-key', x: 700, y: 560, w: 52, d: 26, h: 16, tone: 'violet', top: l('Teclado', 'Keyboard') },
		{ kind: 'chip', id: 'lazy', x: 640, y: 650, lines: [l('descrita, todavía sin ejecutar', 'described, not run yet')], tone: 'magenta' },

		// Deferred execution over numbers
		{ kind: 'track', id: 'to-query', points: [[560, 214], [500, 340]], look: 'dashed' },
		{ kind: 'track', id: 'to-copy', points: [[680, 214], [780, 340]], look: 'dashed' },
		{ ...number, id: 'n1', x: 508, y: 172, top: '1' },
		{ ...number, id: 'n2', x: 596, y: 172, top: '2' },
		{ ...number, id: 'n3', x: 684, y: 172, top: '3' },
		{ ...number, id: 'n10', x: 772, y: 172, top: '10', tone: 'magenta' },
		{ kind: 'text', id: 'src-name', x: 640, y: 122, text: l('numeros', 'numbers'), look: 'mono' },
		{ kind: 'box', id: 'query', x: 500, y: 390, w: 60, d: 30, h: 22, tone: 'violet', top: 'n > 1', name: l('mayores', 'larger'), label: l('solo la regla', 'just the rule') },
		{ kind: 'box', id: 'copy', x: 780, y: 390, w: 60, d: 30, h: 22, tone: 'flow', top: '2 3', name: l('copia', 'copy'), label: l('datos guardados', 'stored data') },
		{ kind: 'orb', id: 'o2', x: 596, y: 172, r: 16, text: '2', travels: true },
		{ kind: 'orb', id: 'o3', x: 684, y: 172, r: 16, text: '3', travels: true },
		{ kind: 'orb', id: 'o10', x: 772, y: 172, r: 16, text: '10', tone: 'magenta', travels: true },
		{ kind: 'chip', id: 'res', x: 500, y: 532, lines: ['2 3 10'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'recap', x: 640, y: 610, lines: [l('consulta: corre al recorrerla', 'query: runs when walked'), l('ToList: corre ya y guarda', 'ToList: runs now and keeps')], tone: 'violet' },
	],
	anchors: [
		{ id: 'top', x: 640, y: 196 },
		{ id: 'mid', x: 640, y: 344 },
		{ id: 'low', x: 640, y: 476 },
		{ id: 'end', x: 640, y: 604 },
		{ id: 'w-key', x: 460, y: 300 },
		{ id: 'w-mon', x: 580, y: 300 },
		{ id: 'w-mou', x: 700, y: 300 },
		{ id: 'w-pro', x: 820, y: 300 },
		{ id: 'out-mon', x: 580, y: 318 },
		{ id: 'out-pro', x: 820, y: 318 },
		{ id: 'o-mou', x: 580, y: 430 },
		{ id: 'o-key', x: 700, y: 430 },
		{ id: 's-mou', x: 580, y: 560 },
		{ id: 's-key', x: 700, y: 560 },
		{ id: 'a-q2', x: 470, y: 340 },
		{ id: 'a-q3', x: 506, y: 340 },
		{ id: 'a-q10', x: 542, y: 340 },
		{ id: 'a-r2', x: 476, y: 480 },
		{ id: 'a-r3', x: 512, y: 480 },
		{ id: 'a-r10', x: 548, y: 480 },
	],
	shots: [
		{ id: 'shot-pipe', x: 630, y: 372, zoom: 1.08 },
		{ id: 'shot-lazy', x: 640, y: 355, zoom: 1.28 },
	],
	start: 'src-key',
	answers: [
		{ question: '¿Qué es una lambda?', es: 'un método sin nombre', en: 'a method without a name' },
		{ question: '¿Escribir la consulta la ejecuta?', es: 'solo describe la consulta', en: 'only describes the query' },
		{ question: '¿Qué hace Where?', es: 'quedan fuera', en: 'stay out' },
		{ question: '¿Qué hacen OrderBy y Select?', es: 'en su nombre', en: 'into its name' },
		{ question: '¿Qué hace ToList?', es: 'la ejecuta de inmediato', en: 'runs it at once' },
		{ question: '¿Cuántas veces corre una consulta?', es: 'cada vez que la usas', en: 'every time you use it' },
	],
	chapters: [
		{ id: 'lambda', label: l('Lambda', 'Lambda') },
		{ id: 'describe', label: l('Describir', 'Describe') },
		{ id: 'where', label: l('Where', 'Where') },
		{ id: 'order', label: l('Ordenar', 'Order') },
		{ id: 'deferred', label: l('Diferida', 'Deferred') },
		{ id: 'close', label: l('Criterio', 'Judgement') },
	],
	steps: [
		step({
			id: 'lambda',
			chapter: 'lambda',
			title: l('Una regla como valor', 'A rule as a value'),
			captions: [
				say('Una lambda es un método sin nombre: parámetros, `=>` y cuerpo. Se pasa como un dato.', 'A lambda is a method without a name: parameters, `=>` and a body. You pass it as data.'),
				say('Esta recibe un producto y responde si cuesta menos de 100: es una regla.', 'This one takes a product and answers whether it costs less than 100: it is a rule.'),
			],
			cues: (at) => [
				shot(0, 'shot-pipe', 1600),
				enter(300, 'hl'),
				line(300, 1),
				enter(700, 'src-key'),
				enter(1100, 'src-mon'),
				enter(1500, 'src-mou'),
				enter(1900, 'src-pro'),
				line(3000, 10),
				enter(3200, 'rule'),
				pulse(4600, 'rule'),
				pulse(at(1), 'src-key'),
				pulse(at(1) + 900, 'rule'),
				pulse(at(1) + 2000, 'src-pro'),
				pulse(at(1) + 3200, 'rule'),
				pulse(at(1) + 4200, 'src-mou'),
			],
		}),
		step({
			id: 'describe',
			chapter: 'describe',
			title: l('Armar las estaciones', 'Building the stations'),
			captions: [
				say('`Where`, `OrderBy` y `Select` reciben lambdas y se encadenan como estaciones.', '`Where`, `OrderBy` and `Select` take lambdas and chain together like stations.'),
				say('Escribirlos no ejecuta nada: `baratos` solo describe la consulta que harás.', 'Writing them runs nothing: `cheap` only describes the query you are going to do.'),
			],
			cues: (at) => [
				line(0, 9),
				line(300, 10),
				enter(300, 'st-where'),
				draw(400, 'bar-where', 600),
				line(1800, 11),
				enter(1900, 'st-order', 'by'),
				draw(2000, 'bar-order', 600),
				line(3400, 12),
				enter(3500, 'st-select', 'to'),
				draw(3600, 'bar-select', 600),
				line(at(1), 9),
				enter(at(1) + 600, 'lazy'),
				pulse(at(1) + 2000, 'lazy'),
				pulse(at(1) + 3200, 'st-where', 'st-order', 'st-select'),
				pulse(at(1) + 4400, 'lazy'),
			],
		}),
		step({
			id: 'where',
			chapter: 'where',
			title: l('Where deja pasar', 'Where lets through'),
			captions: [
				say('Al llegar a `string.Join` la consulta se recorre y cada producto pasa por `Where`.', 'On reaching `string.Join` the query is walked and every product goes through `Where`.'),
				say('Monitor y Proyector no cumplen la regla y quedan fuera. La lista original no cambia.', 'Monitor and Projector fail the rule and stay out. The original list does not change.'),
			],
			cues: (at) => [
				exit(0, 'lazy'),
				line(100, 14),
				draw(500, 'flow', 800),
				enter(600, 'fx'),
				move(700, 'fx', 'top', 100),
				move(1600, 'fx', 'mid', 1400),
				enter(700, 'go-key', 'go-mon', 'go-mou', 'go-pro'),
				move(1600, 'go-key', 'w-key', 900),
				move(2000, 'go-mon', 'w-mon', 900),
				move(2400, 'go-mou', 'w-mou', 900),
				move(2800, 'go-pro', 'w-pro', 900),
				line(3900, 10),
				pulse(4000, 'rule'),
				move(at(1), 'go-mon', 'out-mon', 600),
				move(at(1) + 600, 'go-pro', 'out-pro', 600),
				exit(at(1) + 1900, 'go-mon'),
				exit(at(1) + 2300, 'go-pro'),
				pulse(at(1) + 3200, 'src-mon', 'src-pro'),
				pulse(at(1) + 4400, 'go-key', 'go-mou'),
			],
		}),
		step({
			id: 'order-select',
			chapter: 'order',
			title: l('Ordenar y transformar', 'Sort and transform'),
			captions: [
				say('`OrderBy` los ordena por precio: Mouse, de 12, queda antes que Teclado, de 25.', '`OrderBy` sorts them by price: Mouse, at 12, comes before Keyboard, at 25.'),
				say('`Select` convierte cada producto en su nombre, y se muestra `Mouse, Teclado`.', '`Select` turns each product into its name, and `Mouse, Keyboard` is printed.'),
			],
			cues: (at) => [
				line(0, 11),
				pulse(200, 'by'),
				move(300, 'fx', 'low', 1200),
				move(at(1), 'fx', 'end', 1200),
				exit(at(1) + 2600, 'fx'),
				move(900, 'go-mou', 'o-mou', 1200),
				move(1500, 'go-key', 'o-key', 1200),
				pulse(3200, 'go-mou'),
				pulse(4200, 'go-key'),
				line(at(1), 12),
				move(at(1) + 200, 'go-mou', 's-mou', 900),
				move(at(1) + 500, 'go-key', 's-key', 900),
				swap(at(1) + 1600, 'go-mou', 'name-mou'),
				swap(at(1) + 2000, 'go-key', 'name-key'),
				line(at(1) + 2900, 14),
				type(at(1) + 3100, 'cheap', 900),
			],
		}),
		step({
			id: 'lazy',
			chapter: 'deferred',
			title: l('Consulta o resultado', 'Query or result'),
			captions: [
				say('Con números es igual: `mayores` es solo la regla `n > 1`, sin resultados guardados.', 'Numbers work the same: `larger` is only the rule `n > 1`, with no stored results.'),
				say('`ToList()`, en cambio, la ejecuta de inmediato: `copia` guarda 2 y 3 en ese momento.', '`ToList()` instead runs it at once: `copy` stores 2 and 3 at that moment.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'cheap', 'rule', 'by', 'to', 'st-where', 'st-order', 'st-select', 'bar-where', 'bar-order', 'bar-select', 'flow'),
				exit(0, 'src-key', 'src-mon', 'src-mou', 'src-pro', 'name-mou', 'name-key'),
				enter(200, 'ed-2', 'file-2'),
				shot(200, 'shot-lazy', 1600),
				line(700, 1),
				enter(900, 'src-name', 'n1', 'n2', 'n3'),
				line(2300, 2),
				draw(2500, 'to-query', 700),
				enter(3100, 'query'),
				pulse(4500, 'query'),
				line(at(1), 3),
				draw(at(1) + 200, 'to-copy', 700),
				enter(at(1) + 900, 'o2', 'o3'),
				move(at(1) + 1200, 'o2', 'a-copy', 900),
				move(at(1) + 1600, 'o3', 'a-copy', 900),
				enter(at(1) + 2500, 'copy'),
				exit(at(1) + 2600, 'o2', 'o3'),
				pulse(at(1) + 4200, 'copy'),
			],
		}),
		step({
			id: 'add',
			chapter: 'deferred',
			title: l('Llega un diez', 'A ten arrives'),
			captions: [
				say('Después agregas 10 a `numeros`. La copia ya está hecha y no se entera.', 'Then you add 10 to `numbers`. The copy is already made and never notices.'),
				say('La consulta, en cambio, vuelve a leer la lista cuando la recorres.', 'The query, on the other hand, reads the list again when you walk it.'),
			],
			cues: (at) => [
				line(0, 5),
				enter(500, 'n10'),
				pulse(1500, 'n10'),
				pulse(2600, 'copy'),
				pulse(3800, 'n10'),
				line(at(1), 7),
				pulse(at(1) + 200, 'query'),
				pulse(at(1) + 1100, 'n1'),
				pulse(at(1) + 1700, 'n2'),
				pulse(at(1) + 2300, 'n3'),
				pulse(at(1) + 2900, 'n10'),
				pulse(at(1) + 3800, 'query'),
			],
		}),
		step({
			id: 'enumerate',
			chapter: 'deferred',
			title: l('Cada recorrido, una ejecución', 'Each walk is a run'),
			captions: [
				say('Al recorrer `mayores` sale `2 3 10`, mientras que `copia` sigue siendo `2 3`.', 'Walking `larger` gives `2 3 10`, while `copy` is still `2 3`.'),
				say('`Count()` la recorre otra vez y devuelve 3: se ejecuta cada vez que la usas.', '`Count()` walks it again and returns 3: it runs every time you use it.'),
			],
			cues: (at) => [
				line(0, 7),
				enter(200, 'o2', 'o3', 'o10'),
				move(200, 'o2', 'a-q2', 800),
				move(600, 'o3', 'a-q3', 800),
				move(1000, 'o10', 'a-q10', 800),
				move(2000, 'o2', 'a-r2', 600),
				move(2200, 'o3', 'a-r3', 600),
				move(2400, 'o10', 'a-r10', 600),
				enter(3000, 'res'),
				exit(3000, 'o2', 'o3', 'o10'),
				type(3100, 'larger', 500),
				line(4000, 8),
				type(4200, 'copy-out', 400),
				line(at(1), 9),
				pulse(at(1) + 300, 'query'),
				pulse(at(1) + 1100, 'n2'),
				pulse(at(1) + 1600, 'n3'),
				pulse(at(1) + 2100, 'n10'),
				type(at(1) + 3000, 'count', 300),
				pulse(at(1) + 4200, 'query'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('La regla por separado', 'The rule on its own'),
			captions: [
				say('Con LINQ pasas la regla como valor y el recorrido queda escrito una sola vez.', 'With LINQ you pass the rule as a value and the walk is written only once.'),
				say('Usa `ToList()` si vas a reutilizar el resultado o si calcularlo cuesta mucho.', 'Use `ToList()` if you will reuse the result or if computing it is expensive.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl', 'res'),
				pulse(900, 'query'),
				enter(1500, 'recap'),
				pulse(3200, 'recap'),
				pulse(at(1), 'copy'),
				pulse(at(1) + 1400, 'query'),
				pulse(at(1) + 2800, 'copy'),
				pulse(at(1) + 4000, 'recap'),
			],
		}),
	],
};
