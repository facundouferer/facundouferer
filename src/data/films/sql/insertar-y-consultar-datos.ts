import { enter, exit, l, line, move, pulse, say, shot, step, type, type Cues } from '../kit.ts';
import type { Film, SceneItem } from '../types';

// Story: six books are loaded once, and every query builds its own list from them.
// The result is a stack of cards that changes columns, reorders, is cut or collapses
// while the table above never changes.

type Label = { es: string; en: string };

const BOOKS: Label[] = [
	l('Rayuela', 'Hopscotch'),
	l('Ficciones', 'Ficciones'),
	l('Pedro Páramo', 'Pedro Páramo'),
	l('Cien años de soledad', 'One Hundred Years of Solitude'),
	l('La casa de los espíritus', 'The House of the Spirits'),
	l('Bestiario', 'Bestiary'),
];
const PRICE = ['15000', '11000', '9500', '18000', '16500', '8000'];
const SIX = [0, 1, 2, 3, 4, 5];
const NOVEL = l('novela', 'novel');
const STORIES = l('cuento', 'stories');
const GENRES: (Label | string)[] = [NOVEL, STORIES, NOVEL, NOVEL, 'NULL', 'NULL'];

const SLOT_Y = 322;
const slot = (i: number) => `slot-${i}`;

/** One result row that can travel: title on the left, second column on the right. */
const card = (id: string, at: number, title: Label, value: Label | string, tone: 'flow' | 'magenta' = 'flow'): SceneItem => ({
	kind: 'group',
	id,
	x: 640,
	y: SLOT_Y + at * 30,
	travels: true,
	items: [
		{ kind: 'shape', id: `${id}-bg`, x: -170, y: -11, d: 'M8 0 h324 q8 0 8 8 v6 q0 8 -8 8 h-324 q-8 0 -8 -8 v-6 q0 -8 8 -8 Z', tone, fill: true, width: 1.5 },
		{ kind: 'text', id: `${id}-t`, x: -158, y: -1, text: title, look: 'mono', tone, align: 'start' },
		{ kind: 'text', id: `${id}-p`, x: 158, y: -1, text: value, look: 'mono', tone, align: 'end' },
	],
});

/** Cards of the `NULLS` query, placed as `ORDER BY genero, titulo` would leave them. */
const NULL_CARDS: [Label, Label | string][] = [
	[l('Bestiario', 'Bestiary'), 'NULL'],
	[l('La casa de los espíritus', 'The House of the Spirits'), 'NULL'],
	[l('Ficciones', 'Hopscotch'), l('cuento', 'novel')],
	[l('Cien años de soledad', 'One Hundred Years of Solitude'), NOVEL],
	[l('Pedro Páramo', 'Pedro Páramo'), NOVEL],
	[l('Rayuela', 'Ficciones'), l('novela', 'stories')],
];

/** A new slot for every price card, listed by book. */
const sortTo = (at: number, slots: number[]): Cues[] => slots.map((s, book) => move(at + book * 90, `p${book}`, slot(s), 1100));

export const film: Film = {
	slug: 'insertar-y-consultar-datos-sql',
	course: 'sql',
	lesson: 'insertar-y-consultar-datos',
	title: l('Seis libros, muchas listas: insertar y consultar', 'Six books, many lists: insert and query'),
	description: l(
		'Un corto donde una sola tabla produce listas distintas: varias filas en un `INSERT`, alias con `AS`, orden con `ORDER BY`, recortes con `LIMIT` y repetidos que `DISTINCT` junta.',
		'A short film where one table produces different lists: several rows in one `INSERT`, aliases with `AS`, ordering with `ORDER BY`, cuts with `LIMIT` and repeats merged by `DISTINCT`.',
	),
	language: 'sql',
	programs: [
		{
			file: l('cargar.sql', 'load.sql'),
			source: l(
				`INSERT INTO libros (titulo, autor, anio, precio) VALUES
    ('La casa de los espíritus', 'Allende', 1982, 16500),
    ('Bestiario', 'Cortázar', 1951, 8000);`,
				`INSERT INTO books (title, author, year, price) VALUES
    ('The House of the Spirits', 'Allende', 1982, 16500),
    ('Bestiary', 'Cortázar', 1951, 8000);`,
			),
		},
		{
			file: l('alias.sql', 'alias.sql'),
			source: l(
				`SELECT titulo AS libro, precio AS precio_de_lista
FROM libros;`,
				`SELECT title AS book, price AS list_price
FROM books;`,
			),
		},
		{
			file: l('orden.sql', 'order.sql'),
			source: l(
				`SELECT titulo, precio
FROM libros
ORDER BY precio DESC;`,
				`SELECT title, price
FROM books
ORDER BY price DESC;`,
			),
		},
		{
			file: l('nulos.sql', 'nulls.sql'),
			source: l(
				`SELECT titulo, genero
FROM libros
ORDER BY genero NULLS LAST, titulo;`,
				`SELECT title, genre
FROM books
ORDER BY genre NULLS LAST, title;`,
			),
		},
		{
			file: l('pagina.sql', 'page.sql'),
			source: l(
				`SELECT titulo, precio
FROM libros
ORDER BY precio
LIMIT 2 OFFSET 2;`,
				`SELECT title, price
FROM books
ORDER BY price
LIMIT 2 OFFSET 2;`,
			),
		},
		{
			file: l('generos.sql', 'genres.sql'),
			source: l(
				`SELECT DISTINCT genero
FROM libros
ORDER BY genero;`,
				`SELECT DISTINCT genre
FROM books
ORDER BY genre;`,
			),
		},
	],
	console: [
		{ id: 'pg-h', row: 0, text: l(' titulo    precio', '  title    price'), look: 'cmd' },
		{ id: 'pg-1', row: 1, text: l('Ficciones   11000', 'Ficciones  11000') },
		{ id: 'pg-2', row: 2, text: l('Rayuela     15000', 'Hopscotch  15000') },
		{ id: 'dg-h', row: 0, text: l('genero', ' genre'), look: 'cmd' },
		{ id: 'dg-0', row: 1, text: 'NULL' },
		{ id: 'dg-1', row: 2, text: l('cuento', 'novel') },
		{ id: 'dg-2', row: 3, text: l('novela', 'stories') },
	],
	scene: [
		{
			kind: 'table',
			id: 'src',
			x: 407,
			y: 100,
			name: l('libros', 'books'),
			cols: [232, 46, 60, 60, 68],
			header: [l('titulo', 'title'), l('anio', 'year'), l('precio', 'price'), l('exist.', 'stock'), l('genero', 'genre')],
			rowH: 22,
			rows: [
				[BOOKS[0], '1963', '15000', '5', NOVEL],
				[BOOKS[1], '1944', '11000', '0', STORIES],
				[BOOKS[2], '1955', '9500', '8', NOVEL],
				[BOOKS[3], '1967', '18000', '3', NOVEL],
				[BOOKS[4], '1982', '16500', '0', 'NULL'],
				[BOOKS[5], '1951', '8000', '0', 'NULL'],
			],
			marks: [
				{ id: 'd4', row: 4, col: 3, tone: 'violet' },
				{ id: 'd5', row: 5, col: 3, tone: 'violet' },
				{ id: 'n4', row: 4, col: 4, tone: 'magenta' },
				{ id: 'n5', row: 5, col: 4, tone: 'magenta' },
				...SIX.flatMap((row) => [
					{ id: `t${row}`, row, col: 0, tone: 'flow' as const },
					{ id: `m${row}`, row, col: 2, tone: 'flow' as const },
				]),
			],
		},
		{ kind: 'text', id: 'head-a', x: 478, y: 290, text: l('libro', 'book'), tone: 'violet', align: 'start' },
		{ kind: 'text', id: 'head-b', x: 802, y: 290, text: l('precio_de_lista', 'list_price'), tone: 'violet', align: 'end' },
		{ kind: 'text', id: 'head-t', x: 478, y: 290, text: l('titulo', 'title'), tone: 'violet', align: 'start' },
		{ kind: 'text', id: 'head-p', x: 802, y: 290, text: l('precio', 'price'), tone: 'violet', align: 'end' },
		{ kind: 'text', id: 'head-g', x: 802, y: 290, text: l('genero', 'genre'), tone: 'violet', align: 'end' },
		{ kind: 'text', id: 'head-d', x: 640, y: 290, text: l('genero', 'genre'), tone: 'violet' },
		...SIX.map((i) => card(`p${i}`, i, BOOKS[i], PRICE[i])),
		...NULL_CARDS.map(([title, genre], i) => card(`n${i}`, i, title, genre, i < 2 ? 'magenta' : 'flow')),
		...SIX.map((i): SceneItem => ({ kind: 'chip', id: `g${i}`, x: 640, y: SLOT_Y + i * 30, travels: true, lines: [GENRES[i]], mono: true, tone: i > 3 ? 'magenta' : 'flow' })),
		{ kind: 'chip', id: 'one-statement', x: 640, y: 320, lines: [l('una sentencia, dos filas', 'one statement, two rows')], tone: 'flow' },
		{ kind: 'chip', id: 'defaults', x: 640, y: 356, lines: [l('lo no nombrado: DEFAULT o NULL', 'not named: DEFAULT or NULL')], tone: 'violet' },
		{ kind: 'chip', id: 'same', x: 640, y: 510, lines: [l('la tabla conserva sus nombres', 'the table keeps its names')], tone: 'violet' },
		{ kind: 'chip', id: 'desc', x: 640, y: 510, lines: [l('DESC: de mayor a menor', 'DESC: highest first')], tone: 'violet' },
		{ kind: 'chip', id: 'skip', x: 640, y: 510, lines: [l('salta 2, toma 2', 'skip 2, take 2')], tone: 'violet' },
		{ kind: 'chip', id: 'group', x: 640, y: 397, lines: [l('NULL aparece una sola vez', 'NULL appears only once')], tone: 'magenta' },
		{ kind: 'chip', id: 'intact', x: 640, y: 300, lines: [l('la tabla sigue igual', 'the table is unchanged')], tone: 'violet' },
	],
	anchors: SIX.map((i) => ({ id: slot(i), x: 640, y: SLOT_Y + i * 30 })),
	shots: [
		{ id: 'shot-src', x: 640, y: 224, zoom: 1.2 },
		{ id: 'shot-all', x: 640, y: 290, zoom: 1.2 },
	],
	start: 'src-r0',
	answers: [
		{ question: '¿Puedo cargar varias filas con un INSERT?', es: 'varias filas separadas por comas', en: 'several rows separated by commas' },
		{ question: '¿Qué hace AS?', es: 'solo cambia la salida', en: 'only changes the output' },
		{ question: '¿Cómo pido un orden?', es: 'de mayor a menor', en: 'from highest to lowest' },
		{ question: '¿Dónde quedan los NULL?', es: 'los pone primero', en: 'puts them first' },
		{ question: '¿Qué hacen LIMIT y OFFSET?', es: 'salta las dos primeras', en: 'skips the first two' },
		{ question: '¿Qué hace DISTINCT?', es: 'quita las filas repetidas', en: 'removes repeated rows' },
	],
	chapters: [
		{ id: 'insert', label: l('INSERT', 'INSERT') },
		{ id: 'alias', label: l('Alias', 'Aliases') },
		{ id: 'order', label: l('ORDER BY', 'ORDER BY') },
		{ id: 'nulls', label: l('NULL', 'NULL') },
		{ id: 'limit', label: l('LIMIT', 'LIMIT') },
		{ id: 'distinct', label: l('DISTINCT', 'DISTINCT') },
	],
	steps: [
		step({
			id: 'insert',
			chapter: 'insert',
			title: l('Varias filas de una vez', 'Several rows at once'),
			captions: [
				say('La tabla ya tiene cuatro libros. Un solo `INSERT` acepta varias filas separadas por comas.', 'The table already holds four books. One `INSERT` accepts several rows separated by commas.'),
				say('Nombrar siempre las columnas protege la sentencia si la tabla cambia.', 'Always naming the columns protects the statement if the table changes.'),
			],
			cues: (at) => [
				shot(0, 'shot-src', 1400),
				enter(200, 'src', 'src-r0', 'src-r1', 'src-r2', 'src-r3', 'hl', 'fx'),
				line(800, 1),
				pulse(900, 'src'),
				line(2300, 2),
				move(2300, 'fx', 'a-src-r4', 500),
				enter(2800, 'src-r4'),
				line(3900, 3),
				move(3900, 'fx', 'a-src-r5', 400),
				enter(4400, 'src-r5'),
				enter(5000, 'one-statement'),
				line(at(1), 1),
				pulse(at(1) + 300, 'src'),
				pulse(at(1) + 1800, 'one-statement'),
			],
		}),
		step({
			id: 'defaults',
			chapter: 'insert',
			title: l('Lo que no nombras', 'What you do not name'),
			captions: [
				say('Las columnas que no nombras reciben su `DEFAULT`: `existencias` queda en 0.', 'Columns you do not name get their `DEFAULT`: `stock` stays at 0.'),
				say('Y si no tienen `DEFAULT`, reciben `NULL`: estos dos libros quedan sin género.', 'And with no `DEFAULT` they get `NULL`: these two books have no genre.'),
			],
			cues: (at) => [
				exit(0, 'one-statement'),
				line(200, 1),
				enter(600, 'defaults'),
				enter(1200, 'src-d4'),
				enter(1800, 'src-d5'),
				pulse(3200, 'src-r4'),
				line(at(1), 2),
				enter(at(1) + 300, 'src-n4'),
				line(at(1) + 1400, 3),
				enter(at(1) + 1500, 'src-n5'),
				pulse(at(1) + 3000, 'defaults'),
			],
		}),
		step({
			id: 'alias',
			chapter: 'alias',
			title: l('Elegir y renombrar', 'Choose and rename'),
			captions: [
				say('En el `SELECT` nombras las columnas que quieres, y `AS` les da otro encabezado.', 'In `SELECT` you name the columns you want, and `AS` gives them another heading.'),
				say('El alias solo cambia la salida: la tabla conserva `titulo` y `precio`.', 'The alias only changes the output: the table keeps `title` and `price`.'),
			],
			cues: (at) => [
				exit(0, 'defaults', 'src-d4', 'src-d5', 'src-n4', 'src-n5', 'ed', 'file'),
				enter(200, 'ed-2', 'file-2'),
				shot(0, 'shot-all', 1600),
				line(300, 1),
				move(300, 'fx', 'a-src-r0', 300),
				SIX.map((i) => enter(900 + i * 120, `src-t${i}`, `src-m${i}`)),
				line(1800, 2),
				SIX.map((i) => enter(2200 + i * 220, `p${i}`)),
				enter(3800, 'head-a', 'head-b'),
				line(at(1), 1),
				pulse(at(1) + 200, 'head-a'),
				pulse(at(1) + 900, 'head-b'),
				enter(at(1) + 1600, 'same'),
				pulse(at(1) + 2400, 'src'),
			],
		}),
		step({
			id: 'order',
			chapter: 'order',
			title: l('Pedir un orden', 'Asking for an order'),
			captions: [
				say('Sin `ORDER BY` no hay ningún orden garantizado. Aquí lo pides por precio.', 'Without `ORDER BY` no order is guaranteed. Here you ask for one by price.'),
				say('`DESC` va de mayor a menor; `ASC`, de menor a mayor, es el valor por defecto.', '`DESC` goes from highest to lowest; `ASC`, lowest first, is the default.'),
			],
			cues: (at) => [
				exit(0, 'same', 'head-a', 'head-b', 'ed-2', 'file-2'),
				enter(200, 'ed-3', 'file-3', 'head-t', 'head-p'),
				line(200, 1),
				line(1500, 2),
				line(2600, 3),
				sortTo(3000, [2, 3, 4, 0, 1, 5]),
				enter(at(1), 'desc'),
				pulse(at(1) + 500, 'p3'),
				pulse(at(1) + 1800, 'p4'),
				pulse(at(1) + 3000, 'p5'),
			],
		}),
		step({
			id: 'nulls',
			chapter: 'nulls',
			title: l('Dónde van los NULL', 'Where NULLs go'),
			captions: [
				say('Al ordenar de forma ascendente por una columna con `NULL`, SQLite los pone primero.', 'Sorting ascending by a column with `NULL`, SQLite puts them first.'),
				say('`NULLS LAST` los manda al final. Dentro de cada género, desempata el título.', '`NULLS LAST` sends them to the end. Within each genre, the title breaks the tie.'),
			],
			cues: (at) => [
				exit(0, 'desc', 'p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'head-p', 'ed-3', 'file-3', ...SIX.flatMap((i) => [`src-t${i}`, `src-m${i}`])),
				enter(200, 'ed-4', 'file-4', 'head-g'),
				line(200, 1),
				SIX.map((i) => enter(600 + i * 200, `n${i}`)),
				enter(1900, 'src-n4', 'src-n5'),
				pulse(3000, 'n0'),
				pulse(3400, 'n1'),
				line(at(1), 3),
				[0, 1].map((i) => move(at(1) + 500, `n${i}`, slot(i + 4), 1300)),
				[2, 3, 4, 5].map((i) => move(at(1) + 500, `n${i}`, slot(i - 2), 1300)),
				pulse(at(1) + 2600, 'n0'),
				pulse(at(1) + 3000, 'n1'),
			],
		}),
		step({
			id: 'limit',
			chapter: 'limit',
			title: l('Solo una página', 'Just one page'),
			captions: [
				say('Ordenado de menor a mayor, `OFFSET 2` salta las dos primeras filas.', 'Sorted from lowest to highest, `OFFSET 2` skips the first two rows.'),
				say('`LIMIT 2` devuelve como mucho dos. Sin `ORDER BY`, las páginas podrían repetirse.', '`LIMIT 2` returns at most two. Without `ORDER BY`, pages could repeat rows.'),
			],
			cues: (at) => [
				exit(0, 'n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'head-g', 'ed-4', 'file-4', 'src-n4', 'src-n5'),
				enter(200, 'ed-5', 'file-5', 'head-p', 'p0', 'p1', 'p2', 'p3', 'p4', 'p5'),
				line(200, 3),
				sortTo(600, [3, 2, 1, 5, 4, 0]),
				line(3000, 4),
				enter(3200, 'skip'),
				exit(4000, 'p5', 'p2'),
				exit(at(1), 'p4', 'p3'),
				pulse(at(1) + 700, 'p1'),
				pulse(at(1) + 900, 'p0'),
				type(at(1) + 1200, 'pg-h', 300),
				type(at(1) + 1600, 'pg-1', 400),
				type(at(1) + 2000, 'pg-2', 400),
			],
		}),
		step({
			id: 'distinct',
			chapter: 'distinct',
			title: l('Sin repetidos', 'No repeats'),
			captions: [
				say('`DISTINCT` quita las filas repetidas del resultado, mirando las columnas elegidas.', '`DISTINCT` removes repeated rows from the result, looking at the chosen columns.'),
				say('Los `NULL` forman un mismo grupo. Después, `ORDER BY` ordena lo que queda.', 'The `NULL`s form one group. Then `ORDER BY` sorts what is left.'),
			],
			cues: (at) => [
				exit(0, 'skip', 'p0', 'p1', 'head-t', 'head-p', 'pg-h', 'pg-1', 'pg-2', 'ed-5', 'file-5'),
				enter(200, 'ed-6', 'file-6', 'head-d'),
				line(200, 1),
				SIX.map((i) => enter(500 + i * 200, `g${i}`)),
				move(2500, 'g2', slot(0), 800),
				exit(3300, 'g2'),
				pulse(3400, 'g0'),
				move(3700, 'g3', slot(0), 800),
				exit(4500, 'g3'),
				pulse(4600, 'g0'),
				move(at(1), 'g5', slot(4), 700),
				exit(at(1) + 750, 'g5'),
				enter(at(1) + 900, 'group'),
				line(at(1) + 1700, 3),
				type(at(1) + 1900, 'dg-h', 300),
				type(at(1) + 2200, 'dg-0', 300),
				type(at(1) + 2500, 'dg-1', 300),
				type(at(1) + 2800, 'dg-2', 300),
			],
		}),
		step({
			id: 'close',
			chapter: 'distinct',
			title: l('La tabla no cambió', 'The table did not change'),
			captions: [
				say('Cada consulta armó su propia lista y la tabla sigue con sus seis libros.', 'Each query built its own list and the table still has its six books.'),
				say('Pides columnas, orden y cantidad; el resultado es siempre una lista nueva.', 'You ask for columns, order and amount; the result is always a new list.'),
			],
			cues: (at) => [
				exit(0, 'g0', 'g1', 'g4', 'group', 'head-d', 'fx', 'hl'),
				shot(0, 'shot-src', 1800),
				enter(600, 'intact'),
				pulse(1200, 'src'),
				pulse(2400, 'src-r0'),
				pulse(3000, 'src-r2'),
				pulse(at(1), 'src-r4'),
				pulse(at(1) + 700, 'intact'),
				pulse(at(1) + 2000, 'src'),
			],
		}),
	],
};
