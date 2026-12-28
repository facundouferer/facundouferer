import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, type } from '../kit.ts';
import type { Film } from '../types';

// Story: a database grows from nothing. Each statement goes to SQLite: `CREATE TABLE`
// makes an empty table inside the file, every `INSERT` drops one row into it and
// `SELECT` builds a new table with what you asked for.

/** The three rows of `libros`, copied by column into the second result. */
const PRICES = ['15000', '11000', ' 9500'];
const TITLES = [l('Rayuela', 'Hopscotch'), l('Ficciones', 'Ficciones'), l('Pedro Páramo', 'Pedro Páramo')];

/** A column of values that can travel; (x, y) is the left of its first cell. */
const column = (id: string, x: number, y: number, cells: (string | { es: string; en: string })[]) => ({
	kind: 'group' as const,
	id,
	x,
	y,
	travels: true,
	items: cells.map((text, i) => ({ kind: 'text' as const, id: `${id}-t${i}`, x: 0, y: i * 26, text, look: 'mono' as const, tone: 'flow' as const, align: 'start' as const })),
});

export const film: Film = {
	slug: 'introduccion-a-bases-de-datos-sql',
	course: 'sql',
	lesson: 'introduccion-a-bases-de-datos',
	title: l('De la nada a una tabla: tus primeras sentencias', 'From nothing to a table: your first statements'),
	description: l(
		'Un corto que sigue tres órdenes hasta SQLite: `CREATE TABLE` crea una tabla vacía, cada `INSERT` le suma una fila y `SELECT` devuelve otra tabla con las columnas que pides.',
		'A short film that follows three statements into SQLite: `CREATE TABLE` makes an empty table, each `INSERT` adds one row and `SELECT` returns a new table with the columns you ask for.',
	),
	language: 'sql',
	programs: [
		{
			file: l('clientes.sql', 'customers.sql'),
			source: l(
				`CREATE TABLE clientes (
    id     INTEGER,
    nombre TEXT
);
INSERT INTO clientes (id, nombre) VALUES (1, 'Ana Ruiz');
INSERT INTO clientes (id, nombre) VALUES (2, 'Bruno Díaz');
SELECT * FROM clientes;`,
				`CREATE TABLE customers (
    id   INTEGER,
    name TEXT
);
INSERT INTO customers (id, name) VALUES (1, 'Ana Ruiz');
INSERT INTO customers (id, name) VALUES (2, 'Bruno Díaz');
SELECT * FROM customers;`,
			),
		},
		{
			file: l('columnas.sql', 'columns.sql'),
			source: l('SELECT precio, titulo FROM libros;', 'SELECT price, title FROM books;'),
		},
		{
			file: l('titulos.sql', 'titles.sql'),
			source: l(
				`-- Esto es un comentario: SQLite lo ignora
SELECT titulo FROM libros;`,
				`-- This is a comment: SQLite ignores it
SELECT title FROM books;`,
			),
		},
	],
	console: [
		{ id: 'all-h', row: 0, text: l('id    nombre', 'id     name'), look: 'cmd' },
		{ id: 'all-d', row: 1, text: l('--  ----------', '--  ----------'), look: 'cmd' },
		{ id: 'all-1', row: 2, text: l(' 1  Ana Ruiz', ' 1  Ana Ruiz') },
		{ id: 'all-2', row: 3, text: l(' 2  Bruno Díaz', ' 2  Bruno Díaz') },
		{ id: 'two-h', row: 0, text: l('precio     titulo', 'price     title'), look: 'cmd' },
		{ id: 'two-0', row: 1, text: l(' 15000  Rayuela', '15000  Hopscotch') },
		{ id: 'two-1', row: 2, text: l(' 11000  Ficciones', '11000  Ficciones') },
		{ id: 'two-2', row: 3, text: l('  9500  Pedro Páramo', ' 9500  Pedro Páramo') },
		{ id: 'one-h', row: 0, text: l('   titulo', '   title'), look: 'cmd' },
		{ id: 'one-0', row: 1, text: l('Rayuela', 'Hopscotch') },
		{ id: 'one-1', row: 2, text: 'Ficciones' },
		{ id: 'one-2', row: 3, text: 'Pedro Páramo' },
	],
	scene: [
		// The database file and SQLite
		{ kind: 'shape', id: 'file-box', x: 505, y: 186, d: 'M0 12 q0 -12 12 -12 h246 q12 0 12 12 v136 q0 12 -12 12 h-246 q-12 0 -12 -12 Z', tone: 'steel', dashed: true },
		{ kind: 'text', id: 'file-name', x: 640, y: 360, text: l('libreria.db', 'bookshop.db'), look: 'mono', tone: 'steel' },
		{ kind: 'track', id: 'down', points: [[784, 134], [784, 459], [752, 459]], tone: 'violet', look: 'wire', arrow: true },
		{ kind: 'box', id: 'create', x: 500, y: 108, w: 52, d: 26, top: 'CREATE', front: '1' },
		{ kind: 'box', id: 'insert', x: 640, y: 108, w: 52, d: 26, top: 'INSERT', front: '5 · 6' },
		{ kind: 'box', id: 'select', x: 780, y: 108, w: 52, d: 26, tone: 'violet', top: 'SELECT', front: '7' },
		{ kind: 'chip', id: 'sql', x: 640, y: 54, lines: [l('SQL: dices qué quieres', 'SQL: you say what you want')], tone: 'flow' },
		{ kind: 'chip', id: 'engine', x: 640, y: 160, lines: [l('SQLite decide cómo', 'SQLite decides how')], tone: 'violet' },

		// `clientes`
		{ kind: 'table', id: 'cli', x: 540, y: 236, name: l('clientes', 'customers'), cols: [56, 144], header: ['id', l('nombre', 'name')], rows: [['1', 'Ana Ruiz'], ['2', 'Bruno Díaz']], marks: [{ id: 'row', row: 0, tone: 'flow' }] },
		{ kind: 'chip', id: 'silence', x: 640, y: 392, lines: [l('sin salida: todo salió bien', 'no output: it went well')], tone: 'violet' },
		{ kind: 'chip', id: 'card-1', x: 640, y: 160, travels: true, lines: ['1 · Ana Ruiz'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'card-2', x: 640, y: 160, travels: true, lines: ['2 · Bruno Díaz'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'quotes', x: 640, y: 392, lines: [l("texto entre comillas simples: 'Ana Ruiz'", "text in single quotes: 'Ana Ruiz'")], tone: 'flow' },
		{ kind: 'table', id: 'res', x: 540, y: 420, name: l('resultado', 'result'), cols: [56, 144], header: ['id', l('nombre', 'name')], rows: [['1', 'Ana Ruiz'], ['2', 'Bruno Díaz']] },

		// `libros`
		{ kind: 'table', id: 'books', x: 517, y: 214, name: l('libros', 'books'), cols: [46, 128, 72], header: ['id', l('titulo', 'title'), l('precio', 'price')], rows: [['1', TITLES[0], '15000'], ['2', TITLES[1], '11000'], ['3', TITLES[2], ' 9500']], marks: [0, 1, 2].flatMap((row) => [{ id: `p${row}`, row, col: 2, tone: 'violet' as const }, { id: `t${row}`, row, col: 1, tone: 'flow' as const }]) },
		{ kind: 'table', id: 'two', x: 535, y: 420, name: l('resultado', 'result'), cols: [78, 132], header: [l('precio', 'price'), l('titulo', 'title')], rows: [['', ''], ['', ''], ['', '']] },
		{ kind: 'table', id: 'one', x: 572, y: 420, name: l('resultado', 'result'), cols: [136], header: [l('titulo', 'title')], rows: [[''], [''], ['']] },
		column('c-price', 601 + 90, 253, PRICES),
		column('c-title', 573, 253, TITLES),
		column('c-one', 573, 253, TITLES),
		{ kind: 'chip', id: 'not-stored', x: 640, y: 548, lines: [l('una tabla nueva, no se guarda', 'a new table, not stored')], tone: 'violet' },
		{ kind: 'chip', id: 'no-order', x: 640, y: 548, lines: [l('el orden no está garantizado', 'the order is not guaranteed')], tone: 'magenta' },
		{ kind: 'chip', id: 'order-by', x: 640, y: 580, lines: [l('para fijarlo: ORDER BY', 'to fix it: ORDER BY')], tone: 'violet' },
	],
	anchors: [
		{ id: 'row-1', x: 640, y: 275 },
		{ id: 'row-2', x: 640, y: 301 },
		{ id: 'to-price', x: 545, y: 459 },
		{ id: 'to-title', x: 623, y: 459 },
		{ id: 'to-one', x: 582, y: 459 },
		{ id: 'up', x: 573, y: 279 },
		{ id: 'low', x: 573, y: 253 },
		{ id: 'home-one', x: 582, y: 459 },
		{ id: 'swap-one', x: 582, y: 485 },
	],
	shots: [
		{ id: 'shot-top', x: 640, y: 214, zoom: 1.5 },
		{ id: 'shot-fill', x: 640, y: 250, zoom: 1.62 },
		{ id: 'shot-read', x: 648, y: 324, zoom: 1.34 },
		{ id: 'shot-books', x: 640, y: 320, zoom: 1.2 },
	],
	start: 'create',
	answers: [
		{ question: '¿Qué es SQL y quién lo ejecuta?', es: 'decide cómo conseguirlo', en: 'decides how to get it' },
		{ question: '¿Qué hace CREATE TABLE?', es: 'crea una tabla vacía', en: 'creates an empty table' },
		{ question: '¿Qué hace cada INSERT?', es: 'agrega una fila', en: 'adds one row' },
		{ question: '¿Qué devuelve SELECT *?', es: 'todas las columnas', en: 'all the columns' },
		{ question: '¿Puedo elegir columnas y su orden?', es: 'en el orden que las escribas', en: 'in the order you write them' },
		{ question: '¿Las filas tienen un orden garantizado?', es: 'no tiene un orden garantizado', en: 'has no guaranteed order' },
	],
	chapters: [
		{ id: 'sql', label: l('SQL', 'SQL') },
		{ id: 'create', label: l('Crear', 'Create') },
		{ id: 'insert', label: l('Insertar', 'Insert') },
		{ id: 'select', label: l('Leer', 'Read') },
		{ id: 'columns', label: l('Columnas', 'Columns') },
		{ id: 'order', label: l('El orden', 'Order') },
	],
	steps: [
		step({
			id: 'ask',
			chapter: 'sql',
			title: l('Pedir en SQL', 'Asking in SQL'),
			captions: [
				say('Con SQL le pides cosas a una base de datos: describes qué quieres, sin decir cómo.', 'With SQL you ask a database for things: you describe what you want, not how.'),
				say('El programa que la guarda, aquí SQLite, decide cómo conseguirlo.', 'The program that stores it, here SQLite, decides how to get it.'),
			],
			cues: (at) => [
				shot(0, 'shot-top', 1600),
				enter(300, 'create', 'insert', 'select'),
				enter(900, 'sql'),
				enter(1500, 'hl', 'fx'),
				run(2200, 1, 'create'),
				run(3400, 5, 'insert'),
				run(4600, 7, 'select'),
				enter(at(1), 'engine'),
				enter(at(1) + 500, 'file-box', 'file-name'),
				pulse(at(1) + 1500, 'engine'),
				run(at(1) + 2600, 1, 'create'),
			],
		}),
		step({
			id: 'create',
			chapter: 'create',
			title: l('Una tabla vacía', 'An empty table'),
			captions: [
				say('`CREATE TABLE` crea una tabla vacía y le da nombre y tipo a cada columna.', '`CREATE TABLE` creates an empty table and gives each column a name and a type.'),
				say('`id` guarda enteros y `nombre` guarda texto. No se imprime nada: el silencio es éxito.', '`id` holds integers and `name` holds text. Nothing is printed: silence means success.'),
			],
			cues: (at) => [
				exit(0, 'sql', 'engine'),
				shot(0, 'shot-fill', 1200),
				run(500, 1, 'create'),
				enter(1300, 'cli'),
				line(2400, 2),
				line(3600, 3),
				pulse(3800, 'cli'),
				line(at(1), 2),
				line(at(1) + 1300, 3),
				line(at(1) + 2600, 4),
				enter(at(1) + 3000, 'silence'),
				pulse(at(1) + 4200, 'create'),
			],
		}),
		step({
			id: 'insert',
			chapter: 'insert',
			title: l('Una sentencia, una fila', 'One statement, one row'),
			captions: [
				say('Cada `INSERT` agrega una fila: un caso concreto, con un valor en cada columna.', 'Each `INSERT` adds one row: a concrete case, with a value in each column.'),
				say('El texto va entre comillas simples; los números, sin comillas.', 'Text goes between single quotes; numbers have no quotes.'),
			],
			cues: (at) => [
				exit(0, 'silence'),
				run(200, 5, 'insert'),
				enter(900, 'card-1'),
				move(1400, 'card-1', 'row-1', 1100),
				exit(2700, 'card-1'),
				enter(2800, 'cli-r0'),
				enter(3200, 'cli-row'),
				exit(at(1) - 400, 'cli-row'),
				run(at(1), 6, 'insert'),
				enter(at(1) + 600, 'card-2'),
				move(at(1) + 1100, 'card-2', 'row-2', 1100),
				exit(at(1) + 2400, 'card-2'),
				enter(at(1) + 2500, 'cli-r1'),
				enter(at(1) + 2900, 'quotes'),
			],
		}),
		step({
			id: 'select',
			chapter: 'select',
			title: l('Leer es otra tabla', 'Reading makes a table'),
			captions: [
				say('`SELECT *` lee la tabla: el asterisco significa todas las columnas.', '`SELECT *` reads the table: the asterisk means all the columns.'),
				say('La respuesta es otra tabla, con sus columnas y filas, y no se guarda en ningún lado.', 'The answer is another table, with columns and rows, and it is not stored anywhere.'),
			],
			cues: (at) => [
				exit(0, 'quotes'),
				shot(0, 'shot-read', 1500),
				run(500, 7, 'select'),
				draw(1200, 'down', 900),
				enter(2000, 'res'),
				enter(2400, 'res-r0'),
				type(2400, 'all-h', 300),
				type(2800, 'all-d', 300),
				type(3100, 'all-1', 400),
				enter(3300, 'res-r1'),
				type(3600, 'all-2', 400),
				enter(at(1) + 400, 'not-stored'),
				pulse(at(1) + 1000, 'select'),
				flow(at(1) + 2000, 'down'),
				pulse(at(1) + 3400, 'cli'),
			],
		}),
		step({
			id: 'pick',
			chapter: 'columns',
			title: l('Elegir columnas', 'Choosing columns'),
			captions: [
				say('En `libros` puedes pedir solo algunas columnas en vez del asterisco.', 'In `books` you can ask for just some columns instead of the asterisk.'),
				say('Salen en el orden que las escribas: primero `precio` y después `titulo`.', 'They come out in the order you write them: first `price`, then `title`.'),
			],
			cues: (at) => [
				exit(0, 'not-stored', 'all-h', 'all-d', 'all-1', 'all-2', 'res', 'res-r0', 'res-r1', 'cli', 'cli-r0', 'cli-r1', 'down', 'fx', 'hl', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2'),
				shot(200, 'shot-books', 1500),
				enter(600, 'books', 'books-r0', 'books-r1', 'books-r2'),
				enter(1400, 'hl', 'fx'),
				line(1400, 1),
				move(1600, 'fx', 'a-select', 500),
				enter(3400, 'books-p0', 'books-p1', 'books-p2'),
				enter(4000, 'books-t0', 'books-t1', 'books-t2'),
				enter(at(1) - 600, 'two', 'two-r0', 'two-r1', 'two-r2'),
				enter(at(1), 'c-price'),
				move(at(1) + 200, 'c-price', 'to-price', 1300),
				enter(at(1) + 1600, 'c-title'),
				move(at(1) + 1800, 'c-title', 'to-title', 1300),
				type(at(1) + 3000, 'two-h', 300),
				type(at(1) + 3300, 'two-0', 300),
				type(at(1) + 3600, 'two-1', 300),
				type(at(1) + 3900, 'two-2', 300),
			],
		}),
		step({
			id: 'comment',
			chapter: 'order',
			title: l('Comentar la sentencia', 'Commenting a statement'),
			captions: [
				say('Lo que sigue a dos guiones es un comentario: SQLite lo ignora y ejecuta el `SELECT`.', 'What follows two hyphens is a comment: SQLite ignores it and runs the `SELECT`.'),
				say('Ahora pides una sola columna, `titulo`, y la sentencia termina en el `;`.', 'Now you ask for a single column, `title`, and the statement ends at the `;`.'),
			],
			cues: (at) => [
				exit(0, 'two-h', 'two-0', 'two-1', 'two-2', 'two', 'two-r0', 'two-r1', 'two-r2', 'c-price', 'c-title', 'books-p0', 'books-p1', 'books-p2', 'books-t0', 'books-t1', 'books-t2', 'ed-2', 'file-2'),
				enter(300, 'ed-3', 'file-3'),
				line(300, 1),
				pulse(1500, 'select'),
				line(3000, 2),
				move(3000, 'fx', 'a-select', 300),
				enter(at(1) - 500, 'books-t0', 'books-t1', 'books-t2'),
				enter(at(1), 'one', 'one-r0', 'one-r1', 'one-r2'),
				enter(at(1) + 500, 'c-one'),
				move(at(1) + 700, 'c-one', 'to-one', 1300),
				type(at(1) + 2100, 'one-h', 300),
				type(at(1) + 2500, 'one-0', 300),
				type(at(1) + 2900, 'one-1', 300),
				type(at(1) + 3300, 'one-2', 300),
			],
		}),
		step({
			id: 'order',
			chapter: 'order',
			title: l('Sin orden prometido', 'No promised order'),
			captions: [
				say('Las filas salieron como las cargaste, pero una tabla no tiene un orden garantizado.', 'The rows came out as you loaded them, but a table has no guaranteed order.'),
				say('Cuando necesites un orden concreto, lo pedirás con `ORDER BY`.', 'When you need a specific order, you will ask for it with `ORDER BY`.'),
			],
			cues: (at) => [
				enter(400, 'no-order'),
				pulse(1400, 'c-one'),
				pulse(2800, 'books'),
				pulse(4200, 'one'),
				enter(at(1) + 300, 'order-by'),
				pulse(at(1) + 1400, 'order-by'),
				pulse(at(1) + 2600, 'c-one'),
			],
		}),
		step({
			id: 'close',
			chapter: 'order',
			title: l('Tres órdenes', 'Three statements'),
			captions: [
				say('Crear la tabla, insertar filas y consultarlas: con eso ya tienes una base de datos.', 'Create the table, insert rows and query them: that is already a database.'),
				say('Las filas quedan en el archivo; cada resultado se arma de nuevo al consultar.', 'The rows stay in the file; each result is built again when you query.'),
			],
			cues: (at) => [
				shot(0, 'shot-books', 1800),
				exit(0, 'no-order', 'order-by', 'fx', 'hl', 'books-t0', 'books-t1', 'books-t2'),
				pulse(1400, 'create'),
				pulse(2400, 'insert'),
				pulse(3400, 'select'),
				pulse(at(1) + 400, 'file-box'),
				pulse(at(1) + 1600, 'books'),
				pulse(at(1) + 2800, 'one'),
			],
		}),
	],
};
