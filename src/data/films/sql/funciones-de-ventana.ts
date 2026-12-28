import { enter, exit, l, line, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film, Text } from '../types';

// Story: a window looks at several rows and writes its answer next to each one, without
// swallowing any. Then the window changes shape: partitions, an order, a frame, a
// neighbor. Result columns grow beside the rows they belong to.

const ROW = 28;
const rows = (id: string, count: number) => Array.from({ length: count }, (_, i) => `${id}-r${i}`);
const whole = (id: string, count: number, marks: string[] = []) => [id, ...rows(id, count), ...marks.map((m) => `${id}-${m}`)];

/** Puts query `n` in the editor. */
const open = (at: number, n: number): Cues[] => {
	const id = (k: number) => (k === 1 ? '' : `-${k}`);
	return [exit(at, 'hl', `ed${id(n - 1)}`, `file${id(n - 1)}`), enter(at + 300, `ed${id(n)}`, `file${id(n)}`), enter(at + 700, 'hl')];
};

/** A column is a narrow table that stands beside the rows it was computed from. */
const column = (id: string, x: number, y: number, width: number, header: Text, cells: Text[], marks?: { id: string; row: number; tone: 'violet' | 'flow' | 'magenta' }[]) => ({
	kind: 'table' as const,
	id,
	x,
	y,
	rowH: ROW,
	cols: [width],
	header: [header],
	rows: cells.map((cell) => [cell]),
	marks,
});

const HOPSCOTCH = l('Rayuela', 'Hopscotch');
const BESTIARY = l('Bestiario', 'Bestiary');
const NOVEL = l('novela', 'novel');
const STORIES = l('cuento', 'stories');
const PEDRO = 'Pedro Páramo';

export const film: Film = {
	slug: 'funciones-de-ventana-sql',
	course: 'sql',
	lesson: 'funciones-de-ventana',
	title: l('Mirar alrededor sin agrupar', 'Looking around without grouping'),
	description: l(
		'Un corto donde cada fila conserva su detalle y recibe un cálculo: OVER y PARTITION BY, rankings con empates, acumulados con marcos y comparaciones con LAG.',
		'A short film where every row keeps its detail and gets a calculation: OVER and PARTITION BY, rankings with ties, running totals with frames and LAG.',
	),
	language: 'sql',
	programs: [
		{
			file: l('ventana.sql', 'window.sql'),
			source: l(
				`SELECT libro, genero, unidades,
       SUM(unidades) OVER (PARTITION BY genero) AS total_genero,
       SUM(unidades) OVER () AS total
FROM ventas`,
				`SELECT book, genre, units,
       SUM(units) OVER (PARTITION BY genre) AS genre_total,
       SUM(units) OVER () AS total
FROM sales`,
			),
		},
		{
			file: l('ranking.sql', 'ranking.sql'),
			source: l(
				`SELECT libro, unidades,
       ROW_NUMBER() OVER (ORDER BY unidades DESC, libro)
           AS numero,
       RANK()       OVER (ORDER BY unidades DESC) AS puesto,
       DENSE_RANK() OVER (ORDER BY unidades DESC) AS puesto_denso
FROM ventas
ORDER BY unidades DESC, libro;`,
				`SELECT book, units,
       ROW_NUMBER() OVER (ORDER BY units DESC, book)
           AS row_num,
       RANK()       OVER (ORDER BY units DESC) AS position,
       DENSE_RANK() OVER (ORDER BY units DESC) AS dense_position
FROM sales
ORDER BY units DESC, book;`,
			),
		},
		{
			file: l('mejores.sql', 'best.sql'),
			source: l(
				`SELECT genero, libro, mes, unidades
FROM ranking
WHERE n <= 2
ORDER BY genero, n;`,
				`SELECT genre, book, month, units
FROM ranking
WHERE n <= 2
ORDER BY genre, n;`,
			),
		},
		{
			file: l('marco.sql', 'frame.sql'),
			source: l(`SELECT mes, unidades,
       SUM(unidades) OVER (
           ORDER BY mes
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS acumulado,
       ROUND(AVG(unidades) OVER (
           ORDER BY mes
           ROWS BETWEEN 1 PRECEDING AND CURRENT ROW
       ), 1) AS media_movil
FROM por_mes
ORDER BY mes;`, `SELECT month, units,
       SUM(units) OVER (
           ORDER BY month
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_total,
       ROUND(AVG(units) OVER (
           ORDER BY month
           ROWS BETWEEN 1 PRECEDING AND CURRENT ROW
       ), 1) AS moving_average
FROM by_month
ORDER BY month;`),
		},
		{
			file: l('media.sql', 'average.sql'),
			source: l(`SELECT mes, unidades,
       SUM(unidades) OVER (
           ORDER BY mes
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS acumulado,
       ROUND(AVG(unidades) OVER (
           ORDER BY mes
           ROWS BETWEEN 1 PRECEDING AND CURRENT ROW
       ), 1) AS media_movil
FROM por_mes
ORDER BY mes;`, `SELECT month, units,
       SUM(units) OVER (
           ORDER BY month
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_total,
       ROUND(AVG(units) OVER (
           ORDER BY month
           ROWS BETWEEN 1 PRECEDING AND CURRENT ROW
       ), 1) AS moving_average
FROM by_month
ORDER BY month;`),
		},
		{
			file: l('cambio.sql', 'change.sql'),
			source: l(
				`SELECT mes, unidades,
       LAG(unidades) OVER (ORDER BY mes) AS anterior,
       unidades - LAG(unidades) OVER (ORDER BY mes) AS cambio
FROM por_mes
ORDER BY mes;`,
				`SELECT month, units,
       LAG(units) OVER (ORDER BY month) AS previous,
       units - LAG(units) OVER (ORDER BY month) AS change
FROM by_month
ORDER BY month;`,
			),
		},
	],
	console: [
		{ id: 'n-keep', row: 0, text: l('7 filas entran, 7 filas salen', '7 rows in, 7 rows out') },
		{ id: 'n-top', row: 0, text: l('4 filas: las 2 mejores de cada género', '4 rows: the best 2 of each genre') },
	],
	scene: [
		{
			kind: 'table',
			id: 'sales',
			x: 340,
			y: 170,
			rowH: ROW,
			name: l('ventas', 'sales'),
			cols: [110, 68, 74],
			header: [l('libro', 'book'), l('genero', 'genre'), l('unidades', 'units')],
			rows: [
				[HOPSCOTCH, NOVEL, '8'],
				[PEDRO, NOVEL, '8'],
				['Ficciones', STORIES, '6'],
				[HOPSCOTCH, NOVEL, '4'],
				[BESTIARY, STORIES, '9'],
				[PEDRO, NOVEL, '7'],
				['Ficciones', STORIES, '3'],
			],
			marks: [
				{ id: 'n0', row: 0, tone: 'flow' },
				{ id: 'n1', row: 1, tone: 'flow' },
				{ id: 'c2', row: 2, tone: 'violet' },
				{ id: 'n3', row: 3, tone: 'flow' },
				{ id: 'c4', row: 4, tone: 'violet' },
				{ id: 'n5', row: 5, tone: 'flow' },
				{ id: 'c6', row: 6, tone: 'violet' },
			],
		},
		column('gtotal', 598, 170, 112, l('total_genero', 'genre_total'), ['27', '27', '18', '27', '18', '27', '18']),
		column('total', 718, 170, 58, 'total', ['45', '45', '45', '45', '45', '45', '45']),

		// Ranking: the same rows, ordered inside the window
		{
			kind: 'table',
			id: 'sorted',
			x: 322,
			y: 170,
			rowH: ROW,
			cols: [110, 74],
			header: [l('libro', 'book'), l('unidades', 'units')],
			rows: [
				[BESTIARY, '9'],
				[l(PEDRO, 'Hopscotch'), '8'],
				[l('Rayuela', PEDRO), '8'],
				[PEDRO, '7'],
				['Ficciones', '6'],
				[HOPSCOTCH, '4'],
				['Ficciones', '3'],
			],
			marks: [
				{ id: 't1', row: 1, tone: 'magenta' },
				{ id: 't2', row: 2, tone: 'magenta' },
			],
		},
		column('number', 514, 170, 70, l('numero', 'row_num'), ['1', '2', '3', '4', '5', '6', '7']),
		column('rank', 592, 170, 76, l('puesto', 'position'), ['1', '2', '2', '4', '5', '6', '7']),
		column('dense', 676, 170, 120, l('puesto_denso', 'dense_position'), ['1', '2', '2', '3', '4', '5', '6']),

		// Top two per genre
		{
			kind: 'table',
			id: 'ranking',
			x: 362,
			y: 170,
			rowH: ROW,
			name: 'ranking',
			cols: [70, 110, 70, 74, 32],
			header: [l('genero', 'genre'), l('libro', 'book'), l('mes', 'month'), l('unidades', 'units'), 'n'],
			rows: [
				[STORIES, BESTIARY, '2025-02', '9', '1'],
				[STORIES, 'Ficciones', '2025-01', '6', '2'],
				[STORIES, 'Ficciones', '2025-03', '3', '3'],
				[NOVEL, l(PEDRO, 'Hopscotch'), '2025-01', '8', '1'],
				[NOVEL, l('Rayuela', PEDRO), '2025-01', '8', '2'],
				[NOVEL, PEDRO, '2025-03', '7', '3'],
				[NOVEL, HOPSCOTCH, '2025-02', '4', '4'],
			],
			marks: [
				{ id: 'out2', row: 2, tone: 'magenta' },
				{ id: 'out5', row: 5, tone: 'magenta' },
				{ id: 'out6', row: 6, tone: 'magenta' },
			],
		},

		// Months: frames and neighbors
		{
			kind: 'table',
			id: 'months',
			x: 340,
			y: 440,
			rowH: ROW,
			name: l('por_mes', 'by_month'),
			cols: [76, 74],
			header: [l('mes', 'month'), l('unidades', 'units')],
			rows: [
				['2025-01', '22'],
				['2025-02', '13'],
				['2025-03', '10'],
			],
			marks: [
				{ id: 'f0', row: 0, tone: 'violet' },
				{ id: 'f1', row: 1, tone: 'violet' },
				{ id: 'f2', row: 2, tone: 'violet' },
			],
		},
		column('running', 500,  440, 120, l('acumulado', 'running_total'), ['22', '35', '45']),
		column('average', 628,  440, 130, l('media_movil', 'moving_average'), ['22.0', '17.5', '11.5']),
		column('previous', 500,  440, 120, l('anterior', 'previous'), ['NULL', '22', '13']),
		column('change', 628,  440, 130, l('cambio', 'change'), ['NULL', '-9', '-3']),
		{ kind: 'chip', id: 'keep', x: 540, y: 438, lines: [l('ninguna fila se colapsa', 'no row is collapsed')], tone: 'flow' },
		{ kind: 'chip', id: 'ties', x: 560, y: 438, lines: [l('empate en 8 unidades', 'a tie at 8 units')], tone: 'magenta' },
		{ kind: 'chip', id: 'late', x: 540, y: 438, lines: [l('WHERE corre antes que la ventana: usa una CTE', 'WHERE runs before the window: use a CTE')], tone: 'violet' },
	],
	shots: [
		{ id: 'shot-window', x: 558, y: 300, zoom: 1.34 },
		{ id: 'shot-rank', x: 559, y: 300, zoom: 1.3 },
		{ id: 'shot-top', x: 542, y: 300, zoom: 1.36 },
		{ id: 'shot-month', x: 550, y: 482, zoom: 1.4 },
	],
	start: 'sales-r0',
	answers: [
		{ question: '¿En qué se diferencia de GROUP BY?', es: 'cada fila conserva su detalle', en: 'each row keeps its detail' },
		{ question: '¿Qué hace PARTITION BY?', es: 'separa las filas en grupos', en: 'splits the rows into groups' },
		{ question: '¿Qué pasa con los empates en RANK?', es: 'repite el puesto y deja un hueco', en: 'repeats the position and leaves a gap' },
		{ question: '¿Cómo filtrar por una ventana?', es: 'se envuelve en una CTE', en: 'wrap it in a CTE' },
		{ question: '¿Qué es el marco?', es: 'qué filas entran en el cálculo', en: 'which rows enter the calculation' },
		{ question: '¿Qué trae LAG?', es: 'el valor de la fila anterior', en: 'the value from the previous row' },
	],
	chapters: [
		{ id: 'over', label: l('OVER', 'OVER') },
		{ id: 'rank', label: l('Rankings', 'Rankings') },
		{ id: 'top', label: l('Top por grupo', 'Top per group') },
		{ id: 'frame', label: l('Marcos', 'Frames') },
		{ id: 'lag', label: l('LAG', 'LAG') },
		{ id: 'close', label: l('Resumen', 'Recap') },
	],
	steps: [
		step({
			id: 'partition',
			chapter: 'over',
			title: l('Una ventana por género', 'A window per genre'),
			captions: [
				say('`OVER` convierte la suma en una ventana: cada fila conserva su detalle y recibe el total.', '`OVER` turns the sum into a window: each row keeps its detail and receives the total.'),
				say('`PARTITION BY genero` separa las filas en grupos: novela suma 27 y cuento 18.', '`PARTITION BY genre` splits the rows into groups: novel adds 27 and stories 18.'),
			],
			cues: (at) => [
				shot(0, 'shot-window', 1400),
				enter(200, 'sales', ...rows('sales', 7)),
				enter(1000, 'hl', 'fx'),
				line(1100, 2),
				enter(1500, 'gtotal'),
				run(at(1), 2, 'sales-r0'),
				enter(at(1) + 500, 'sales-n0', 'sales-n1', 'sales-n3', 'sales-n5'),
				enter(at(1) + 1100, 'gtotal-r0', 'gtotal-r1', 'gtotal-r3', 'gtotal-r5'),
				run(at(1) + 2200, 2, 'sales-r2'),
				enter(at(1) + 2700, 'sales-c2', 'sales-c4', 'sales-c6'),
				enter(at(1) + 3300, 'gtotal-r2', 'gtotal-r4', 'gtotal-r6'),
			],
		}),
		step({
			id: 'total',
			chapter: 'over',
			title: l('Sin colapsar', 'Without collapsing'),
			captions: [
				say('Un `OVER ()` vacío usa todas las filas: la columna `total` repite 45 en cada una.', 'An empty `OVER ()` uses every row: the `total` column repeats 45 on each one.'),
				say('A diferencia de `GROUP BY`, las siete filas siguen ahí, ninguna se pierde.', 'Unlike `GROUP BY`, all seven rows are still there; none is lost.'),
			],
			cues: (at) => [
				line(100, 3),
				enter(400, 'total'),
				rows('total', 7).map((row, i) => enter(900 + i * 350, row)),
				type(at(1), 'n-keep', 700),
				enter(at(1) + 700, 'keep'),
				line(at(1) + 1000, 4),
				pulse(at(1) + 1600, ...rows('sales', 7)),
			],
		}),
		step({
			id: 'rank',
			chapter: 'rank',
			title: l('Tres formas de ordenar', 'Three ways to rank'),
			captions: [
				say('Con `ORDER BY` la ventana ordena. `ROW_NUMBER` numera sin repetir nunca.', 'With `ORDER BY` the window has an order. `ROW_NUMBER` numbers without ever repeating.'),
				say('En el empate, `RANK` repite el puesto y deja un hueco; `DENSE_RANK` repite sin huecos.', 'On a tie, `RANK` repeats the position and leaves a gap; `DENSE_RANK` leaves no gap.'),
			],
			cues: (at) => [
				exit(0, ...whole('sales', 7, ['n0', 'n1', 'c2', 'n3', 'c4', 'n5', 'c6']), ...whole('gtotal', 7), ...whole('total', 7), 'keep', 'n-keep'),
				open(0, 2),
				exit(0, 'fx'),
				shot(200, 'shot-rank', 1400),
				enter(600, 'sorted', ...rows('sorted', 7)),
				enter(1400, 'number'),
				line(1500, 2),
				rows('number', 7).map((row, i) => enter(1800 + i * 250, row)),
				enter(at(1), 'sorted-t1', 'sorted-t2', 'ties'),
				line(at(1) + 500, 4),
				enter(at(1) + 700, 'rank'),
				rows('rank', 7).map((row, i) => enter(at(1) + 1000 + i * 200, row)),
				line(at(1) + 2700, 5),
				enter(at(1) + 2900, 'dense'),
				rows('dense', 7).map((row, i) => enter(at(1) + 3200 + i * 200, row)),
			],
		}),
		step({
			id: 'top',
			chapter: 'top',
			title: l('Las dos mejores', 'The best two'),
			captions: [
				say('No puedes filtrar una ventana en `WHERE`: se envuelve en una CTE que numera por género.', 'You cannot filter a window in `WHERE`: wrap it in a CTE that numbers by genre.'),
				say('Fuera, `WHERE n <= 2` deja las dos mejores ventas de cada género.', 'Outside it, `WHERE n <= 2` leaves the two best sales of each genre.'),
			],
			cues: (at) => [
				exit(0, ...whole('sorted', 7, ['t1', 't2']), ...whole('number', 7), ...whole('rank', 7), ...whole('dense', 7), 'ties'),
				open(0, 3),
				shot(200, 'shot-top', 1400),
				enter(600, 'ranking'),
				rows('ranking', 7).map((row, i) => enter(1000 + i * 280, row)),
				line(1200, 2),
				enter(3200, 'late'),
				line(at(1), 3),
				enter(at(1) + 400, 'ranking-out2', 'ranking-out5', 'ranking-out6'),
				exit(at(1) + 2000, 'ranking-r2', 'ranking-out2', 'ranking-r5', 'ranking-out5', 'ranking-r6', 'ranking-out6'),
				type(at(1) + 2800, 'n-top', 700),
				pulse(at(1) + 3600, 'ranking-r0', 'ranking-r1', 'ranking-r3', 'ranking-r4'),
			],
		}),
		step({
			id: 'running',
			chapter: 'frame',
			title: l('El marco crece', 'The frame grows'),
			captions: [
				say('El marco dice qué filas entran en el cálculo. Aquí, desde el principio hasta la actual.', 'The frame says which rows enter the calculation: here, from the start to the current one.'),
				say('Así la suma va creciendo mes a mes: 22, 35 y 45.', 'So the sum grows month by month: 22, 35 and then 45.'),
			],
			cues: (at) => [
				exit(0, ...whole('ranking', 7).filter((id) => !/r[256]$/.test(id)), 'late', 'n-top'),
				open(0, 4),
				shot(200, 'shot-month', 1500),
				enter(700, 'months', ...rows('months', 3), 'running'),
				move(0, 'fx', 'a-months-r0', 100),
				enter(1500, 'fx'),
				line(1600, 4),
				run(2200, 1, 'months-r0'),
				enter(2800, 'months-f0', 'running-r0'),
				run(at(1), 1, 'months-r1'),
				enter(at(1) + 600, 'months-f1', 'running-r1'),
				run(at(1) + 1700, 1, 'months-r2'),
				enter(at(1) + 2300, 'months-f2', 'running-r2'),
			],
		}),
		step({
			id: 'moving',
			chapter: 'frame',
			title: l('Un marco corto', 'A short frame'),
			captions: [
				say('Con `1 PRECEDING` el marco solo abarca la fila anterior y la actual.', 'With `1 PRECEDING` the frame only covers the previous row and the current one.'),
				say('La media de ese marco móvil da 22.0, 17.5 y 11.5.', 'The average over that moving frame gives 22.0, 17.5 and 11.5.'),
			],
			cues: (at) => [
				exit(0, 'months-f0', 'months-f1', 'months-f2'),
				open(0, 5),
				enter(800, 'average'),
				line(900, 8),
				run(1300, 1, 'months-r0'),
				enter(1900, 'months-f0', 'average-r0'),
				run(at(1), 1, 'months-r1'),
				enter(at(1) + 600, 'months-f1', 'average-r1'),
				run(at(1) + 1800, 1, 'months-r2'),
				exit(at(1) + 2300, 'months-f0'),
				enter(at(1) + 2500, 'months-f2', 'average-r2'),
			],
		}),
		step({
			id: 'lag',
			chapter: 'lag',
			title: l('Mirar al vecino', 'Looking at the neighbor'),
			captions: [
				say('`LAG` trae el valor de la fila anterior; en la primera no hay nada: `NULL`.', '`LAG` brings the value from the previous row; the first has nothing: `NULL`.'),
				say('Restando obtienes el cambio: de 22 a 13 bajó 9, y de 13 a 10 bajó 3.', 'Subtracting gives the change: from 22 to 13 it fell 9, and from 13 to 10 it fell 3.'),
			],
			cues: (at) => [
				exit(0, ...whole('running', 3), ...whole('average', 3), 'months-f1', 'months-f2'),
				open(0, 6),
				enter(800, 'previous'),
				line(1000, 2),
				run(1400, 2, 'months-r0'),
				enter(1900, 'previous-r0'),
				run(2400, 2, 'months-r1'),
				enter(2900, 'previous-r1'),
				run(3400, 2, 'months-r2'),
				enter(3900, 'previous-r2'),
				enter(at(1), 'change'),
				line(at(1) + 200, 3),
				enter(at(1) + 600, 'change-r0'),
				enter(at(1) + 1300, 'change-r1'),
				enter(at(1) + 2000, 'change-r2'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Calcular sin perder', 'Compute without losing'),
			captions: [
				say('La ventana calcula sobre un conjunto de filas sin juntarlas en una sola.', 'A window computes over a set of rows without merging them into one.'),
				say('Y recuerda: el `ORDER BY` de `OVER` ordena la ventana, no el resultado final.', 'And remember: the `ORDER BY` in `OVER` sorts the window, not the final result.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'fx', 'hl'),
				enter(500, 'sales', ...rows('sales', 7)),
				enter(1100, 'gtotal', ...rows('gtotal', 7)),
				enter(1700, 'total', ...rows('total', 7)),
				pulse(3200, 'previous'),
				pulse(at(1), 'change'),
				pulse(at(1) + 1400, ...rows('gtotal', 7)),
			],
		}),
	],
};
