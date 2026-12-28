import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text } from '../types';

// Story: a join is a matchmaker. Rows of the left table look for partners on the right
// following the ON condition; what happens to the lonely ones tells the joins apart,
// and moving the same filter from WHERE to ON changes who survives.

const ROW = 28;
/** `rows('books', 2)` is `['books-r0', 'books-r1']`. */
const rows = (id: string, count: number) => Array.from({ length: count }, (_, i) => `${id}-r${i}`);
const center = (i: number, y = 90) => y + ROW * (i + 1.5);

/** A wire from row `from` of the left table to row `to` of the right one. */
const wire = (id: string, x1: number, from: number, x2: number, to: number): SceneItem => ({
	kind: 'track',
	id,
	look: 'wire',
	arrow: true,
	points: [
		[x1, center(from)],
		[x1 + 16, center(from)],
		[x2 - 16, center(to)],
		[x2, center(to)],
	],
});

const table = (id: string, x: number, y: number, name: Text, cols: number[], header: Text[], rows: Text[][], marks?: { id: string; row: number; tone: 'magenta' | 'violet' | 'flow' }[]): SceneItem => ({
	kind: 'table',
	id,
	x,
	y,
	name,
	cols,
	header,
	rows,
	marks,
	rowH: ROW,
});

const BOOK = [l('Rayuela', 'Hopscotch'), l('Bestiario', 'Bestiary'), 'Pedro Páramo', 'Ficciones', 'Lazarillo de Tormes'];
const AUTHOR = ['Cortázar', 'Rulfo', 'Borges', 'Allende'];
const SALES = [
	['1', '2024', '3'],
	['1', '2025', '2'],
	['3', '2024', '5'],
	['4', '2025', '1'],
];

/** The left row looks for its partner; the pair becomes a row of the result. */
const match = (at: number, left: string, wireId: string, out: string): Cues[] => [
	move(at, 'fx', `a-${left}`, 350),
	pulse(at + 350, left),
	draw(at + 450, wireId, 450),
	enter(at + 950, out),
];

/** Every element of a table, so it can leave the stage at once. */
const whole = (id: string, count: number, marks: string[] = []) => [id, ...rows(id, count), ...marks.map((m) => `${id}-${m}`)];

/** Puts query `n` in the editor. */
const open = (at: number, n: number): Cues[] => {
	const id = (k: number) => (k === 1 ? '' : `-${k}`);
	return [exit(at, 'hl', `ed${id(n - 1)}`, `file${id(n - 1)}`), enter(at + 300, `ed${id(n)}`, `file${id(n)}`), enter(at + 700, 'hl'), line(at + 700, 1)];
};

export const film: Film = {
	slug: 'joins-sql',
	course: 'sql',
	lesson: 'joins',
	title: l('Cada fila busca pareja: joins', 'Every row looks for a partner: joins'),
	description: l(
		'Un corto donde las filas de una tabla buscan pareja en otra: INNER JOIN, LEFT JOIN, IS NULL y por qué el mismo filtro cambia el resultado en ON o en WHERE.',
		'A short film where the rows of one table look for partners in another: INNER JOIN, LEFT JOIN, IS NULL and why the same filter changes the result in ON or WHERE.',
	),
	language: 'sql',
	programs: [
		{
			file: l('inner.sql', 'inner.sql'),
			source: l(
				`SELECT l.titulo, a.nombre AS autor
FROM libros AS l
INNER JOIN autores AS a ON a.id = l.autor_id
ORDER BY l.id;`,
				`SELECT b.title, a.name AS author
FROM books AS b
INNER JOIN authors AS a ON a.id = b.author_id
ORDER BY b.id;`,
			),
		},
		{
			file: l('left.sql', 'left.sql'),
			source: l(
				`SELECT a.nombre, l.titulo
FROM autores AS a
LEFT JOIN libros AS l ON l.autor_id = a.id
ORDER BY a.nombre, l.titulo;`,
				`SELECT a.name, b.title
FROM authors AS a
LEFT JOIN books AS b ON b.author_id = a.id
ORDER BY a.name, b.title;`,
			),
		},
		{
			file: l('sin_ventas.sql', 'no_sales.sql'),
			source: l(
				`SELECT l.titulo
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id
WHERE v.id IS NULL
ORDER BY l.titulo;`,
				`SELECT b.title
FROM books AS b
LEFT JOIN sales AS s ON s.book_id = b.id
WHERE s.id IS NULL
ORDER BY b.title;`,
			),
		},
		{
			file: l('filtro_where.sql', 'filter_where.sql'),
			source: l(
				`SELECT l.titulo, v.cantidad
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id
WHERE v.anio = 2024
ORDER BY l.titulo;`,
				`SELECT b.title, s.quantity
FROM books AS b
LEFT JOIN sales AS s ON s.book_id = b.id
WHERE s.year = 2024
ORDER BY b.title;`,
			),
		},
		{
			file: l('filtro_on.sql', 'filter_on.sql'),
			source: l(
				`SELECT l.titulo, v.cantidad
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id AND v.anio = 2024
ORDER BY l.titulo;`,
				`SELECT b.title, s.quantity
FROM books AS b
LEFT JOIN sales AS s ON s.book_id = b.id AND s.year = 2024
ORDER BY b.title;`,
			),
		},
	],
	console: [
		{ id: 'n-inner', row: 0, text: l('4 filas: solo las parejas', '4 rows: only the pairs') },
		{ id: 'n-left', row: 0, text: l('5 filas: ningún autor se pierde', '5 rows: no author is lost') },
		{ id: 'n-null', row: 0, text: l('2 filas: los libros sin ventas', '2 rows: the books with no sales') },
		{ id: 'n-where', row: 0, look: 'err', text: l('2 filas: el LEFT JOIN se comporta como INNER', '2 rows: the LEFT JOIN behaves like INNER') },
		{ id: 'n-on', row: 0, text: l('5 filas: los 5 libros siguen', '5 rows: all 5 books stay') },
	],
	scene: [
		// Books looking for authors
		table(
			'books',
			322,
			90,
			l('libros', 'books'),
			[32, 154, 84],
			['id', l('titulo', 'title'), l('autor_id', 'author_id')],
			[['1', BOOK[0], '1'], ['2', BOOK[1], '1'], ['3', BOOK[2], '2'], ['4', BOOK[3], '3'], ['5', BOOK[4], 'NULL']],
			[{ id: 'lonely', row: 4, tone: 'magenta' }],
		),
		table(
			'authors',
			644,
			90,
			l('autores', 'authors'),
			[32, 84],
			['id', l('nombre', 'name')],
			AUTHOR.map((name, i) => [String(i + 1), name]),
			[{ id: 'lonely', row: 3, tone: 'magenta' }],
		),
		wire('w1', 596, 0, 640, 0),
		wire('w2', 596, 1, 640, 0),
		wire('w3', 596, 2, 640, 1),
		wire('w4', 596, 3, 640, 2),
		table('inner', 420, 340, l('resultado', 'result'), [154, 90], [l('titulo', 'title'), l('autor', 'author')], [
			[BOOK[0], AUTHOR[0]],
			[BOOK[1], AUTHOR[0]],
			[BOOK[2], AUTHOR[1]],
			[BOOK[3], AUTHOR[2]],
		]),

		// Authors keep everyone
		table(
			'a2',
			322,
			90,
			l('autores', 'authors'),
			[32, 84],
			['id', l('nombre', 'name')],
			AUTHOR.map((name, i) => [String(i + 1), name]),
			[{ id: 'kept', row: 3, tone: 'violet' }],
		),
		table('b2', 500, 90, l('libros', 'books'), [32, 154], ['id', l('titulo', 'title')], BOOK.map((title, i) => [String(i + 1), title])),
		wire('x1', 442, 0, 496, 0),
		wire('x2', 442, 0, 496, 1),
		wire('x3', 442, 1, 496, 2),
		wire('x4', 442, 2, 496, 3),
		table(
			'left',
			420,
			340,
			l('resultado', 'result'),
			[84, 154],
			[l('nombre', 'name'), l('titulo', 'title')],
			[['Allende', 'NULL'], ['Borges', BOOK[3]], ['Cortázar', BOOK[1]], ['Cortázar', BOOK[0]], ['Rulfo', BOOK[2]]],
			[{ id: 'kept', row: 0, tone: 'violet' }],
		),

		// Books and sales
		table(
			'b3',
			322,
			90,
			l('libros', 'books'),
			[32, 154],
			['id', l('titulo', 'title')],
			BOOK.map((title, i) => [String(i + 1), title]),
			[
				{ id: 'm2', row: 1, tone: 'violet' },
				{ id: 'm5', row: 4, tone: 'violet' },
				{ id: 'on2', row: 1, tone: 'violet' },
				{ id: 'on4', row: 3, tone: 'violet' },
				{ id: 'on5', row: 4, tone: 'violet' },
			],
		),
		table(
			'sales',
			566,
			90,
			l('ventas', 'sales'),
			[74, 50, 74],
			[l('libro_id', 'book_id'), l('anio', 'year'), l('cantidad', 'quantity')],
			SALES,
			[
				{ id: 'y2', row: 1, tone: 'magenta' },
				{ id: 'y4', row: 3, tone: 'magenta' },
			],
		),
		wire('s1', 512, 0, 562, 0),
		wire('s2', 512, 0, 562, 1),
		wire('s3', 512, 2, 562, 2),
		wire('s4', 512, 3, 562, 3),
		table('missing', 420, 340, l('resultado', 'result'), [154], [l('titulo', 'title')], [[BOOK[1]], [BOOK[4]]]),
		table(
			'joined',
			400,
			340,
			l('tras el JOIN', 'after the JOIN'),
			[154, 50, 74],
			[l('titulo', 'title'), l('anio', 'year'), l('cantidad', 'quantity')],
			[
				[BOOK[1], 'NULL', 'NULL'],
				[BOOK[3], '2025', '1'],
				[BOOK[4], 'NULL', 'NULL'],
				[BOOK[2], '2024', '5'],
				[BOOK[0], '2025', '2'],
				[BOOK[0], '2024', '3'],
			],
			[
				{ id: 'no0', row: 0, tone: 'magenta' },
				{ id: 'no1', row: 1, tone: 'magenta' },
				{ id: 'no2', row: 2, tone: 'magenta' },
				{ id: 'no4', row: 4, tone: 'magenta' },
			],
		),
		table('onres', 420, 340, l('resultado', 'result'), [154, 74], [l('titulo', 'title'), l('cantidad', 'quantity')], [
			[BOOK[1], 'NULL'],
			[BOOK[3], 'NULL'],
			[BOOK[4], 'NULL'],
			[BOOK[2], '5'],
			[BOOK[0], '3'],
		]),
	],
	shots: [
		{ id: 'shot-tables', x: 538, y: 196, zoom: 1.36 },
		{ id: 'shot-all', x: 538, y: 300, zoom: 1.28 },
	],
	start: 'books-r0',
	answers: [
		{ question: '¿Qué decide la condición ON?', es: '`ON` define las parejas', en: '`ON` defines the pairs' },
		{ question: '¿Qué filas devuelve INNER JOIN?', es: 'solo devuelve las parejas', en: 'returns only the pairs' },
		{ question: '¿Qué conserva LEFT JOIN?', es: 'conserva todas las filas de la izquierda', en: 'keeps every row of the left table' },
		{ question: '¿Cómo encontrar lo que falta?', es: 'IS NULL deja solo lo que no tiene pareja', en: 'IS NULL leaves only what has no partner' },
		{ question: '¿Qué pasa al filtrar la tabla derecha en WHERE?', es: 'las filas con NULL desaparecen', en: 'the rows with NULL disappear' },
		{ question: '¿Dónde va el filtro para no perder libros?', es: 'el filtro va en `ON`', en: 'the filter goes in `ON`' },
	],
	chapters: [
		{ id: 'inner', label: l('INNER JOIN', 'INNER JOIN') },
		{ id: 'left', label: l('LEFT JOIN', 'LEFT JOIN') },
		{ id: 'missing', label: l('Lo que falta', 'What is missing') },
		{ id: 'where', label: l('Filtro en WHERE', 'Filter in WHERE') },
		{ id: 'on', label: l('Filtro en ON', 'Filter in ON') },
		{ id: 'close', label: l('La regla', 'The rule') },
	],
	steps: [
		step({
			id: 'partners',
			chapter: 'inner',
			title: l('Buscar pareja', 'Looking for a partner'),
			captions: [
				say('Quieres ver título y autor juntos, pero viven en dos tablas: `libros` y `autores`.', 'You want title and author side by side, but they live in two tables: `books` and `authors`.'),
				say('`ON` define las parejas: el `id` del autor tiene que ser igual al `autor_id` del libro.', '`ON` defines the pairs: the author `id` must equal the `author_id` of the book.'),
			],
			cues: (at) => [
				shot(0, 'shot-tables', 1400),
				enter(200, 'books', ...rows('books', 5)),
				enter(800, 'authors', ...rows('authors', 4)),
				enter(1400, 'hl', 'fx'),
				line(1500, 2),
				run(2200, 2, 'books-r0'),
				run(3400, 3, 'authors-r0'),
				line(at(1), 3),
				match(at(1) + 500, 'books-r0', 'w1', 'books-r0'),
				match(at(1) + 2000, 'books-r1', 'w2', 'books-r1'),
				pulse(at(1) + 3600, 'authors-r0'),
			],
		}),
		step({
			id: 'inner-result',
			chapter: 'inner',
			title: l('Solo las parejas', 'Only the pairs'),
			captions: [
				say('Cada pareja forma una fila del resultado: `INNER JOIN` solo devuelve las parejas.', 'Each pair becomes a row of the result: `INNER JOIN` returns only the pairs.'),
				say('El libro anónimo y la autora Allende no tienen pareja, así que desaparecen del resultado.', 'The anonymous book and the author Allende have no partner, so they vanish from the result.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(400, 'inner'),
				match(900, 'books-r0', 'w1', 'inner-r0'),
				match(2000, 'books-r1', 'w2', 'inner-r1'),
				match(3100, 'books-r2', 'w3', 'inner-r2'),
				match(4200, 'books-r3', 'w4', 'inner-r3'),
				line(at(1), 4),
				enter(at(1) + 300, 'books-lonely'),
				enter(at(1) + 900, 'authors-lonely'),
				type(at(1) + 1600, 'n-inner', 700),
				pulse(at(1) + 2800, 'inner'),
			],
		}),
		step({
			id: 'left',
			chapter: 'left',
			title: l('Nadie de la izquierda se pierde', 'Nobody on the left is lost'),
			captions: [
				say('Ahora `autores` va a la izquierda del `JOIN`. `LEFT JOIN` conserva todas las filas de la izquierda.', 'Now `authors` goes left of the `JOIN`. `LEFT JOIN` keeps every row of the left table.'),
				say('Allende no tiene libros y aun así aparece, con `NULL` en las columnas de la derecha.', 'Allende has no books and still shows up, with `NULL` in the right-hand columns.'),
			],
			cues: (at) => [
				exit(0, ...whole('books', 5, ['lonely']), ...whole('authors', 4, ['lonely']), ...whole('inner', 4), 'w1', 'w2', 'w3', 'w4', 'n-inner'),
				open(100, 2),
				enter(600, 'a2', ...rows('a2', 4), 'b2', ...rows('b2', 5), 'left'),
				line(1600, 2),
				line(2200, 3),
				match(2500, 'a2-r0', 'x1', 'left-r3'),
				match(3500, 'a2-r0', 'x2', 'left-r2'),
				match(4500, 'a2-r1', 'x3', 'left-r4'),
				match(5500, 'a2-r2', 'x4', 'left-r1'),
				run(at(1), 3, 'a2-r3'),
				enter(at(1) + 600, 'a2-kept'),
				enter(at(1) + 1400, 'left-r0', 'left-kept'),
				type(at(1) + 2200, 'n-left', 700),
				line(at(1) + 3000, 4),
			],
		}),
		step({
			id: 'missing',
			chapter: 'missing',
			title: l('Encontrar ausencias', 'Finding what is missing'),
			captions: [
				say('Ahora unes `libros` con `ventas` usando un `LEFT JOIN`: algunos libros no hallan pareja.', 'Now you join `books` with `sales` using a `LEFT JOIN`: some books find no partner.'),
				say('Luego `WHERE` con IS NULL deja solo lo que no tiene pareja: libros sin ventas.', 'Then `WHERE` with IS NULL leaves only what has no partner: books with no sales.'),
			],
			cues: (at) => [
				exit(0, ...whole('a2', 4, ['kept']), ...whole('b2', 5), ...whole('left', 5, ['kept']), 'x1', 'x2', 'x3', 'x4', 'n-left'),
				open(100, 3),
				enter(600, 'b3', ...rows('b3', 5), 'sales', ...rows('sales', 4)),
				line(1600, 2),
				line(2000, 3),
				draw(2400, 's1', 500),
				draw(2900, 's2', 500),
				draw(3400, 's3', 500),
				draw(3900, 's4', 500),
				enter(4600, 'b3-m2', 'b3-m5'),
				line(at(1), 4),
				enter(at(1) + 400, 'missing'),
				run(at(1) + 900, 4, 'b3-r1'),
				enter(at(1) + 1500, 'missing-r0'),
				run(at(1) + 2200, 4, 'b3-r4'),
				enter(at(1) + 2800, 'missing-r1'),
				type(at(1) + 3400, 'n-null', 700),
			],
		}),
		step({
			id: 'where',
			chapter: 'where',
			title: l('El filtro mal puesto', 'The misplaced filter'),
			captions: [
				say('Quieres cada libro con sus ventas de 2024. El `JOIN` primero arma todas estas filas.', 'You want every book with its 2024 sales. The `JOIN` first builds all these rows.'),
				say('`WHERE v.anio = 2024` revisa cada una: `NULL` no es 2024 y las filas con NULL desaparecen.', '`WHERE s.year = 2024` checks each one: `NULL` is not 2024 and the rows with NULL disappear.'),
			],
			cues: (at) => [
				exit(0, ...whole('missing', 2), 'b3-m2', 'b3-m5', 'n-null'),
				open(100, 4),
				enter(700, 'joined'),
				line(1200, 3),
				rows('joined', 6).map((row, i) => enter(1500 + i * 500, row)),
				line(at(1), 4),
				enter(at(1) + 400, 'joined-no0', 'joined-no1', 'joined-no2', 'joined-no4'),
				exit(at(1) + 2100, 'joined-r0', 'joined-no0', 'joined-r1', 'joined-no1'),
				exit(at(1) + 2900, 'joined-r2', 'joined-no2', 'joined-r4', 'joined-no4'),
				pulse(at(1) + 3600, 'joined-r3', 'joined-r5'),
				type(at(1) + 4200, 'n-where', 800),
			],
		}),
		step({
			id: 'on',
			chapter: 'on',
			title: l('El filtro en la condición', 'The filter in the condition'),
			captions: [
				say('Para conservar todos los libros, el filtro va en `ON`: solo 2024 puede ser pareja.', 'To keep every book, the filter goes in `ON`: only 2024 sales can be partners.'),
				say('El libro que se queda sin pareja sigue ahí con `NULL` en la cantidad: salen los cinco.', 'A book that ends up with no partner stays, with `NULL` as quantity: all five come out.'),
			],
			cues: (at) => [
				exit(0, 'joined', 'joined-r3', 'joined-r5', 'n-where'),
				open(100, 5),
				run(1100, 3, 'b3-r0'),
				enter(1700, 'sales-y2', 'sales-y4'),
				exit(2400, 's2', 's4'),
				flow(3000, 's1', 's3'),
				enter(3800, 'b3-on2', 'b3-on4', 'b3-on5'),
				enter(at(1), 'onres'),
				enter(at(1) + 500, 'onres-r0'),
				enter(at(1) + 1000, 'onres-r1'),
				enter(at(1) + 1500, 'onres-r2'),
				enter(at(1) + 2000, 'onres-r3'),
				enter(at(1) + 2500, 'onres-r4'),
				type(at(1) + 3200, 'n-on', 700),
				line(at(1) + 3200, 4),
			],
		}),
		step({
			id: 'rule',
			chapter: 'close',
			title: l('Quién hace qué', 'Who does what'),
			captions: [
				say('La regla: `ON` arma las parejas y `WHERE` filtra después el resultado que ya está armado.', 'The rule: `ON` builds the pairs and `WHERE` then filters the result that is already built.'),
				say('Y si olvidas la condición del `JOIN`, cada fila se combina con todas las de la otra tabla.', 'And if you forget the `JOIN` condition, each row combines with every row of the other table.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'fx'),
				line(600, 3),
				flow(900, 's1', 's3'),
				pulse(1600, 'onres'),
				exit(at(1) - 300, 'n-on', 'hl'),
				pulse(at(1), 'b3'),
				pulse(at(1) + 900, 'sales'),
				pulse(at(1) + 1800, ...rows('b3', 5)),
				pulse(at(1) + 2700, ...rows('sales', 4)),
			],
		}),
	],
};
