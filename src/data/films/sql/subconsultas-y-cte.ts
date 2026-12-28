import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film, Text } from '../types';

// Story: some questions need a result before the real one. An inner query produces it
// (a value, a list, a named table) and the outer query consumes it. A NULL inside the
// list poisons NOT IN; EXISTS asks row by row; a CTE can even feed itself.

const rows = (id: string, count: number) => Array.from({ length: count }, (_, i) => `${id}-r${i}`);
const whole = (id: string, count: number, marks: string[] = []) => [id, ...rows(id, count), ...marks.map((m) => `${id}-${m}`)];

/** Puts query `n` in the editor. */
const open = (at: number, n: number): Cues[] => {
	const id = (k: number) => (k === 1 ? '' : `-${k}`);
	return [exit(at, 'hl', `ed${id(n - 1)}`, `file${id(n - 1)}`), enter(at + 300, `ed${id(n)}`, `file${id(n)}`), enter(at + 700, 'hl')];
};

const TITLES = [l('Rayuela', 'Hopscotch'), l('Bestiario', 'Bestiary'), 'Pedro Páramo', 'Ficciones', 'Lazarillo de Tormes'];
const chip = (id: string, x: number, y: number, es: string, en: string, tone: 'flow' | 'violet' | 'magenta', travels = false) => ({
	kind: 'chip' as const,
	id,
	x,
	y,
	travels,
	lines: [l(es, en)] as Text[],
	tone,
});

export const film: Film = {
	slug: 'subconsultas-y-cte-sql',
	course: 'sql',
	lesson: 'subconsultas-y-cte',
	title: l('Primero la respuesta de adentro', 'The inner answer first'),
	description: l(
		'Un corto donde una consulta alimenta a otra: un promedio, una lista con un NULL que arruina NOT IN, EXISTS fila por fila, CTE con nombre y recursión.',
		'A short film where one query feeds another: an average, a list with a NULL that spoils NOT IN, EXISTS row by row, named CTEs and recursion.',
	),
	language: 'sql',
	programs: [
		{
			file: l('escalar.sql', 'scalar.sql'),
			source: l(
				`SELECT titulo, precio
FROM libros
WHERE precio > (SELECT AVG(precio) FROM libros)
ORDER BY precio DESC;`,
				`SELECT title, price
FROM books
WHERE price > (SELECT AVG(price) FROM books)
ORDER BY price DESC;`,
			),
		},
		{
			file: l('lista.sql', 'list.sql'),
			source: l(
				`SELECT nombre
FROM autores
WHERE id IN (SELECT autor_id FROM libros WHERE precio < 10000)
ORDER BY nombre;`,
				`SELECT name
FROM authors
WHERE id IN (SELECT author_id FROM books WHERE price < 10000)
ORDER BY name;`,
			),
		},
		{
			file: l('sin_libros.sql', 'no_books.sql'),
			source: l(
				`SELECT nombre FROM autores
WHERE id NOT IN (SELECT autor_id FROM libros);`,
				`SELECT name FROM authors
WHERE id NOT IN (SELECT author_id FROM books);`,
			),
		},
		{
			file: l('subconsulta.sql', 'subquery.sql'),
			source: l(
				'SELECT autor_id FROM libros WHERE autor_id IS NOT NULL',
				'SELECT author_id FROM books WHERE author_id IS NOT NULL',
			),
		},
		{
			file: l('no_existe.sql', 'not_exists.sql'),
			source: l(
				`SELECT a.nombre
FROM autores AS a
WHERE NOT EXISTS (
    SELECT 1 FROM libros AS l WHERE l.autor_id = a.id
);`,
				`SELECT a.name
FROM authors AS a
WHERE NOT EXISTS (
    SELECT 1 FROM books AS b WHERE b.author_id = a.id
);`,
			),
		},
		{
			file: l('totales.sql', 'totals.sql'),
			source: l(
				`WITH totales AS (
    SELECT autor_id, SUM(precio) AS total
    FROM libros
    WHERE autor_id IS NOT NULL
    GROUP BY autor_id
),
promedio AS (
    SELECT AVG(total) AS valor FROM totales
)
SELECT a.nombre, t.total
FROM totales AS t
JOIN autores AS a ON a.id = t.autor_id
WHERE t.total > (SELECT valor FROM promedio)
ORDER BY t.total DESC;`,
				`WITH totals AS (
    SELECT author_id, SUM(price) AS total
    FROM books
    WHERE author_id IS NOT NULL
    GROUP BY author_id
),
average AS (
    SELECT AVG(total) AS value FROM totals
)
SELECT a.name, t.total
FROM totals AS t
JOIN authors AS a ON a.id = t.author_id
WHERE t.total > (SELECT value FROM average)
ORDER BY t.total DESC;`,
			),
		},
		{
			file: l('serie.sql', 'series.sql'),
			source: l(
				`WITH RECURSIVE numeros(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM numeros WHERE n < 5
)
SELECT n, n * n AS cuadrado FROM numeros;`,
				`WITH RECURSIVE numbers(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM numbers WHERE n < 5
)
SELECT n, n * n AS square FROM numbers;`,
			),
		},
	],
	console: [
		{ id: 'n-none', row: 0, look: 'err', text: l('(ninguna fila)', '(no rows)') },
		{ id: 'n-one', row: 0, text: 'Allende' },
	],
	scene: [
		{
			kind: 'table',
			id: 'books',
			x: 322,
			y: 90,
			rowH: 28,
			name: l('libros', 'books'),
			cols: [154, 84, 62],
			header: [l('titulo', 'title'), l('autor_id', 'author_id'), l('precio', 'price')],
			rows: [
				[TITLES[0], '1', '15000'],
				[TITLES[1], '1', '8000'],
				[TITLES[2], '2', '9500'],
				[TITLES[3], '3', '11000'],
				[TITLES[4], 'NULL', '7000'],
			],
			marks: [
				{ id: 'p0', row: 0, col: 2, tone: 'flow' },
				{ id: 'p1', row: 1, col: 2, tone: 'flow' },
				{ id: 'p2', row: 2, col: 2, tone: 'flow' },
				{ id: 'p3', row: 3, col: 2, tone: 'flow' },
				{ id: 'p4', row: 4, col: 2, tone: 'flow' },
				{ id: 'big0', row: 0, tone: 'violet' },
				{ id: 'big3', row: 3, tone: 'violet' },
				{ id: 'low1', row: 1, col: 1, tone: 'violet' },
				{ id: 'low2', row: 2, col: 1, tone: 'violet' },
				{ id: 'low4', row: 4, col: 1, tone: 'magenta' },
				{ id: 'null', row: 4, col: 1, tone: 'magenta' },
				{ id: 'own0', row: 0, col: 1, tone: 'violet' },
				{ id: 'own2', row: 2, col: 1, tone: 'violet' },
				{ id: 'own3', row: 3, col: 1, tone: 'violet' },
			],
		},
		{
			kind: 'table',
			id: 'authors',
			x: 652,
			y: 90,
			rowH: 28,
			name: l('autores', 'authors'),
			cols: [32, 84],
			header: ['id', l('nombre', 'name')],
			rows: [
				['1', 'Cortázar'],
				['2', 'Rulfo'],
				['3', 'Borges'],
				['4', 'Allende'],
			],
			marks: [
				{ id: 'hit0', row: 0, tone: 'violet' },
				{ id: 'hit1', row: 1, tone: 'violet' },
				{ id: 'try', row: 3, tone: 'magenta' },
				{ id: 'yes', row: 3, tone: 'violet' },
				{ id: 'no0', row: 0, tone: 'magenta' },
				{ id: 'no1', row: 1, tone: 'magenta' },
				{ id: 'no2', row: 2, tone: 'magenta' },
			],
		},

		// The inner result: a value or a list that travels to the outer query
		chip('avg', 469, 296, 'AVG = 10100', 'AVG = 10100', 'violet', true),
		chip('list', 469, 296, '(1, 2, NULL)', '(1, 2, NULL)', 'violet', true),
		chip('all', 469, 296, '(1, 1, 2, 3, NULL)', '(1, 1, 2, 3, NULL)', 'magenta', true),
		chip('clean', 469, 296, '(1, 1, 2, 3)', '(1, 1, 2, 3)', 'violet', true),
		chip('unknown', 690, 250, '4 <> NULL: ¿?', '4 <> NULL: ?', 'magenta'),
		chip('ask', 690, 250, '¿hay algún libro?', 'is there a book?', 'violet'),

		{
			kind: 'table',
			id: 'expensive',
			x: 362,
			y: 360,
			rowH: 28,
			name: l('resultado', 'result'),
			cols: [154, 62],
			header: [l('titulo', 'title'), l('precio', 'price')],
			rows: [
				[TITLES[0], '15000'],
				[TITLES[3], '11000'],
			],
		},
		{ kind: 'table', id: 'cheap', x: 652, y: 310, rowH: 28, name: l('resultado', 'result'), cols: [116], header: [l('nombre', 'name')], rows: [['Cortázar'], ['Rulfo']] },
		{ kind: 'table', id: 'lonely', x: 652, y: 310, rowH: 28, name: l('resultado', 'result'), cols: [116], header: [l('nombre', 'name')], rows: [['Allende']] },

		// Named intermediate tables
		{
			kind: 'table',
			id: 'totals',
			x: 340,
			y: 360,
			rowH: 28,
			name: l('totales', 'totals'),
			cols: [84, 62],
			header: [l('autor_id', 'author_id'), 'total'],
			rows: [
				['1', '23000'],
				['2', '9500'],
				['3', '11000'],
			],
			marks: [{ id: 'win', row: 0, tone: 'violet' }],
		},
		chip('mean', 590, 372, 'promedio: 14500', 'average: 14500', 'violet'),
		{ kind: 'table', id: 'best', x: 560, y: 444, rowH: 28, name: l('resultado', 'result'), cols: [84, 62], header: [l('nombre', 'name'), 'total'], rows: [['Cortázar', '23000']] },

		// Recursion
		{ kind: 'track', id: 'loop', points: [[500, 366], [430, 366], [430, 476], [500, 476]], look: 'wire', tone: 'violet', arrow: true },
		{
			kind: 'table',
			id: 'series',
			x: 506,
			y: 320,
			rowH: 28,
			name: l('numeros', 'numbers'),
			cols: [44, 90],
			header: ['n', l('cuadrado', 'square')],
			rows: [
				['1', '1'],
				['2', '4'],
				['3', '9'],
				['4', '16'],
				['5', '25'],
			],
			marks: [
				{ id: 'base', row: 0, tone: 'violet' },
				{ id: 'stop', row: 4, tone: 'magenta' },
			],
		},
		chip('plus', 414, 421, 'n + 1', 'n + 1', 'violet'),
		chip('cut', 576, 510, '5 < 5 es falso: fin', '5 < 5 is false: stop', 'magenta'),
	],
	anchors: [{ id: 'under', x: 469, y: 326 }],
	shots: [
		{ id: 'shot-main', x: 546, y: 296, zoom: 1.28 },
		{ id: 'shot-series', x: 504, y: 408, zoom: 1.6 },
	],
	start: 'books-r0',
	answers: [
		{ question: '¿Cuándo se calcula la subconsulta escalar?', es: 'primero calcula el promedio', en: 'first computes the average' },
		{ question: '¿Qué devuelve una subconsulta con IN?', es: 'devuelve una lista', en: 'returns a list' },
		{ question: '¿Por qué NOT IN falla con NULL?', es: 'nunca es verdadero', en: 'is never true' },
		{ question: '¿Qué comprueba EXISTS?', es: 'al menos una fila', en: 'at least one row' },
		{ question: '¿Para qué sirve WITH?', es: 'da nombre a un resultado intermedio', en: 'names an intermediate result' },
		{ question: '¿Qué detiene una CTE recursiva?', es: 'el `WHERE` detiene la recursión', en: 'the `WHERE` stops the recursion' },
	],
	chapters: [
		{ id: 'scalar', label: l('Un valor', 'One value') },
		{ id: 'list', label: l('Una lista', 'A list') },
		{ id: 'null', label: l('NOT IN y NULL', 'NOT IN and NULL') },
		{ id: 'exists', label: l('NOT EXISTS', 'NOT EXISTS') },
		{ id: 'cte', label: l('WITH', 'WITH') },
		{ id: 'recursive', label: l('Recursión', 'Recursion') },
	],
	steps: [
		step({
			id: 'average',
			chapter: 'scalar',
			title: l('Un valor primero', 'A value first'),
			captions: [
				say('¿Qué libros cuestan más que el promedio? SQL primero calcula el promedio: 10100.', 'Which books cost more than average? SQL first computes the average: 10100.'),
				say('Luego la consulta de afuera compara cada precio con ese valor: salen dos libros.', 'Then the outer query compares each price with that value: two books come out.'),
			],
			cues: (at) => [
				shot(0, 'shot-main', 1400),
				enter(200, 'books', ...rows('books', 5)),
				enter(900, 'hl', 'fx'),
				line(1000, 3),
				[0, 1, 2, 3, 4].map((i) => enter(1800 + i * 300, `books-p${i}`)),
				enter(3600, 'avg'),
				move(3700, 'fx', 'under', 500),
				pulse(4400, 'avg'),
				exit(at(1), 'books-p0', 'books-p1', 'books-p2', 'books-p3', 'books-p4'),
				enter(at(1) + 500, 'books-big0', 'books-big3'),
				enter(at(1) + 1300, 'expensive'),
				run(at(1) + 1900, 3, 'books-r0'),
				enter(at(1) + 2400, 'expensive-r0'),
				run(at(1) + 3000, 3, 'books-r3'),
				enter(at(1) + 3500, 'expensive-r1'),
				line(at(1) + 4000, 4),
			],
		}),
		step({
			id: 'in-list',
			chapter: 'list',
			title: l('Una lista', 'A list'),
			captions: [
				say('Aquí la de adentro devuelve una lista: los autores de libros de menos de 10000.', 'Here the inner one returns a list: the authors of books under 10000.'),
				say('`IN` acepta los autores cuyo `id` está en la lista: Cortázar y Rulfo.', '`IN` accepts the authors whose `id` is in the list: Cortázar and Rulfo.'),
			],
			cues: (at) => [
				exit(0, 'avg', 'books-big0', 'books-big3', 'expensive', 'expensive-r0', 'expensive-r1'),
				open(0, 2),
				enter(500, 'authors', ...rows('authors', 4)),
				line(1100, 3),
				enter(1600, 'books-low1'),
				enter(2100, 'books-low2'),
				enter(2600, 'books-low4'),
				enter(3300, 'list'),
				move(3400, 'fx', 'under', 500),
				move(at(1), 'list', 'a-authors-r1', 800),
				enter(at(1) + 1100, 'authors-hit0', 'authors-hit1'),
				enter(at(1) + 1900, 'cheap'),
				enter(at(1) + 2500, 'cheap-r0'),
				enter(at(1) + 3000, 'cheap-r1'),
				line(at(1) + 3400, 4),
				exit(at(1) + 3600, 'list'),
			],
		}),
		step({
			id: 'not-in',
			chapter: 'null',
			title: l('La trampa del NULL', 'The NULL trap'),
			captions: [
				say('Ahora los autores sin libros. La lista trae el `NULL` del libro anónimo.', 'Now the authors with no books. The list carries the `NULL` of the anonymous book.'),
				say('Para Allende, `4 <> NULL` es desconocido: `NOT IN` nunca es verdadero y no sale nada.', 'For Allende, `4 <> NULL` is unknown: `NOT IN` is never true and nothing comes out.'),
			],
			cues: (at) => [
				exit(0, 'books-low1', 'books-low2', 'books-low4', 'authors-hit0', 'authors-hit1', 'cheap', 'cheap-r0', 'cheap-r1'),
				open(0, 3),
				line(900, 2),
				enter(1200, 'all'),
				move(1300, 'fx', 'under', 500),
				enter(2200, 'books-null'),
				pulse(3200, 'all'),
				pulse(at(1), 'all'),
				enter(at(1) + 300, 'authors-try'),
				run(at(1) + 500, 2, 'authors-r3'),
				enter(at(1) + 1300, 'unknown'),
				pulse(at(1) + 2600, 'books-null'),
				type(at(1) + 3400, 'n-none', 600),
			],
		}),
		step({
			id: 'not-null',
			chapter: 'null',
			title: l('Sin NULL', 'Without NULL'),
			captions: [
				say('La subconsulta del `NOT IN` ahora filtra con `IS NOT NULL` y deja fuera ese desconocido.', 'The `NOT IN` subquery now filters with `IS NOT NULL` and leaves that unknown out.'),
				say('Ahora 4 es distinto de todos los valores de la lista, y aparece Allende.', 'Now 4 differs from every value in the list, and Allende shows up.'),
			],
			cues: (at) => [
				exit(0, 'all', 'unknown', 'n-none', 'books-null'),
				open(0, 4),
				line(1000, 1),
				enter(1400, 'clean'),
				move(1500, 'fx', 'under', 500),
				pulse(2600, 'clean'),
				move(at(1), 'fx', 'a-authors-r3', 500),
				exit(at(1) + 500, 'authors-try'),
				enter(at(1) + 700, 'authors-yes'),
				enter(at(1) + 1400, 'lonely'),
				enter(at(1) + 2000, 'lonely-r0'),
				type(at(1) + 2600, 'n-one', 500),
			],
		}),
		step({
			id: 'not-exists',
			chapter: 'exists',
			title: l('Preguntar fila por fila', 'Asking row by row'),
			captions: [
				say('`EXISTS` mira si la subconsulta devuelve al menos una fila, autor por autor.', '`EXISTS` checks whether the subquery returns at least one row, author by author.'),
				say('`NOT EXISTS` deja al que no tiene libros. Allende, sin problemas con `NULL`.', '`NOT EXISTS` keeps the one with no books. Allende, with no `NULL` trouble.'),
			],
			cues: (at) => [
				exit(0, 'clean', 'authors-yes', 'lonely', 'lonely-r0', 'n-one'),
				open(0, 5),
				line(900, 4),
				enter(1100, 'ask'),
				run(1300, 4, 'authors-r0'),
				enter(1900, 'books-own0'),
				enter(2100, 'authors-no0'),
				run(2600, 4, 'authors-r1'),
				enter(3200, 'books-own2'),
				enter(3400, 'authors-no1'),
				run(3900, 4, 'authors-r2'),
				enter(4500, 'books-own3'),
				enter(4700, 'authors-no2'),
				run(at(1), 4, 'authors-r3'),
				enter(at(1) + 800, 'authors-yes'),
				line(at(1) + 1400, 3),
				enter(at(1) + 2000, 'lonely'),
				enter(at(1) + 2600, 'lonely-r0'),
				type(at(1) + 3200, 'n-one', 500),
			],
		}),
		step({
			id: 'cte',
			chapter: 'cte',
			title: l('Pasos con nombre', 'Named steps'),
			captions: [
				say('`WITH` da nombre a un resultado intermedio: `totales`, la suma por autor.', '`WITH` names an intermediate result: `totals`, the sum per author.'),
				say('Luego `promedio` usa a `totales`, y la consulta final deja al que lo supera.', 'Then `average` uses `totals`, and the final query keeps whoever beats it.'),
			],
			cues: (at) => [
				exit(0, 'ask', 'books-own0', 'books-own2', 'books-own3', 'authors-no0', 'authors-no1', 'authors-no2', 'authors-yes', 'lonely', 'lonely-r0', 'n-one'),
				open(0, 6),
				line(800, 1),
				enter(900, 'totals'),
				run(1500, 2, 'books-r0'),
				enter(2100, 'totals-r0'),
				run(2600, 2, 'books-r2'),
				enter(3200, 'totals-r1'),
				run(3700, 2, 'books-r3'),
				enter(4300, 'totals-r2'),
				line(at(1), 8),
				enter(at(1) + 500, 'mean'),
				line(at(1) + 1400, 13),
				enter(at(1) + 1800, 'totals-win'),
				enter(at(1) + 2500, 'best'),
				run(at(1) + 2800, 10, 'totals-r0'),
				enter(at(1) + 3500, 'best-r0'),
			],
		}),
		step({
			id: 'recursive',
			chapter: 'recursive',
			title: l('Una CTE que se llama', 'A CTE that calls itself'),
			captions: [
				say('`WITH RECURSIVE` parte de un caso base, el 1, y se alimenta de sus propias filas.', '`WITH RECURSIVE` starts from a base case, 1, and feeds on its own rows.'),
				say('Cada vuelta suma 1 mientras `n < 5`: el `WHERE` detiene la recursión.', 'Each lap adds 1 while `n < 5`: the `WHERE` stops the recursion.'),
			],
			cues: (at) => [
				exit(0, ...whole('books', 5), ...whole('authors', 4), ...whole('totals', 3, ['win']), 'mean', 'best', 'best-r0'),
				open(0, 7),
				shot(100, 'shot-series', 1500),
				exit(200, 'fx'),
				line(900, 2),
				enter(1000, 'series'),
				enter(1600, 'series-r0', 'series-base'),
				draw(2600, 'loop', 800),
				enter(3200, 'plus'),
				line(3400, 4),
				enter(at(1), 'series-r1'),
				flow(at(1), 'loop'),
				enter(at(1) + 700, 'series-r2'),
				enter(at(1) + 1400, 'series-r3'),
				enter(at(1) + 2100, 'series-r4'),
				enter(at(1) + 3000, 'series-stop', 'cut'),
				line(at(1) + 3900, 6),
			],
		}),
		step({
			id: 'close',
			chapter: 'recursive',
			title: l('De adentro hacia afuera', 'From the inside out'),
			captions: [
				say('Una subconsulta puede dar un valor, una lista o una tabla que otra consulta usa.', 'A subquery can give a value, a list or a table that another query uses.'),
				say('Con `WITH` esos pasos se leen de arriba hacia abajo, con nombres claros.', 'With `WITH` those steps read from top to bottom, with clear names.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'cut', 'series-stop', 'series-base', 'plus', 'hl'),
				flow(500, 'loop'),
				exit(1400, 'loop', 'series', ...rows('series', 5)),
				enter(2000, 'books', ...rows('books', 5)),
				enter(2400, 'authors', ...rows('authors', 4)),
				enter(3400, 'avg'),
				enter(at(1), 'totals', ...rows('totals', 3)),
				pulse(at(1) + 1400, 'totals-r0'),
				enter(at(1) + 2000, 'best', 'best-r0'),
			],
		}),
	],
};
