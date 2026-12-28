import { enter, exit, l, line, move, pulse, say, shot, step, type, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text } from '../types';

// Story: `WHERE` asks every row the same question. Each answer lands next to its row
// (true, false or unknown) and only the rows that got a true stay in the table.

const TITLES = [
	l('Rayuela', 'Hopscotch'),
	l('Ficciones', 'Ficciones'),
	l('Pedro Páramo', 'Pedro Páramo'),
	l('Cien años de soledad', 'One Hundred Years of Solitude'),
	l('La casa de los espíritus', 'The House of the Spirits'),
	l('Bestiario', 'Bestiary'),
];
const AUTHORS = ['Cortázar', 'Borges', 'Rulfo', 'García Márquez', 'Allende', 'Cortázar'];
const NOVEL = l('novela', 'novel');
const STORY = l('cuento', 'stories');
const GENRES: Text[] = [NOVEL, STORY, NOVEL, NOVEL, 'NULL', STORY];
const PRICES = ['15000', '11000', '9500', '18000', '16500', '8000'];
const STOCK = ['5', '0', '8', '3', '0', '2'];
const SIX = [0, 1, 2, 3, 4, 5];

const TOP = 212;
const ROW = 26;

type Column = { head: Text; width: number; cells: Text[] };
const TITLE: Column = { head: l('titulo', 'title'), width: 232, cells: TITLES };

/** One question over the six books: `verdicts` is a string like `FTU FFT` without the space. */
function question(id: string, extra: Column[], verdicts: string) {
	const columns = [TITLE, ...extra];
	const width = columns.reduce((sum, column) => sum + column.width, 0);
	const x = 640 - width / 2 - 14;
	const table: SceneItem = {
		kind: 'table',
		id,
		x,
		y: TOP,
		name: l('libros', 'books'),
		cols: columns.map((column) => column.width),
		header: columns.map((column) => column.head),
		rows: SIX.map((row) => columns.map((column) => column.cells[row])),
		marks: SIX.filter((row) => verdicts[row] === 'T').map((row) => ({ id: `ok${row}`, row, tone: 'flow' as const })),
	};
	const answers: SceneItem[] = SIX.map((row) => ({
		kind: 'orb',
		id: `${id}-q${row}`,
		x: x + width + 26,
		y: TOP + ROW * (row + 1.5),
		r: 10,
		tone: verdicts[row] === 'T' ? 'flow' : verdicts[row] === 'F' ? 'steel' : 'magenta',
		text: verdicts[row] === 'T' ? l('V', 'T') : verdicts[row] === 'F' ? 'F' : '?',
	}));
	const on = [id, ...SIX.map((row) => `${id}-r${row}`)];
	const all = [...on, ...answers.map((answer) => (answer as { id: string }).id)];
	const passing = SIX.filter((row) => verdicts[row] === 'T');
	const failing = SIX.filter((row) => verdicts[row] !== 'T');
	return {
		items: [table, ...answers],
		/** The table with its six rows. */
		show: (at: number): Cues => enter(at, ...on),
		/** The condition visits the rows one by one. */
		ask: (at: number, gap = 450): Cues[] => SIX.map((row) => [move(at + row * gap, 'fx', `a-${id}-r${row}`, 250), enter(at + row * gap + 250, `${id}-q${row}`)]),
		/** The rows that did not get a true leave; the others light up. */
		filter: (at: number): Cues[] => [
			failing.map((row, i) => exit(at + i * 120, `${id}-r${row}`)),
			passing.map((row, i) => enter(at + 700 + i * 150, `${id}-ok${row}`)),
		],
		/** Removes what is still on screen after `filter`. */
		clear: (at: number): Cues => exit(at, id, ...passing.map((row) => `${id}-r${row}`), ...passing.map((row) => `${id}-ok${row}`), ...all.filter((el) => el.includes('-q'))),
	};
}

const price = question('a', [{ head: l('precio', 'price'), width: 66, cells: PRICES }], 'FFTFFT');
const both = question(
	'b',
	[
		{ head: l('genero', 'genre'), width: 70, cells: GENRES },
		{ head: l('autor', 'author'), width: 120, cells: AUTHORS },
		{ head: l('exist.', 'stock'), width: 60, cells: STOCK },
	],
	'FFTFFT',
);
const range = question(
	'c',
	[
		{ head: l('precio', 'price'), width: 66, cells: PRICES },
		{ head: l('exist.', 'stock'), width: 60, cells: STOCK },
	],
	'TFTFFF',
);
const like = question('d', [], 'FFFTFT');
const equals = question('e', [{ head: l('genero', 'genre'), width: 70, cells: GENRES }], 'UUUUUU');
const isNull = question('f', [{ head: l('genero', 'genre'), width: 70, cells: GENRES }], 'FFFFTF');
const other = question('g', [{ head: l('genero', 'genre'), width: 70, cells: GENRES }], 'FTFFTT');
const notIn = question('h', [{ head: l('autor', 'author'), width: 120, cells: AUTHORS }], 'UFUUUU');

const note = (id: string, es: string, en: string, tone: 'flow' | 'violet' | 'magenta' = 'violet', y = 428): SceneItem => ({ kind: 'chip', id, x: 640, y, lines: [l(es, en)], tone });

export const film: Film = {
	slug: 'filtros-con-where-sql',
	course: 'sql',
	lesson: 'filtros-con-where',
	title: l('Una pregunta por fila: WHERE', 'One question per row: WHERE'),
	description: l(
		'Un corto donde cada fila responde la condición con verdadero, falso o desconocido, y solo las verdaderas se quedan: `AND`, `OR`, `BETWEEN`, `LIKE` y la trampa de `NULL`.',
		'A short film where every row answers the condition with true, false or unknown, and only the true ones stay: `AND`, `OR`, `BETWEEN`, `LIKE` and the `NULL` trap.',
	),
	language: 'sql',
	programs: [
		{
			file: l('baratos.sql', 'cheap.sql'),
			source: l(
				`SELECT titulo, precio
FROM libros
WHERE precio < 11000
ORDER BY precio;`,
				`SELECT title, price
FROM books
WHERE price < 11000
ORDER BY price;`,
			),
		},
		{
			file: l('parentesis.sql', 'parentheses.sql'),
			source: l(
				`SELECT titulo, genero, existencias
FROM libros
WHERE (genero = 'cuento' OR autor = 'Rulfo') AND existencias > 0
ORDER BY titulo;`,
				`SELECT title, genre, stock
FROM books
WHERE (genre = 'stories' OR author = 'Rulfo') AND stock > 0
ORDER BY title;`,
			),
		},
		{
			file: l('rango.sql', 'range.sql'),
			source: l(
				`SELECT titulo, precio
FROM libros
WHERE existencias > 0 AND precio BETWEEN 9000 AND 16000
ORDER BY precio;`,
				`SELECT title, price
FROM books
WHERE stock > 0 AND price BETWEEN 9000 AND 16000
ORDER BY price;`,
			),
		},
		{
			file: l('patrones.sql', 'patterns.sql'),
			source: l(
				`SELECT titulo
FROM libros
WHERE titulo LIKE 'c%' OR titulo LIKE '%ario'
ORDER BY titulo;`,
				`SELECT title
FROM books
WHERE title LIKE 'o%' OR title LIKE '%ary'
ORDER BY title;`,
			),
		},
		{
			file: l('igual-null.sql', 'equals-null.sql'),
			source: l('SELECT titulo FROM libros WHERE genero = NULL;', 'SELECT title FROM books WHERE genre = NULL;'),
		},
		{
			file: l('is-null.sql', 'is-null.sql'),
			source: l('SELECT titulo FROM libros WHERE genero IS NULL;', 'SELECT title FROM books WHERE genre IS NULL;'),
		},
		{
			file: l('distintos.sql', 'different.sql'),
			source: l(
				`SELECT titulo, genero
FROM libros
WHERE genero <> 'novela' OR genero IS NULL
ORDER BY titulo;`,
				`SELECT title, genre
FROM books
WHERE genre <> 'novel' OR genre IS NULL
ORDER BY title;`,
			),
		},
		{
			file: l('not-in.sql', 'not-in.sql'),
			source: l("SELECT titulo FROM libros WHERE autor NOT IN ('Borges', NULL);", "SELECT title FROM books WHERE author NOT IN ('Borges', NULL);"),
		},
	],
	console: [
		{ id: 'a-h', row: 0, text: l('   titulo     precio', '   title      price'), look: 'cmd' },
		{ id: 'a-1', row: 1, text: l('Bestiario       8000', 'Bestiary       8000') },
		{ id: 'a-2', row: 2, text: l('Pedro Páramo    9500', 'Pedro Páramo   9500') },
		{ id: 'b-h', row: 0, text: l('   titulo     genero  existencias', '   title       genre   stock'), look: 'cmd' },
		{ id: 'b-1', row: 1, text: l('Bestiario     cuento            2', 'Bestiary      stories      2') },
		{ id: 'b-2', row: 2, text: l('Pedro Páramo  novela            8', 'Pedro Páramo  novel        8') },
		{ id: 'c-h', row: 0, text: l('   titulo     precio', '   title      price'), look: 'cmd' },
		{ id: 'c-1', row: 1, text: l('Pedro Páramo    9500', 'Pedro Páramo   9500') },
		{ id: 'c-2', row: 2, text: l('Rayuela        15000', 'Hopscotch     15000') },
		{ id: 'd-h', row: 0, text: l('       titulo', '            title'), look: 'cmd' },
		{ id: 'd-1', row: 1, text: l('Bestiario', 'Bestiary') },
		{ id: 'd-2', row: 2, text: l('Cien años de soledad', 'One Hundred Years of Solitude') },
		{ id: 'f-h', row: 0, text: l('         titulo', '         title'), look: 'cmd' },
		{ id: 'f-1', row: 1, text: l('La casa de los espíritus', 'The House of the Spirits') },
		{ id: 'g-h', row: 0, text: l('         titulo           genero', '         title             genre'), look: 'cmd' },
		{ id: 'g-1', row: 1, text: l('Bestiario                 cuento', 'Bestiary                  stories') },
		{ id: 'g-2', row: 2, text: l('Ficciones                 cuento', 'Ficciones                 stories') },
		{ id: 'g-3', row: 3, text: l('La casa de los espíritus  NULL', 'The House of the Spirits  NULL') },
	],
	scene: [
		...price.items,
		...both.items,
		...range.items,
		...like.items,
		...equals.items,
		...isNull.items,
		...other.items,
		...notIn.items,
		note('order', 'solo pasan las verdaderas', 'only the true ones pass'),
		note('first', 'AND se evalúa antes que OR', 'AND is evaluated before OR', 'flow'),
		note('noparen', 'sin paréntesis, Ficciones entraría', 'without parentheses, Ficciones would get in', 'magenta', 466),
		note('ends', 'BETWEEN incluye los dos extremos', 'BETWEEN includes both ends', 'flow'),
		note('wild', '%: varios caracteres · _: uno', '%: any characters · _: one', 'flow'),
		note('nothing', 'desconocido: no se imprime nada', 'unknown: nothing is printed', 'magenta'),
		note('isnull', 'se pregunta con IS NULL', 'you ask with IS NULL', 'violet'),
		note('unknown', '¿desconocido <> novela? no se sabe', 'unknown <> novel? nobody knows', 'magenta'),
		note('trap', 'autor <> NULL nunca es verdadero', 'author <> NULL is never true', 'magenta'),
		note('safe', 'revisa que la lista no tenga NULL', 'check the list has no NULL', 'violet', 466),
	],
	shots: [
		{ id: 'shot-small', x: 640, y: 318, zoom: 1.5 },
		{ id: 'shot-mid', x: 642, y: 320, zoom: 1.22 },
		{ id: 'shot-big', x: 638, y: 324, zoom: 1.16 },
	],
	start: 'a-r0',
	answers: [
		{ question: '¿Qué filas conserva WHERE?', es: 'solo pasan las que dan verdadero', en: 'only those that come out true pass' },
		{ question: '¿Qué prioridad tienen AND y OR?', es: 'AND se evalúa antes que OR', en: 'AND is evaluated before OR' },
		{ question: '¿BETWEEN incluye los extremos?', es: 'incluye los dos extremos', en: 'includes both ends' },
		{ question: '¿Qué significan % y _ en LIKE?', es: 'cualquier cantidad de caracteres', en: 'any number of characters' },
		{ question: '¿Cómo se busca un NULL?', es: 'se pregunta con IS NULL', en: 'you ask with IS NULL' },
		{ question: '¿Por qué NOT IN con NULL no devuelve filas?', es: 'nunca es verdadero', en: 'is never true' },
	],
	chapters: [
		{ id: 'where', label: l('WHERE', 'WHERE') },
		{ id: 'andor', label: l('AND y OR', 'AND and OR') },
		{ id: 'inbetween', label: l('BETWEEN', 'BETWEEN') },
		{ id: 'like', label: l('LIKE', 'LIKE') },
		{ id: 'null', label: l('NULL', 'NULL') },
		{ id: 'notin', label: l('NOT IN', 'NOT IN') },
	],
	steps: [
		step({
			id: 'where',
			chapter: 'where',
			title: l('Cada fila responde', 'Every row answers'),
			captions: [
				say('`WHERE` evalúa la condición fila por fila: ¿el precio es menor que 11000?', '`WHERE` checks the condition row by row: is the price below 11000?'),
				say('Solo pasan las que dan verdadero. `ORDER BY` ordena después esas dos.', 'Only those that come out true pass. `ORDER BY` then sorts those two.'),
			],
			cues: (at) => [
				shot(0, 'shot-small', 1400),
				price.show(200),
				enter(700, 'hl', 'fx'),
				line(900, 3),
				price.ask(1400),
				line(at(1), 3),
				price.filter(at(1)),
				enter(at(1) + 1500, 'order'),
				line(at(1) + 2000, 4),
				type(at(1) + 2200, 'a-h', 300),
				type(at(1) + 2600, 'a-1', 400),
				type(at(1) + 3000, 'a-2', 400),
			],
		}),
		step({
			id: 'and-or',
			chapter: 'andor',
			title: l('Dos condiciones juntas', 'Two conditions together'),
			captions: [
				say('`AND` exige ambas y `OR` al menos una. Aquí: cuento o Rulfo, y con existencias.', '`AND` needs both and `OR` at least one. Here: stories or Rulfo, and in stock.'),
				say('`AND` se evalúa antes que `OR`: los paréntesis dicen lo que quieres preguntar.', '`AND` is evaluated before `OR`: the parentheses say what you mean to ask.'),
			],
			cues: (at) => [
				price.clear(0),
				exit(0, 'order', 'a-h', 'a-1', 'a-2', 'ed', 'file'),
				enter(200, 'ed-2', 'file-2'),
				shot(0, 'shot-big', 1400),
				both.show(300),
				line(300, 3),
				both.ask(1200),
				both.filter(4200),
				enter(at(1) + 200, 'first'),
				pulse(at(1) + 900, 'first'),
				enter(at(1) + 2000, 'noparen'),
				line(at(1) + 2600, 4),
				type(at(1) + 2700, 'b-h', 300),
				type(at(1) + 3100, 'b-1', 400),
				type(at(1) + 3500, 'b-2', 400),
			],
		}),
		step({
			id: 'in-between',
			chapter: 'inbetween',
			title: l('Un rango', 'A range'),
			captions: [
				say('`BETWEEN a AND b` pregunta por un rango e incluye los dos extremos.', '`BETWEEN a AND b` asks for a range and includes both ends.'),
				say('Con `AND` además exige existencias: solo quedan Pedro Páramo y Rayuela.', 'With `AND` it also requires stock: only Pedro Páramo and Hopscotch remain.'),
			],
			cues: (at) => [
				both.clear(0),
				exit(0, 'first', 'noparen', 'b-h', 'b-1', 'b-2', 'ed-2', 'file-2'),
				enter(200, 'ed-3', 'file-3'),
				shot(0, 'shot-mid', 1400),
				range.show(300),
				line(300, 3),
				range.ask(1200),
				enter(at(1) - 200, 'ends'),
				range.filter(at(1) + 400),
				pulse(at(1) + 2000, 'c-r0'),
				pulse(at(1) + 2300, 'c-r2'),
				line(at(1) + 2700, 4),
				type(at(1) + 2800, 'c-h', 300),
				type(at(1) + 3200, 'c-1', 400),
				type(at(1) + 3600, 'c-2', 400),
			],
		}),
		step({
			id: 'like',
			chapter: 'like',
			title: l('Patrones de texto', 'Text patterns'),
			captions: [
				say('`LIKE` compara con un patrón: empieza con la c, o termina en ario.', '`LIKE` compares with a pattern: starts with o, or ends in ary.'),
				say('`%` es cualquier cantidad de caracteres y `_`, exactamente uno.', '`%` is any number of characters and `_` is exactly one.'),
			],
			cues: (at) => [
				range.clear(0),
				exit(0, 'ends', 'c-h', 'c-1', 'c-2', 'ed-3', 'file-3'),
				enter(200, 'ed-4', 'file-4'),
				shot(0, 'shot-small', 1400),
				like.show(300),
				line(300, 3),
				like.ask(1200),
				like.filter(4200),
				enter(at(1), 'wild'),
				pulse(at(1) + 1400, 'wild'),
				line(at(1) + 1800, 4),
				type(at(1) + 1900, 'd-h', 300),
				type(at(1) + 2300, 'd-1', 400),
				type(at(1) + 2700, 'd-2', 400),
			],
		}),
		step({
			id: 'equals-null',
			chapter: 'null',
			title: l('Ni verdadero ni falso', 'Neither true nor false'),
			captions: [
				say('`NULL` es desconocido: comparar con él no da verdadero ni falso, sino desconocido.', '`NULL` means unknown: comparing with it gives neither true nor false, but unknown.'),
				say('`WHERE` descarta lo desconocido: hasta el libro sin género queda fuera.', '`WHERE` discards unknown: even the book with no genre is left out.'),
			],
			cues: (at) => [
				like.clear(0),
				exit(0, 'wild', 'd-h', 'd-1', 'd-2', 'ed-4', 'file-4'),
				enter(200, 'ed-5', 'file-5'),
				equals.show(300),
				line(300, 1),
				equals.ask(1200, 550),
				pulse(at(1), 'e-r4'),
				pulse(at(1) + 600, 'e-q4'),
				equals.filter(at(1) + 1400),
				enter(at(1) + 2600, 'nothing'),
				pulse(at(1) + 3600, 'e'),
			],
		}),
		step({
			id: 'is-null',
			chapter: 'null',
			title: l('IS NULL', 'IS NULL'),
			captions: [
				say('La forma correcta se pregunta con `IS NULL`, que responde verdadero o falso.', 'The right way: you ask with `IS NULL`, which answers true or false.'),
				say('Solo La casa de los espíritus no tiene género, y ahora sí aparece.', 'Only The House of the Spirits has no genre, and now it shows up.'),
			],
			cues: (at) => [
				exit(0, 'e', 'nothing', 'ed-5', 'file-5', ...SIX.map((i) => `e-q${i}`)),
				enter(200, 'ed-6', 'file-6'),
				isNull.show(300),
				line(300, 1),
				enter(700, 'isnull'),
				isNull.ask(1200),
				isNull.filter(at(1)),
				type(at(1) + 1400, 'f-h', 300),
				type(at(1) + 1900, 'f-1', 500),
				pulse(at(1) + 3000, 'f-r4'),
			],
		}),
		step({
			id: 'different',
			chapter: 'null',
			title: l('Distinto, con NULL', 'Different, with NULL'),
			captions: [
				say('`genero <> \'novela\'` sobre un `NULL` también es desconocido: no se sabe si es otro.', '`genre <> \'novel\'` on a `NULL` is unknown too: nobody knows if it differs.'),
				say('Con `OR genero IS NULL`, una parte es verdadera y la fila entra.', 'With `OR genre IS NULL`, one side is true and the row gets in.'),
			],
			cues: (at) => [
				isNull.clear(0),
				exit(0, 'isnull', 'f-h', 'f-1', 'ed-6', 'file-6'),
				enter(200, 'ed-7', 'file-7'),
				other.show(300),
				line(300, 3),
				enter(900, 'unknown'),
				other.ask(1400),
				pulse(at(1), 'g-q4'),
				other.filter(at(1) + 700),
				line(at(1) + 2000, 4),
				type(at(1) + 2100, 'g-h', 300),
				type(at(1) + 2500, 'g-1', 300),
				type(at(1) + 2900, 'g-2', 300),
				type(at(1) + 3300, 'g-3', 300),
			],
		}),
		step({
			id: 'not-in',
			chapter: 'notin',
			title: l('La trampa de NOT IN', 'The NOT IN trap'),
			captions: [
				say('`IN` pregunta si un valor está en una lista. `NOT IN` con `NULL` es otra historia.', '`IN` asks whether a value is in a list. `NOT IN` with a `NULL` is another story.'),
				say('Equivale a distinto de Borges `AND` distinto de `NULL`.', 'It means not equal to Borges `AND` not equal to `NULL`.'),
				say('Lo segundo es desconocido, así que nunca es verdadero: no queda ninguna fila.', 'The second part is unknown, so it is never true: no row is left.'),
			],
			cues: (at) => [
				other.clear(0),
				exit(0, 'unknown', 'g-h', 'g-1', 'g-2', 'g-3', 'ed-7', 'file-7'),
				enter(200, 'ed-8', 'file-8'),
				notIn.show(300),
				line(300, 1),
				notIn.ask(at(1), 450),
				pulse(at(1) + 3000, 'h-q1'),
				enter(at(2) + 400, 'trap'),
				notIn.filter(at(2) + 1200),
				shot(at(2) + 2200, 'shot-small', 2000),
				enter(at(2) + 2800, 'safe'),
				exit(at(2) + 3400, 'fx', 'hl'),
			],
		}),
	],
};
