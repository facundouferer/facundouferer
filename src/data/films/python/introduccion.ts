import { draw, enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem } from '../types';

// Story: the journey of one file. The interpreter first reads all of it, then runs it line
// by line: each line travels to the check, to the interpreter and leaves its mark on screen.
// Comments are set aside, a syntax error stops everything before it starts and a
// `NameError` only shows up while the program runs.

const tile = (id: string, x: number, n: string, tone: 'flow' | 'magenta' | 'ghost' = 'flow'): SceneItem => ({
	kind: 'box',
	id,
	x,
	y: 120,
	w: 34,
	d: 19,
	h: 12,
	tone,
	top: n,
	travels: true,
});

/** A line leaves the shelf, crosses the check and lands on the interpreter. */
const feed = (at: number, id: string): Cues[] => [move(at, id, 'on-check', 700), pulse(at + 700, 'check'), move(at + 1100, id, 'on-run', 700), pulse(at + 1800, 'run')];

export const film: Film = {
	slug: 'introduccion-python',
	course: 'python',
	lesson: 'introduccion',
	title: l('El viaje de un archivo .py', 'The journey of a .py file'),
	description: l(
		'Un corto que sigue un programa desde el archivo hasta la pantalla: el intérprete lo revisa entero, lo ejecuta línea por línea y avisa de dos errores distintos.',
		'A short film that follows a program from its file to the screen: the interpreter checks all of it, runs it line by line and reports two different errors.',
	),
	language: 'python',
	programs: [
		{
			file: l('hola.py', 'hello.py'),
			source: l(
				`print("Hola, mundo")
print("Estoy aprendiendo Python")`,
				`print("Hello, world")
print("I am learning Python")`,
			),
		},
		{
			file: l('reporte.py', 'report.py'),
			source: l(
				`# Encabezado del reporte
print("Ventas del día")  # título visible para el usuario
# print("Esta línea está desactivada")
print("Fin")`,
				`# Report header
print("Sales of the day")  # title visible to the user
# print("This line is disabled")
print("End")`,
			),
		},
		{
			file: l('errores.py', 'errors.py'),
			source: l(
				`print("Primera línea")
print("Falta cerrar las comillas)`,
				`print("First line")
print("The quotes are not closed)`,
			),
		},
		{
			file: l('nombre.py', 'name.py'),
			source: l(`prin("Hola")`, `prin("Hello")`),
		},
	],
	console: [
		{ id: 'cmd', row: 0, text: l('$ python3 hola.py', '$ python3 hello.py'), look: 'cmd' },
		{ id: 'out-0', row: 1, text: l('Hola, mundo', 'Hello, world') },
		{ id: 'out-1', row: 2, text: l('Estoy aprendiendo Python', 'I am learning Python') },
		{ id: 'rep-0', row: 0, text: l('Ventas del día', 'Sales of the day') },
		{ id: 'rep-1', row: 1, text: l('Fin', 'End') },
		{ id: 'syn-0', row: 0, text: l('  File "errores.py", line 2', '  File "errors.py", line 2'), look: 'err' },
		{ id: 'syn-1', row: 1, text: 'SyntaxError: unterminated string literal (detected at line 2)', look: 'err' },
		{ id: 'name-0', row: 0, text: l('  File "nombre.py", line 1', '  File "name.py", line 1'), look: 'err' },
		{ id: 'name-1', row: 1, text: "NameError: name 'prin' is not defined. Did you mean: 'print'?", look: 'err' },
	],
	scene: [
		{ kind: 'track', id: 'down-1', points: [[640, 158], [640, 248]], arrow: true },
		{ kind: 'track', id: 'down-2', points: [[640, 318], [640, 372]], arrow: true },
		{ kind: 'track', id: 'down-3', points: [[640, 468], [640, 528]], arrow: true },
		{ kind: 'text', id: 'shelf', x: 640, y: 66, text: l('tu archivo .py', 'your .py file') },
		{ kind: 'box', id: 'check', x: 640, y: 282, w: 60, d: 30, tone: 'steel', name: l('revisa todo', 'checks all') },
		{ kind: 'box', id: 'check-bad', x: 640, y: 282, w: 60, d: 30, tone: 'magenta' },
		{ kind: 'box', id: 'run', x: 640, y: 432, w: 70, d: 34, h: 20, tone: 'violet', name: l('intérprete', 'interpreter') },
		{ kind: 'box', id: 'skip', x: 858, y: 432, w: 50, d: 26, tone: 'ghost', label: l('se ignora', 'ignored') },
		{ kind: 'shape', id: 'screen', x: 420, y: 530, d: 'M0 0 H440 V128 H0 Z', tone: 'steel', fill: true },
		{ kind: 'text', id: 'screen-name', x: 432, y: 670, text: l('pantalla', 'screen'), align: 'start', tone: 'steel' },

		{ kind: 'text', id: 'shown-0', x: 446, y: 560, text: l('Hola, mundo', 'Hello, world'), look: 'value', align: 'start', tone: 'flow' },
		{ kind: 'text', id: 'shown-1', x: 446, y: 594, text: l('Estoy aprendiendo Python', 'I am learning Python'), look: 'value', align: 'start', tone: 'flow' },
		{ kind: 'text', id: 'sale-0', x: 446, y: 560, text: l('Ventas del día', 'Sales of the day'), look: 'value', align: 'start', tone: 'flow' },
		{ kind: 'text', id: 'sale-1', x: 446, y: 594, text: l('Fin', 'End'), look: 'value', align: 'start', tone: 'flow' },
		{ kind: 'chip', id: 'nothing', x: 640, y: 594, lines: [l('no se ejecutó ni una línea', 'not a single line ran')], tone: 'magenta' },

		{ kind: 'chip', id: 'no-compile', x: 832, y: 282, lines: [l('sin compilar', 'no compile step'), l('a mano', 'by hand')], tone: 'flow' },
		{ kind: 'chip', id: 'order', x: 448, y: 432, lines: [l('de arriba', 'top to'), l('hacia abajo', 'bottom')], tone: 'flow' },
		{ kind: 'chip', id: 'no-quotes', x: 640, y: 634, lines: [l('sin las comillas', 'without the quotes')], tone: 'violet' },
		{ kind: 'chip', id: 'unclosed', x: 832, y: 282, lines: [l('comilla', 'unclosed'), l('sin cerrar', 'quote')], tone: 'magenta' },
		{ kind: 'chip', id: 'unknown', x: 832, y: 432, lines: [l('no conoce', 'knows no'), 'prin'], tone: 'magenta' },
		{ kind: 'chip', id: 'last-line', x: 640, y: 640, lines: [l('lee primero la última línea', 'read the last line first')], tone: 'violet' },

		tile('t1', 580, '1'),
		tile('t2', 700, '2'),
		tile('c1', 460, '1', 'ghost'),
		tile('c2', 580, '2'),
		tile('c3', 700, '3', 'ghost'),
		tile('c4', 820, '4'),
		tile('s1', 580, '1'),
		tile('s2', 700, '2', 'magenta'),
		tile('n1', 640, '1', 'magenta'),
	],
	anchors: [
		{ id: 'on-check', x: 640, y: 282 },
		{ id: 'on-run', x: 640, y: 432 },
		{ id: 'on-skip', x: 858, y: 432 },
	],
	shots: [
		{ id: 'shot-top', x: 640, y: 262, zoom: 1.25 },
		{ id: 'shot-run', x: 640, y: 440, zoom: 1.22 },
	],
	start: 'check',
	answers: [
		{ question: '¿Qué hace el intérprete?', es: 'lee tu archivo y lo ejecuta', en: 'reads your file and runs it' },
		{ question: '¿En qué orden corren las líneas?', es: 'de arriba hacia abajo', en: 'from top to bottom' },
		{ question: '¿Qué muestra print de una cadena?', es: 'sin las comillas', en: 'without the quotes' },
		{ question: '¿Qué hace Python con un comentario?', es: 'lo ignora', en: 'ignores it' },
		{ question: '¿Cuándo se detecta un SyntaxError?', es: 'antes de ejecutar la primera línea', en: 'before running the first line' },
		{ question: '¿Cuándo aparece un NameError?', es: 'recién durante la ejecución', en: 'only during execution' },
	],
	chapters: [
		{ id: 'file', label: l('El archivo', 'The file') },
		{ id: 'order', label: l('Línea por línea', 'Line by line') },
		{ id: 'comments', label: l('Comentarios', 'Comments') },
		{ id: 'syntax', label: l('SyntaxError', 'SyntaxError') },
		{ id: 'name', label: l('NameError', 'NameError') },
		{ id: 'close', label: l('El recorrido', 'The route') },
	],
	steps: [
		// ─── Scene 1. The interpreter ───────────────────────────────────────
		step({
			id: 'interpreter',
			chapter: 'file',
			title: l('De un archivo a la acción', 'From a file to action'),
			captions: [
				say('Tú escribes un archivo de texto `.py` con instrucciones.', 'You write a `.py` text file with instructions.'),
				say('El intérprete lee tu archivo y lo ejecuta, sin que compiles nada a mano.', 'The interpreter reads your file and runs it, with nothing to compile by hand.'),
			],
			cues: (at) => [
				shot(0, 'shot-top', 1600),
				enter(300, 'shelf', 't1', 't2'),
				enter(900, 'hl'),
				pulse(1400, 't1'),
				pulse(1900, 't2'),
				draw(at(1), 'down-1', 500),
				enter(at(1) + 500, 'check'),
				draw(at(1) + 800, 'down-2', 500),
				enter(at(1) + 1300, 'run'),
				enter(at(1) + 2000, 'no-compile'),
				pulse(at(1) + 2800, 'run'),
			],
		}),
		step({
			id: 'check',
			chapter: 'file',
			title: l('Primero revisa todo', 'First it checks everything'),
			captions: [
				say('Antes de ejecutar, revisa que todo el archivo esté bien escrito.', 'Before running, it checks that the whole file is well written.'),
				say('Pasan las dos líneas: la sintaxis está bien y el programa puede arrancar.', 'Both lines pass: the syntax is fine and the program can start.'),
			],
			cues: (at) => [
				exit(0, 'no-compile', 'hl'),
				type(300, 'cmd', 800),
				move(1000, 't1', 'on-check', 700),
				pulse(1700, 'check'),
				move(2100, 't1', 'a-t1', 600),
				move(2300, 't2', 'on-check', 700),
				pulse(3000, 'check'),
				move(3400, 't2', 'a-t2', 600),
				pulse(at(1) + 500, 'check'),
				pulse(at(1) + 1500, 't1', 't2'),
				pulse(at(1) + 2600, 'run'),
			],
		}),

		// ─── Scene 2. Line by line ──────────────────────────────────────────
		step({
			id: 'first-line',
			chapter: 'order',
			title: l('La primera línea', 'The first line'),
			captions: [
				say('Las líneas se ejecutan en orden, de arriba hacia abajo, una por una.', 'Lines run in order, from top to bottom, one at a time.'),
				say('`print` recibe la cadena entre paréntesis y la muestra sin las comillas.', '`print` receives the string between parentheses and shows it without the quotes.'),
			],
			cues: (at) => [
				shot(0, 'shot-run', 1600),
				draw(200, 'down-3', 500),
				enter(500, 'screen', 'screen-name', 'order'),
				enter(900, 'hl', 'fx'),
				move(1000, 'fx', 'a-run', 800),
				line(1000, 1),
				feed(1200, 't1'),
				enter(at(1) + 300, 'shown-0'),
				type(at(1) + 300, 'out-0', 600),
				enter(at(1) + 1100, 'no-quotes'),
				exit(at(1) + 2000, 't1'),
			],
		}),
		step({
			id: 'second-line',
			chapter: 'order',
			title: l('La siguiente', 'The next one'),
			captions: [
				say('Terminada la primera, el intérprete pasa a la línea 2 y hace lo mismo.', 'With the first one done, the interpreter moves to line 2 and does the same.'),
				say('No hace falta terminar las líneas con punto y coma: una instrucción por línea.', 'No need to end lines with a semicolon: one instruction per line.'),
			],
			cues: (at) => [
				exit(0, 'no-quotes'),
				line(200, 2),
				feed(400, 't2'),
				enter(2600, 'shown-1'),
				type(2600, 'out-1', 800),
				exit(3600, 't2'),
				pulse(at(1) + 500, 'shown-0'),
				pulse(at(1) + 1400, 'shown-1'),
				pulse(at(1) + 2500, 'order'),
			],
		}),

		// ─── Scene 3. Comments ──────────────────────────────────────────────
		step({
			id: 'comments',
			chapter: 'comments',
			title: l('Lo que sigue a #', 'Whatever follows #'),
			captions: [
				say('Todo lo que sigue a `#` es un comentario: Python lo ignora.', 'Everything after `#` is a comment: Python ignores it.'),
				say('Las líneas 1 y 3 se apartan. La 2 y la 4 sí llegan a la pantalla.', 'Lines 1 and 3 are set aside. Lines 2 and 4 do reach the screen.'),
			],
			cues: (at) => [
				exit(0, 'shown-0', 'shown-1', 'out-0', 'out-1', 'cmd', 'order', 'ed', 'file', 'hl'),
				enter(300, 'ed-2', 'file-2', 'skip', 'c1', 'c2', 'c3', 'c4'),
				enter(700, 'hl'),
				line(800, 1),
				move(1000, 'c1', 'on-skip', 1100),
				line(at(1), 2),
				feed(at(1) + 100, 'c2'),
				enter(at(1) + 2100, 'sale-0'),
				type(at(1) + 2100, 'rep-0', 400),
				exit(at(1) + 2300, 'c2'),
				line(at(1) + 2600, 3),
				exit(at(1) + 2500, 'c1'),
				move(at(1) + 2700, 'c3', 'on-skip', 900),
				line(at(1) + 3800, 4),
				feed(at(1) + 3800, 'c4'),
				enter(at(1) + 5800, 'sale-1'),
				type(at(1) + 5800, 'rep-1', 300),
				exit(at(1) + 6000, 'c4'),
			],
		}),

		// ─── Scene 4. A syntax error ────────────────────────────────────────
		step({
			id: 'syntax-error',
			chapter: 'syntax',
			title: l('Se frena antes de empezar', 'It stops before starting'),
			captions: [
				say('En la línea 2 falta cerrar las comillas: eso es un `SyntaxError`.', 'Line 2 never closes its quotes: that is a `SyntaxError`.'),
				say('Python lo detecta al revisar, antes de ejecutar la primera línea.', 'Python finds it while checking, before running the first line.'),
				say('Por eso la pantalla queda vacía y el error dice en qué línea está.', 'So the screen stays empty and the error says which line it is on.'),
			],
			cues: (at) => [
				exit(0, 'sale-0', 'sale-1', 'rep-0', 'rep-1', 'c3', 'skip', 'fx', 'ed-2', 'file-2', 'hl'),
				shot(0, 'shot-top', 1400),
				enter(300, 'ed-3', 'file-3', 's1', 's2'),
				enter(700, 'hl'),
				line(800, 2),
				move(1400, 's1', 'on-check', 700),
				pulse(2100, 'check'),
				move(2500, 's1', 'a-s1', 600),
				move(at(1), 's2', 'on-check', 800),
				enter(at(1) + 900, 'check-bad', 'unclosed'),
				type(at(1) + 1500, 'syn-0', 500),
				type(at(1) + 2000, 'syn-1', 900),
				shot(at(2), 'shot-run', 1500),
				enter(at(2) + 800, 'nothing'),
				pulse(at(2) + 1800, 'run'),
				pulse(at(2) + 2600, 's1'),
			],
		}),

		// ─── Scene 5. An error while running ────────────────────────────────
		step({
			id: 'name-error',
			chapter: 'name',
			title: l('Falla mientras corre', 'It fails while running'),
			captions: [
				say('Aquí la sintaxis es válida: `prin("Hola")` pasa la revisión.', 'Here the syntax is valid: `prin("Hello")` passes the check.'),
				say('Pero al ejecutar, Python no conoce nada llamado `prin`.', 'But when it runs, Python knows nothing called `prin`.'),
				say('Este `NameError` aparece recién durante la ejecución, no antes.', 'This `NameError` shows up only during execution, not before.'),
			],
			cues: (at) => [
				exit(0, 'nothing', 'unclosed', 'check-bad', 's1', 's2', 'syn-0', 'syn-1', 'ed-3', 'file-3', 'hl'),
				enter(300, 'ed-4', 'file-4', 'n1'),
				enter(700, 'hl'),
				line(800, 1),
				move(1300, 'n1', 'on-check', 700),
				pulse(2000, 'check'),
				move(at(1), 'n1', 'on-run', 800),
				pulse(at(1) + 900, 'run'),
				enter(at(1) + 1400, 'unknown', 'fx'),
				type(at(2), 'name-0', 500),
				type(at(2) + 500, 'name-1', 900),
				pulse(at(2) + 1800, 'unknown'),
			],
		}),
		step({
			id: 'read-error',
			chapter: 'name',
			title: l('Lee la última línea', 'Read the last line'),
			captions: [
				say('Ante cualquier error, lee la última línea del mensaje: dice qué pasó.', 'With any error, read the last line of the message: it says what happened.'),
				say('Después busca el número de línea y corrige ahí.', 'Then look for the line number and fix it there.'),
			],
			cues: (at) => [
				enter(400, 'last-line'),
				pulse(900, 'name-1'),
				pulse(2000, 'name-1'),
				pulse(3200, 'last-line'),
				pulse(at(1) + 300, 'name-0'),
				pulse(at(1) + 1100, 'run'),
				pulse(at(1) + 2000, 'n1'),
			],
		}),

		// ─── Scene 6. The whole route ───────────────────────────────────────
		step({
			id: 'close',
			chapter: 'close',
			title: l('El recorrido completo', 'The whole route'),
			captions: [
				say('Ese es el camino: escribes el archivo, se revisa entero y se ejecuta.', 'That is the route: you write the file, it is checked whole and then it runs.'),
				say('Ejecútalo con `python3` y el nombre del archivo, desde su carpeta.', 'Run it with `python3` and the file name, from its folder.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'unknown', 'last-line', 'name-0', 'name-1', 'n1', 'ed-4', 'file-4', 'hl', 'fx'),
				enter(400, 'ed', 'file', 't1', 't2'),
				move(400, 't1', 'a-t1', 10),
				move(400, 't2', 'a-t2', 10),
				feed(900, 't1'),
				exit(3100, 't1'),
				feed(3200, 't2'),
				enter(at(1) + 200, 'shown-0', 'shown-1'),
				type(at(1) + 300, 'cmd', 900),
				type(at(1) + 1400, 'out-0', 500),
				type(at(1) + 2000, 'out-1', 700),
				exit(at(1) + 1200, 't2'),
			],
		}),
	],
};
