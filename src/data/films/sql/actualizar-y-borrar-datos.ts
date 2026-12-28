import { enter, exit, l, line, move, pulse, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text } from '../types';

// Story: one table lives through several statements. `WHERE` aims at some rows, `SET`
// rewrites their cells in place, a broken constraint undoes the whole statement and
// `DELETE` takes a row away for good.

const TOP = 220;
const ROW = 26;
const LEFT = 438;
const COLS = [40, 232, 66, 66];
const PRICE_X = LEFT + COLS[0] + COLS[1] + 10;
const STOCK_X = PRICE_X + COLS[2];
const rowY = (row: number) => TOP + ROW * (row + 1.5);
const FIVE = [0, 1, 2, 3, 4];

/** A cell that can change: the text sits over the empty cell of the table. */
const cell = (id: string, row: number, x: number, text: Text, tone: 'flow' | 'violet' = 'flow'): SceneItem => ({ kind: 'text', id, x, y: rowY(row), text, look: 'mono', tone, align: 'start' });

const PRICES = ['15000', '11000', '9500', '18000', '8000'];
const STOCK = ['5', '0', '8', '3', '2'];
/** What `existencias - 4` would give after the first update. */
const WOULD = ['11', '-4', '4', '-1', '-2'];

const TITLES = [
	l('Rayuela', 'Hopscotch'),
	l('Ficciones', 'Ficciones'),
	l('Pedro Páramo', 'Pedro Páramo'),
	l('Cien años de soledad', 'One Hundred Years of Solitude'),
	l('Bestiario', 'Bestiary'),
];

const START = [...FIVE.map((i) => `books-r${i}`), ...FIVE.map((i) => `pr${i}`), ...FIVE.map((i) => `st${i}`)];

/** The pointer walks the rows while the condition is checked. */
const scan = (at: number, gap = 300): Cues[] => FIVE.map((i) => move(at + i * gap, 'fx', `a-books-r${i}`, 220));

const note = (id: string, es: string, en: string, tone: 'flow' | 'violet' | 'magenta' = 'violet', y = 430): SceneItem => ({ kind: 'chip', id, x: 640, y, lines: [l(es, en)], tone });

export const film: Film = {
	slug: 'actualizar-y-borrar-datos-sql',
	course: 'sql',
	lesson: 'actualizar-y-borrar-datos',
	title: l('Apunta antes de cambiar: UPDATE y DELETE', 'Aim before you change: UPDATE and DELETE'),
	description: l(
		'Un corto donde `WHERE` apunta a las filas y `UPDATE` reescribe sus celdas, una restricción rota cancela la sentencia entera y `DELETE` retira filas que no vuelven solas.',
		'A short film where `WHERE` aims at rows and `UPDATE` rewrites their cells, a broken constraint cancels the whole statement and `DELETE` removes rows that do not come back.',
	),
	language: 'sql',
	programs: [
		{
			file: l('venta.sql', 'sale.sql'),
			source: l(
				`UPDATE libros
SET precio = 16000, existencias = existencias + 10
WHERE id = 1;

SELECT titulo, precio, existencias FROM libros WHERE id = 1;`,
				`UPDATE books
SET price = 16000, stock = stock + 10
WHERE id = 1;

SELECT title, price, stock FROM books WHERE id = 1;`,
			),
		},
		{
			file: l('subida.sql', 'raise.sql'),
			source: l(
				`UPDATE libros
SET precio = precio + 1000
WHERE autor = 'Cortázar'
RETURNING titulo, precio;`,
				`UPDATE books
SET price = price + 1000
WHERE author = 'Cortázar'
RETURNING title, price;`,
			),
		},
		{
			file: l('sin-where.sql', 'no-where.sql'),
			source: l('UPDATE libros SET existencias = 0;', 'UPDATE books SET stock = 0;'),
		},
		{
			file: l('negativo.sql', 'negative.sql'),
			source: l('UPDATE libros SET existencias = existencias - 4;', 'UPDATE books SET stock = stock - 4;'),
		},
		{
			file: l('borrar.sql', 'delete.sql'),
			source: l(
				`DELETE FROM libros
WHERE existencias = 0
RETURNING id, titulo;`,
				`DELETE FROM books
WHERE stock = 0
RETURNING id, title;`,
			),
		},
		{
			file: l('final.sql', 'final.sql'),
			source: l('SELECT id, titulo, existencias FROM libros ORDER BY id;', 'SELECT id, title, stock FROM books ORDER BY id;'),
		},
	],
	console: [
		{ id: 'a-h', row: 0, text: l('titulo   precio  existencias', '  title    price  stock'), look: 'cmd' },
		{ id: 'a-1', row: 1, text: l('Rayuela   16000           15', 'Hopscotch  16000     15') },
		{ id: 'b-h', row: 0, text: l(' titulo    precio', '  title    price'), look: 'cmd' },
		{ id: 'b-1', row: 1, text: l('Rayuela     17000', 'Hopscotch  17000') },
		{ id: 'b-2', row: 2, text: l('Bestiario    9000', 'Bestiary    9000') },
		{ id: 'err', row: 0, text: l('Error: CHECK constraint failed: existencias >= 0', 'Error: CHECK constraint failed: stock >= 0'), look: 'err' },
		{ id: 'd-h', row: 0, text: l('id   titulo', 'id    title'), look: 'cmd' },
		{ id: 'd-1', row: 1, text: ' 2  Ficciones' },
		{ id: 'f-1', row: 0, text: l(' 1  Rayuela                        15', ' 1  Hopscotch                         15') },
		{ id: 'f-3', row: 1, text: l(' 3  Pedro Páramo                    8', ' 3  Pedro Páramo                       8') },
		{ id: 'f-4', row: 2, text: l(' 4  Cien años de soledad            3', ' 4  One Hundred Years of Solitude      3') },
		{ id: 'f-5', row: 3, text: l(' 5  Bestiario                       2', ' 5  Bestiary                           2') },
	],
	scene: [
		{
			kind: 'table',
			id: 'books',
			x: LEFT,
			y: TOP,
			name: l('libros', 'books'),
			cols: COLS,
			header: ['id', l('titulo', 'title'), l('precio', 'price'), l('exist.', 'stock')],
			rows: FIVE.map((i) => [String(i + 1), TITLES[i], '', '']),
			marks: [
				...[0, 4].map((row) => ({ id: `hit${row}`, row, tone: 'violet' as const })),
				...[0, 1, 2, 3, 4].map((row) => ({ id: `bad${row}`, row, tone: 'magenta' as const })),
			],
		},
		...FIVE.map((i) => cell(`pr${i}`, i, PRICE_X, PRICES[i])),
		...FIVE.map((i) => cell(`st${i}`, i, STOCK_X, STOCK[i])),
		cell('pr0b', 0, PRICE_X, '16000', 'violet'),
		cell('pr0c', 0, PRICE_X, '17000', 'violet'),
		cell('pr4c', 4, PRICE_X, '9000', 'violet'),
		cell('st0b', 0, STOCK_X, '15', 'violet'),
		...FIVE.map((i): SceneItem => ({ kind: 'chip', id: `would${i}`, x: 872, y: rowY(i), lines: [WOULD[i]], mono: true, tone: WOULD[i].startsWith('-') ? 'magenta' : 'steel' })),
		note('one', 'id = 1: una sola fila', 'id = 1: a single row'),
		note('old', '5 + 10 = 15: usa el valor anterior', '5 + 10 = 15: uses the old value', 'flow', 466),
		note('look', 'antes: SELECT con el mismo WHERE', 'first: SELECT with the same WHERE', 'flow'),
		note('two', 'RETURNING: las filas ya cambiadas', 'RETURNING: the rows, already changed'),
		note('all', 'sin WHERE: todas las filas', 'without WHERE: every row', 'magenta'),
		note('not-run', 'no la ejecutamos', 'we do not run it', 'violet', 466),
		note('cancel', 'se cancela entera: nada cambió', 'fully canceled: nothing changed', 'magenta'),
		note('gone', 'la fila entera se elimina', 'the whole row is removed', 'magenta'),
		note('kept', 'la tabla se conserva', 'the table stays', 'violet'),
		note('logic', 'borrado lógico: activo = 0', 'logical delete: active = 0', 'flow', 466),
	],
	shots: [
		{ id: 'shot-table', x: 640, y: 330, zoom: 1.37 },
		{ id: 'shot-wide', x: 650, y: 330, zoom: 1.22 },
	],
	start: 'books-r0',
	answers: [
		{ question: '¿Qué hace UPDATE ... SET ... WHERE?', es: 'cambia solo las filas que cumplen', en: 'changes only the rows that match' },
		{ question: '¿Qué conviene hacer antes de cambiar?', es: 'un SELECT con el mismo WHERE', en: 'a SELECT with the same WHERE' },
		{ question: '¿Qué devuelve RETURNING?', es: 'devuelve las filas modificadas', en: 'returns the modified rows' },
		{ question: '¿Qué pasa si olvidas WHERE?', es: 'modifica todas las filas', en: 'modifies every row' },
		{ question: '¿Qué pasa si se viola una restricción?', es: 'la sentencia completa se cancela', en: 'the whole statement is canceled' },
		{ question: '¿Qué hace DELETE?', es: 'elimina filas completas', en: 'removes whole rows' },
	],
	chapters: [
		{ id: 'update', label: l('UPDATE', 'UPDATE') },
		{ id: 'returning', label: l('RETURNING', 'RETURNING') },
		{ id: 'nowhere', label: l('Sin WHERE', 'No WHERE') },
		{ id: 'check', label: l('CHECK', 'CHECK') },
		{ id: 'delete', label: l('DELETE', 'DELETE') },
		{ id: 'close', label: l('El final', 'The end') },
	],
	steps: [
		step({
			id: 'update',
			chapter: 'update',
			title: l('Cambiar una fila', 'Changing one row'),
			captions: [
				say('`UPDATE` cambia solo las filas que cumplen el `WHERE`: aquí, la del `id` 1.', '`UPDATE` changes only the rows that match `WHERE`: here, the one with `id` 1.'),
				say('`SET` cambia dos columnas, separadas por comas: el precio y las existencias.', '`SET` changes two columns, separated by a comma: the price and the stock.'),
			],
			cues: (at) => [
				shot(0, 'shot-table', 1400),
				enter(200, 'books', ...START),
				enter(700, 'hl', 'fx'),
				line(900, 1),
				line(1700, 3),
				scan(1900),
				move(3500, 'fx', 'a-books-r0', 300),
				enter(3800, 'books-hit0', 'one'),
				line(at(1), 2),
				swap(at(1) + 900, 'pr0', 'pr0b'),
				swap(at(1) + 2200, 'st0', 'st0b'),
				enter(at(1) + 2600, 'old'),
				pulse(at(1) + 3800, 'st0b'),
			],
		}),
		step({
			id: 'verify',
			chapter: 'update',
			title: l('Confirmar el cambio', 'Confirming the change'),
			captions: [
				say('`existencias + 10` usa el valor que tenía la fila antes del cambio: 5 pasa a 15.', '`stock + 10` uses the value the row had before the change: 5 becomes 15.'),
				say('La clave primaria es la forma más segura de apuntar: el título puede repetirse.', 'The primary key is the safest way to aim: a title can repeat.'),
			],
			cues: (at) => [
				line(300, 5),
				type(700, 'a-h', 300),
				type(1100, 'a-1', 500),
				pulse(2200, 'st0b'),
				pulse(3400, 'pr0b'),
				exit(at(1), 'old'),
				pulse(at(1) + 300, 'books-hit0'),
				pulse(at(1) + 1600, 'one'),
				line(at(1) + 2400, 3),
			],
		}),
		step({
			id: 'returning',
			chapter: 'returning',
			title: l('Mirar y devolver', 'Look and return'),
			captions: [
				say('Antes de cambiar, conviene un `SELECT` con el mismo `WHERE` para ver qué filas salen.', 'Before changing, run a `SELECT` with the same `WHERE` to see which rows come out.'),
				say('Con `RETURNING`, la propia sentencia devuelve las filas modificadas, ya cambiadas.', 'With `RETURNING`, the statement itself returns the modified rows, already changed.'),
			],
			cues: (at) => [
				exit(0, 'one', 'books-hit0', 'a-h', 'a-1', 'ed', 'file'),
				enter(200, 'ed-2', 'file-2'),
				line(200, 3),
				enter(600, 'look'),
				scan(1200),
				enter(2800, 'books-hit0', 'books-hit4'),
				line(at(1) - 500, 2),
				swap(at(1), 'pr0b', 'pr0c'),
				swap(at(1) + 500, 'pr4', 'pr4c'),
				exit(at(1) + 900, 'look'),
				line(at(1) + 1100, 4),
				enter(at(1) + 1300, 'two'),
				type(at(1) + 1600, 'b-h', 300),
				type(at(1) + 2000, 'b-1', 400),
				type(at(1) + 2400, 'b-2', 400),
			],
		}),
		step({
			id: 'nowhere',
			chapter: 'nowhere',
			title: l('Si olvidas WHERE', 'If you forget WHERE'),
			captions: [
				say('Un `UPDATE` sin `WHERE` modifica todas las filas de la tabla.', 'An `UPDATE` without `WHERE` modifies every row in the table.'),
				say('Este pondría en cero las existencias de todo el catálogo: no lo ejecutamos.', 'This one would zero the stock of the whole catalog: we do not run it.'),
			],
			cues: (at) => [
				exit(0, 'two', 'books-hit0', 'books-hit4', 'b-h', 'b-1', 'b-2', 'ed-2', 'file-2'),
				enter(200, 'ed-3', 'file-3'),
				line(200, 1),
				FIVE.map((i) => [move(700 + i * 350, 'fx', `a-books-r${i}`, 220), enter(900 + i * 350, `books-bad${i}`)]),
				enter(2900, 'all'),
				pulse(at(1), 'all'),
				enter(at(1) + 900, 'not-run'),
				exit(at(1) + 2600, ...FIVE.map((i) => `books-bad${i}`)),
				pulse(at(1) + 3600, 'not-run'),
			],
		}),
		step({
			id: 'check',
			chapter: 'check',
			title: l('Todo o nada', 'All or nothing'),
			captions: [
				say('Restar 4 dejaría existencias negativas, y la restricción `CHECK` lo prohíbe.', 'Subtracting 4 would leave negative stock, and the `CHECK` constraint forbids it.'),
				say('Basta una fila inválida: la sentencia completa se cancela, sin filas a medias.', 'One invalid row is enough: the whole statement is canceled, none half done.'),
			],
			cues: (at) => [
				exit(0, 'all', 'not-run', 'ed-3', 'file-3'),
				enter(200, 'ed-4', 'file-4'),
				shot(0, 'shot-wide', 1200),
				line(200, 1),
				FIVE.map((i) => [move(800 + i * 400, 'fx', `a-books-r${i}`, 250), enter(1000 + i * 400, `would${i}`)]),
				enter(3400, 'books-bad1', 'books-bad3', 'books-bad4'),
				type(at(1) + 300, 'err', 700),
				exit(at(1) + 1500, 'would0', 'would1', 'would2', 'would3', 'would4'),
				enter(at(1) + 1600, 'cancel'),
				exit(at(1) + 2500, 'books-bad1', 'books-bad3', 'books-bad4'),
				pulse(at(1) + 3200, 'st1'),
				pulse(at(1) + 3600, 'st0b'),
			],
		}),
		step({
			id: 'delete',
			chapter: 'delete',
			title: l('Borrar filas', 'Deleting rows'),
			captions: [
				say('`DELETE FROM` elimina filas completas; el `WHERE` elige cuáles: sin existencias.', '`DELETE FROM` removes whole rows; `WHERE` picks which ones: out of stock.'),
				say('Solo Ficciones tiene 0, así que se va entera, y `RETURNING` la muestra.', 'Only Ficciones has 0, so it goes entirely, and `RETURNING` shows it.'),
			],
			cues: (at) => [
				exit(0, 'cancel', 'err', 'ed-4', 'file-4'),
				enter(200, 'ed-5', 'file-5'),
				shot(0, 'shot-table', 1200),
				line(200, 2),
				scan(900),
				move(2500, 'fx', 'a-books-r1', 300),
				enter(2900, 'books-bad1'),
				exit(at(1), 'books-bad1', 'books-r1', 'pr1', 'st1'),
				enter(at(1) + 500, 'gone'),
				line(at(1) + 900, 3),
				type(at(1) + 1100, 'd-h', 300),
				type(at(1) + 1500, 'd-1', 500),
				pulse(at(1) + 2600, 'gone'),
			],
		}),
		step({
			id: 'final',
			chapter: 'close',
			title: l('Comprobar el final', 'Checking the end state'),
			captions: [
				say('El `SELECT` final confirma el resultado: quedan cuatro libros y la tabla sigue en pie.', 'The final `SELECT` confirms it: four books remain and the table is still there.'),
				say('Un borrado no se deshace solo: por eso se prueba antes la condición.', 'A delete does not undo itself: that is why you test the condition first.'),
			],
			cues: (at) => [
				exit(0, 'gone', 'd-h', 'd-1', 'ed-5', 'file-5'),
				enter(200, 'ed-6', 'file-6', 'kept'),
				line(200, 1),
				move(200, 'fx', 'a-books-r0', 300),
				type(700, 'f-1', 300),
				type(1100, 'f-3', 300),
				type(1500, 'f-4', 300),
				type(1900, 'f-5', 300),
				move(2300, 'fx', 'a-books-r4', 1500),
				pulse(at(1), 'books'),
				pulse(at(1) + 1300, 'kept'),
				pulse(at(1) + 2600, 'st0b'),
			],
		}),
		step({
			id: 'logical',
			chapter: 'close',
			title: l('Borrar sin borrar', 'Deleting without deleting'),
			captions: [
				say('A veces conviene un borrado lógico: un `UPDATE` marca el libro como inactivo.', 'Sometimes a logical delete is better: an `UPDATE` marks the book as inactive.'),
				say('Apunta con `WHERE`, mira antes y después: así cambias solo lo que corresponde.', 'Aim with `WHERE`, look before and after: that way you change only what you should.'),
			],
			cues: (at) => [
				shot(0, 'shot-wide', 1800),
				exit(0, 'kept', 'fx', 'hl', 'f-1', 'f-3', 'f-4', 'f-5'),
				enter(600, 'logic'),
				pulse(1800, 'logic'),
				pulse(3400, 'books'),
				pulse(at(1) + 300, 'pr0c'),
				pulse(at(1) + 1500, 'pr4c'),
				pulse(at(1) + 2700, 'books'),
			],
		}),
	],
};
