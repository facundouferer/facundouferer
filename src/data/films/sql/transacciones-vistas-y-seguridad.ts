import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film, Text } from '../types';

// Story: selling a book takes two changes. A frame around both tables is the transaction:
// what happens inside is pending until COMMIT, and ROLLBACK undoes it. The same shop then
// gets a view, a form that tries to inject SQL, and a role with the least privilege.

/** Puts excerpt `n` in the editor. */
const open = (at: number, n: number): Cues[] => {
	const id = (k: number) => (k === 1 ? '' : `-${k}`);
	return [exit(at, 'hl', `ed${id(n - 1)}`, `file${id(n - 1)}`), enter(at + 300, `ed${id(n)}`, `file${id(n)}`), enter(at + 700, 'hl')];
};

const HOP = l('Rayuela', 'Hopscotch');
const sum = (id: string, x: number, y: number, text: string, tone: 'flow' | 'violet' | 'magenta') => ({ kind: 'text' as const, id, x, y, text, look: 'mono' as const, tone, align: 'start' as const });
const table = (id: string, x: number, y: number, name: Text, cols: number[], header: Text[], data: Text[][], marks?: { id: string; row: number; tone: 'violet' | 'flow' | 'magenta' }[]) => ({
	kind: 'table' as const,
	id,
	x,
	y,
	name,
	cols,
	header,
	rows: data,
	marks,
	rowH: 28,
});

// Row centres of the shop tables, and the columns that change.
const ROW1 = 222;
const ROW2 = 250;
const PRICE = 474;
const STOCK = 534;
const SHOP = ['books', 'books-r0', 'books-r1', 'sales'];

export const film: Film = {
	slug: 'transacciones-vistas-y-seguridad-sql',
	course: 'sql',
	lesson: 'transacciones-vistas-y-seguridad',
	title: l('Todo o nada', 'All or nothing'),
	description: l(
		'Un corto sobre una venta que necesita dos cambios: COMMIT, ROLLBACK y SAVEPOINT, una vista, un intento de inyección SQL y el mínimo privilegio.',
		'A short film about a sale that needs two changes: COMMIT, ROLLBACK and SAVEPOINT, a view, an SQL injection attempt and least privilege.',
	),
	language: 'sql',
	programs: [
		{
			file: l('venta.sql', 'sale.sql'),
			source: l(
				`BEGIN;
INSERT INTO ventas (libro_id, cantidad) VALUES (1, 2);
UPDATE libros SET existencias = existencias - 2 WHERE id = 1;
COMMIT;`,
				`BEGIN;
INSERT INTO sales (book_id, quantity) VALUES (1, 2);
UPDATE books SET stock = stock - 2 WHERE id = 1;
COMMIT;`,
			),
		},
		{
			file: l('deshacer.sql', 'undo.sql'),
			source: l(
				`BEGIN;
DELETE FROM ventas;
UPDATE libros SET existencias = 0;
ROLLBACK;`,
				`BEGIN;
DELETE FROM sales;
UPDATE books SET stock = 0;
ROLLBACK;`,
			),
		},
		{
			file: l('sin-stock.sql', 'no-stock.sql'),
			source: l(
				`BEGIN;
INSERT INTO ventas (libro_id, cantidad) VALUES (2, 3);
UPDATE libros SET existencias = existencias - 3 WHERE id = 2;
ROLLBACK;`,
				`BEGIN;
INSERT INTO sales (book_id, quantity) VALUES (2, 3);
UPDATE books SET stock = stock - 3 WHERE id = 2;
ROLLBACK;`,
			),
		},
		{
			file: l('punto.sql', 'savepoint.sql'),
			source: l(
				`BEGIN;
UPDATE libros SET precio = 16000 WHERE id = 1;
SAVEPOINT antes_de_rebaja;
UPDATE libros SET precio = 1 WHERE id = 1;
ROLLBACK TO antes_de_rebaja;
COMMIT;`,
				`BEGIN;
UPDATE books SET price = 16000 WHERE id = 1;
SAVEPOINT before_discount;
UPDATE books SET price = 1 WHERE id = 1;
ROLLBACK TO before_discount;
COMMIT;`,
			),
		},
		{
			file: l('vista.sql', 'view.sql'),
			source: l(
				`CREATE VIEW resumen_ventas AS
SELECT l.titulo, COALESCE(SUM(v.cantidad), 0) AS vendidos,
       l.existencias
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id
GROUP BY l.id, l.titulo, l.existencias;

SELECT * FROM resumen_ventas ORDER BY titulo;`,
				`CREATE VIEW sales_summary AS
SELECT b.title, COALESCE(SUM(s.quantity), 0) AS sold,
       b.stock
FROM books AS b
LEFT JOIN sales AS s ON s.book_id = b.id
GROUP BY b.id, b.title, b.stock;

SELECT * FROM sales_summary ORDER BY title;`,
			),
		},
		{
			file: l('pegado.txt', 'glued.txt'),
			source: l(
				`# Si nombre es:  x' OR '1'='1
# queda:  SELECT * FROM usuarios WHERE nombre = 'x' OR '1'='1'`,
				`# If name is:  x' OR '1'='1
# you get:  SELECT * FROM users WHERE name = 'x' OR '1'='1'`,
			),
		},
		{
			file: l('parametros.txt', 'parameters.txt'),
			source: l(`ejecutar("SELECT * FROM usuarios WHERE nombre = ?", [nombre])`, `execute("SELECT * FROM users WHERE name = ?", [name])`),
		},
		{
			file: l('permisos.sql', 'grants.sql'),
			source: l(
				`CREATE ROLE tienda_web LOGIN;
GRANT SELECT ON resumen_ventas TO tienda_web;
GRANT INSERT ON ventas TO tienda_web;`,
				`CREATE ROLE web_shop LOGIN;
GRANT SELECT ON sales_summary TO web_shop;
GRANT INSERT ON sales TO web_shop;`,
			),
		},
	],
	console: [
		{ id: 'sold', row: 0, text: l('Rayuela  3', 'Hopscotch  3') },
		{ id: 'back-0', row: 0, text: '1' },
		{ id: 'back-1', row: 1, text: l('Rayuela    3', 'Hopscotch  3') },
		{ id: 'back-2', row: 2, text: 'Ficciones  1' },
		{ id: 'check', row: 0, look: 'err', text: l('CHECK constraint failed: existencias >= 0', 'CHECK constraint failed: stock >= 0') },
		{ id: 'price', row: 0, text: '16000' },
		{ id: 'view-1', row: 0, text: 'Ficciones  0  1' },
		{ id: 'view-2', row: 1, text: l('Rayuela    2  3', 'Hopscotch  2  3') },
		{ id: 'leak', row: 0, look: 'err', text: l('devuelve todos los usuarios', 'returns every user') },
		{ id: 'none', row: 0, text: l('(ninguna fila)', '(no rows)') },
	],
	scene: [
		{ kind: 'track', id: 'frame', points: [[330, 132], [858, 132], [858, 296], [330, 296], [330, 132]], look: 'wire', tone: 'violet' },
		table(
			'books',
			340,
			180,
			l('libros', 'books'),
			[34, 90, 60, 100],
			['id', l('titulo', 'title'), l('precio', 'price'), l('existencias', 'stock')],
			[
				['1', HOP, '', ''],
				['2', 'Ficciones', '11000', ''],
			],
			[{ id: 'hop', row: 0, tone: 'violet' }, { id: 'fic', row: 1, tone: 'magenta' }],
		),
		table(
			'sales',
			660,
			180,
			l('ventas', 'sales'),
			[32, 76, 76],
			['id', l('libro_id', 'book_id'), l('cantidad', 'quantity')],
			[
				['1', '1', '2'],
				['2', '2', '3'],
			],
			[{ id: 'new', row: 0, tone: 'violet' }, { id: 'bad', row: 1, tone: 'magenta' }],
		),
		sum('p15', PRICE, ROW1, '15000', 'flow'),
		sum('p16', PRICE, ROW1, '16000', 'violet'),
		sum('p1', PRICE, ROW1, '1', 'magenta'),
		sum('s5', STOCK, ROW1, '5', 'flow'),
		sum('s3', STOCK, ROW1, '3', 'violet'),
		sum('s0', STOCK, ROW1, '0', 'magenta'),
		sum('f1', STOCK, ROW2, '1', 'flow'),
		sum('f0', STOCK, ROW2, '0', 'magenta'),
		{ kind: 'chip', id: 'half', x: 594, y: 340, lines: [l('si falla aquí: venta sin descontar', 'fail here: sold but not deducted')], tone: 'magenta' },
		{ kind: 'chip', id: 'pending', x: 594, y: 340, lines: [l('pendiente: aún sin confirmar', 'pending: not committed yet')], tone: 'flow' },
		{ kind: 'chip', id: 'done', x: 594, y: 340, lines: [l('confirmado: las dos juntas', 'committed: both together')], tone: 'violet' },
		{ kind: 'chip', id: 'undone', x: 594, y: 340, lines: [l('descartado: como si nada', 'discarded: as if nothing happened')], tone: 'violet' },
		{ kind: 'chip', id: 'open', x: 594, y: 340, lines: [l('la transacción sigue abierta', 'the transaction is still open')], tone: 'magenta' },
		{ kind: 'chip', id: 'mark', x: 450, y: 340, lines: [l('punto: precio 16000', 'savepoint: price 16000')], tone: 'violet' },
		{ kind: 'chip', id: 'acid', x: 594, y: 390, lines: ['ACID'], tone: 'violet' },

		// The view
		{ kind: 'track', id: 'v1', points: [[482, 270], [482, 340], [540, 340], [540, 388]], look: 'wire', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'v2', points: [[751, 270], [751, 340], [660, 340], [660, 388]], look: 'wire', tone: 'violet', arrow: true },
		table(
			'view',
			462,
			420,
			l('vista resumen_ventas', 'view sales_summary'),
			[96, 74, 100],
			[l('titulo', 'title'), l('vendidos', 'sold'), l('existencias', 'stock')],
			[
				['Ficciones', '0', '1'],
				[HOP, '2', '3'],
			],
		),
		{ kind: 'chip', id: 'saved', x: 594, y: 550, lines: [l('consulta guardada: no copia datos', 'a saved query: copies no data')], tone: 'violet' },

		// Injection
		{ kind: 'chip', id: 'input', x: 470, y: 170, lines: [`x' OR '1'='1`], tone: 'magenta', travels: true },
		{ kind: 'box', id: 'query', x: 480, y: 330, w: 70, d: 34, tone: 'flow', top: 'SQL', name: l('consulta', 'query') },
		{ kind: 'track', id: 'read', points: [[536, 330], [636, 330]], look: 'wire', tone: 'flow', arrow: true },
		table(
			'users',
			646,
			260,
			l('usuarios', 'users'),
			[34, 100],
			['id', l('nombre', 'name')],
			[
				['1', 'ana'],
				['2', 'bruno'],
				['3', 'carla'],
			],
			[{ id: 'a', row: 0, tone: 'magenta' }, { id: 'b', row: 1, tone: 'magenta' }, { id: 'c', row: 2, tone: 'magenta' }],
		),
		{ kind: 'chip', id: 'true', x: 560, y: 470, lines: [l('la condición siempre es verdadera', 'the condition is always true')], tone: 'magenta' },
		{ kind: 'chip', id: 'apart', x: 560, y: 470, lines: [l('el valor viaja aparte: no es SQL', 'the value travels apart: not SQL')], tone: 'violet' },

		// Least privilege
		{ kind: 'box', id: 'role', x: 430, y: 360, w: 62, d: 30, tone: 'violet', top: l('rol', 'role'), name: l('tienda_web', 'web_shop') },
		{ kind: 'track', id: 'g1', points: [[484, 350], [560, 350], [560, 210], [646, 210]], look: 'wire', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'g2', points: [[484, 360], [646, 360]], look: 'wire', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'g3', points: [[484, 370], [560, 370], [560, 500], [646, 500]], look: 'wire', tone: 'magenta' },
		{ kind: 'box', id: 'ob-view', x: 720, y: 210, w: 66, d: 30, tone: 'flow', top: l('vista', 'view'), name: l('resumen_ventas', 'sales_summary') },
		{ kind: 'box', id: 'ob-sales', x: 720, y: 360, w: 66, d: 30, tone: 'flow', top: l('tabla', 'table'), name: l('ventas', 'sales') },
		{ kind: 'box', id: 'ob-books', x: 720, y: 500, w: 66, d: 30, tone: 'ghost', top: l('tabla', 'table'), name: l('libros', 'books') },
		{ kind: 'text', id: 't-select', x: 574, y: 196, text: 'SELECT', look: 'mono', tone: 'violet', align: 'start' },
		{ kind: 'text', id: 't-insert', x: 564, y: 346, text: 'INSERT', look: 'mono', tone: 'violet', align: 'start' },
		{ kind: 'chip', id: 'least', x: 500, y: 576, lines: [l('mínimo privilegio: libros, sin permiso', 'least privilege: no grant on books')], tone: 'magenta' },
	],
	shots: [
		{ id: 'shot-shop', x: 594, y: 280, zoom: 1.2 },
		{ id: 'shot-view', x: 594, y: 370, zoom: 1.14 },
		{ id: 'shot-form', x: 594, y: 320, zoom: 1.3 },
		{ id: 'shot-role', x: 582, y: 380, zoom: 1.22 },
	],
	start: 'books-r0',
	answers: [
		{ question: '¿Qué es una transacción?', es: 'todas o ninguna', en: 'all of them or none' },
		{ question: '¿Qué hacen COMMIT y ROLLBACK?', es: '`ROLLBACK` los descarta', en: '`ROLLBACK` discards them' },
		{ question: '¿Para qué sirve SAVEPOINT?', es: 'sin perder lo anterior', en: 'without losing earlier work' },
		{ question: '¿Qué es una vista?', es: 'una consulta guardada con nombre', en: 'a named, saved query' },
		{ question: '¿Cómo se evita la inyección?', es: 'consultas parametrizadas', en: 'parameterized queries' },
		{ question: '¿Qué es el mínimo privilegio?', es: 'solo lo necesario', en: 'only what it needs' },
	],
	chapters: [
		{ id: 'tx', label: l('Transacción', 'Transaction') },
		{ id: 'rollback', label: l('Revertir', 'Roll back') },
		{ id: 'savepoint', label: l('SAVEPOINT', 'SAVEPOINT') },
		{ id: 'view', label: l('Vistas', 'Views') },
		{ id: 'injection', label: l('Inyección', 'Injection') },
		{ id: 'grants', label: l('Permisos', 'Privileges') },
	],
	steps: [
		step({
			id: 'two',
			chapter: 'tx',
			title: l('Dos cambios, una venta', 'Two changes, one sale'),
			captions: [
				say('Vender un libro implica dos cambios: registrar la venta y restar existencias.', 'Selling a book takes two changes: record the sale and subtract stock.'),
				say('Si solo ocurre uno de los dos, los datos quedan mal.', 'If only one of the two happens, the data ends up wrong.'),
			],
			cues: (at) => [
				shot(0, 'shot-shop', 1400),
				enter(200, ...SHOP, 'p15', 's5', 'f1'),
				enter(900, 'hl', 'fx'),
				line(1000, 2),
				move(1400, 'fx', 'a-sales-r0', 600),
				enter(2100, 'sales-r0', 'sales-new'),
				enter(at(1) + 300, 'half'),
				pulse(at(1) + 900, 's5'),
				pulse(at(1) + 2000, 'sales-new'),
			],
		}),
		step({
			id: 'commit',
			chapter: 'tx',
			title: l('Todo o nada', 'All or nothing'),
			captions: [
				say('Una transacción empieza con `BEGIN` y aplica sus sentencias: todas o ninguna.', 'A transaction starts with `BEGIN` and applies its statements: all of them or none.'),
				say('`COMMIT` las confirma. ACID: atomicidad, consistencia, aislamiento y durabilidad.', '`COMMIT` confirms them. ACID: atomicity, consistency, isolation and durability.'),
			],
			cues: (at) => [
				exit(0, 'half', 'sales-r0', 'sales-new', 'fx'),
				line(300, 1),
				draw(600, 'frame', 900),
				line(1700, 2),
				enter(2000, 'sales-r0', 'sales-new'),
				line(2900, 3),
				exit(3100, 's5'),
				enter(3500, 's3', 'books-hop', 'pending'),
				line(at(1), 4),
				flow(at(1) + 200, 'frame'),
				exit(at(1) + 600, 'pending', 'sales-new', 'books-hop'),
				enter(at(1) + 1000, 'done'),
				type(at(1) + 1400, 'sold', 500),
				enter(at(1) + 2400, 'acid'),
				exit(at(1) + 2400, 'frame'),
			],
		}),
		step({
			id: 'rollback',
			chapter: 'rollback',
			title: l('Volver atrás', 'Going back'),
			captions: [
				say('Dentro de una transacción puedes borrar ventas y vaciar existencias: aún está pendiente.', 'Inside a transaction you can delete sales and empty stock: it is still pending.'),
				say('`COMMIT` confirma los cambios; `ROLLBACK` los descarta, como si nada hubiera pasado.', '`COMMIT` confirms changes; `ROLLBACK` discards them, as if nothing had happened.'),
			],
			cues: (at) => [
				exit(0, 'done', 'acid', 'sold'),
				open(0, 2),
				line(900, 1),
				enter(1100, 'frame'),
				line(1700, 2),
				exit(2000, 'sales-r0'),
				line(2900, 3),
				exit(3100, 's3', 'f1'),
				enter(3500, 's0', 'f0', 'pending'),
				line(at(1), 4),
				flow(at(1) + 200, 'frame'),
				exit(at(1) + 500, 's0', 'f0', 'pending'),
				enter(at(1) + 900, 'sales-r0', 's3', 'f1', 'undone'),
				exit(at(1) + 1500, 'frame'),
				type(at(1) + 1500, 'back-0', 200),
				type(at(1) + 1900, 'back-1', 400),
				type(at(1) + 2400, 'back-2', 400),
			],
		}),
		step({
			id: 'failure',
			chapter: 'rollback',
			title: l('Una sentencia falla', 'A statement fails'),
			captions: [
				say('Vender 3 ejemplares de `Ficciones` rompe la restricción: solo hay 1.', 'Selling 3 copies of `Ficciones` breaks the constraint: there is only 1.'),
				say('SQLite deshace solo esa sentencia y la transacción sigue abierta: ejecuta `ROLLBACK`.', 'SQLite undoes only that statement and the transaction stays open: run `ROLLBACK`.'),
			],
			cues: (at) => [
				exit(0, 'undone', 'back-0', 'back-1', 'back-2'),
				open(0, 3),
				line(900, 1),
				enter(1100, 'frame'),
				line(1600, 2),
				enter(1900, 'sales-r1', 'sales-bad'),
				line(3000, 3),
				enter(3400, 'books-fic'),
				type(3600, 'check', 700),
				enter(at(1) + 400, 'open'),
				pulse(at(1) + 1300, 'sales-bad'),
				line(at(1) + 2600, 4),
				exit(at(1) + 3000, 'sales-r1', 'sales-bad', 'books-fic', 'open', 'check', 'frame'),
			],
		}),
		step({
			id: 'savepoint',
			chapter: 'savepoint',
			title: l('Un punto intermedio', 'A point in between'),
			captions: [
				say('`SAVEPOINT` marca un punto intermedio dentro de la transacción: aquí, precio 16000.', '`SAVEPOINT` marks a point inside the transaction: here, price 16000.'),
				say('Luego pones precio 1 y vuelves a ese punto con `ROLLBACK TO`, sin perder lo anterior.', 'Then you set price 1 and return to that point with `ROLLBACK TO`, without losing earlier work.'),
			],
			cues: (at) => [
				open(0, 4),
				line(900, 1),
				enter(1100, 'frame'),
				line(1600, 2),
				exit(1800, 'p15'),
				enter(2200, 'p16'),
				line(3100, 3),
				enter(3400, 'mark'),
				line(at(1), 4),
				exit(at(1) + 200, 'p16'),
				enter(at(1) + 600, 'p1'),
				line(at(1) + 1700, 5),
				exit(at(1) + 1900, 'p1'),
				enter(at(1) + 2300, 'p16'),
				pulse(at(1) + 2800, 'mark'),
				line(at(1) + 3300, 6),
				exit(at(1) + 3500, 'mark', 'frame'),
				type(at(1) + 3800, 'price', 300),
			],
		}),
		step({
			id: 'view',
			chapter: 'view',
			title: l('Una consulta con nombre', 'A query with a name'),
			captions: [
				say('Una vista es una consulta guardada con nombre; aquí, `resumen_ventas`.', 'A view is a named, saved query; here, `sales_summary`.'),
				say('No copia datos: se evalúa sobre las tablas cada vez que la usas.', 'It copies no data: it runs against the tables every time you use it.'),
			],
			cues: (at) => [
				exit(0, 'price'),
				open(0, 5),
				shot(100, 'shot-view', 1400),
				line(900, 1),
				draw(1200, 'v1', 700),
				line(1900, 5),
				draw(2100, 'v2', 700),
				line(2900, 6),
				enter(3200, 'view'),
				line(at(1), 8),
				enter(at(1) + 300, 'view-r0'),
				enter(at(1) + 800, 'view-r1'),
				type(at(1) + 900, 'view-1', 400),
				type(at(1) + 1400, 'view-2', 400),
				enter(at(1) + 2000, 'saved'),
				flow(at(1) + 2600, 'v1', 'v2'),
			],
		}),
		step({
			id: 'injection',
			chapter: 'injection',
			title: l('Texto que se vuelve SQL', 'Text that turns into SQL'),
			captions: [
				say('La inyección SQL aparece cuando un programa pega el texto del usuario en la sentencia.', 'SQL injection happens when a program pastes user text into the statement.'),
				say('Ese texto cambia la consulta: la condición siempre es verdadera y salen todos.', 'That text changes the query: the condition is always true and everyone comes out.'),
			],
			cues: (at) => [
				exit(0, ...SHOP, 'sales-r0', 'p16', 's3', 'f1', 'view', 'view-r0', 'view-r1', 'v1', 'v2', 'saved', 'view-1', 'view-2'),
				open(0, 6),
				shot(100, 'shot-form', 1400),
				enter(800, 'query', 'users', 'users-r0', 'users-r1', 'users-r2'),
				enter(1400, 'input'),
				line(1600, 1),
				move(3000, 'input', 'glued', 800),
				line(at(1), 2),
				draw(at(1) + 300, 'read', 500),
				enter(at(1) + 900, 'users-a'),
				enter(at(1) + 1300, 'users-b'),
				enter(at(1) + 1700, 'users-c'),
				type(at(1) + 1900, 'leak', 500),
				enter(at(1) + 2300, 'true'),
			],
		}),
		step({
			id: 'parameters',
			chapter: 'injection',
			title: l('El valor viaja aparte', 'The value travels apart'),
			captions: [
				say('La solución son las consultas parametrizadas: la sentencia lleva un marcador `?`.', 'The fix is parameterized queries: the statement carries a `?` placeholder.'),
				say('El valor viaja aparte y nunca se interpreta como SQL: se busca ese nombre literal.', 'The value travels apart and is never read as SQL: that literal name is searched.'),
			],
			cues: (at) => [
				exit(0, 'users-a', 'users-b', 'users-c', 'true', 'leak'),
				open(0, 7),
				move(400, 'input', 'apart', 900),
				line(1200, 1),
				pulse(2000, 'query'),
				move(at(1), 'input', 'value', 900),
				flow(at(1) + 900, 'read'),
				pulse(at(1) + 1500, 'users'),
				enter(at(1) + 1900, 'apart'),
				type(at(1) + 2200, 'none', 400),
			],
		}),
		step({
			id: 'grants',
			chapter: 'grants',
			title: l('Solo lo necesario', 'Only what is needed'),
			captions: [
				say('Mínimo privilegio: la cuenta de la aplicación debe poder hacer solo lo necesario.', 'Least privilege: the application account should be able to do only what it needs.'),
				say('En PostgreSQL das permisos con `GRANT`. SQLite no los tiene: usa los del archivo.', 'In PostgreSQL you give privileges with `GRANT`. SQLite has none: it relies on file ones.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'input', 'query', 'read', 'users', 'users-r0', 'users-r1', 'users-r2', 'apart', 'none'),
				open(0, 8),
				shot(900, 'shot-role', 1200),
				enter(900, 'role', 'ob-view', 'ob-sales', 'ob-books'),
				line(1500, 1),
				pulse(1700, 'role'),
				draw(3000, 'g3', 600),
				enter(3600, 'least'),
				line(at(1), 2),
				draw(at(1) + 200, 'g1', 700),
				enter(at(1) + 800, 't-select'),
				line(at(1) + 1400, 3),
				draw(at(1) + 1600, 'g2', 700),
				enter(at(1) + 2200, 't-insert'),
				flow(at(1) + 2900, 'g1', 'g2'),
			],
		}),
	],
	anchors: [
		{ id: 'glued', x: 470, y: 232 },
		{ id: 'apart', x: 490, y: 440 },
		{ id: 'value', x: 592, y: 420 },
	],
};
