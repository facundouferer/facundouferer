import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text, Tone } from '../types';

// Story: a value goes down a ladder of questions. Each rung is a condition: when it is
// false the value keeps falling, when it is true it leaves through that branch and the rest
// are never asked. The order of the rungs decides, `else` and `_` catch what is left.

const Y = [130, 250, 370, 490];

const rung = (id: string, y: number, top: Text, front: string, tone: Tone = 'steel', w = 64): SceneItem => ({
	kind: 'box',
	id,
	x: 540,
	y,
	w,
	d: 30,
	h: 16,
	tone,
	top,
	front,
});

const branch = (id: string, y: number, top: Text, front: Text, x = 800, w = 72): SceneItem => ({
	kind: 'box',
	id,
	x,
	y,
	w,
	d: 30,
	h: 16,
	tone: 'violet',
	top,
	front,
});

const marble = (id: string, text: Text, r = 20): SceneItem => ({ kind: 'orb', id, x: 420, y: 86, r, text, tone: 'flow', travels: true });

const track = (id: string, points: [number, number][], tone: Tone = 'flow'): SceneItem => ({ kind: 'track', id, points, tone, arrow: true });

/** The value stops beside a rung, which is asked. */
const ask = (at: number, el: string, row: number, rungId: string, lineNo: number): Cues[] => [
	line(at, lineNo),
	move(at, el, `side-${row}`, 600),
	pulse(at + 600, rungId),
];

export const film: Film = {
	slug: 'condicionales-python',
	course: 'python',
	lesson: 'condicionales',
	title: l('Una escalera de preguntas', 'A ladder of questions'),
	description: l(
		'Un corto donde un valor baja por una escalera de condiciones: sale por la primera que sea verdadera, el orden decide y `else` y `_` atrapan el resto.',
		'A short film where a value goes down a ladder of conditions: it leaves through the first true one, order decides and `else` and `_` catch the rest.',
	),
	language: 'python',
	programs: [
		{
			file: l('clima.py', 'weather.py'),
			source: l(
				`temperatura = 31

if temperatura > 28:
    print("Hace calor")
    print("Conviene hidratarse")

print("Fin del informe")`,
				`temperature = 31

if temperature > 28:
    print("It is hot")
    print("Remember to drink water")

print("End of report")`,
			),
		},
		{
			file: l('nota.py', 'grade.py'),
			source: l(
				`nota = 7

if nota >= 9:
    print("Sobresaliente")
elif nota >= 6:
    print("Aprobado")
elif nota >= 4:
    print("Debe recuperar")
else:
    print("Desaprobado")`,
				`grade = 7

if grade >= 9:
    print("Outstanding")
elif grade >= 6:
    print("Passed")
elif grade >= 4:
    print("Must retake")
else:
    print("Failed")`,
			),
		},
		{
			file: l('apodo.py', 'nickname.py'),
			source: l(
				`apodo = ""

if apodo:
    print(f"Hola, {apodo}")
else:
    print("No indicaste un apodo")`,
				`nickname = ""

if nickname:
    print(f"Hello, {nickname}")
else:
    print("You did not give a nickname")`,
			),
		},
		{
			file: l('dia.py', 'day.py'),
			source: l(
				`dia = "sábado"

match dia:
    case "sábado" | "domingo":
        print("Fin de semana")
    case "viernes":
        print("Casi fin de semana")
    case _:
        print("Día laborable")`,
				`day = "saturday"

match day:
    case "saturday" | "sunday":
        print("Weekend")
    case "friday":
        print("Almost the weekend")
    case _:
        print("Working day")`,
			),
		},
	],
	console: [
		{ id: 't-0', row: 0, text: l('Hace calor', 'It is hot') },
		{ id: 't-1', row: 1, text: l('Conviene hidratarse', 'Remember to drink water') },
		{ id: 't-2', row: 2, text: l('Fin del informe', 'End of report') },
		{ id: 'g-0', row: 0, text: l('Aprobado', 'Passed') },
		{ id: 'a-0', row: 0, text: l('No indicaste un apodo', 'You did not give a nickname') },
		{ id: 'd-0', row: 0, text: l('Fin de semana', 'Weekend') },
	],
	scene: [
		// The spine the value falls along, and the exits to the right
		{ kind: 'track', id: 'spine', points: [[420, 86], [420, 550]], tone: 'flow' },
		track('exit-0', [[610, 130], [720, 130]], 'violet'),
		track('exit-1', [[610, 250], [720, 250]], 'violet'),
		track('exit-2', [[610, 370], [720, 370]], 'violet'),
		track('exit-3', [[610, 490], [720, 490]], 'violet'),

		// if / always
		rung('hot', Y[1], '> 28 ?', 'if'),
		branch('block', Y[1], l('2 print', '2 print'), l('indentado', 'indented')),
		rung('always', Y[3], 'print', '7', 'flow'),
		{ kind: 'chip', id: 'colon', x: 540, y: 182, lines: [l('termina en :', 'ends with :')], tone: 'flow' },
		{ kind: 'chip', id: 'every', x: 540, y: 570, lines: [l('sin indentar: siempre', 'not indented: always')], tone: 'violet' },

		// The ladder
		rung('g9', Y[0], '>= 9 ?', 'if'),
		rung('g6', Y[1], '>= 6 ?', 'elif'),
		rung('g4', Y[2], '>= 4 ?', 'elif'),
		rung('gelse', Y[3], 'else', '9', 'steel'),
		branch('b9', Y[0], l('Sobresaliente', 'Outstanding'), '4'),
		branch('b6', Y[1], l('Aprobado', 'Passed'), '6'),
		branch('b4', Y[2], l('Debe recuperar', 'Must retake'), '8', 800, 82),
		branch('belse', Y[3], l('Desaprobado', 'Failed'), '10', 800, 76),
		rung('w4', Y[0], '>= 4 ?', 'if', 'magenta'),
		branch('wb4', Y[0], l('Debe recuperar', 'Must retake'), '', 800, 82),
		{ kind: 'chip', id: 'skipped', x: 800, y: 432, lines: [l('ya no se preguntan', 'never asked')], tone: 'magenta' },
		{ kind: 'chip', id: 'swapped', x: 700, y: 62, lines: [l('si >= 4 fuera primero', 'if >= 4 came first')], tone: 'magenta' },
		{ kind: 'chip', id: 'strict', x: 540, y: 570, lines: [l('de lo más exigente a lo general', 'most demanding to most general')], tone: 'violet' },

		// Truthiness
		rung('nick', Y[1], l('apodo ?', 'nickname ?'), 'if', 'steel', 74),
		branch('hello', Y[1], l('Hola, …', 'Hello, …'), '4'),
		rung('nelse', Y[2], 'else', '5', 'violet'),
		{ kind: 'chip', id: 'empty', x: 700, y: 180, lines: [l('cadena vacía: cuenta como falsa', 'empty string: counts as false')], tone: 'magenta' },
		{ kind: 'chip', id: 'falsy', x: 660, y: 490, lines: [l('falsos: False, None, 0, 0.0, ""', 'falsy: False, None, 0, 0.0, ""')], tone: 'magenta', mono: true },

		// match
		rung('weekend', Y[1], l('"sábado" | "domingo"', '"saturday" | "sunday"'), 'case', 'steel', 112),
		rung('friday', Y[2], l('"viernes"', '"friday"'), 'case', 'steel', 110),
		rung('other', Y[3], '_', 'case', 'violet', 110),
		branch('b-week', Y[1], l('Fin de semana', 'Weekend'), '5', 806, 70),
		{ kind: 'chip', id: 'either', x: 540, y: 176, lines: [l('| junta alternativas', '| joins alternatives')], tone: 'flow' },
		{ kind: 'chip', id: 'rest', x: 540, y: 570, lines: [l('_ atrapa todo lo demás', '_ catches everything else')], tone: 'violet' },

		marble('v31', '31'),
		marble('v7', '7'),
		marble('v9', '9'),
		marble('vnick', '""'),
		marble('vday', l('sáb', 'sat')),
		{ kind: 'text', id: 'v-name', x: 420, y: 53, text: l('el valor', 'the value'), tone: 'flow' },
	],
	anchors: [
		{ id: 'side-0', x: 420, y: 130 },
		{ id: 'side-1', x: 420, y: 250 },
		{ id: 'side-2', x: 420, y: 370 },
		{ id: 'side-3', x: 420, y: 490 },
		{ id: 'out-0', x: 896, y: 130 },
		{ id: 'out-1', x: 896, y: 250 },
		{ id: 'out-2', x: 896, y: 370 },
		{ id: 'out-3', x: 896, y: 490 },
		{ id: 'out-week', x: 896, y: 250 },
	],
	shots: [
		{ id: 'shot-simple', x: 640, y: 340, zoom: 1.12 },
		{ id: 'shot-ladder', x: 650, y: 310, zoom: 1.12 },
	],
	start: 'v-name',
	answers: [
		{ question: '¿Qué líneas forman el bloque de un if?', es: 'las líneas indentadas', en: 'the indented lines' },
		{ question: 'Si varias condiciones son verdaderas, ¿cuántas ramas se ejecutan?', es: 'solo la primera que sea verdadera', en: 'only the first true one' },
		{ question: '¿Importa el orden de las condiciones?', es: 'el orden importa', en: 'the order matters' },
		{ question: '¿Cuándo corre else?', es: 'cuando ninguna anterior se cumplió', en: 'when none of the earlier ones held' },
		{ question: '¿Qué valores cuentan como falsos?', es: 'la cadena vacía cuenta como falsa', en: 'an empty string counts as false' },
		{ question: '¿Qué hace el caso _ en match?', es: 'atrapa todo lo demás', en: 'catches everything else' },
	],
	chapters: [
		{ id: 'if', label: l('if', 'if') },
		{ id: 'elif', label: l('elif y else', 'elif and else') },
		{ id: 'order', label: l('El orden', 'Order') },
		{ id: 'truthy', label: l('Veracidad', 'Truthiness') },
		{ id: 'match', label: l('match', 'match') },
		{ id: 'close', label: l('En resumen', 'Summing up') },
	],
	steps: [
		// ─── Scene 1. A single question ─────────────────────────────────────
		step({
			id: 'if',
			chapter: 'if',
			title: l('Una pregunta', 'One question'),
			captions: [
				say('Un `if` evalúa una condición. Su línea termina en `:`.', 'An `if` checks a condition. Its line ends with `:`.'),
				say('31 es mayor que 28: se ejecutan las líneas indentadas, que forman el bloque.', '31 is greater than 28: the indented lines, which form the block, run.'),
			],
			cues: (at) => [
				shot(0, 'shot-simple', 1500),
				enter(300, 'hl', 'spine', 'v31', 'v-name'),
				line(400, 1),
				enter(900, 'hot'),
				enter(1200, 'colon'),
				ask(1800, 'v31', 1, 'hot', 3),
				draw(at(1), 'exit-1', 500),
				enter(at(1) + 300, 'block'),
				move(at(1) + 700, 'v31', 'out-1', 700),
				line(at(1) + 1400, 4),
				type(at(1) + 1500, 't-0', 400),
				line(at(1) + 2500, 5),
				type(at(1) + 2600, 't-1', 500),
				pulse(at(1) + 3200, 'block'),
			],
		}),
		step({
			id: 'always',
			chapter: 'if',
			title: l('Lo que corre siempre', 'What always runs'),
			captions: [
				say('La línea sin indentar ya no es parte del bloque: se ejecuta siempre.', 'The line with no indentation is not part of the block: it always runs.'),
				say('La convención es indentar con cuatro espacios, sin mezclarlos con tabulaciones.', 'The convention is to indent with four spaces, never mixed with tabs.'),
			],
			cues: (at) => [
				enter(200, 'always', 'every'),
				move(400, 'v31', 'side-3', 1000),
				line(1200, 7),
				pulse(1600, 'always'),
				type(2000, 't-2', 400),
				pulse(at(1) + 300, 'block'),
				pulse(at(1) + 1600, 'always'),
				pulse(at(1) + 2800, 'colon'),
			],
		}),

		// ─── Scene 2. The ladder ────────────────────────────────────────────
		step({
			id: 'elif',
			chapter: 'elif',
			title: l('Bajar la escalera', 'Down the ladder'),
			captions: [
				say('Con `elif` hay más preguntas, que se evalúan de arriba hacia abajo.', 'With `elif` there are more questions, checked from top to bottom.'),
				say('7 no llega a 9, así que baja. Sí es mayor o igual a 6: sale por ahí.', '7 does not reach 9, so it falls. It is at least 6: it leaves there.'),
				say('Se ejecuta solo la primera que sea verdadera: las de abajo ni se preguntan.', 'Only the first true one runs: the ones below are not even asked.'),
			],
			cues: (at) => [
				exit(0, 'hot', 'block', 'always', 'colon', 'every', 'v31', 'exit-1', 't-0', 't-1', 't-2', 'ed', 'file', 'hl'),
				shot(0, 'shot-ladder', 1500),
				enter(300, 'ed-2', 'file-2', 'g9', 'b9', 'g6', 'b6', 'g4', 'b4', 'gelse', 'belse'),
				draw(800, 'exit-0', 500),
				enter(900, 'exit-1'),
				draw(1000, 'exit-2', 500),
				draw(1100, 'exit-3', 500),
				enter(1300, 'hl', 'v7'),
				line(1400, 1),
				ask(at(1), 'v7', 0, 'g9', 3),
				ask(at(1) + 1900, 'v7', 1, 'g6', 5),
				move(at(1) + 3100, 'v7', 'out-1', 700),
				line(at(1) + 3600, 6),
				type(at(1) + 3900, 'g-0', 400),
				enter(at(2) + 300, 'skipped'),
				pulse(at(2) + 1200, 'g4'),
				pulse(at(2) + 2400, 'gelse'),
			],
		}),

		// ─── Scene 3. The order ─────────────────────────────────────────────
		step({
			id: 'order',
			chapter: 'order',
			title: l('El orden decide', 'Order decides'),
			captions: [
				say('Aquí el orden importa. Si `>= 4` estuviera primero, un 9 saldría por ahí.', 'Here the order matters. If `>= 4` came first, a 9 would leave there.'),
				say('Un 9 cumple `>= 4`, así que vería «Debe recuperar».', 'A 9 meets `>= 4`, so it would see "Must retake".'),
				say('Ordena de la condición más exigente a la más general.', 'Order them from the most demanding condition to the most general.'),
			],
			cues: (at) => [
				exit(0, 'skipped', 'v7', 'g-0', 'hl'),
				swap(400, 'g9', 'w4'),
				swap(400, 'b9', 'wb4'),
				enter(800, 'swapped', 'v9'),
				move(at(1), 'v9', 'side-0', 800),
				pulse(at(1) + 800, 'w4'),
				move(at(1) + 1600, 'v9', 'out-0', 800),
				pulse(at(1) + 2400, 'wb4'),
				swap(at(2), 'w4', 'g9'),
				swap(at(2), 'wb4', 'b9'),
				exit(at(2) + 200, 'swapped', 'v9'),
				enter(at(2) + 900, 'strict'),
				pulse(at(2) + 1400, 'g9'),
				pulse(at(2) + 1900, 'g6'),
				pulse(at(2) + 2400, 'g4'),
			],
		}),

		// ─── Scene 4. Truthiness ────────────────────────────────────────────
		step({
			id: 'truthy',
			chapter: 'truthy',
			title: l('Sin comparación', 'With no comparison'),
			captions: [
				say('Un `if` acepta cualquier valor. La cadena vacía cuenta como falsa.', 'An `if` accepts any value. An empty string counts as false.'),
				say('Por eso no entra al bloque y va a `else`, cuando ninguna anterior se cumplió.', 'So it skips the block and goes to `else`, when none of the earlier ones held.'),
				say('También son falsos `False`, `None`, `0` y `0.0`.', 'Also falsy are `False`, `None`, `0` and `0.0`.'),
			],
			cues: (at) => [
				exit(0, 'g9', 'b9', 'g6', 'b6', 'g4', 'b4', 'gelse', 'belse', 'strict', 'exit-0', 'exit-1', 'exit-2', 'exit-3', 'ed-2', 'file-2'),
				enter(300, 'ed-3', 'file-3', 'nick', 'hello', 'nelse'),
				enter(800, 'exit-1'),
				enter(900, 'vnick', 'hl'),
				line(1000, 1),
				ask(1800, 'vnick', 1, 'nick', 3),
				enter(2600, 'empty'),
				move(at(1), 'vnick', 'side-2', 800),
				line(at(1), 5),
				pulse(at(1) + 900, 'nelse'),
				line(at(1) + 1800, 6),
				type(at(1) + 2000, 'a-0', 600),
				enter(at(2), 'falsy'),
				pulse(at(2) + 1200, 'falsy'),
			],
		}),

		// ─── Scene 5. match ─────────────────────────────────────────────────
		step({
			id: 'match',
			chapter: 'match',
			title: l('Comparar contra casos', 'Comparing against cases'),
			captions: [
				say('`match` compara un valor contra varios casos, uno tras otro.', '`match` compares a value against several cases, one after another.'),
				say('Con `|`, el primer caso acepta `"sábado"` o `"domingo"`: entra ahí.', 'With `|`, the first case accepts `"saturday"` or `"sunday"`: it goes in.'),
			],
			cues: (at) => [
				exit(0, 'nick', 'hello', 'nelse', 'empty', 'falsy', 'vnick', 'exit-1', 'a-0', 'ed-3', 'file-3', 'hl'),
				enter(300, 'ed-4', 'file-4', 'weekend', 'friday', 'other', 'b-week'),
				enter(800, 'exit-1'),
				enter(1000, 'vday', 'hl'),
				line(1100, 1),
				line(2100, 3),
				enter(at(1), 'either'),
				ask(at(1) + 300, 'vday', 1, 'weekend', 4),
				move(at(1) + 1600, 'vday', 'out-week', 800),
				line(at(1) + 2400, 5),
				type(at(1) + 2700, 'd-0', 500),
				pulse(at(1) + 3400, 'b-week'),
			],
		}),
		step({
			id: 'default',
			chapter: 'match',
			title: l('El caso que atrapa el resto', 'The catch-all case'),
			captions: [
				say('El caso `_` atrapa todo lo demás, como un `else`.', 'The `_` case catches everything else, like an `else`.'),
				say('Con `"viernes"` se preguntaría por el segundo caso, y así en orden.', 'With `"friday"` the second case would be asked, and so on in order.'),
			],
			cues: (at) => [
				enter(200, 'rest'),
				line(400, 8),
				pulse(900, 'other'),
				pulse(2000, 'other'),
				pulse(3100, 'rest'),
				line(at(1), 6),
				pulse(at(1) + 500, 'friday'),
				pulse(at(1) + 1900, 'friday'),
				pulse(at(1) + 3100, 'weekend'),
			],
		}),

		// ─── Scene 6. Summing up ────────────────────────────────────────────
		step({
			id: 'close',
			chapter: 'close',
			title: l('Elegir un camino', 'Choosing a path'),
			captions: [
				say('El valor baja, se pregunta en orden y sale por una sola rama.', 'The value falls, gets asked in order and leaves through one branch only.'),
				say('Para rangos usa `if` y `elif`; para valores concretos, `match`.', 'For ranges use `if` and `elif`; for specific values, `match`.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'weekend', 'friday', 'other', 'b-week', 'either', 'rest', 'vday', 'exit-1', 'd-0', 'ed-4', 'file-4', 'hl'),
				enter(400, 'ed-2', 'file-2', 'g9', 'b9', 'g6', 'b6', 'g4', 'b4', 'gelse', 'belse'),
				draw(700, 'exit-0', 400),
				enter(800, 'exit-1'),
				draw(900, 'exit-2', 400),
				draw(1000, 'exit-3', 400),
				enter(1200, 'v7', 'hl', 'fx'),
				move(1500, 'fx', 'a-g9', 600),
				move(2600, 'fx', 'a-g6', 600),
				move(1200, 'v7', 'side-0', 10),
				ask(1500, 'v7', 0, 'g9', 3),
				ask(2600, 'v7', 1, 'g6', 5),
				move(3600, 'v7', 'out-1', 600),
				line(4100, 6),
				flow(at(1), 'spine'),
				exit(at(1), 'fx'),
				pulse(at(1) + 500, 'g6'),
				pulse(at(1) + 1800, 'b6'),
			],
		}),
	],
};
