import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film, Text } from '../types';

// Story: a flat spreadsheet repeats Ana's city until it contradicts itself. Each normal
// form moves a fact to where it belongs, until changing that city is a single edit.

const ROW = 28;
const rows = (id: string, count: number) => Array.from({ length: count }, (_, i) => `${id}-r${i}`);
const whole = (id: string, count: number, marks: string[] = []) => [id, ...rows(id, count), ...marks.map((m) => `${id}-${m}`)];

/** Puts excerpt `n` in the editor. */
const open = (at: number, n: number): Cues[] => {
	const id = (k: number) => (k === 1 ? '' : `-${k}`);
	return [exit(at, 'hl', `ed${id(n - 1)}`, `file${id(n - 1)}`), enter(at + 300, `ed${id(n)}`, `file${id(n)}`), enter(at + 700, 'hl')];
};

const table = (
	id: string,
	x: number,
	y: number,
	name: Text,
	cols: number[],
	header: Text[],
	data: Text[][],
	marks?: { id: string; row: number; col?: number; tone: 'magenta' | 'violet' | 'flow' }[],
) => ({ kind: 'table' as const, id, x, y, name, cols, header, rows: data, marks, rowH: ROW });

const HOP = l('Rayuela', 'Hopscotch');

export const film: Film = {
	slug: 'normalizacion-y-diseno-sql',
	course: 'sql',
	lesson: 'normalizacion-y-diseno',
	title: l('Cada dato en su lugar', 'Every fact in its place'),
	description: l(
		'Un corto que ordena una planilla de ventas: cómo la repetición causa contradicciones y cómo 1FN, 2FN y 3FN la convierten en tablas donde cada dato vive una vez.',
		'A short film that tidies a sales sheet: how repetition causes contradictions and how 1NF, 2NF and 3NF turn it into tables where each fact lives once.',
	),
	language: 'sql',
	programs: [
		{
			file: l('planilla.txt', 'sheet.txt'),
			source: l(
				`pedido | cliente | ciudad   | libros
-------+---------+----------+-------------------------
     1 | Ana     | Córdoba  | Rayuela x1, Ficciones x2
     2 | Ana     | Córdoba  | Rayuela x1
     3 | Bruno   | Rosario  | Pedro Páramo x1`,
				`order | customer | city    | books
------+----------+---------+---------------------------
    1 | Ana      | Córdoba | Hopscotch x1, Ficciones x2
    2 | Ana      | Córdoba | Hopscotch x1
    3 | Bruno    | Rosario | Pedro Páramo x1`,
			),
		},
		{
			file: l('ventas_planas.sql', 'flat_sales.sql'),
			source: l(
				`CREATE TABLE ventas_planas (
    pedido   INTEGER NOT NULL,
    libro    TEXT    NOT NULL,
    cantidad INTEGER NOT NULL,
    precio   INTEGER NOT NULL,
    cliente  TEXT    NOT NULL,
    ciudad   TEXT    NOT NULL,
    PRIMARY KEY (pedido, libro)
);`,
				`CREATE TABLE flat_sales (
    order_id INTEGER NOT NULL,
    book     TEXT    NOT NULL,
    quantity INTEGER NOT NULL,
    price    INTEGER NOT NULL,
    customer TEXT    NOT NULL,
    city     TEXT    NOT NULL,
    PRIMARY KEY (order_id, book)
);`,
			),
		},
		{
			file: l('diseno.sql', 'design.sql'),
			source: l(
				`CREATE TABLE clientes (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE,
    ciudad TEXT NOT NULL
);
CREATE TABLE libros (
    id     INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL UNIQUE,
    precio INTEGER NOT NULL
);
CREATE TABLE pedidos (
    id         INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL REFERENCES clientes(id)
);
CREATE TABLE detalle (
    pedido_id       INTEGER NOT NULL REFERENCES pedidos(id),
    libro_id        INTEGER NOT NULL REFERENCES libros(id),
    cantidad        INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario INTEGER NOT NULL,
    PRIMARY KEY (pedido_id, libro_id)
);`,
				`CREATE TABLE customers (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    city TEXT NOT NULL
);
CREATE TABLE books (
    id    INTEGER PRIMARY KEY,
    title TEXT NOT NULL UNIQUE,
    price INTEGER NOT NULL
);
CREATE TABLE orders (
    id          INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(id)
);
CREATE TABLE order_items (
    order_id   INTEGER NOT NULL REFERENCES orders(id),
    book_id    INTEGER NOT NULL REFERENCES books(id),
    quantity   INTEGER NOT NULL CHECK (quantity > 0),
    unit_price INTEGER NOT NULL,
    PRIMARY KEY (order_id, book_id)
);`,
			),
		},
		{
			file: l('migrar.sql', 'migrate.sql'),
			source: l(
				`INSERT INTO pedidos (id, cliente_id)
    SELECT DISTINCT v.pedido, c.id
    FROM ventas_planas AS v
    JOIN clientes AS c ON c.nombre = v.cliente;`,
				`INSERT INTO orders (id, customer_id)
    SELECT DISTINCT f.order_id, c.id
    FROM flat_sales AS f
    JOIN customers AS c ON c.name = f.customer;`,
			),
		},
		{
			file: l('mudanza.sql', 'move.sql'),
			source: l(
				`UPDATE clientes SET ciudad = 'Salta' WHERE nombre = 'Ana';
SELECT nombre, ciudad FROM clientes ORDER BY nombre;`,
				`UPDATE customers SET city = 'Salta' WHERE name = 'Ana';
SELECT name, city FROM customers ORDER BY name;`,
			),
		},
		{
			file: l('precio.sql', 'price.sql'),
			source: l(
				`UPDATE libros SET precio = 17000 WHERE titulo = 'Rayuela';
SELECT SUM(cantidad * precio_unitario) AS total_pedido_2
FROM detalle
WHERE pedido_id = 2;`,
				`UPDATE books SET price = 17000 WHERE title = 'Hopscotch';
SELECT SUM(quantity * unit_price) AS order_2_total
FROM order_items
WHERE order_id = 2;`,
			),
		},
	],
	console: [
		{ id: 'n-two', row: 0, look: 'err', text: l('Ana: ¿Salta o Córdoba?', 'Ana: Salta or Córdoba?') },
		{ id: 'ana', row: 0, text: l('Ana     Salta', 'Ana     Salta') },
		{ id: 'bruno', row: 1, text: l('Bruno   Rosario', 'Bruno   Rosario') },
		{ id: 'total', row: 0, text: '15000' },
	],
	scene: [
		// The flat sheet
		table(
			'sheet',
			322,
			180,
			l('planilla', 'sheet'),
			[60, 76, 72, 208],
			[l('pedido', 'order'), l('cliente', 'customer'), l('ciudad', 'city'), l('libros', 'books')],
			[
				['1', 'Ana', '', l('Rayuela x1, Ficciones x2', 'Hopscotch x1, Ficciones x2')],
				['2', 'Ana', 'Córdoba', l('Rayuela x1', 'Hopscotch x1')],
				['3', 'Bruno', 'Rosario', 'Pedro Páramo x1'],
			],
			[
				{ id: 'ana0', row: 0, col: 2, tone: 'flow' },
				{ id: 'ana1', row: 1, col: 2, tone: 'flow' },
				{ id: 'list', row: 0, col: 3, tone: 'magenta' },
				{ id: 'gone', row: 2, tone: 'magenta' },
			],
		),
		{ kind: 'chip', id: 'salta', x: 540, y: 340, lines: [l('Ana se muda: cambias una fila…', 'Ana moves: you change one row…')], tone: 'magenta' },
		{ kind: 'chip', id: 'two', x: 540, y: 340, lines: [l('dos ciudades para la misma Ana', 'two cities for the same Ana')], tone: 'magenta' },
		{ kind: 'chip', id: 'lost', x: 540, y: 340, lines: [l('borrar el pedido 3 borra a Bruno', 'deleting order 3 erases Bruno')], tone: 'magenta' },
		{ kind: 'text', id: 'sheet-old', x: 468, y: 222, text: 'Córdoba', look: 'mono', tone: 'flow', align: 'start' },
		{ kind: 'text', id: 'salta-cell', x: 468, y: 222, text: 'Salta', look: 'mono', tone: 'magenta', align: 'start' },

		// One value per cell
		table(
			'flat',
			322,
			180,
			l('ventas_planas', 'flat_sales'),
			[76, 110, 76, 60, 76, 70],
			[l('pedido', 'order_id'), l('libro', 'book'), l('cantidad', 'quantity'), l('precio', 'price'), l('cliente', 'customer'), l('ciudad', 'city')],
			[
				['1', HOP, '1', '15000', 'Ana', 'Córdoba'],
				['1', 'Ficciones', '2', '11000', 'Ana', 'Córdoba'],
				['2', HOP, '1', '15000', 'Ana', 'Córdoba'],
				['3', 'Pedro Páramo', '1', '9500', 'Bruno', 'Rosario'],
			],
			[
				{ id: 'key-a', row: 0, col: 0, tone: 'violet' },
				{ id: 'key-b', row: 0, col: 1, tone: 'violet' },
				{ id: 'cli0', row: 0, col: 4, tone: 'magenta' },
				{ id: 'cli1', row: 1, col: 4, tone: 'magenta' },
				{ id: 'city0', row: 0, col: 5, tone: 'magenta' },
				{ id: 'city1', row: 1, col: 5, tone: 'magenta' },
				{ id: 'pr0', row: 0, col: 3, tone: 'flow' },
				{ id: 'pr2', row: 2, col: 3, tone: 'flow' },
				{ id: 'qty', row: 0, col: 2, tone: 'violet' },
			],
		),
		{ kind: 'chip', id: 'one', x: 540, y: 360, lines: [l('un solo valor por celda', 'a single value per cell')], tone: 'violet' },
		{ kind: 'chip', id: 'part-order', x: 560, y: 360, lines: [l('cliente y ciudad dependen solo del pedido', 'customer and city depend only on the order')], tone: 'magenta' },
		{ kind: 'chip', id: 'part-book', x: 560, y: 400, lines: [l('precio depende solo del libro', 'price depends only on the book')], tone: 'flow' },
		{ kind: 'chip', id: 'part-both', x: 560, y: 440, lines: [l('cantidad depende de los dos', 'quantity depends on both')], tone: 'violet' },

		// The design
		{ kind: 'track', id: 'to-client', points: [[424, 486], [424, 388]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'to-order', points: [[506, 530], [470, 530]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'to-book', points: [[660, 486], [660, 388]], look: 'wire', arrow: true },
		table('clients', 322, 270, l('clientes', 'customers'), [32, 62, 74], ['id', l('nombre', 'name'), l('ciudad', 'city')], [['1', 'Ana', ''], ['2', 'Bruno', 'Rosario']], [
			{ id: 'city', row: 0, col: 2, tone: 'violet' },
		]),
		table(
			'books',
			604,
			270,
			l('libros', 'books'),
			[32, 110, 60],
			['id', l('titulo', 'title'), l('precio', 'price')],
			[
				['1', HOP, ''],
				['2', 'Ficciones', '11000'],
				['3', 'Pedro Páramo', '9500'],
			],
			[{ id: 'now', row: 0, col: 2, tone: 'magenta' }],
		),
		table('orders', 322, 488, l('pedidos', 'orders'), [32, 104], ['id', l('cliente_id', 'customer_id')], [['1', '1'], ['2', '1'], ['3', '2']]),
		table(
			'items',
			508,
			488,
			l('detalle', 'order_items'),
			[84, 76, 76, 128],
			[l('pedido_id', 'order_id'), l('libro_id', 'book_id'), l('cantidad', 'quantity'), l('precio_unitario', 'unit_price')],
			[
				['1', '1', '1', '15000'],
				['1', '2', '2', '11000'],
				['2', '1', '1', '15000'],
				['3', '3', '1', '9500'],
			],
			[{ id: 'then', row: 2, col: 3, tone: 'violet' }],
		),
		{ kind: 'text', id: 'city-old', x: 426, y: 312, text: 'Córdoba', look: 'mono', tone: 'flow', align: 'start' },
		{ kind: 'text', id: 'salta-new', x: 426, y: 312, text: 'Salta', look: 'mono', tone: 'violet', align: 'start' },
		{ kind: 'text', id: 'old-price', x: 756, y: 312, text: '15000', look: 'mono', tone: 'flow', align: 'start' },
		{ kind: 'text', id: 'new-price', x: 756, y: 312, text: '17000', look: 'mono', tone: 'magenta', align: 'start' },
		{ kind: 'chip', id: 'keys', x: 560, y: 660, lines: [l('la clave, toda la clave y nada más', 'the key, the whole key, nothing else')], tone: 'violet' },
	],
	shots: [
		{ id: 'shot-sheet', x: 530, y: 270, zoom: 1.4 },
		{ id: 'shot-flat', x: 556, y: 300, zoom: 1.28 },
		{ id: 'shot-design', x: 598, y: 440, zoom: 1.08 },
	],
	start: 'sheet-r0',
	answers: [
		{ question: '¿Qué problemas causa repetir datos?', es: 'termina contradiciéndose', en: 'ends up contradicting itself' },
		{ question: '¿Qué pide la 1FN?', es: 'un solo valor por celda', en: 'a single value per cell' },
		{ question: '¿Qué pide la 2FN?', es: 'ninguna columna dependa de solo una parte', en: 'no column depends on only part' },
		{ question: '¿Qué pide la 3FN?', es: 'depende del cliente', en: 'depends on the customer' },
		{ question: '¿Cómo se migran los datos?', es: '`INSERT ... SELECT` copia', en: '`INSERT ... SELECT` copies' },
		{ question: '¿Es redundante el precio cobrado?', es: 'es un dato histórico', en: 'it is historical data' },
	],
	chapters: [
		{ id: 'sheet', label: l('El problema', 'The problem') },
		{ id: 'one', label: l('1FN', '1NF') },
		{ id: 'two', label: l('2FN', '2NF') },
		{ id: 'three', label: l('3FN', '3NF') },
		{ id: 'migrate', label: l('Migrar', 'Migrate') },
		{ id: 'keep', label: l('Un solo cambio', 'One change') },
	],
	steps: [
		step({
			id: 'contradiction',
			chapter: 'sheet',
			title: l('Datos que se repiten', 'Data that repeats'),
			captions: [
				say('En esta planilla la ciudad de Ana está en dos filas. Si Ana se muda y cambias una sola…', 'In this sheet Ana’s city sits in two rows. If Ana moves and you change only one…'),
				say('…la planilla termina contradiciéndose. Y borrar el pedido 3 haría perder a Bruno.', '…the sheet ends up contradicting itself. And deleting order 3 would lose Bruno.'),
			],
			cues: (at) => [
				shot(0, 'shot-sheet', 1400),
				enter(200, 'sheet', ...rows('sheet', 3), 'sheet-old'),
				enter(1200, 'hl', 'fx'),
				line(1300, 3),
				run(1900, 3, 'sheet-r0'),
				enter(2500, 'sheet-ana0'),
				run(3200, 4, 'sheet-r1'),
				enter(3800, 'sheet-ana1'),
				enter(4600, 'salta'),
				exit(at(1), 'salta', 'sheet-ana0'),
				exit(at(1) + 100, 'sheet-old'),
				enter(at(1) + 500, 'salta-cell', 'two'),
				type(at(1) + 900, 'n-two', 700),
				exit(at(1) + 3200, 'two'),
				enter(at(1) + 3600, 'sheet-gone', 'lost'),
				line(at(1) + 3600, 5),
			],
		}),
		step({
			id: 'first',
			chapter: 'one',
			title: l('Un valor por celda', 'One value per cell'),
			captions: [
				say('La primera forma normal pide un solo valor por celda, sin listas de libros.', 'First normal form asks for a single value per cell, with no lists of books.'),
				say('Cada libro pasa a su fila y la clave es compuesta: el par pedido y libro.', 'Each book gets its own row and the key is composite: the pair order and book.'),
			],
			cues: (at) => [
				exit(0, 'lost', 'sheet-gone', 'salta-cell', 'sheet-ana1', 'n-two'),
				run(400, 3, 'sheet-r0'),
				enter(900, 'sheet-list'),
				exit(2800, ...whole('sheet', 3, ['list']), 'fx'),
				open(2900, 2),
				shot(2900, 'shot-flat', 1400),
				enter(3500, 'flat'),
				rows('flat', 4).map((row, i) => enter(4000 + i * 450, row)),
				enter(at(1) + 200, 'one'),
				line(at(1) + 1200, 8),
				enter(at(1) + 1600, 'flat-key-a', 'flat-key-b'),
			],
		}),
		step({
			id: 'second',
			chapter: 'two',
			title: l('Toda la clave', 'The whole key'),
			captions: [
				say('La segunda forma normal exige que ninguna columna dependa de solo una parte de la clave.', 'Second normal form requires that no column depends on only part of the key.'),
				say('Aquí cliente y ciudad dependen solo del pedido, y el precio solo del libro.', 'Here customer and city depend only on the order, and price only on the book.'),
			],
			cues: (at) => [
				exit(0, 'one'),
				line(200, 8),
				pulse(600, 'flat-key-a', 'flat-key-b'),
				line(1800, 6),
				enter(2200, 'flat-cli0', 'flat-cli1'),
				line(2800, 7),
				enter(3200, 'flat-city0', 'flat-city1'),
				enter(at(1), 'part-order'),
				line(at(1) + 1400, 5),
				enter(at(1) + 1500, 'flat-pr0', 'flat-pr2', 'part-book'),
				line(at(1) + 2800, 4),
				enter(at(1) + 2900, 'flat-qty', 'part-both'),
			],
		}),
		step({
			id: 'third',
			chapter: 'three',
			title: l('Nada más que la clave', 'Nothing but the key'),
			captions: [
				say('Cada dependencia parcial pide su tabla: pedidos, libros y el detalle.', 'Each partial dependency asks for its own table: orders, books and the items.'),
				say('La tercera: la ciudad depende del cliente, no del pedido. Los clientes van aparte.', 'The third: city depends on the customer, not on the order. Customers go apart.'),
			],
			cues: (at) => [
				exit(0, ...whole('flat', 4, ['key-a', 'key-b', 'cli0', 'cli1', 'city0', 'city1', 'pr0', 'pr2', 'qty']), 'part-order', 'part-book', 'part-both'),
				open(0, 3),
				shot(100, 'shot-design', 1500),
				line(1000, 11),
				enter(1100, 'orders'),
				line(2000, 6),
				enter(2100, 'books'),
				line(3000, 15),
				enter(3100, 'items'),
				line(at(1), 1),
				enter(at(1) + 300, 'clients'),
				line(at(1) + 1400, 13),
				draw(at(1) + 1600, 'to-client', 600),
				draw(at(1) + 2300, 'to-order', 500),
				draw(at(1) + 2900, 'to-book', 600),
				enter(at(1) + 3700, 'keys'),
			],
		}),
		step({
			id: 'migrate',
			chapter: 'migrate',
			title: l('Copiar sin reescribir', 'Copy without retyping'),
			captions: [
				say('`INSERT ... SELECT` copia el resultado de una consulta a otra tabla: no reescribes nada.', '`INSERT ... SELECT` copies a query result into another table: you retype nothing.'),
				say('`DISTINCT` hace que Ana entre una sola vez en `clientes`, con su ciudad.', '`DISTINCT` makes Ana enter `customers` only once, with her city.'),
			],
			cues: (at) => [
				exit(0, 'keys'),
				open(0, 4),
				line(1000, 1),
				pulse(1400, 'clients'),
				enter(1800, 'clients-r0', 'city-old'),
				enter(2400, 'clients-r1'),
				rows('books', 3).map((row, i) => enter(3000 + i * 500, row)),
				enter(3000, 'old-price'),
				line(at(1), 1),
				pulse(at(1) + 500, 'clients-r0'),
				rows('orders', 3).map((row, i) => enter(at(1) + 1200 + i * 400, row)),
				rows('items', 4).map((row, i) => enter(at(1) + 2600 + i * 350, row)),
				flow(at(1) + 3900, 'to-client', 'to-order', 'to-book'),
			],
		}),
		step({
			id: 'move',
			chapter: 'keep',
			title: l('Mudar a Ana', 'Moving Ana'),
			captions: [
				say('Ahora Ana se muda: un solo `UPDATE`, sobre una sola fila de `clientes`.', 'Now Ana moves: a single `UPDATE`, on a single row of `customers`.'),
				say('La consulta confirma que no quedó ninguna otra copia de su ciudad.', 'The query confirms there is no other copy of that city left.'),
			],
			cues: (at) => [
				open(0, 5),
				move(0, 'fx', 'a-clients-r0', 100),
				enter(900, 'fx'),
				run(1200, 1, 'clients-r0'),
				enter(1900, 'clients-city'),
				exit(2400, 'city-old'),
				enter(2800, 'salta-new'),
				line(at(1), 2),
				type(at(1) + 700, 'ana', 500),
				type(at(1) + 1400, 'bruno', 500),
				pulse(at(1) + 2400, 'clients-r0'),
				pulse(at(1) + 3200, 'orders-r0', 'orders-r1'),
			],
		}),
		step({
			id: 'history',
			chapter: 'keep',
			title: l('El precio de entonces', 'The price back then'),
			captions: [
				say('Ahora sube `Rayuela` a 17000 en `libros`: el pedido 2 no cambia.', 'Now raise `Hopscotch` to 17000 in `books`: order 2 does not change.'),
				say('`precio_unitario` es un dato histórico, lo que se cobró; no es una repetición.', '`unit_price` is not a repetition: it is historical data, what was actually charged.'),
			],
			cues: (at) => [
				exit(0, 'ana', 'bruno', 'clients-city'),
				open(0, 6),
				run(900, 1, 'books-r0'),
				exit(1400, 'old-price'),
				enter(1800, 'books-now', 'new-price'),
				run(2800, 3, 'items-r2'),
				enter(3400, 'items-then'),
				line(4000, 2),
				type(4200, 'total', 500),
				pulse(at(1), 'items-then'),
				pulse(at(1) + 1200, 'books-now'),
				pulse(at(1) + 2600, 'items-r2'),
			],
		}),
		step({
			id: 'close',
			chapter: 'keep',
			title: l('Cada dato, una vez', 'Each fact, once'),
			captions: [
				say('Regla para recordar: cada dato depende de la clave, de toda ella y de nada más.', 'A rule to remember: every fact depends on the key, all of it, and nothing else.'),
				say('Desnormaliza solo después de medir un problema real de lectura.', 'Denormalize only after measuring a real reading problem.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'fx', 'hl', 'books-now', 'items-then'),
				enter(600, 'keys'),
				flow(1200, 'to-client', 'to-order', 'to-book'),
				pulse(2400, 'clients'),
				pulse(at(1), 'orders'),
				pulse(at(1) + 900, 'books'),
				pulse(at(1) + 1800, 'items'),
			],
		}),
	],
};
