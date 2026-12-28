import { enter, exit, l, line, move, pulse, say, shot, step, type, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text } from '../types';

// Story: an expression is a machine. Each stored row goes in at the top, the expression
// works on that row alone, and a calculated row comes out below. The table never changes.

const TITLES = [l('Rayuela', 'Hopscotch'), l('Ficciones', 'Ficciones'), l('Pedro Páramo', 'Pedro Páramo'), l('Bestiario', 'Bestiary')];
const FOUR = [0, 1, 2, 3];
const IN_Y = 154;
const OUT_Y = 424;
const ROW = 26;

type Column = { head: Text; width: number; cells: Text[] };
const TITLE: Column = { head: l('titulo', 'title'), width: 124, cells: TITLES };

const table = (id: string, y: number, name: Text, columns: Column[], mark: boolean): SceneItem => ({
	kind: 'table',
	id,
	x: 640 - columns.reduce((sum, column) => sum + column.width, 0) / 2,
	y,
	name,
	cols: columns.map((column) => column.width),
	header: columns.map((column) => column.head),
	rows: FOUR.map((row) => columns.map((column) => column.cells[row])),
	...(mark ? { marks: FOUR.map((row) => ({ id: `on${row}`, row, tone: 'flow' as const })) } : {}),
});

/** The stored columns on top, the expression in the middle and the result below. */
function machine(id: string, inputs: Column[], outputs: Column[], op: Text) {
	const items: SceneItem[] = [
		table(`${id}i`, IN_Y, l('libros', 'books'), inputs, true),
		{ kind: 'box', id: `${id}op`, x: 640, y: 338, w: 90, d: 30, h: 16, tone: 'violet', top: op },
		table(`${id}o`, OUT_Y, l('resultado', 'result'), outputs, false),
	];
	const rows = FOUR.map((i) => `${id}i-r${i}`);
	return {
		items,
		show: (at: number): Cues => enter(at, `${id}i`, ...rows, `${id}op`, `${id}o`),
		/** One row at a time crosses the machine. */
		run: (at: number, gap = 900): Cues[] =>
			FOUR.map((i) => [
				enter(at + i * gap, `${id}i-on${i}`),
				move(at + i * gap, 'fx', 'fx-op', 350),
				pulse(at + i * gap + 350, `${id}op`),
				enter(at + i * gap + 500, `${id}o-r${i}`),
				exit(at + i * gap + 750, `${id}i-on${i}`),
			]),
		clear: (at: number): Cues => exit(at, `${id}i`, ...rows, `${id}op`, `${id}o`, ...FOUR.map((i) => `${id}o-r${i}`)),
	};
}

const PRICE: Column = { head: l('precio', 'price'), width: 66, cells: ['15000', '11000', '9500', '8000'] };
const tax = machine('t', [TITLE, PRICE], [TITLE, PRICE, { head: l('con_impuesto', 'with_tax'), width: 108, cells: ['18150.0', '13310.0', '11495.0', '9680.0'] }], '× 1.21');

const card = machine(
	'u',
	[{ head: l('autor', 'author'), width: 92, cells: ['Cortázar', 'Borges', 'Rulfo', 'Cortázar'] }, TITLE],
	[
		{ head: l('ficha', 'card'), width: 170, cells: [l('CORTáZAR: Rayuela', 'CORTáZAR: Hopscotch'), 'BORGES: Ficciones', 'RULFO: Pedro Páramo', l('CORTáZAR: Bestiario', 'CORTáZAR: Bestiary')] },
		{ head: l('letras', 'letters'), width: 68, cells: [l('7', '9'), '9', '12', l('9', '8')] },
		{ head: l('inicio', 'start'), width: 62, cells: [l('Ray', 'Hop'), 'Fic', 'Ped', 'Bes'] },
	],
	'UPPER · ||',
);

const DISCOUNT: Column = { head: l('descuento', 'discount'), width: 90, cells: ['10', 'NULL', '0', 'NULL'] };
const without = machine('n', [TITLE, PRICE, DISCOUNT], [TITLE, { head: l('sin_coalesce', 'without_coalesce'), width: 138, cells: ['13500', 'NULL', '9500', 'NULL'] }], l('precio - ...', 'price - ...'));
const withIt = machine('k', [TITLE, PRICE, DISCOUNT], [TITLE, { head: l('con_coalesce', 'with_coalesce'), width: 118, cells: ['13500', '11000', '9500', '8000'] }], 'COALESCE');

const state = machine(
	'c',
	[TITLE, { head: l('existencias', 'stock'), width: 98, cells: ['5', '0', '8', '2'] }],
	[TITLE, { head: l('estado', 'status'), width: 120, cells: [l('disponible', 'available'), l('agotado', 'sold out'), l('disponible', 'available'), l('pocas unidades', 'few left')] }],
	'CASE',
);

const ADDED: Column = { head: l('ingreso', 'added'), width: 92, cells: ['2025-01-15', '2025-03-02', '2025-03-20', '2025-05-05'] };
const review = machine('d', [TITLE, ADDED], [TITLE, { head: l('anio', 'year'), width: 52, cells: ['2025', '2025', '2025', '2025'] }, { head: l('revision', 'review'), width: 92, cells: ['2025-02-14', '2025-04-01', '2025-04-19', '2025-06-04'] }], '+30 days');
const days = machine('j', [TITLE, ADDED], [TITLE, { head: l('dias', 'days'), width: 60, cells: ['137', '91', '73', '27'] }], 'julianday');

const note = (id: string, es: string, en: string, tone: 'flow' | 'violet' | 'magenta' = 'violet', y = 574): SceneItem => ({ kind: 'chip', id, x: 640, y, lines: [l(es, en)], tone });

const rows4 = (at: number, prefix: string): Cues[] => FOUR.map((i) => type(at + i * 350, `${prefix}${i}`, 300));
const out = (prefix: string, texts: Text[]) => texts.map((text, row) => ({ id: `${prefix}${row}`, row, text }));
const lines = (es: string[], en: string[]) => es.map((text, i) => l(text, en[i]));

export const film: Film = {
	slug: 'funciones-y-expresiones-sql',
	course: 'sql',
	lesson: 'funciones-y-expresiones',
	title: l('La máquina de columnas: funciones y expresiones', 'The column machine: functions and expressions'),
	description: l(
		'Un corto donde cada fila entra en una expresión y sale calculada: cuentas y `ROUND`, texto con `||`, `COALESCE` contra los `NULL`, `CASE` para decidir y funciones de fecha.',
		'A short film where each row goes into an expression and comes out calculated: math and `ROUND`, text with `||`, `COALESCE` against `NULL`s, `CASE` to decide and date functions.',
	),
	language: 'sql',
	programs: [
		{
			file: l('enteros.sql', 'integers.sql'),
			source: l('SELECT 7 / 2 AS entera, 7 / 2.0 AS decimal', 'SELECT 7 / 2 AS integer_result, 7 / 2.0 AS decimal_result'),
		},
		{
			file: l('impuesto.sql', 'tax.sql'),
			source: l(
				`SELECT titulo, precio, ROUND(precio * 1.21, 0) AS con_impuesto
FROM libros
ORDER BY id;`,
				`SELECT title, price, ROUND(price * 1.21, 0) AS with_tax
FROM books
ORDER BY id;`,
			),
		},
		{
			file: l('ficha.sql', 'card.sql'),
			source: l(
				`SELECT UPPER(autor) || ': ' || titulo AS ficha,
       LENGTH(titulo) AS letras,
       SUBSTR(titulo, 1, 3) AS inicio
FROM libros
ORDER BY id;`,
				`SELECT UPPER(author) || ': ' || title AS card,
       LENGTH(title) AS letters,
       SUBSTR(title, 1, 3) AS start
FROM books
ORDER BY id;`,
			),
		},
		{
			file: l('sin.sql', 'without.sql'),
			source: l(
				`SELECT titulo,
       precio - precio * descuento / 100 AS sin_coalesce,`,
				`SELECT title,
       price - price * discount / 100 AS without_coalesce,`,
			),
		},
		{
			file: l('con.sql', 'with.sql'),
			source: l(`SELECT titulo,
       precio - precio * descuento / 100 AS sin_coalesce,
       precio - precio * COALESCE(descuento, 0) / 100
           AS con_coalesce
FROM libros
ORDER BY id;`, `SELECT title,
       price - price * discount / 100 AS without_coalesce,
       price - price * COALESCE(discount, 0) / 100
           AS with_coalesce
FROM books
ORDER BY id;`),
		},
		{
			file: l('estado.sql', 'status.sql'),
			source: l(
				`SELECT titulo,
       CASE
           WHEN existencias = 0 THEN 'agotado'
           WHEN existencias < 3 THEN 'pocas unidades'
           ELSE 'disponible'
       END AS estado
FROM libros
ORDER BY id;`,
				`SELECT title,
       CASE
           WHEN stock = 0 THEN 'sold out'
           WHEN stock < 3 THEN 'few left'
           ELSE 'available'
       END AS status
FROM books
ORDER BY id;`,
			),
		},
		{
			file: l('revision.sql', 'review.sql'),
			source: l(
				`SELECT titulo,
       strftime('%Y', ingreso) AS anio,
       date(ingreso, '+30 days') AS revision,`,
				`SELECT title,
       strftime('%Y', added) AS year,
       date(added, '+30 days') AS review,`,
			),
		},
		{
			file: l('dias.sql', 'days.sql'),
			source: l(`SELECT titulo,
       strftime('%Y', ingreso) AS anio,
       date(ingreso, '+30 days') AS revision,
       CAST(julianday('2025-06-01') - julianday(ingreso)
           AS INTEGER) AS dias
FROM libros
ORDER BY id;`, `SELECT title,
       strftime('%Y', added) AS year,
       date(added, '+30 days') AS review,
       CAST(julianday('2025-06-01') - julianday(added)
           AS INTEGER) AS days
FROM books
ORDER BY id;`),
		},
	],
	console: [
		{ id: 'n-h', row: 0, text: l('entera  decimal', 'integer_result  decimal_result'), look: 'cmd' },
		{ id: 'n-1', row: 1, text: l('     3      3.5', '             3             3.5') },
		...out('t', lines(['Rayuela        15000       18150.0', 'Ficciones      11000       13310.0', 'Pedro Páramo    9500       11495.0', 'Bestiario       8000        9680.0'], ['Hopscotch     15000   18150.0', 'Ficciones     11000   13310.0', 'Pedro Páramo   9500   11495.0', 'Bestiary       8000    9680.0'])),
		...out('u', lines(['CORTáZAR: Rayuela         7  Ray', 'BORGES: Ficciones         9  Fic', 'RULFO: Pedro Páramo      12  Ped', 'CORTáZAR: Bestiario       9  Bes'], ['CORTáZAR: Hopscotch        9  Hop', 'BORGES: Ficciones          9  Fic', 'RULFO: Pedro Páramo       12  Ped', 'CORTáZAR: Bestiary         8  Bes'])),
		...out('k', lines(['con_coalesce: 13500', 'con_coalesce: 11000', 'con_coalesce: 9500', 'con_coalesce: 8000'], ['with_coalesce: 13500', 'with_coalesce: 11000', 'with_coalesce: 9500', 'with_coalesce: 8000'])),
		...out('c', lines(['Rayuela       disponible', 'Ficciones     agotado', 'Pedro Páramo  disponible', 'Bestiario     pocas unidades'], ['Hopscotch     available', 'Ficciones     sold out', 'Pedro Páramo  available', 'Bestiary      few left'])),
	],
	scene: [
		{ kind: 'chip', id: 'q1', x: 556, y: 268, lines: ['7 / 2'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'q2', x: 724, y: 268, lines: ['7 / 2.0'], mono: true, tone: 'flow' },
		{ kind: 'box', id: 'int', x: 556, y: 362, w: 62, d: 30, h: 16, tone: 'magenta', top: '3', name: l('enteros', 'integers') },
		{ kind: 'box', id: 'real', x: 724, y: 362, w: 62, d: 30, h: 16, tone: 'violet', top: '3.5', name: l('decimal', 'decimal') },
		...tax.items,
		...card.items,
		...without.items,
		...withIt.items,
		...state.items,
		...review.items,
		...days.items,
		note('cut', 'entre enteros se pierden los decimales', 'between integers, decimals are lost', 'magenta', 456),
		note('each', 'fila por fila; la tabla no cambia', 'row by row; the table does not change'),
		note('ascii', 'SQLite: UPPER solo en letras ASCII', 'SQLite: UPPER only on ASCII letters', 'flow'),
		note('poison', 'un NULL anula todo el cálculo', 'one NULL voids the whole math', 'magenta'),
		note('first', 'devuelve el primer valor no NULL', 'returns the first non-NULL value'),
		note('order', 'gana la primera rama verdadera', 'the first true branch wins'),
		note('julian', 'fecha → número de días, para restar', 'date → number of days, to subtract', 'flow'),
	],
	shots: [
		{ id: 'shot-math', x: 640, y: 366, zoom: 1.45 },
		{ id: 'shot-machine', x: 640, y: 358, zoom: 1.24 },
	],
	anchors: [
		{ id: 'fx-int', x: 556, y: 420 },
		{ id: 'fx-real', x: 724, y: 420 },
		{ id: 'fx-op', x: 524, y: 346 },
	],
	start: 'int',
	answers: [
		{ question: '¿Qué pasa al dividir dos enteros?', es: 'descarta los decimales', en: 'drops the decimals' },
		{ question: '¿Cambian los datos guardados?', es: 'la tabla no cambia', en: 'the table does not change' },
		{ question: '¿Cómo se unen textos?', es: 'se unen textos', en: 'joins texts into one card' },
		{ question: '¿Qué hace COALESCE?', es: 'el primer valor que no sea NULL', en: 'the first value that is not NULL' },
		{ question: '¿Qué rama de CASE gana?', es: 'la primera que se cumple', en: 'the first one that holds' },
		{ question: '¿Cómo se opera con fechas?', es: 'número de días', en: 'number of days' },
	],
	chapters: [
		{ id: 'math', label: l('Cuentas', 'Math') },
		{ id: 'text', label: l('Texto', 'Text') },
		{ id: 'null', label: l('NULL', 'NULL') },
		{ id: 'case', label: l('CASE', 'CASE') },
		{ id: 'date', label: l('Fechas', 'Dates') },
		{ id: 'close', label: l('Resumen', 'Summary') },
	],
	steps: [
		step({
			id: 'integers',
			chapter: 'math',
			title: l('Cuentas con enteros', 'Integer math'),
			captions: [
				say('Dividir dos enteros descarta los decimales: `7 / 2` da 3.', 'Dividing two integers drops the decimals: `7 / 2` gives 3.'),
				say('Con un operando decimal, `7 / 2.0`, obtienes 3.5.', 'With one decimal operand, `7 / 2.0`, you get 3.5.'),
			],
			cues: (at) => [
				shot(0, 'shot-math', 1400),
				enter(200, 'hl', 'q1', 'int'),
				move(0, 'fx', 'fx-int', 300),
				enter(400, 'fx'),
				line(500, 1),
				pulse(1400, 'int'),
				enter(2000, 'cut'),
				enter(at(1), 'q2', 'real'),
				move(at(1) + 300, 'fx', 'fx-real', 600),
				pulse(at(1) + 900, 'real'),
				type(at(1) + 1300, 'n-h', 300),
				type(at(1) + 1700, 'n-1', 500),
			],
		}),
		step({
			id: 'round',
			chapter: 'math',
			title: l('Una columna nueva', 'A new column'),
			captions: [
				say('`precio * 1.21` calcula el impuesto en cada fila y `ROUND` redondea a 0 cifras.', '`price * 1.21` computes the tax on every row and `ROUND` rounds to 0 digits.'),
				say('Es una columna calculada solo en el resultado: la tabla no cambia.', 'It is a column computed only in the result: the table does not change.'),
			],
			cues: (at) => [
				exit(0, 'q1', 'q2', 'int', 'real', 'cut', 'n-h', 'n-1', 'ed', 'file'),
				enter(200, 'ed-2', 'file-2'),
				shot(0, 'shot-machine', 1400),
				tax.show(300),
				line(300, 1),
				tax.run(1200),
				rows4(at(1), 't'),
				enter(at(1) + 1400, 'each'),
				line(at(1) + 2000, 2),
				pulse(at(1) + 3000, 'ti'),
				line(at(1) + 3400, 3),
			],
		}),
		step({
			id: 'text',
			chapter: 'text',
			title: l('Texto a medida', 'Text to measure'),
			captions: [
				say('`UPPER` pasa a mayúsculas, y con `||` se unen textos en una sola ficha.', '`UPPER` turns text into capitals, and `||` joins texts into one card.'),
				say('`LENGTH` cuenta caracteres y `SUBSTR` toma 3 desde la posición 1.', '`LENGTH` counts characters and `SUBSTR` takes 3 from position 1.'),
			],
			cues: (at) => [
				tax.clear(0),
				exit(0, 'each', 't0', 't1', 't2', 't3', 'ed-2', 'file-2'),
				enter(200, 'ed-3', 'file-3'),
				card.show(300),
				line(300, 1),
				card.run(900, 800),
				line(at(1), 2),
				rows4(at(1), 'u'),
				line(at(1) + 1700, 3),
				enter(at(1) + 2100, 'ascii'),
				pulse(at(1) + 3500, 'uo'),
			],
		}),
		step({
			id: 'null',
			chapter: 'null',
			title: l('El NULL contagia', 'NULL spreads'),
			captions: [
				say('Cualquier operación con `NULL` da `NULL`: Ficciones y Bestiario quedan sin precio.', 'Any operation with `NULL` gives `NULL`: Ficciones and Bestiary end up with no price.'),
				say('El descuento 0 de Pedro Páramo es un valor: no es lo mismo que desconocido.', 'Pedro Páramo\'s discount of 0 is a value: it is not the same as unknown.'),
			],
			cues: (at) => [
				card.clear(0),
				exit(0, 'ascii', 'u0', 'u1', 'u2', 'u3', 'ed-3', 'file-3'),
				enter(200, 'ed-4', 'file-4'),
				without.show(300),
				line(300, 2),
				without.run(1100),
				enter(at(1) - 1200, 'poison'),
				enter(at(1), 'ni-on2'),
				pulse(at(1) + 1400, 'no-r2'),
				pulse(at(1) + 2800, 'no-r1'),
				exit(at(1) + 3600, 'ni-on2'),
			],
		}),
		step({
			id: 'coalesce',
			chapter: 'null',
			title: l('Un valor de repuesto', 'A spare value'),
			captions: [
				say('`COALESCE` devuelve el primer valor que no sea `NULL`: aquí, el descuento o 0.', '`COALESCE` returns the first value that is not `NULL`: here, the discount or 0.'),
				say('Ahora las cuatro filas tienen precio final, incluso las de descuento desconocido.', 'Now all four rows have a final price, even those with an unknown discount.'),
			],
			cues: (at) => [
				without.clear(0),
				exit(0, 'poison', 'ed-4', 'file-4'),
				enter(200, 'ed-5', 'file-5'),
				withIt.show(300),
				line(300, 3),
				enter(900, 'first'),
				withIt.run(1200),
				rows4(at(1), 'k'),
				pulse(at(1) + 2000, 'ko-r1'),
				pulse(at(1) + 2400, 'ko-r3'),
			],
		}),
		step({
			id: 'case',
			chapter: 'case',
			title: l('Decidir con CASE', 'Deciding with CASE'),
			captions: [
				say('`CASE` revisa las ramas en orden y devuelve la primera que se cumple.', '`CASE` checks the branches in order and returns the first one that holds.'),
				say('Ficciones tiene 0: agotado. Bestiario tiene 2: pocas unidades. El resto, disponible.', 'Ficciones has 0: sold out. Bestiary has 2: few left. The rest are available.'),
			],
			cues: (at) => [
				withIt.clear(0),
				exit(0, 'first', 'k0', 'k1', 'k2', 'k3', 'ed-5', 'file-5'),
				enter(200, 'ed-6', 'file-6'),
				state.show(300),
				line(300, 2),
				line(1500, 3),
				line(2300, 4),
				line(3100, 5),
				state.run(1600),
				enter(at(1), 'order'),
				line(at(1) + 300, 3),
				pulse(at(1) + 400, 'co-r1'),
				line(at(1) + 1400, 4),
				pulse(at(1) + 1500, 'co-r3'),
				line(at(1) + 2500, 5),
				pulse(at(1) + 2600, 'co-r0'),
				rows4(at(1) + 2700, 'c'),
			],
		}),
		step({
			id: 'dates',
			chapter: 'date',
			title: l('Las fechas son texto', 'Dates are text'),
			captions: [
				say('En SQLite las fechas son texto `AAAA-MM-DD`: `strftime` saca el año y `date` suma días.', 'In SQLite dates are `YYYY-MM-DD` text: `strftime` gets the year and `date` adds days.'),
				say('`julianday` convierte una fecha en un número de días: restando dos, sale la distancia.', '`julianday` turns a date into a number of days: subtract two to get the distance.'),
			],
			cues: (at) => [
				state.clear(0),
				exit(0, 'order', 'c0', 'c1', 'c2', 'c3', 'ed-6', 'file-6'),
				enter(200, 'ed-7', 'file-7'),
				review.show(300),
				line(300, 2),
				review.run(900, 700),
				line(3300, 3),
				pulse(3500, 'do'),
				review.clear(at(1)),
				exit(at(1), 'ed-7', 'file-7'),
				enter(at(1) + 200, 'ed-8', 'file-8'),
				days.show(at(1) + 300),
				line(at(1) + 300, 4),
				enter(at(1) + 700, 'julian'),
				days.run(at(1) + 900, 700),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Calcular, no cambiar', 'Compute, do not change'),
			captions: [
				say('Las expresiones crean columnas sin tocar los datos guardados: la tabla sigue igual.', 'Expressions create columns without touching stored data: the table stays as it was.'),
				say('También sirven en `WHERE`, por ejemplo para filtrar por el largo del título.', 'They work in `WHERE` too, for instance to filter by the title length.'),
			],
			cues: (at) => [
				pulse(200, 'ji'),
				exit(600, 'julian', 'fx', 'hl'),
				pulse(1400, 'jo'),
				pulse(2600, 'jop'),
				pulse(3800, 'ji'),
				pulse(at(1) + 200, 'jop'),
				pulse(at(1) + 1400, 'jo'),
				pulse(at(1) + 2600, 'ji'),
			],
		}),
	],
};
