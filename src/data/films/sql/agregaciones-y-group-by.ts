import { enter, exit, l, line, move, pulse, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text } from '../types';

// Story: seven book rows are squeezed into answers. First all of them into one value,
// then into one pile per author: `WHERE` removes rows before piling, `HAVING` removes
// whole piles afterwards.

const SEVEN = [0, 1, 2, 3, 4, 5, 6];
const AUTHORS = ['Cortázar', 'Cortázar', 'Borges', 'Borges', 'Rulfo', 'García Márquez', 'Allende'];
const NOVEL = l('novela', 'novel');
const STORY = l('cuento', 'stories');
const GENRES: Text[] = [NOVEL, STORY, STORY, STORY, NOVEL, NOVEL, 'NULL'];
const PRICES = ['15000', '8000', '11000', '12000', '9500', '18000', '16500'];
const STOCK = ['5', '2', '0', '4', '8', '3', '6'];

const CARD_X = 548;
const LOAD_Y = SEVEN.map((i) => 196 + i * 28);
/** Where each card sits once grouped: one block per author, in alphabetical order. */
const PILE_Y = [320, 348, 244, 272, 424, 386, 206];
/** Order after `HAVING` and `ORDER BY copies DESC`: Rulfo, Allende, Cortázar, Borges. */
const SORT_Y: Record<number, number> = { 4: 206, 6: 244, 0: 282, 2: 320, 3: 348 };

/** One stored row as a card that can travel. */
const card = (i: number): SceneItem => ({
	kind: 'group',
	id: `c${i}`,
	x: CARD_X,
	y: LOAD_Y[i],
	travels: true,
	items: [
		{ kind: 'shape', id: `c${i}-bg`, x: -142, y: -12, d: 'M8 0 h268 q8 0 8 8 v8 q0 8 -8 8 h-268 q-8 0 -8 -8 v-8 q0 -8 8 -8 Z', tone: 'flow', fill: true, width: 1.5 },
		{ kind: 'text', id: `c${i}-a`, x: -132, y: -1, text: AUTHORS[i], look: 'mono', tone: 'flow', align: 'start' },
		{ kind: 'text', id: `c${i}-g`, x: -12, y: -1, text: GENRES[i], look: 'mono', tone: i === 6 ? 'magenta' : 'flow', align: 'start' },
		{ kind: 'text', id: `c${i}-p`, x: 100, y: -1, text: PRICES[i], look: 'mono', tone: 'flow', align: 'end' },
		{ kind: 'text', id: `c${i}-s`, x: 130, y: -1, text: STOCK[i], look: 'mono', tone: 'flow', align: 'end' },
	],
});

/** The aggregate of a group, shown beside its pile: titles and copies. */
const total = (id: string, y: number, text: string, tone: 'violet' | 'magenta' = 'violet'): SceneItem => ({ kind: 'chip', id, x: 788, y, travels: true, lines: [text], mono: true, tone });

const answer = (id: string, rows: [Text, Text][]): SceneItem => ({ kind: 'table', id, x: 718, y: 216, cols: [116, 72], header: [l('agregado', 'aggregate'), l('valor', 'value')], rows });

const note = (id: string, es: string, en: string, tone: 'flow' | 'violet' | 'magenta' = 'violet', y = 468): SceneItem => ({ kind: 'chip', id, x: 640, y, lines: [l(es, en)], tone });

const CARDS = SEVEN.map((i) => `c${i}`);
const pile = (at: number, list = SEVEN): Cues[] => list.map((i) => move(at + i * 90, `c${i}`, `pile-${i}`, 900));

export const film: Film = {
	slug: 'agregaciones-y-group-by-sql',
	course: 'sql',
	lesson: 'agregaciones-y-group-by',
	title: l('De muchas filas a una: agregaciones y GROUP BY', 'From many rows to one: aggregates and GROUP BY'),
	description: l(
		'Un corto donde siete libros se resumen en un valor o en un montón por autor: `COUNT` y `SUM` con `NULL`, `GROUP BY`, `WHERE` antes de agrupar y `HAVING` sobre los grupos.',
		'A short film where seven books become one value or one pile per author: `COUNT` and `SUM` with `NULL`, `GROUP BY`, `WHERE` before grouping and `HAVING` over the groups.',
	),
	language: 'sql',
	programs: [
		{
			file: l('resumen.sql', 'summary.sql'),
			source: l(
				`SELECT COUNT(*) AS libros,
       SUM(existencias) AS ejemplares,
       ROUND(AVG(precio), 1) AS precio_medio,
       MIN(precio) AS minimo,
       MAX(precio) AS maximo
FROM libros;`,
				`SELECT COUNT(*) AS books,
       SUM(stock) AS copies,
       ROUND(AVG(price), 1) AS average_price,
       MIN(price) AS lowest,
       MAX(price) AS highest
FROM books;`,
			),
		},
		{
			file: l('conteos.sql', 'counts.sql'),
			source: l(
				`SELECT COUNT(*) AS filas,
       COUNT(genero) AS con_genero,
       COUNT(DISTINCT genero) AS generos
FROM libros;`,
				`SELECT COUNT(*) AS row_count,
       COUNT(genre) AS with_genre,
       COUNT(DISTINCT genre) AS genres
FROM books;`,
			),
		},
		{
			file: l('vacio.sql', 'empty.sql'),
			source: l(
				`SELECT COUNT(*) AS filas, SUM(precio) AS total,
       COALESCE(SUM(precio), 0) AS total_cero
FROM libros
WHERE autor = 'Nadie';`,
				`SELECT COUNT(*) AS row_count, SUM(price) AS total,
       COALESCE(SUM(price), 0) AS total_zero
FROM books
WHERE author = 'Nobody';`,
			),
		},
		{
			file: l('autores.sql', 'authors.sql'),
			source: l(
				`SELECT autor, COUNT(*) AS titulos, SUM(existencias) AS ejemplares
FROM libros
GROUP BY autor
ORDER BY autor;`,
				`SELECT author, COUNT(*) AS titles, SUM(stock) AS copies
FROM books
GROUP BY author
ORDER BY author;`,
			),
		},
		{
			file: l('filtros.sql', 'filters.sql'),
			source: l(
				`SELECT autor, COUNT(*) AS titulos, SUM(existencias) AS ejemplares
FROM libros
WHERE precio > 9000
GROUP BY autor
HAVING SUM(existencias) >= 4
ORDER BY ejemplares DESC, autor;`,
				`SELECT author, COUNT(*) AS titles, SUM(stock) AS copies
FROM books
WHERE price > 9000
GROUP BY author
HAVING SUM(stock) >= 4
ORDER BY copies DESC, author;`,
			),
		},
	],
	console: [
		{ id: 'a-h', row: 0, text: l('libros  ejemplares  precio_medio  minimo  maximo', 'books  copies  average_price  lowest  highest'), look: 'cmd' },
		{ id: 'a-1', row: 1, text: l('     7          28       12857.1    8000   18000', '    7      28        12857.1    8000    18000') },
		{ id: 'b-h', row: 0, text: l('filas  con_genero  generos', 'row_count  with_genre  genres'), look: 'cmd' },
		{ id: 'b-1', row: 1, text: l('    7           6        2', '        7           6       2') },
		{ id: 'e-h', row: 0, text: l('filas  total  total_cero', 'row_count  total  total_zero'), look: 'cmd' },
		{ id: 'e-1', row: 1, text: l('    0  NULL            0', '        0  NULL            0') },
		{ id: 'f-1', row: 0, text: l('Rulfo           1           8', 'Rulfo          1       8') },
		{ id: 'f-2', row: 1, text: l('Allende         1           6', 'Allende        1       6') },
		{ id: 'f-3', row: 2, text: l('Cortázar        1           5', 'Cortázar       1       5') },
		{ id: 'f-4', row: 3, text: l('Borges          2           4', 'Borges         2       4') },
	],
	scene: [
		{ kind: 'text', id: 'h-a', x: 416, y: 164, text: l('autor', 'author'), tone: 'violet', align: 'start' },
		{ kind: 'text', id: 'h-g', x: 536, y: 164, text: l('genero', 'genre'), tone: 'violet', align: 'start' },
		{ kind: 'text', id: 'h-p', x: 648, y: 164, text: l('precio', 'price'), tone: 'violet', align: 'end' },
		{ kind: 'text', id: 'h-s', x: 690, y: 164, text: l('ej.', 'qty'), tone: 'violet', align: 'end' },
		{ kind: 'text', id: 'h-t', x: 788, y: 164, text: l('títulos · ej.', 'titles · qty'), tone: 'violet' },
		...SEVEN.map(card),
		answer('agg', [
			['COUNT(*)', '7'],
			['SUM', '28'],
			['AVG', '12857.1'],
			['MIN', '8000'],
			['MAX', '18000'],
		]),
		answer('cnt', [
			['COUNT(*)', '7'],
			[l('COUNT(genero)', 'COUNT(genre)'), '6'],
			['DISTINCT', '2'],
		]),
		answer('void', [
			['COUNT(*)', '0'],
			['SUM', 'NULL'],
			['COALESCE', '0'],
		]),
		total('t0', 206, '1 · 6'),
		total('t1', 258, '2 · 4'),
		total('t2', 334, '2 · 7'),
		total('t3', 386, '1 · 3'),
		total('t4', 424, '1 · 8'),
		total('t2w', 334, '1 · 5'),
		total('t3x', 386, '1 · 3', 'magenta'),
		note('one', 'muchas filas → un solo valor', 'many rows → a single value'),
		note('nulls', 'los agregados ignoran NULL', 'aggregates ignore NULL', 'magenta'),
		note('nothing', 'sin filas: COUNT da 0, SUM da NULL', 'no rows: COUNT gives 0, SUM gives NULL', 'magenta'),
		note('groups', 'un resultado por autor', 'one result per author'),
		note('loose', 'cada columna: en GROUP BY o en un agregado', 'each column: in GROUP BY or an aggregate', 'flow', 508),
		note('rows', 'WHERE filtra filas, antes de agrupar', 'WHERE filters rows, before grouping', 'flow'),
		note('having', 'HAVING filtra grupos, después de agregar', 'HAVING filters groups, after aggregating', 'violet'),
		note('order', 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY', 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY', 'flow', 508),
	],
	anchors: [
		{ id: 'fx-c0', x: 390, y: PILE_Y[0] },
		{ id: 'fx-c1', x: 390, y: PILE_Y[1] },
		...[206, 258, 334, 386, 424].map((y, i) => ({ id: `fx-t${i}`, x: 740, y })),
		...SEVEN.map((i) => ({ id: `pile-${i}`, x: CARD_X, y: PILE_Y[i] })),
		...Object.entries(SORT_Y).map(([i, y]) => ({ id: `sort-${i}`, x: CARD_X, y })),
		{ id: 'sum-4', x: 788, y: 206 },
		{ id: 'sum-0', x: 788, y: 244 },
		{ id: 'sum-2', x: 788, y: 282 },
		{ id: 'sum-1', x: 788, y: 334 },
	],
	shots: [
		{ id: 'shot-rows', x: 650, y: 306, zoom: 1.2 },
		{ id: 'shot-group', x: 640, y: 332, zoom: 1.2 },
	],
	start: 'c0',
	answers: [
		{ question: '¿Qué devuelve una función de agregación?', es: 'devuelve un solo valor', en: 'returns a single value' },
		{ question: '¿Cómo cuenta COUNT(columna)?', es: 'valores que no son NULL', en: 'values that are not NULL' },
		{ question: '¿Cuánto vale SUM sin filas?', es: 'SUM da NULL', en: 'SUM gives NULL' },
		{ question: '¿Qué hace GROUP BY?', es: 'un grupo por cada autor', en: 'one group per author' },
		{ question: '¿Qué filtra WHERE?', es: 'filtra filas antes de agrupar', en: 'filters rows before grouping' },
		{ question: '¿Qué filtra HAVING?', es: 'filtra grupos después de agregar', en: 'filters groups after aggregating' },
	],
	chapters: [
		{ id: 'aggregate', label: l('Agregados', 'Aggregates') },
		{ id: 'count', label: l('Contar', 'Counting') },
		{ id: 'empty', label: l('Sin filas', 'No rows') },
		{ id: 'group', label: l('GROUP BY', 'GROUP BY') },
		{ id: 'where', label: l('WHERE', 'WHERE') },
		{ id: 'having', label: l('HAVING', 'HAVING') },
	],
	steps: [
		step({
			id: 'aggregate',
			chapter: 'aggregate',
			title: l('Resumir', 'Summarizing'),
			captions: [
				say('Un agregado recibe muchas filas y devuelve un solo valor.', 'An aggregate takes many rows and returns a single value.'),
				say('`COUNT`, `SUM`, `AVG`, `MIN` y `MAX` resumen los siete libros de una vez.', '`COUNT`, `SUM`, `AVG`, `MIN` and `MAX` summarize all seven books at once.'),
				say('Cuenta 7 libros, suma 28 ejemplares y da el precio medio, el mínimo y el máximo.', 'It counts 7 books, adds 28 copies and gives the average, lowest and highest price.'),
			],
			cues: (at) => [
				shot(0, 'shot-rows', 1400),
				enter(200, 'h-a', 'h-g', 'h-p', 'h-s', 'hl', 'fx'),
				SEVEN.map((i) => enter(400 + i * 200, `c${i}`)),
				enter(2000, 'agg', 'one'),
				line(at(1), 1),
				enter(at(1), 'agg-r0'),
				move(at(1), 'fx', 'a-agg-r0', 400),
				line(at(1) + 700, 2),
				enter(at(1) + 700, 'agg-r1'),
				line(at(1) + 1400, 3),
				enter(at(1) + 1400, 'agg-r2'),
				line(at(1) + 2100, 4),
				enter(at(1) + 2100, 'agg-r3'),
				line(at(1) + 2800, 5),
				enter(at(1) + 2800, 'agg-r4'),
				type(at(1) + 3300, 'a-h', 300),
				type(at(1) + 3700, 'a-1', 500),
			],
		}),
		step({
			id: 'count',
			chapter: 'count',
			title: l('Tres formas de contar', 'Three ways to count'),
			captions: [
				say('`COUNT(*)` cuenta filas: 7. `COUNT(genero)` cuenta los valores que no son `NULL`: 6.', '`COUNT(*)` counts rows: 7. `COUNT(genre)` counts the values that are not `NULL`: 6.'),
				say('`DISTINCT` cuenta valores diferentes: novela y cuento, 2.', '`DISTINCT` counts different values: novel and stories, 2.'),
				say('Los demás agregados también ignoran los `NULL`.', 'The other aggregates ignore `NULL`s too.'),
			],
			cues: (at) => [
				exit(0, 'one', 'agg', 'agg-r0', 'agg-r1', 'agg-r2', 'agg-r3', 'agg-r4', 'a-h', 'a-1', 'ed', 'file'),
				enter(200, 'ed-2', 'file-2', 'cnt'),
				line(200, 1),
				move(300, 'fx', 'a-cnt-r0', 400),
				enter(900, 'cnt-r0'),
				line(2500, 2),
				pulse(2600, 'c6'),
				enter(3000, 'cnt-r1'),
				enter(3600, 'nulls'),
				pulse(4600, 'c6'),
				line(at(1), 3),
				pulse(at(1), 'c0'),
				pulse(at(1) + 500, 'c1'),
				enter(at(1) + 900, 'cnt-r2'),
				type(at(1) + 1400, 'b-h', 300),
				type(at(1) + 1800, 'b-1', 500),
			],
		}),
		step({
			id: 'empty',
			chapter: 'empty',
			title: l('Cuando no hay filas', 'When there are no rows'),
			captions: [
				say('Ningún autor se llama Nadie: el conjunto queda vacío.', 'No author is called Nobody: the set ends up empty.'),
				say('Sobre nada, `COUNT` da 0 pero `SUM` da `NULL`. Con `COALESCE` obtienes 0.', 'Over nothing, `COUNT` gives 0 but `SUM` gives `NULL`. `COALESCE` gets you 0.'),
			],
			cues: (at) => [
				exit(0, 'nulls', 'cnt', 'cnt-r0', 'cnt-r1', 'cnt-r2', 'b-h', 'b-1', 'ed-2', 'file-2'),
				enter(200, 'ed-3', 'file-3'),
				line(200, 4),
				SEVEN.map((i) => exit(900 + i * 200, `c${i}`)),
				enter(at(1), 'void'),
				line(at(1), 1),
				move(at(1), 'fx', 'a-void-r0', 400),
				enter(at(1) + 300, 'void-r0'),
				enter(at(1) + 1100, 'void-r1'),
				line(at(1) + 2000, 2),
				enter(at(1) + 2300, 'void-r2'),
				enter(at(1) + 2700, 'nothing'),
				type(at(1) + 2900, 'e-h', 300),
				type(at(1) + 3300, 'e-1', 500),
			],
		}),
		step({
			id: 'group',
			chapter: 'group',
			title: l('Un montón por autor', 'One pile per author'),
			captions: [
				say('`GROUP BY autor` separa las filas: un grupo por cada autor.', '`GROUP BY author` splits the rows: one group per author.'),
				say('Los agregados se calculan dentro de cada grupo: cuántos títulos y cuántos ejemplares.', 'The aggregates are computed inside each group: how many titles and how many copies.'),
				say('Cada columna del `SELECT` va en `GROUP BY` o dentro de un agregado.', 'Each column in `SELECT` goes in `GROUP BY` or inside an aggregate.'),
			],
			cues: (at) => [
				exit(0, 'nothing', 'void', 'void-r0', 'void-r1', 'void-r2', 'e-h', 'e-1', 'ed-3', 'file-3'),
				enter(200, 'ed-4', 'file-4', ...CARDS),
				shot(0, 'shot-group', 1400),
				line(200, 3),
				move(200, 'fx', 'fx-c0', 300),
				pile(1500),
				enter(3400, 'groups'),
				line(at(1), 1),
				enter(at(1), 'h-t'),
				['t0', 't1', 't2', 't3', 't4'].map((id, i) => [move(at(1) + i * 600, 'fx', `fx-${id}`, 300), enter(at(1) + 300 + i * 600, id)]),
				enter(at(2), 'loose'),
				pulse(at(2) + 1500, 't2'),
			],
		}),
		step({
			id: 'where',
			chapter: 'where',
			title: l('Antes de agrupar', 'Before grouping'),
			captions: [
				say('`WHERE` filtra filas antes de agrupar: Bestiario, de 8000, no entra.', '`WHERE` filters rows before grouping: Bestiary, at 8000, does not get in.'),
				say('Los agregados ya no lo ven: Cortázar queda con 1 título y 5 ejemplares.', 'The aggregates no longer see it: Cortázar is left with 1 title and 5 copies.'),
			],
			cues: (at) => [
				exit(0, 'groups', 'loose', 'ed-4', 'file-4', 't0', 't1', 't2', 't3', 't4'),
				enter(200, 'ed-5', 'file-5'),
				line(200, 3),
				move(300, 'fx', 'fx-c1', 500),
				pulse(900, 'c1'),
				exit(1800, 'c1'),
				enter(2300, 'rows'),
				line(at(1) - 300, 4),
				['t0', 't1', 't2w', 't3', 't4'].map((id, i) => enter(at(1) + i * 350, id)),
				pulse(at(1) + 2000, 't2w'),
				pulse(at(1) + 3000, 'c0'),
			],
		}),
		step({
			id: 'having',
			chapter: 'having',
			title: l('Después de agregar', 'After aggregating'),
			captions: [
				say('`HAVING` filtra grupos después de agregar: exige al menos 4 ejemplares.', '`HAVING` filters groups after aggregating: it asks for at least 4 copies.'),
				say('García Márquez suma 3, así que su grupo entero queda fuera.', 'García Márquez adds up to 3, so that whole group is left out.'),
				say('`WHERE` miraba cada fila; `HAVING` mira el total de cada grupo.', '`WHERE` looked at each row; `HAVING` looks at the total of each group.'),
			],
			cues: (at) => [
				exit(0, 'rows'),
				line(100, 5),
				enter(600, 'having'),
				move(900, 'fx', 'fx-t0', 300),
				pulse(1200, 't0'),
				pulse(1900, 't1'),
				pulse(2600, 't2w'),
				pulse(3300, 't4'),
				move(at(1), 'fx', 'fx-t3', 400),
				swap(at(1) + 500, 't3', 't3x'),
				exit(at(1) + 2000, 't3x', 'c5'),
				pulse(at(1) + 2900, 'having'),
				pulse(at(2), 't4'),
				pulse(at(2) + 1200, 't2w'),
			],
		}),
		step({
			id: 'ordering',
			chapter: 'having',
			title: l('Y al final, ordenar', 'And finally, sort'),
			captions: [
				say('Por último, `ORDER BY` ordena los grupos que quedan por sus ejemplares, de 8 a 4.', 'Last, `ORDER BY` sorts the remaining groups by their copies, from 8 down to 4.'),
				say('El orden lógico: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT` y `ORDER BY`.', 'The logical order: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT` and `ORDER BY`.'),
			],
			cues: (at) => [
				exit(0, 'having'),
				line(100, 6),
				[4, 6, 0, 2, 3].map((i, k) => move(600 + k * 120, `c${i}`, `sort-${i}`, 1100)),
				move(600, 't4', 'sum-4', 1100),
				move(700, 't0', 'sum-0', 1100),
				move(800, 't2w', 'sum-2', 1100),
				move(900, 't1', 'sum-1', 1100),
				type(2300, 'f-1', 300),
				type(2700, 'f-2', 300),
				type(3100, 'f-3', 300),
				type(3500, 'f-4', 300),
				enter(at(1), 'order'),
				exit(at(1), 'fx'),
				pulse(at(1) + 1200, 'order'),
				pulse(at(1) + 2600, 't4'),
			],
		}),
	],
};
