import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film, Text } from '../types';

// Story: finding customer 42 among 5000 orders. First by reading every row, then through
// a sorted index that jumps to them; then what the order of its columns allows, what a
// function throws away, and what each index costs on every write.

const ROW = 28;
const rows = (id: string, count: number) => Array.from({ length: count }, (_, i) => `${id}-r${i}`);
const whole = (id: string, count: number, marks: string[] = []) => [id, ...rows(id, count), ...marks.map((m) => `${id}-${m}`)];
const marks = (tone: 'violet' | 'flow' | 'magenta', prefix: string, list: number[]) => list.map((row) => ({ id: `${prefix}${row}`, row, tone }));

/** Puts excerpt `n` in the editor. */
const open = (at: number, n: number): Cues[] => {
	const id = (k: number) => (k === 1 ? '' : `-${k}`);
	return [exit(at, 'hl', `ed${id(n - 1)}`, `file${id(n - 1)}`), enter(at + 300, `ed${id(n)}`, `file${id(n)}`), enter(at + 700, 'hl')];
};

const table = (id: string, x: number, y: number, name: Text, cols: number[], header: Text[], data: Text[][], m?: { id: string; row: number; tone: 'violet' | 'flow' | 'magenta' }[]) => ({
	kind: 'table' as const,
	id,
	x,
	y,
	name,
	cols,
	header,
	rows: data,
	marks: m,
	rowH: ROW,
});

const SCANNED = 11;
const SENT = l('enviado', 'shipped');

export const film: Film = {
	slug: 'indices-y-rendimiento-sql',
	course: 'sql',
	lesson: 'indices-y-rendimiento',
	title: l('Encontrar sin leerlo todo', 'Finding without reading it all'),
	description: l(
		'Un corto que busca un cliente entre 5000 pedidos: recorrido completo, índice, prefijo izquierdo, índice de cobertura, rangos de fechas y el costo de escribir.',
		'A short film that looks for one customer among 5000 orders: full scan, index, left prefix, covering index, date ranges and the cost of writing.',
	),
	language: 'sql',
	programs: [
		{
			file: l('plan.sql', 'plan.sql'),
			source: l('EXPLAIN QUERY PLAN\nSELECT * FROM pedidos WHERE cliente_id = 42;', 'EXPLAIN QUERY PLAN\nSELECT * FROM orders WHERE customer_id = 42;'),
		},
		{
			file: l('indice.sql', 'index.sql'),
			source: l(
				`CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);
EXPLAIN QUERY PLAN
SELECT * FROM pedidos WHERE cliente_id = 42;`,
				`CREATE INDEX idx_orders_customer ON orders (customer_id);
EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 42;`,
			),
		},
		{
			file: l('compuesto.sql', 'composite.sql'),
			source: l(
				`EXPLAIN QUERY PLAN
SELECT fecha FROM pedidos
WHERE cliente_id = 42 AND fecha >= '2025-06-01'
ORDER BY fecha;`,
				`EXPLAIN QUERY PLAN
SELECT order_date FROM orders
WHERE customer_id = 42 AND order_date >= '2025-06-01'
ORDER BY order_date;`,
			),
		},
		{
			file: l('parcial.sql', 'partial.sql'),
			source: l(
				`CREATE INDEX idx_pendientes
ON pedidos (fecha) WHERE estado = 'pendiente';
EXPLAIN QUERY PLAN
SELECT id, fecha FROM pedidos
WHERE estado = 'pendiente' ORDER BY fecha;`,
				`CREATE INDEX idx_pending
ON orders (order_date) WHERE status = 'pending';
EXPLAIN QUERY PLAN
SELECT id, order_date FROM orders
WHERE status = 'pending' ORDER BY order_date;`,
			),
		},
		{
			file: l('funcion.sql', 'function.sql'),
			source: l(`strftime('%Y-%m', fecha) = '2025-03'`, `strftime('%Y-%m', order_date) = '2025-03'`),
		},
		{
			file: l('rango.sql', 'range.sql'),
			source: l(
				`SELECT * FROM pedidos
WHERE fecha >= '2025-03-01' AND fecha < '2025-04-01';`,
				`SELECT * FROM orders
WHERE order_date >= '2025-03-01' AND order_date < '2025-04-01';`,
			),
		},
	],
	console: [
		{ id: 'plan', row: 0, text: 'QUERY PLAN' },
		{ id: 'scan', row: 1, look: 'err', text: l('`--SCAN pedidos', '`--SCAN orders') },
		{ id: 'search', row: 1, text: l('`--SEARCH pedidos USING INDEX', '`--SEARCH orders USING INDEX') },
		{ id: 'search-2', row: 2, text: l('   idx_pedidos_cliente (cliente_id=?)', '   idx_orders_customer (customer_id=?)') },
		{ id: 'cover', row: 1, text: l('`--SEARCH pedidos USING COVERING INDEX', '`--SEARCH orders USING COVERING INDEX') },
		{ id: 'cover-2', row: 2, text: l('   idx_pedidos_cliente_fecha (cliente_id=? AND fecha>?)', '   idx_orders_customer_date (customer_id=? AND order_date>?)') },
		{ id: 'partial', row: 1, text: l('`--SCAN pedidos USING COVERING INDEX idx_pendientes', '`--SCAN orders USING COVERING INDEX idx_pending') },
	],
	scene: [
		{ kind: 'track', id: 'jump-a', points: [[650, 334], [614, 334], [614, 284], [592, 284]], look: 'wire', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'jump-b', points: [[650, 362], [628, 362], [628, 368], [592, 368]], look: 'wire', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'jump-c', points: [[650, 390], [614, 390], [614, 424], [592, 424]], look: 'wire', tone: 'violet', arrow: true },
		table(
			'orders',
			340,
			160,
			l('pedidos (5000 filas)', 'orders (5000 rows)'),
			[62, 96, 90],
			['id', l('cliente_id', 'customer_id'), l('fecha', 'date')],
			[
				['1', '2', '01-02'],
				['2', '3', '01-03'],
				['…', '…', '…'],
				['41', '42', '02-11'],
				['42', '43', '02-12'],
				['…', '…', '…'],
				['541', '42', '06-26'],
				['…', '…', '…'],
				['1041', '42', '11-08'],
				['…', '…', '…'],
				['5000', '1', '09-13'],
			],
			[...marks('flow', 's', [0, 1, 3, 4, 6, 8, 10]), ...marks('violet', 'hit', [3, 6, 8])],
		),
		table(
			'idx',
			654,
			180,
			l('índice', 'index'),
			[96, 62],
			[l('cliente_id', 'customer_id'), 'id'],
			[
				['1', '500'],
				['2', '1'],
				['…', '…'],
				['41', '40'],
				['42', '41'],
				['42', '541'],
				['42', '1041'],
				['43', '42'],
			],
			marks('violet', 'k', [4, 5, 6]),
		),
		{ kind: 'chip', id: 'all', x: 470, y: 530, lines: [l('revisa las 5000 para hallar 10', 'checks all 5000 to find 10')], tone: 'magenta' },
		{ kind: 'chip', id: 'jump', x: 640, y: 530, lines: [l('ordenado: salta directo a las 10 filas', 'sorted: it jumps straight to the 10 rows')], tone: 'violet' },

		table(
			'comp',
			452,
			170,
			l('(cliente_id, fecha)', '(customer_id, order_date)'),
			[96, 110],
			[l('cliente_id', 'customer_id'), l('fecha', 'order_date')],
			[
				['41', '2025-06-25'],
				['41', '…'],
				['42', '2025-01-27'],
				['42', '2025-02-11'],
				['42', '2025-05-02'],
				['42', '2025-06-11'],
				['42', '2025-06-26'],
				['42', '2025-08-05'],
				['42', '…'],
				['43', '…'],
				['43', '2025-06-27'],
			],
			[...marks('violet', 'from', [5, 6, 7, 8]), ...marks('magenta', 'no', [0, 6, 10])],
		),
		{ kind: 'chip', id: 'cov', x: 552, y: 540, lines: [l('cobertura: no hace falta leer la tabla', 'covering: no need to read the table')], tone: 'violet' },
		{ kind: 'chip', id: 'prefix', x: 552, y: 584, lines: [l('solo por fecha: no sirve el prefijo', 'by date alone: no left prefix')], tone: 'magenta' },

		table(
			'pend',
			462,
			190,
			l('solo pendientes (250)', 'pending only (250)'),
			[110, 70],
			[l('fecha', 'order_date'), 'id'],
			[
				['2025-01-01', '1460'],
				['2025-01-01', '2920'],
				['2025-01-01', '4380'],
				['2025-01-06', '1100'],
				['2025-01-06', '2560'],
				['…', '…'],
			],
		),
		table(
			'dates',
			492,
			180,
			l('índice por fecha', 'date index'),
			[120],
			[l('fecha', 'order_date')],
			[['…'], ['2025-02-28'], ['2025-03-01'], ['…'], ['2025-03-31'], ['2025-04-01'], ['…']],
			[...marks('magenta', 'all', [0, 1, 2, 3, 4, 5, 6]), ...marks('violet', 'in', [2, 3, 4])],
		),
		{ kind: 'chip', id: 'blind', x: 552, y: 450, lines: [l('la función oculta el orden', 'the function hides the order')], tone: 'magenta' },
		{ kind: 'chip', id: 'march', x: 552, y: 450, lines: [l('rango: un tramo seguido, 434 filas', 'range: one solid stretch, 434 rows')], tone: 'violet' },

		// Writing has to update everything
		{ kind: 'box', id: 'data', x: 420, y: 330, w: 56, d: 30, h: 20, tone: 'flow', top: l('tabla', 'table'), name: l('pedidos', 'orders') },
		{ kind: 'track', id: 'to-1', points: [[478, 330], [624, 220]], look: 'wire' },
		{ kind: 'track', id: 'to-2', points: [[478, 330], [624, 330]], look: 'wire' },
		{ kind: 'track', id: 'to-3', points: [[478, 330], [624, 440]], look: 'wire' },
		{ kind: 'box', id: 'ix1', x: 700, y: 220, w: 56, d: 30, tone: 'violet', top: l('índice', 'index'), name: l('cliente + fecha', 'customer + date') },
		{ kind: 'box', id: 'ix2', x: 700, y: 330, w: 56, d: 30, tone: 'violet', top: l('índice', 'index'), name: l('pendientes', 'pending') },
		{ kind: 'box', id: 'ix3', x: 700, y: 440, w: 56, d: 30, tone: 'violet', top: l('índice', 'index'), name: l('fecha', 'date') },
		{ kind: 'orb', id: 'new', x: 420, y: 470, travels: true, tone: 'magenta', r: 13, text: '+' },
		{ kind: 'chip', id: 'cost', x: 552, y: 540, lines: [l('un INSERT: tabla + tres índices', 'one INSERT: table + three indexes')], tone: 'magenta' },
	],
	anchors: [
		{ id: 'in-1', x: 640, y: 220 },
		{ id: 'in-2', x: 640, y: 330 },
		{ id: 'in-3', x: 640, y: 440 },
	],
	shots: [
		{ id: 'shot-scan', x: 578, y: 340, zoom: 1.25 },
		{ id: 'shot-mid', x: 556, y: 350, zoom: 1.34 },
		{ id: 'shot-cost', x: 572, y: 350, zoom: 1.34 },
	],
	start: 'orders-r0',
	answers: [
		{ question: '¿Qué significa SCAN?', es: 'recorre la tabla completa', en: 'reads the whole table' },
		{ question: '¿Qué es un índice?', es: 'una estructura ordenada', en: 'a sorted structure' },
		{ question: '¿Qué es un índice de cobertura?', es: 'todo lo necesario está en el índice', en: 'everything needed is in the index' },
		{ question: '¿Qué es el prefijo izquierdo?', es: 'ordenado primero por `cliente_id`', en: 'sorted by `customer_id` first' },
		{ question: '¿Por qué una función anula el índice?', es: 'impide usar un índice común', en: 'prevents using a plain index' },
		{ question: '¿Cuánto cuesta un índice?', es: 'también actualiza los índices', en: 'also updates the indexes' },
	],
	chapters: [
		{ id: 'scan', label: l('Recorrerlo todo', 'Reading it all') },
		{ id: 'index', label: l('Un índice', 'An index') },
		{ id: 'composite', label: l('Compuesto', 'Composite') },
		{ id: 'partial', label: l('Parcial', 'Partial') },
		{ id: 'function', label: l('Funciones', 'Functions') },
		{ id: 'cost', label: l('El costo', 'The cost') },
	],
	steps: [
		step({
			id: 'scan',
			chapter: 'scan',
			title: l('Fila por fila', 'Row by row'),
			captions: [
				say('Buscas los pedidos del cliente 42 entre 5000. Sin índice, SQLite recorre la tabla completa.', 'You want customer 42 among 5000 orders. With no index, SQLite reads the whole table.'),
				say('El plan lo dice con `SCAN`: mira cada fila, coincida o no.', 'The plan says so with `SCAN`: it looks at every row, matching or not.'),
			],
			cues: (at) => [
				shot(0, 'shot-scan', 1400),
				enter(200, 'orders', ...rows('orders', SCANNED)),
				enter(900, 'hl', 'fx'),
				line(1000, 2),
				[0, 1, 3, 4, 6, 8, 10].map((row, i) => [move(1500 + i * 800, 'fx', `a-orders-r${row}`, 350), enter(1800 + i * 800, `orders-s${row}`)]),
				enter(at(1), 'orders-hit3', 'orders-hit6', 'orders-hit8'),
				line(at(1) + 300, 1),
				type(at(1) + 600, 'plan', 300),
				type(at(1) + 1000, 'scan', 500),
				enter(at(1) + 1800, 'all'),
			],
		}),
		step({
			id: 'index',
			chapter: 'index',
			title: l('Un camino ordenado', 'A sorted path'),
			captions: [
				say('Un índice es una estructura ordenada con los valores de una columna y la fila de cada uno.', 'An index is a sorted structure with the values of a column and the row of each one.'),
				say('Ahora el plan dice `SEARCH`: busca 42 en el orden y salta directo a sus filas.', 'Now the plan says `SEARCH`: it looks up 42 in order and jumps straight to its rows.'),
			],
			cues: (at) => [
				exit(0, 'all', 'plan', 'scan', 'fx', ...[0, 1, 3, 4, 6, 8, 10].map((r) => `orders-s${r}`), 'orders-hit3', 'orders-hit6', 'orders-hit8'),
				open(0, 2),
				line(900, 1),
				enter(1200, 'idx'),
				rows('idx', 8).map((row, i) => enter(1600 + i * 250, row)),
				line(at(1), 3),
				enter(at(1) + 200, 'fx'),
				move(at(1) + 200, 'fx', 'a-idx-r4', 500),
				enter(at(1) + 700, 'idx-k4', 'idx-k5', 'idx-k6'),
				draw(at(1) + 1300, 'jump-a', 500),
				draw(at(1) + 1900, 'jump-b', 500),
				draw(at(1) + 2500, 'jump-c', 500),
				enter(at(1) + 2600, 'orders-hit3', 'orders-hit6', 'orders-hit8'),
				type(at(1) + 2900, 'plan', 300),
				type(at(1) + 3200, 'search', 500),
				type(at(1) + 3600, 'search-2', 500),
				enter(at(1) + 3600, 'jump'),
			],
		}),
		step({
			id: 'composite',
			chapter: 'composite',
			title: l('Dos columnas en orden', 'Two columns in order'),
			captions: [
				say('Un índice en `(cliente_id, fecha)` está ordenado primero por `cliente_id`, luego por fecha.', 'An index on `(customer_id, order_date)` is sorted by `customer_id` first, then by date.'),
				say('Si todo lo necesario está en el índice, es de cobertura: no lee la tabla.', 'If everything needed is in the index, it is covering: the table is never read.'),
			],
			cues: (at) => [
				exit(0, ...whole('orders', SCANNED, ['hit3', 'hit6', 'hit8']), ...whole('idx', 8, ['k4', 'k5', 'k6']), 'jump-a', 'jump-b', 'jump-c', 'jump', 'plan', 'search', 'search-2', 'fx'),
				open(0, 3),
				shot(100, 'shot-mid', 1400),
				enter(700, 'comp'),
				rows('comp', 11).map((row, i) => enter(1100 + i * 230, row)),
				line(3600, 3),
				enter(at(1), 'comp-from5', 'comp-from6', 'comp-from7', 'comp-from8'),
				line(at(1) + 600, 2),
				enter(at(1) + 900, 'cov'),
				type(at(1) + 1300, 'plan', 300),
				type(at(1) + 1700, 'cover', 500),
				type(at(1) + 2200, 'cover-2', 600),
				line(at(1) + 3000, 4),
			],
		}),
		step({
			id: 'prefix',
			chapter: 'composite',
			title: l('Sin la primera columna', 'Without the first column'),
			captions: [
				say('Pero si filtras solo por fecha, las fechas quedan repartidas entre todos los clientes.', 'But if you filter by date only, dates are scattered among all the customers.'),
				say('Es la regla del prefijo izquierdo: sin la primera columna, no puede saltar.', 'This is the left prefix rule: without the first column it cannot jump.'),
			],
			cues: (at) => [
				exit(0, 'comp-from5', 'comp-from6', 'comp-from7', 'comp-from8', 'cov', 'plan', 'cover', 'cover-2'),
				enter(500, 'comp-no0'),
				enter(1300, 'comp-no6'),
				enter(2100, 'comp-no10'),
				pulse(3200, 'comp-r0', 'comp-r6', 'comp-r10'),
				enter(at(1), 'prefix'),
				pulse(at(1) + 900, 'comp'),
				pulse(at(1) + 2000, 'comp-r2', 'comp-r8'),
			],
		}),
		step({
			id: 'partial',
			chapter: 'partial',
			title: l('Solo una parte', 'Only a part'),
			captions: [
				say('Un índice parcial solo guarda algunas filas: aquí, los 250 pedidos pendientes.', 'A partial index only keeps some rows: here, the 250 pending orders.'),
				say('Recorrerlo también dice `SCAN`, pero lee solo ese índice pequeño y ya ordenado.', 'Reading it also says `SCAN`, but only that small, already sorted index is read.'),
			],
			cues: (at) => [
				exit(0, ...whole('comp', 11, ['no0', 'no6', 'no10']), 'prefix'),
				open(0, 4),
				line(1100, 2),
				enter(1400, 'pend'),
				rows('pend', 6).map((row, i) => enter(1900 + i * 350, row)),
				type(at(1) + 400, 'plan', 300),
				type(at(1) + 900, 'partial', 700),
				pulse(at(1) + 2000, 'pend-r0'),
				pulse(at(1) + 2600, 'pend-r3'),
				pulse(at(1) + 3400, 'pend'),
			],
		}),
		step({
			id: 'function',
			chapter: 'function',
			title: l('Función o rango', 'Function or range'),
			captions: [
				say('Aplicar una función a la columna, como `strftime`, impide usar un índice común.', 'Applying a function to the column, such as `strftime`, prevents using a plain index.'),
				say('Escrito como rango, marzo es un tramo seguido del índice y SQLite salta a él.', 'Written as a range, March is one solid stretch of the index and SQLite jumps to it.'),
			],
			cues: (at) => [
				exit(0, ...whole('pend', 6), 'plan', 'partial'),
				open(0, 5),
				line(900, 1),
				enter(1100, 'dates', ...rows('dates', 7)),
				[0, 1, 2, 3, 4, 5, 6].map((i) => enter(1900 + i * 250, `dates-all${i}`)),
				enter(3800, 'blind'),
				exit(at(1) - 200, ...[0, 1, 2, 3, 4, 5, 6].map((i) => `dates-all${i}`), 'blind'),
				open(at(1) - 100, 6),
				line(at(1) + 900, 2),
				enter(at(1) + 1400, 'dates-in2', 'dates-in3', 'dates-in4'),
				enter(at(1) + 2400, 'march'),
				pulse(at(1) + 3400, 'dates-in2', 'dates-in4'),
			],
		}),
		step({
			id: 'cost',
			chapter: 'cost',
			title: l('Lo que cuesta', 'What it costs'),
			captions: [
				say('Cada `INSERT`, `UPDATE` o `DELETE` también actualiza los índices, y ocupan espacio.', 'Every `INSERT`, `UPDATE` or `DELETE` also updates the indexes, and they take up space.'),
				say('Por eso indexa según tus consultas reales y mide: indexar todo frena las escrituras.', 'So index for your real queries and measure: indexing everything slows down writes.'),
			],
			cues: (at) => [
				exit(0, ...whole('dates', 7, ['in2', 'in3', 'in4']), 'march', 'hl', 'ed-6', 'file-6'),
				enter(300, 'ed-2', 'file-2'),
				shot(0, 'shot-cost', 1200),
				enter(500, 'data', 'ix1', 'ix2', 'ix3'),
				draw(800, 'to-1', 500),
				draw(900, 'to-2', 500),
				draw(1000, 'to-3', 500),
				enter(1500, 'new'),
				move(1700, 'new', 'a-data', 700),
				pulse(2500, 'data'),
				move(2800, 'new', 'in-1', 500),
				pulse(3300, 'ix1'),
				move(3600, 'new', 'in-2', 500),
				pulse(4100, 'ix2'),
				move(4400, 'new', 'in-3', 500),
				pulse(4900, 'ix3'),
				enter(5200, 'cost'),
				flow(at(1), 'to-1', 'to-2', 'to-3'),
				pulse(at(1) + 900, 'ix1', 'ix2', 'ix3'),
				pulse(at(1) + 2500, 'data'),
			],
		}),
		step({
			id: 'close',
			chapter: 'cost',
			title: l('Buscar con criterio', 'Search with judgment'),
			captions: [
				say('Un índice evita recorrer toda la tabla cuando coincide con cómo consultas.', 'An index avoids reading the whole table when it matches how you query.'),
				say('No supongas que se usa: mira el plan y busca `SEARCH` o `SCAN`.', 'Do not assume it is used: read the plan and look for `SEARCH` or `SCAN`.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'new', 'cost', 'data', 'ix1', 'ix2', 'ix3', 'to-1', 'to-2', 'to-3'),
				enter(600, 'orders', ...rows('orders', SCANNED)),
				enter(1100, 'idx', ...rows('idx', 8)),
				enter(1800, 'idx-k4', 'idx-k5', 'idx-k6'),
				draw(2200, 'jump-a', 500),
				draw(2500, 'jump-b', 500),
				draw(2800, 'jump-c', 500),
				enter(3200, 'orders-hit3', 'orders-hit6', 'orders-hit8'),
				pulse(at(1), 'idx-k4', 'idx-k5', 'idx-k6'),
				pulse(at(1) + 1200, 'orders-hit3', 'orders-hit6', 'orders-hit8'),
			],
		}),
	],
};
