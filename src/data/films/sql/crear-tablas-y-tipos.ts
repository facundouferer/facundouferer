import { enter, exit, l, line, move, pulse, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film, SceneItem } from '../types';

// Story: every value has to get past the definition of the table before it becomes a
// row. The gate is the rule: it converts, lets through, fills in or rejects.

type Label = string | { es: string; en: string };

/** A value about to enter: it appears at the top and travels to the gate and the table. */
const value = (id: string, text: Label, tone: 'flow' | 'violet' | 'magenta' = 'flow'): SceneItem => ({ kind: 'chip', id, x: 640, y: 74, travels: true, lines: [text], mono: true, tone });

const gate = (id: string, top: Label, front: Label): SceneItem => ({ kind: 'box', id, x: 640, y: 176, w: 80, d: 30, h: 16, tone: 'violet', top, front });

/** The value shows up, reaches the gate, goes down to its row and becomes part of the table. */
const pass = (at: number, chip: string, door: string, row: string, to = row): Cues[] => [
	enter(at, chip),
	move(at + 500, chip, `a-${door}`, 700),
	pulse(at + 1200, door),
	move(at + 1600, chip, `in-${to}`, 700),
	exit(at + 2350, chip),
	enter(at + 2400, row),
];

export const film: Film = {
	slug: 'crear-tablas-y-tipos-sql',
	course: 'sql',
	lesson: 'crear-tablas-y-tipos',
	title: l('La puerta de la tabla: tipos y restricciones', 'The gate of a table: types and constraints'),
	description: l(
		'Un corto donde cada valor debe cruzar la definición de la tabla: la afinidad lo convierte o lo deja pasar, `STRICT` exige el tipo y las restricciones completan o rechazan.',
		'A short film where every value has to cross the table definition: affinity converts it or lets it in, `STRICT` demands the type and constraints fill in or reject.',
	),
	language: 'sql',
	programs: [
		{
			file: l('prueba.sql', 'test.sql'),
			source: l(
				`CREATE TABLE prueba (
    cantidad INTEGER
);
INSERT INTO prueba (cantidad) VALUES (10);
INSERT INTO prueba (cantidad) VALUES ('25');
INSERT INTO prueba (cantidad) VALUES ('muchas');
SELECT * FROM prueba;`,
				`CREATE TABLE test (
    quantity INTEGER
);
INSERT INTO test (quantity) VALUES (10);
INSERT INTO test (quantity) VALUES ('25');
INSERT INTO test (quantity) VALUES ('many');
SELECT * FROM test;`,
			),
		},
		{
			file: l('estricta.sql', 'strict.sql'),
			source: l(
				`CREATE TABLE prueba_estricta (
    cantidad INTEGER
) STRICT;
INSERT INTO prueba_estricta (cantidad) VALUES ('25');
SELECT * FROM prueba_estricta;`,
				`CREATE TABLE strict_test (
    quantity INTEGER
) STRICT;
INSERT INTO strict_test (quantity) VALUES ('25');
SELECT * FROM strict_test;`,
			),
		},
		{
			file: l('rechazo.sql', 'rejected.sql'),
			source: l(
				`INSERT INTO prueba_estricta (cantidad) VALUES ('muchas');`,
				`INSERT INTO strict_test (quantity) VALUES ('many');`,
			),
		},
		{
			file: l('clientes.sql', 'customers.sql'),
			source: l(
				`CREATE TABLE clientes (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    correo TEXT UNIQUE
);`,
				`CREATE TABLE customers (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL,
    email TEXT UNIQUE
);`,
			),
		},
		{
			file: l('bruno.sql', 'bruno.sql'),
			source: l(
				`INSERT INTO clientes (nombre) VALUES ('Bruno Díaz');
SELECT * FROM clientes;`,
				`INSERT INTO customers (name) VALUES ('Bruno Díaz');
SELECT * FROM customers;`,
			),
		},
		{
			file: l('ofertas.sql', 'offers.sql'),
			source: l(
				`CREATE TABLE ofertas (
    libro     TEXT NOT NULL,
    descuento INTEGER NOT NULL DEFAULT 10
        CHECK (descuento >= 0)
        CHECK (descuento <= 100)
);
INSERT INTO ofertas (libro) VALUES ('Rayuela');
SELECT * FROM ofertas;`,
				`CREATE TABLE offers (
    book     TEXT NOT NULL,
    discount INTEGER NOT NULL DEFAULT 10
        CHECK (discount >= 0)
        CHECK (discount <= 100)
);
INSERT INTO offers (book) VALUES ('Hopscotch');
SELECT * FROM offers;`,
			),
		},
		{
			file: l('precio.sql', 'price.sql'),
			source: l(
				`INSERT INTO libros (titulo, precio) VALUES ('Sin precio', -100);`,
				`INSERT INTO books (title, price) VALUES ('No price', -100);`,
			),
		},
		{
			file: l('borrar.sql', 'drop.sql'),
			source: l(
				`DROP TABLE IF EXISTS prueba;
DROP TABLE IF EXISTS prueba_estricta;`,
				`DROP TABLE IF EXISTS test;
DROP TABLE IF EXISTS strict_test;`,
			),
		},
	],
	console: [
		{ id: 'a-h', row: 0, text: l('cantidad', 'quantity'), look: 'cmd' },
		{ id: 'a-1', row: 1, text: '      10' },
		{ id: 'a-2', row: 2, text: '      25' },
		{ id: 'a-3', row: 3, text: l('muchas', 'many') },
		{ id: 'b-h', row: 0, text: l('cantidad', 'quantity'), look: 'cmd' },
		{ id: 'b-1', row: 1, text: '      25' },
		{ id: 'err-1', row: 0, text: 'Error: cannot store TEXT value in INTEGER column', look: 'err' },
		{ id: 'err-2', row: 1, text: l('prueba_estricta.cantidad', 'strict_test.quantity'), look: 'err' },
		{ id: 'c-h', row: 0, text: l('id    nombre        correo', 'id     name          email'), look: 'cmd' },
		{ id: 'c-1', row: 1, text: ' 1  Ana Ruiz    ana@example.com' },
		{ id: 'c-2', row: 2, text: ' 2  Bruno Díaz  NULL' },
		{ id: 'o-h', row: 0, text: l(' libro   descuento', '  book     discount'), look: 'cmd' },
		{ id: 'o-1', row: 1, text: l('Rayuela         10', 'Hopscotch        10') },
		{ id: 'chk', row: 0, text: l('Error: CHECK constraint failed: precio > 0', 'Error: CHECK constraint failed: price > 0'), look: 'err' },
	],
	scene: [
		{ kind: 'track', id: 'chute', points: [[640, 94], [640, 142]], look: 'dashed', tone: 'flow' },
		{ kind: 'track', id: 'side', points: [[726, 166], [762, 134]], look: 'wire', tone: 'magenta', arrow: true },

		gate('int', 'INTEGER', l('afinidad', 'affinity')),
		gate('strict', 'STRICT', l('exige el tipo', 'demands the type')),
		gate('rules', 'PRIMARY KEY', 'NOT NULL · UNIQUE'),
		gate('def', 'DEFAULT 10', l('CHECK 0 a 100', 'CHECK 0 to 100')),
		gate('check', l('precio > 0', 'price > 0'), 'CHECK'),
		gate('drop', 'DROP TABLE', 'IF EXISTS'),

		{ kind: 'table', id: 'ta', x: 560, y: 278, name: l('prueba', 'test'), cols: [160], header: [l('cantidad', 'quantity')], rows: [['10'], ['25'], [l('muchas', 'many')]], marks: [{ id: 'text', row: 2, tone: 'magenta' }] },
		{ kind: 'table', id: 'tb', x: 560, y: 278, name: l('prueba_estricta', 'strict_test'), cols: [160], header: [l('cantidad', 'quantity')], rows: [['25']] },
		{ kind: 'table', id: 'tc', x: 478, y: 278, name: l('clientes', 'customers'), cols: [48, 126, 150], header: ['id', l('nombre', 'name'), l('correo', 'email')], rows: [['1', 'Ana Ruiz', 'ana@example.com'], ['2', 'Bruno Díaz', 'NULL']], marks: [{ id: 'id', row: 1, col: 0, tone: 'violet' }, { id: 'mail', row: 1, col: 2, tone: 'magenta' }] },
		{ kind: 'table', id: 'to', x: 520, y: 278, name: l('ofertas', 'offers'), cols: [120, 120], header: [l('libro', 'book'), l('descuento', 'discount')], rows: [[l('Rayuela', 'Hopscotch'), '10']], marks: [{ id: 'def', row: 0, col: 1, tone: 'violet' }] },
		{ kind: 'table', id: 'tl', x: 508, y: 278, name: l('libros', 'books'), cols: [48, 126, 90], header: ['id', l('titulo', 'title'), l('precio', 'price')], rows: [['1', l('Rayuela', 'Hopscotch'), '15000'], ['2', 'Ficciones', '11000']] },
		{ kind: 'table', id: 'd1', x: 450, y: 290, name: l('prueba', 'test'), cols: [150], header: [l('cantidad', 'quantity')], rows: [['10'], ['25'], [l('muchas', 'many')]] },
		{ kind: 'table', id: 'd2', x: 680, y: 290, name: l('prueba_estricta', 'strict_test'), cols: [150], header: [l('cantidad', 'quantity')], rows: [['25']] },

		value('v10', '10'),
		value('v25', "'25'"),
		value('n25', '25', 'violet'),
		value('vm', l("'muchas'", "'many'")),
		value('s25', "'25'"),
		value('sn', '25', 'violet'),
		value('smany', l("'muchas'", "'many'")),
		value('sbad', l("'muchas'", "'many'"), 'magenta'),
		value('bruno', l("nombre: 'Bruno Díaz'", "name: 'Bruno Díaz'")),
		value('offer', l("libro: 'Rayuela'", "book: 'Hopscotch'")),
		value('price', l("'Sin precio', -100", "'No price', -100")),
		value('pbad', l("'Sin precio', -100", "'No price', -100"), 'magenta'),

		{ kind: 'chip', id: 'kept', x: 640, y: 440, lines: [l('sigue siendo texto', 'it stays as text')], tone: 'magenta' },
		{ kind: 'chip', id: 'none', x: 640, y: 402, lines: [l('la fila no se guarda', 'the row is not stored')], tone: 'magenta' },
		{ kind: 'chip', id: 'auto', x: 640, y: 402, lines: [l('id se numeró solo', 'id numbered itself')], tone: 'violet' },
		{ kind: 'chip', id: 'nulls', x: 640, y: 440, lines: [l('UNIQUE permite varios NULL', 'UNIQUE allows several NULLs')], tone: 'flow' },
		{ kind: 'chip', id: 'filled', x: 640, y: 372, lines: [l('lo puso DEFAULT', 'DEFAULT put it there')], tone: 'violet' },
		...[450, 680].map((x, i) => ({ kind: 'shape' as const, id: `hole${i}`, x, y: 290, d: 'M0 0 h150 v104 h-150 Z', tone: 'ghost' as const, dashed: true })),
		{ kind: 'chip', id: 'gone', x: 640, y: 420, lines: [l('tabla y datos: eliminados', 'table and data: removed')], tone: 'magenta' },
		{ kind: 'chip', id: 'noask', x: 640, y: 456, lines: [l('no pide confirmación', 'it asks for no confirmation')], tone: 'flow' },
	],
	anchors: [
		...['ta-r0', 'ta-r1', 'ta-r2'].map((row, i) => ({ id: `in-${row}`, x: 640, y: 317 + i * 26 })),
		{ id: 'in-tb-r0', x: 640, y: 317 },
		{ id: 'in-tc-r1', x: 640, y: 343 },
		{ id: 'in-to-r0', x: 640, y: 317 },
		{ id: 'reject', x: 790, y: 110 },
	],
	shots: [
		{ id: 'shot-gate', x: 650, y: 232, zoom: 1.36 },
		{ id: 'shot-table', x: 640, y: 262, zoom: 1.55 },
		{ id: 'shot-wide', x: 652, y: 250, zoom: 1.36 },
	],
	start: 'int',
	answers: [
		{ question: '¿Qué hace la afinidad de tipos en SQLite?', es: 'intenta convertir el valor', en: 'tries to convert the value' },
		{ question: '¿Qué cambia con STRICT?', es: 'exige el tipo', en: 'demands the type' },
		{ question: '¿Qué hace INTEGER PRIMARY KEY?', es: 'numera sola', en: 'numbers itself' },
		{ question: '¿Cuándo se usa DEFAULT?', es: 'cuando no indicas un valor', en: 'when you give no value' },
		{ question: '¿Qué pasa si falla CHECK?', es: 'la fila no se guarda', en: 'the row is not stored' },
		{ question: '¿Qué elimina DROP TABLE?', es: 'la tabla y todos sus datos', en: 'the table and all its data' },
	],
	chapters: [
		{ id: 'affinity', label: l('Afinidad', 'Affinity') },
		{ id: 'strict', label: l('STRICT', 'STRICT') },
		{ id: 'keys', label: l('Claves', 'Keys') },
		{ id: 'default', label: l('DEFAULT', 'DEFAULT') },
		{ id: 'check', label: l('CHECK', 'CHECK') },
		{ id: 'drop', label: l('Borrar', 'Drop') },
	],
	steps: [
		step({
			id: 'affinity',
			chapter: 'affinity',
			title: l('Una preferencia', 'A preference'),
			captions: [
				say('En SQLite el tipo declarado es, por defecto, una preferencia llamada afinidad.', 'In SQLite the declared type is, by default, a preference called affinity.'),
				say('Con `10` no hay dudas; con el texto `\'25\'` intenta convertir el valor: se guarda 25.', 'With `10` there is no doubt; with the text `\'25\'` it tries to convert the value: 25 is stored.'),
			],
			cues: (at) => [
				shot(0, 'shot-gate', 1400),
				enter(200, 'chute', 'int', 'hl', 'ta', 'fx'),
				line(600, 1),
				move(600, 'fx', 'a-int', 500),
				line(2000, 4),
				pass(2200, 'v10', 'int', 'ta-r0'),
				line(at(1), 5),
				enter(at(1) + 200, 'v25'),
				move(at(1) + 700, 'v25', 'a-int', 700),
				pulse(at(1) + 1400, 'int'),
				swap(at(1) + 2000, 'v25', 'n25'),
				move(at(1) + 2050, 'n25', 'a-int', 10),
				move(at(1) + 2700, 'n25', 'in-ta-r1', 700),
				exit(at(1) + 3450, 'n25'),
				enter(at(1) + 3500, 'ta-r1'),
			],
		}),
		step({
			id: 'kept-text',
			chapter: 'affinity',
			title: l('Y si no puede', 'And when it cannot'),
			captions: [
				say('`\'muchas\'` no se puede convertir, así que SQLite lo guarda igual, como texto.', '`\'many\'` cannot be converted, so SQLite stores it anyway, as text.'),
				say('La columna decía entero y ahora tiene texto. PostgreSQL habría rechazado esa fila.', 'The column said integer and now holds text. PostgreSQL would have rejected that row.'),
			],
			cues: (at) => [
				line(100, 6),
				pass(400, 'vm', 'int', 'ta-r2'),
				enter(3300, 'ta-text'),
				enter(3600, 'kept'),
				line(at(1), 7),
				shot(at(1), 'shot-table', 1200),
				type(at(1) + 300, 'a-h', 300),
				type(at(1) + 700, 'a-1', 300),
				type(at(1) + 1100, 'a-2', 300),
				type(at(1) + 1500, 'a-3', 300),
				pulse(at(1) + 2600, 'kept'),
				pulse(at(1) + 3800, 'ta-text'),
			],
		}),
		step({
			id: 'strict',
			chapter: 'strict',
			title: l('El tipo obligatorio', 'The type is required'),
			captions: [
				say('Con `STRICT` la tabla exige el tipo. `\'25\'` entra: se convierte sin perder nada.', 'With `STRICT` the table demands the type. `\'25\'` gets in: it converts with no loss.'),
				say('`\'muchas\'` no es un entero: hay un error y la fila no se guarda.', '`\'many\'` is not an integer: there is an error and the row is not stored.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'ta', 'ta-r0', 'ta-r1', 'ta-r2', 'ta-text', 'kept', 'int', 'a-h', 'a-1', 'a-2', 'a-3'),
				enter(200, 'ed-2', 'file-2', 'strict', 'tb'),
				shot(0, 'shot-gate', 1200),
				line(200, 3),
				move(200, 'fx', 'a-strict', 300),
				line(1100, 4),
				enter(1100, 's25'),
				move(1500, 's25', 'a-strict', 600),
				pulse(2100, 'strict'),
				swap(2500, 's25', 'sn'),
				move(2550, 'sn', 'a-strict', 10),
				move(3000, 'sn', 'in-tb-r0', 600),
				exit(3650, 'sn'),
				enter(3700, 'tb-r0'),
				line(4200, 5),
				type(4400, 'b-h', 300),
				type(4700, 'b-1', 300),
				exit(at(1) - 100, 'b-h', 'b-1', 'ed-2', 'file-2'),
				enter(at(1), 'ed-3', 'file-3'),
				line(at(1), 1),
				enter(at(1) + 300, 'smany'),
				move(at(1) + 700, 'smany', 'a-strict', 700),
				pulse(at(1) + 1400, 'strict'),
				swap(at(1) + 1700, 'smany', 'sbad'),
				move(at(1) + 1750, 'sbad', 'a-strict', 10),
				enter(at(1) + 2200, 'side'),
				move(at(1) + 2300, 'sbad', 'reject', 700),
				type(at(1) + 3000, 'err-1', 500),
				type(at(1) + 3600, 'err-2', 300),
				enter(at(1) + 3600, 'none'),
			],
		}),
		step({
			id: 'keys',
			chapter: 'keys',
			title: l('Reglas por columna', 'Rules per column'),
			captions: [
				say('Las restricciones son reglas que el SGBD comprueba en cada cambio.', 'Constraints are rules the DBMS checks on every change.'),
				say('`PRIMARY KEY` identifica cada fila, `NOT NULL` obliga el dato y `UNIQUE` no repite.', '`PRIMARY KEY` identifies each row, `NOT NULL` requires the value and `UNIQUE` forbids repeats.'),
			],
			cues: (at) => [
				exit(0, 'ed-3', 'file-3', 'tb', 'tb-r0', 'strict', 'sbad', 'side', 'none', 'err-1', 'err-2'),
				enter(200, 'ed-4', 'file-4', 'rules', 'tc'),
				shot(0, 'shot-wide', 1200),
				line(200, 1),
				move(200, 'fx', 'a-rules', 300),
				enter(900, 'tc-r0'),
				line(1900, 2),
				pulse(2000, 'rules'),
				line(at(1), 2),
				line(at(1) + 2000, 3),
				pulse(at(1) + 2100, 'tc'),
				line(at(1) + 4000, 4),
				pulse(at(1) + 4100, 'rules'),
			],
		}),
		step({
			id: 'auto-id',
			chapter: 'keys',
			title: l('Lo que no escribiste', 'What you did not write'),
			captions: [
				say('Solo das el nombre de Bruno: la columna `INTEGER PRIMARY KEY` se numera sola con 2.', 'You give only Bruno\'s name: the `INTEGER PRIMARY KEY` column numbers itself with 2.'),
				say('El correo queda `NULL`. `UNIQUE` permite varios, porque lo desconocido no es igual.', 'The email stays `NULL`. `UNIQUE` allows several, because unknown values are not equal.'),
			],
			cues: (at) => [
				exit(0, 'ed-4', 'file-4'),
				enter(200, 'ed-5', 'file-5'),
				line(200, 1),
				pass(500, 'bruno', 'rules', 'tc-r1'),
				enter(3200, 'tc-id', 'auto'),
				line(at(1), 2),
				type(at(1) + 200, 'c-h', 300),
				type(at(1) + 500, 'c-1', 300),
				type(at(1) + 800, 'c-2', 300),
				enter(at(1) + 1400, 'tc-mail'),
				enter(at(1) + 2000, 'nulls'),
				pulse(at(1) + 3600, 'tc-mail'),
			],
		}),
		step({
			id: 'default',
			chapter: 'default',
			title: l('El valor por defecto', 'The default value'),
			captions: [
				say('`DEFAULT` se usa cuando no indicas un valor: aquí solo llega el libro.', '`DEFAULT` is used when you give no value: here only the book arrives.'),
				say('El descuento entra como 10, y los dos `CHECK` confirman que está entre 0 y 100.', 'The discount goes in as 10, and both `CHECK`s confirm it is between 0 and 100.'),
			],
			cues: (at) => [
				exit(0, 'ed-5', 'file-5', 'tc', 'tc-r0', 'tc-r1', 'tc-id', 'tc-mail', 'rules', 'auto', 'nulls', 'c-h', 'c-1', 'c-2'),
				enter(200, 'ed-6', 'file-6', 'def', 'to'),
				shot(0, 'shot-gate', 1200),
				line(200, 3),
				move(200, 'fx', 'a-def', 300),
				line(1700, 7),
				pass(1900, 'offer', 'def', 'to-r0'),
				enter(4600, 'to-def', 'filled'),
				line(at(1), 4),
				pulse(at(1), 'def'),
				line(at(1) + 1500, 5),
				pulse(at(1) + 1600, 'to-def'),
				line(at(1) + 3000, 8),
				type(at(1) + 3100, 'o-h', 300),
				type(at(1) + 3500, 'o-1', 400),
			],
		}),
		step({
			id: 'check',
			chapter: 'check',
			title: l('Una condición', 'A condition'),
			captions: [
				say('En la tabla de libros, `CHECK (precio > 0)` es la condición que cada precio cumple.', 'In the books table, `CHECK (price > 0)` is the condition every price must meet.'),
				say('Con -100 no se cumple: la sentencia falla y la fila no se guarda.', 'With -100 it does not hold: the statement fails and the row is not stored.'),
			],
			cues: (at) => [
				exit(0, 'ed-6', 'file-6', 'to', 'to-r0', 'to-def', 'def', 'filled', 'o-h', 'o-1'),
				enter(200, 'ed-7', 'file-7', 'check', 'tl', 'tl-r0', 'tl-r1'),
				line(200, 1),
				move(200, 'fx', 'a-check', 300),
				enter(1200, 'price'),
				pulse(2500, 'tl'),
				move(at(1) - 500, 'price', 'a-check', 900),
				pulse(at(1) + 500, 'check'),
				swap(at(1) + 900, 'price', 'pbad'),
				move(at(1) + 950, 'pbad', 'a-check', 10),
				enter(at(1) + 1400, 'side'),
				move(at(1) + 1500, 'pbad', 'reject', 800),
				type(at(1) + 2300, 'chk', 700),
				enter(at(1) + 2900, 'none'),
				pulse(at(1) + 3600, 'tl'),
			],
		}),
		step({
			id: 'drop',
			chapter: 'drop',
			title: l('Borrar la tabla', 'Dropping a table'),
			captions: [
				say('`DROP TABLE` elimina la tabla y todos sus datos, sin pedir confirmación.', '`DROP TABLE` removes the table and all its data, without asking for confirmation.'),
				say('`IF EXISTS` evita el error cuando la tabla no existe.', '`IF EXISTS` avoids the error when the table does not exist.'),
			],
			cues: (at) => [
				exit(0, 'ed-7', 'file-7', 'tl', 'tl-r0', 'tl-r1', 'check', 'pbad', 'side', 'none', 'chk', 'chute'),
				shot(0, 'shot-gate', 1600),
				enter(300, 'ed-8', 'file-8', 'drop', 'd1', 'd1-r0', 'd1-r1', 'd1-r2', 'd2', 'd2-r0'),
				move(300, 'fx', 'a-drop', 300),
				line(1200, 1),
				pulse(1600, 'drop'),
				exit(2100, 'd1', 'd1-r0', 'd1-r1', 'd1-r2'),
				enter(2350, 'hole0'),
				line(2800, 2),
				exit(3400, 'd2', 'd2-r0'),
				enter(3650, 'hole1'),
				enter(3900, 'gone'),
				enter(4400, 'noask'),
				pulse(at(1) + 200, 'drop'),
				pulse(at(1) + 1400, 'gone'),
				exit(at(1) + 2400, 'fx', 'hl'),
			],
		}),
	],
};
