import { draw, enter, exit, flow, ids, l, line, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: an author is stored once and the books only carry their number. The same number
// is then checked on the way in, protected on the way out, and combined in pairs by a
// junction table, where deleting an order drags its items with it.

/** Puts another program in the editor. */
const open = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, 'hl', `ed${id(from)}`, `file${id(from)}`), enter(at + 300, `ed${id(to)}`, `file${id(to)}`)];
};

export const film: Film = {
	slug: 'claves-y-relaciones-sql',
	course: 'sql',
	lesson: 'claves-y-relaciones',
	title: l('El número que une: claves y relaciones', 'The number that links: keys and relationships'),
	description: l(
		'Un corto sobre claves: el autor se guarda una vez, cada libro apunta a él, SQLite rechaza referencias rotas y una tabla intermedia une pedidos con libros.',
		'A short film on keys: the author is stored once, each book points to it, SQLite rejects broken references and a junction table links orders with books.',
	),
	language: 'sql',
	programs: [
		{
			file: l('autores.sql', 'authors.sql'),
			source: l(
				`CREATE TABLE autores (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE,
    pais   TEXT NOT NULL
);`,
				`CREATE TABLE authors (
    id      INTEGER PRIMARY KEY,
    name    TEXT NOT NULL UNIQUE,
    country TEXT NOT NULL
);`,
			),
		},
		{
			file: l('libros.sql', 'books.sql'),
			source: l(
				`INSERT INTO autores (id, nombre, pais) VALUES
    (1, 'Julio Cortázar', 'Argentina'),
    (2, 'Juan Rulfo', 'México');
INSERT INTO libros (titulo, autor_id, precio) VALUES
    ('Rayuela', 1, 15000),
    ('Bestiario', 1, 8000),
    ('Pedro Páramo', 2, 9500);
SELECT * FROM libros;`,
				`INSERT INTO authors (id, name, country) VALUES
    (1, 'Julio Cortázar', 'Argentina'),
    (2, 'Juan Rulfo', 'Mexico');
INSERT INTO books (title, author_id, price) VALUES
    ('Hopscotch', 1, 15000),
    ('Bestiary', 1, 8000),
    ('Pedro Páramo', 2, 9500);
SELECT * FROM books;`,
			),
		},
		{
			file: l('conexion.sql', 'connection.sql'),
			source: l('PRAGMA foreign_keys = ON;', 'PRAGMA foreign_keys = ON;'),
		},
		{
			file: l('borrar_autor.sql', 'delete_author.sql'),
			source: l('DELETE FROM autores WHERE id = 1;', 'DELETE FROM authors WHERE id = 1;'),
		},
		{
			file: l('detalle.sql', 'order_items.sql'),
			source: l(
				`CREATE TABLE detalle (
    pedido_id INTEGER NOT NULL REFERENCES pedidos(id)
              ON DELETE CASCADE,
    libro_id  INTEGER NOT NULL REFERENCES libros(id),
    cantidad  INTEGER NOT NULL CHECK (cantidad > 0),
    PRIMARY KEY (pedido_id, libro_id)
);`,
				`CREATE TABLE order_items (
    order_id INTEGER NOT NULL REFERENCES orders(id)
             ON DELETE CASCADE,
    book_id  INTEGER NOT NULL REFERENCES books(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, book_id)
);`,
			),
		},
		{
			file: l('borrar_pedido.sql', 'delete_order.sql'),
			source: l(
				`DELETE FROM pedidos WHERE id = 1;
SELECT * FROM detalle ORDER BY pedido_id, libro_id;`,
				`DELETE FROM orders WHERE id = 1;
SELECT * FROM order_items ORDER BY order_id, book_id;`,
			),
		},
	],
	console: [
		{ id: 'head', row: 0, text: l('id  titulo        autor_id  precio', 'id  title         author_id  price') },
		{ id: 'row-0', row: 1, text: l(' 1  Rayuela              1   15000', ' 1  Hopscotch             1  15000') },
		{ id: 'row-1', row: 2, text: l(' 2  Bestiario            1    8000', ' 2  Bestiary              1   8000') },
		{ id: 'row-2', row: 3, text: l(' 3  Pedro Páramo         2    9500', ' 3  Pedro Páramo          2   9500') },
		{ id: 'try', row: 0, look: 'cmd', text: l("INSERT … VALUES ('Fantasma', 99, 1000);", "INSERT … VALUES ('Ghost', 99, 1000);") },
		{ id: 'err-insert', row: 1, look: 'err', text: 'Error: FOREIGN KEY constraint failed' },
		{ id: 'err-delete', row: 0, look: 'err', text: 'Error: FOREIGN KEY constraint failed' },
		{ id: 'left-head', row: 0, text: l('pedido_id  libro_id  cantidad', 'order_id  book_id  quantity') },
		{ id: 'left-row', row: 1, text: l('        2         1         1', '       2        1         1') },
	],
	scene: [
		{
			kind: 'table',
			id: 'authors',
			x: 400,
			y: 90,
			rowH: 30,
			name: l('autores', 'authors'),
			cols: [34, 130, 90],
			header: ['id', l('nombre', 'name'), l('pais', 'country')],
			rows: [
				['1', 'Julio Cortázar', 'Argentina'],
				['2', 'Juan Rulfo', l('México', 'Mexico')],
			],
			marks: [
				{ id: 'pk0', row: 0, col: 0, tone: 'violet' },
				{ id: 'pk1', row: 1, col: 0, tone: 'violet' },
				{ id: 'blocked', row: 0, tone: 'magenta' },
			],
		},
		{ kind: 'track', id: 'to-1', points: [[688, 305], [720, 305], [720, 135], [658, 135]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'to-1b', points: [[688, 335], [720, 335], [720, 135], [658, 135]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'to-2', points: [[688, 365], [752, 365], [752, 165], [658, 165]], look: 'wire', tone: 'violet', arrow: true },
		{
			kind: 'table',
			id: 'books',
			x: 400,
			y: 260,
			rowH: 30,
			name: l('libros', 'books'),
			cols: [34, 110, 84, 60],
			header: ['id', l('titulo', 'title'), l('autor_id', 'author_id'), l('precio', 'price')],
			rows: [
				['1', l('Rayuela', 'Hopscotch'), '1', '15000'],
				['2', l('Bestiario', 'Bestiary'), '1', '8000'],
				['3', 'Pedro Páramo', '2', '9500'],
			],
			marks: [
				{ id: 'fk0', row: 0, col: 2, tone: 'flow' },
				{ id: 'fk1', row: 1, col: 2, tone: 'flow' },
				{ id: 'fk2', row: 2, col: 2, tone: 'violet' },
				{ id: 'sold', row: 0, col: 0, tone: 'violet' },
			],
		},
		{ kind: 'chip', id: 'pk-note', x: 540, y: 208, lines: [l('clave primaria: única, nunca NULL', 'primary key: unique, never NULL')], tone: 'violet' },
		{ kind: 'chip', id: 'once', x: 540, y: 208, lines: [l('el país vive en un solo lugar', 'the country lives in one place')], tone: 'flow' },
		{ kind: 'shape', id: 'check', x: 540, y: 410, d: 'M-120 0 H120', tone: 'violet', width: 5 },
		{ kind: 'chip', id: 'ask', x: 700, y: 410, lines: [l('¿existe el 99?', 'is there a 99?')], tone: 'violet' },
		{ kind: 'chip', id: 'ghost', x: 540, y: 470, travels: true, mono: true, lines: [l("'Fantasma'  autor_id 99", "'Ghost'  author_id 99")], tone: 'magenta' },
		{ kind: 'chip', id: 'restrict', x: 540, y: 208, lines: [l('RESTRICT: tiene libros, no se borra', 'RESTRICT: it has books, no delete')], tone: 'magenta' },

		// Many to many
		{ kind: 'track', id: 'to-book', points: [[678, 456], [678, 384]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'to-order', points: [[554, 505], [528, 505]], look: 'wire', arrow: true },
		{
			kind: 'table',
			id: 'orders',
			x: 322,
			y: 490,
			rowH: 30,
			name: l('pedidos', 'orders'),
			cols: [34, 76, 92],
			header: ['id', l('cliente', 'customer'), l('fecha', 'order_date')],
			rows: [
				['1', 'Ana', '2025-06-01'],
				['2', 'Bruno', '2025-06-02'],
			],
			marks: [{ id: 'gone', row: 0, tone: 'magenta' }],
		},
		{
			kind: 'table',
			id: 'items',
			x: 556,
			y: 490,
			rowH: 30,
			name: l('detalle', 'order_items'),
			cols: [84, 76, 76],
			header: [l('pedido_id', 'order_id'), l('libro_id', 'book_id'), l('cantidad', 'quantity')],
			rows: [
				['1', '1', '1'],
				['1', '3', '2'],
				['2', '1', '1'],
			],
			marks: [
				{ id: 'key-a0', row: 0, col: 0, tone: 'violet' },
				{ id: 'key-b0', row: 0, col: 1, tone: 'violet' },
				{ id: 'key-a1', row: 1, col: 0, tone: 'violet' },
				{ id: 'key-b1', row: 1, col: 1, tone: 'violet' },
				{ id: 'key-a2', row: 2, col: 0, tone: 'violet' },
				{ id: 'key-b2', row: 2, col: 1, tone: 'violet' },
				{ id: 'gone0', row: 0, tone: 'magenta' },
				{ id: 'gone1', row: 1, tone: 'magenta' },
			],
		},
		{ kind: 'chip', id: 'pair', x: 600, y: 648, lines: [l('clave compuesta: el par no se repite', 'composite key: a pair never repeats')], tone: 'violet' },
		{ kind: 'chip', id: 'cascade', x: 600, y: 648, lines: [l('CASCADE: las hijas se van con el padre', 'CASCADE: children leave with the parent')], tone: 'magenta' },
	],
	anchors: [{ id: 'stop', x: 540, y: 434 }],
	shots: [
		{ id: 'shot-authors', x: 566, y: 224, zoom: 1.38 },
		{ id: 'shot-check', x: 576, y: 310, zoom: 1.3 },
		{ id: 'shot-orders', x: 558, y: 450, zoom: 1.28 },
	],
	start: 'authors-r0',
	answers: [
		{ question: '¿Para qué sirve la clave primaria?', es: 'identifica cada fila', en: 'identifies each row' },
		{ question: '¿Dónde va la clave foránea?', es: 'va en el lado muchos', en: 'goes on the many side' },
		{ question: '¿Comprueba SQLite las claves foráneas?', es: 'no las comprueba por defecto', en: 'does not check them by default' },
		{ question: '¿Qué hace RESTRICT?', es: 'no permite borrar al padre', en: 'does not allow deleting the parent' },
		{ question: '¿Cómo se modela muchos a muchos?', es: 'una tabla intermedia', en: 'a junction table' },
		{ question: '¿Qué hace CASCADE?', es: 'también se borran sus filas hijas', en: 'its child rows are deleted too' },
	],
	chapters: [
		{ id: 'pk', label: l('Clave primaria', 'Primary key') },
		{ id: 'fk', label: l('Clave foránea', 'Foreign key') },
		{ id: 'check', label: l('Comprobación', 'Enforcement') },
		{ id: 'restrict', label: l('RESTRICT', 'RESTRICT') },
		{ id: 'many', label: l('Muchos a muchos', 'Many-to-many') },
		{ id: 'cascade', label: l('CASCADE', 'CASCADE') },
	],
	steps: [
		step({
			id: 'primary',
			chapter: 'pk',
			title: l('Una fila, un número', 'One row, one number'),
			captions: [
				say('Los datos del autor salen de cada libro y viven en su propia tabla, `autores`.', 'The author data leaves every book and lives in its own table, `authors`.'),
				say('La clave primaria `id` identifica cada fila: es única y no puede ser `NULL`.', 'The primary key `id` identifies each row: it is unique and cannot be `NULL`.'),
			],
			cues: (at) => [
				shot(0, 'shot-authors', 1600),
				enter(300, 'authors'),
				enter(1200, 'hl', 'fx'),
				line(1400, 1),
				enter(2400, 'authors-r0'),
				enter(3000, 'authors-r1'),
				run(at(1), 2, 'authors-r0'),
				enter(at(1) + 700, 'authors-pk0'),
				enter(at(1) + 1400, 'authors-pk1'),
				enter(at(1) + 2100, 'pk-note'),
				pulse(at(1) + 3400, 'authors-pk0', 'authors-pk1'),
			],
		}),
		step({
			id: 'foreign',
			chapter: 'fk',
			title: l('Los libros apuntan', 'The books point'),
			captions: [
				say('Un autor escribe muchos libros, así que la clave foránea `autor_id` va en el lado muchos.', 'One author writes many books, so the foreign key `author_id` goes on the many side.'),
				say('Cada libro guarda solo un número; el nombre y el país quedan en un único lugar.', 'Each book stores only a number; the name and country stay in a single place.'),
			],
			cues: (at) => [
				open(0, 1, 2),
				exit(0, 'pk-note'),
				enter(500, 'books', 'hl'),
				line(900, 4),
				run(1700, 5, 'books-r0'),
				enter(2100, 'books-r0', 'books-fk0'),
				draw(2400, 'to-1', 700),
				run(3100, 6, 'books-r1'),
				enter(3500, 'books-r1', 'books-fk1'),
				draw(3800, 'to-1b', 700),
				run(4500, 7, 'books-r2'),
				enter(4900, 'books-r2', 'books-fk2'),
				draw(5200, 'to-2', 700),
				line(at(1), 8),
				type(at(1) + 500, 'head', 400),
				type(at(1) + 900, 'row-0', 400),
				type(at(1) + 1300, 'row-1', 400),
				type(at(1) + 1700, 'row-2', 400),
				enter(at(1) + 2400, 'once'),
				pulse(at(1) + 3200, 'authors-r0'),
			],
		}),
		step({
			id: 'enforce',
			chapter: 'check',
			title: l('La puerta que comprueba', 'The gate that checks'),
			captions: [
				say('SQLite no las comprueba por defecto: actívalas en cada conexión con este `PRAGMA`.', 'SQLite does not check them by default: enable them on every connection with this `PRAGMA`.'),
				say('Un libro del autor 99 no entra: ese número no existe en `autores` y la inserción falla.', 'A book by author 99 does not get in: that number is not in `authors`, so the insert fails.'),
			],
			cues: (at) => [
				open(0, 2, 3),
				exit(0, 'once', 'head', 'row-0', 'row-1', 'row-2'),
				shot(200, 'shot-check', 1500),
				enter(700, 'hl'),
				run(900, 1, 'check'),
				draw(1100, 'check', 800),
				enter(at(1), 'ghost'),
				type(at(1) + 200, 'try', 800),
				move(at(1) + 900, 'ghost', 'stop', 900),
				enter(at(1) + 1700, 'ask'),
				pulse(at(1) + 2300, 'authors-pk0', 'authors-pk1'),
				type(at(1) + 3000, 'err-insert', 600),
				move(at(1) + 3300, 'ghost', 'a-ghost', 800),
			],
		}),
		step({
			id: 'restrict',
			chapter: 'restrict',
			title: l('El padre no se va', 'The parent stays'),
			captions: [
				say('Ahora intentas borrar a Cortázar, que es la fila padre de dos libros.', 'Now you try to delete Cortázar, who is the parent row of two books.'),
				say('Con `ON DELETE RESTRICT` SQLite no permite borrar al padre mientras tenga hijos.', 'With `ON DELETE RESTRICT` SQLite does not allow deleting the parent while it has children.'),
			],
			cues: (at) => [
				open(0, 3, 4),
				exit(0, 'ask', 'check', 'ghost', 'try', 'err-insert'),
				shot(200, 'shot-authors', 1400),
				enter(700, 'hl'),
				run(900, 1, 'authors-r0'),
				enter(1500, 'authors-blocked'),
				pulse(2300, 'authors-r0'),
				flow(at(1), 'to-1', 'to-1b'),
				pulse(at(1) + 700, 'books-fk0', 'books-fk1'),
				enter(at(1) + 1400, 'restrict'),
				type(at(1) + 2200, 'err-delete', 700),
				pulse(at(1) + 3400, 'authors-r0'),
			],
		}),
		step({
			id: 'junction',
			chapter: 'many',
			title: l('Una fila por cada par', 'One row per pair'),
			captions: [
				say('Un pedido tiene varios libros y un libro está en varios pedidos: hace falta una tabla intermedia.', 'An order has many books and a book is in many orders: you need a junction table.'),
				say('`detalle` guarda un par por fila, y ese par es su clave compuesta.', '`order_items` stores one pair per row, and that pair is its composite key.'),
			],
			cues: (at) => [
				open(0, 4, 5),
				exit(0, 'restrict', 'authors-blocked', 'err-delete'),
				shot(200, 'shot-orders', 1800),
				enter(900, 'orders', 'orders-r0', 'orders-r1'),
				enter(1600, 'items', 'hl'),
				line(2000, 4),
				enter(2500, 'items-r0'),
				enter(3000, 'items-r1'),
				enter(3500, 'items-r2'),
				draw(4000, 'to-order', 500),
				draw(4400, 'to-book', 700),
				enter(4600, 'books-sold'),
				line(at(1), 6),
				enter(at(1) + 400, 'items-key-a0', 'items-key-b0'),
				enter(at(1) + 1100, 'items-key-a1', 'items-key-b1'),
				enter(at(1) + 1800, 'items-key-a2', 'items-key-b2'),
				enter(at(1) + 2500, 'pair'),
			],
		}),
		step({
			id: 'cascade',
			chapter: 'cascade',
			title: l('Se van juntos', 'They leave together'),
			captions: [
				say('Borras el pedido 1, cuyo detalle se declaró con `ON DELETE CASCADE`.', 'You delete order 1, whose items were declared with `ON DELETE CASCADE`.'),
				say('Con él también se borran sus filas hijas: desaparecen las dos del pedido 1.', 'Along with it its child rows are deleted too: both rows of order 1 disappear.'),
				say('Solo queda la fila del pedido 2. Usa `CASCADE` con cuidado.', 'Only the row of order 2 remains. Use `CASCADE` with care.'),
			],
			cues: (at) => [
				open(0, 5, 6),
				exit(0, 'pair', 'items-key-a0', 'items-key-b0', 'items-key-a1', 'items-key-b1', 'items-key-a2', 'items-key-b2'),
				enter(700, 'hl'),
				run(900, 1, 'orders-r0'),
				enter(1600, 'orders-gone'),
				enter(at(1), 'items-gone0', 'items-gone1'),
				enter(at(1) + 600, 'cascade'),
				exit(at(1) + 1900, 'orders-r0', 'orders-gone'),
				exit(at(1) + 2600, 'items-r0', 'items-gone0'),
				exit(at(1) + 3300, 'items-r1', 'items-gone1'),
				run(at(2), 2, 'items-r2'),
				type(at(2) + 600, 'left-head', 500),
				type(at(2) + 1200, 'left-row', 500),
			],
		}),
		step({
			id: 'close',
			chapter: 'cascade',
			title: l('Relaciones con reglas', 'Relationships with rules'),
			captions: [
				say('La clave primaria identifica y la foránea referencia: así las tablas se conectan.', 'The primary key identifies and the foreign key references: that is how tables connect.'),
				say('Y `ON DELETE` decide qué pasa al borrar al padre: se bloquea, se propaga o deja `NULL`.', 'And `ON DELETE` decides what happens when the parent goes: blocked, spread or `NULL`.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'cascade', 'fx', 'hl'),
				pulse(900, 'authors-pk0', 'authors-pk1'),
				flow(1600, 'to-1', 'to-1b', 'to-2'),
				flow(2400, 'to-book', 'to-order'),
				pulse(at(1) + 300, 'books-fk0', 'books-fk1', 'books-fk2'),
				pulse(at(1) + 1400, 'items-r2'),
				pulse(at(1) + 2400, 'authors'),
			],
		}),
	],
};
