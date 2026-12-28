import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text } from '../types';

// Story: one value falls through a column of questions. The first one that says yes
// takes it aside; the same column is read by `if`, by `switch` and by the switch
// expression, which hands a value back instead of doing something.

/** A question on the trunk. */
const ask = (id: string, y: number, top: Text, front?: string, travels = false): SceneItem => ({
	kind: 'box', id, x: 548, y, w: 62, d: 28, tone: 'violet', top, front, travels,
});

/** A block of code that runs when its question says yes. */
const block = (id: string, y: number, top: Text, front?: string, travels = false): SceneItem => ({
	kind: 'box', id, x: 788, y, w: 70, d: 28, tone: 'flow', top, front, travels,
});

const branch = (id: string, y: number): SceneItem => ({ kind: 'track', id, points: [[548, y + 4], [788, y + 4]], arrow: false });
const value = (id: string, text: string, tone: 'flow' | 'violet' = 'flow'): SceneItem => ({
	kind: 'chip', id, x: 548, y: 96, lines: [text], tone, mono: true, travels: true,
});
const note = (id: string, x: number, y: number, es: string, en: string, tone: 'flow' | 'violet' | 'magenta' = 'magenta'): SceneItem => ({
	kind: 'chip', id, x, y, lines: [l(es, en)], tone,
});

/** The value drops to a question. */
const fall = (at: number, chip: string, stop: string, travel = 600): Cues => move(at, chip, stop, travel);

export const film: Film = {
	slug: 'condicionales-y-switch-csharp',
	course: 'csharp',
	lesson: 'condicionales-y-switch',
	title: l('El primer camino verdadero', 'The first true path'),
	description: l(
		'Un corto donde un valor cae por una columna de preguntas: `if` y `else if` toman la primera que se cumple, `switch` compara y la expresión `switch` devuelve un valor.',
		'A short film where a value falls down a column of questions: `if` takes the first true one, `switch` compares, and the switch expression hands a value back.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'app.cs',
			source: l(
				`int edad = 16;

if (edad >= 18)
{
    Console.WriteLine("Puede votar");
}
else
{
    Console.WriteLine("Todavía no puede votar");
}`,
				`int age = 16;

if (age >= 18)
{
    Console.WriteLine("Can vote");
}
else
{
    Console.WriteLine("Cannot vote yet");
}`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int nota = 74;

if (nota >= 90)
{
    Console.WriteLine("Sobresaliente");
}
else if (nota >= 70)
{
    Console.WriteLine("Aprobado");
}
else
{
    Console.WriteLine("Debe recuperar");
}`,
				`int grade = 74;

if (grade >= 90)
{
    Console.WriteLine("Outstanding");
}
else if (grade >= 70)
{
    Console.WriteLine("Passed");
}
else
{
    Console.WriteLine("Must retake");
}`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int opcion = 2;

switch (opcion)
{
    case 1:
        Console.WriteLine("Crear");
        break;
    case 2:
    case 3:
        Console.WriteLine("Editar");
        break;
    default:
        Console.WriteLine("Opción desconocida");
        break;
}`,
				`int option = 2;

switch (option)
{
    case 1:
        Console.WriteLine("Create");
        break;
    case 2:
    case 3:
        Console.WriteLine("Edit");
        break;
    default:
        Console.WriteLine("Unknown option");
        break;
}`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int puntaje = 83;
char letra = puntaje switch
{
    >= 90 => 'A',
    >= 80 => 'B',
    >= 70 => 'C',
    _ => 'D'
};`,
				`int score = 83;
char letter = score switch
{
    >= 90 => 'A',
    >= 80 => 'B',
    >= 70 => 'C',
    _ => 'D'
};`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`if (int.TryParse(Console.ReadLine(), out int numero))
{
    string paridad = numero % 2 == 0 ? "par" : "impar";
    Console.WriteLine($"{numero} es {paridad}");
}`,
				`if (int.TryParse(Console.ReadLine(), out int number))
{
    string parity = number % 2 == 0 ? "even" : "odd";
    Console.WriteLine($"{number} is {parity}");
}`,
			),
		},
	],
	console: [
		{ id: 'out-vote', row: 0, text: l('Todavía no puede votar', 'Cannot vote yet') },
		{ id: 'out-grade', row: 0, text: l('Aprobado', 'Passed') },
		{ id: 'out-edit', row: 0, text: l('Editar', 'Edit') },
		{ id: 'out-even', row: 0, text: l('42 es par', '42 is even') },
	],
	scene: [
		{ kind: 'track', id: 'trunk', points: [[548, 96], [548, 470]] },

		// if / else
		branch('br-yes', 204),
		ask('q-age', 204, '>= 18', '3'),
		block('yes', 204, l('puede', 'can vote'), '5'),
		{ kind: 'track', id: 'br-no', points: [[548, 412], [788, 412]] },
		block('no', 408, l('todavía no', 'not yet'), '9'),
		{ kind: 'box', id: 'else', x: 548, y: 408, w: 62, d: 28, tone: 'violet', top: 'else', front: '7' },

		// else if
		branch('br-a', 180),
		branch('br-b', 304),
		branch('br-c', 428),
		ask('q90', 180, '>= 90', '3', true),
		ask('q70', 304, '>= 70', '7', true),
		ask('q-else', 428, 'else', '11'),
		block('top', 180, l('notable', 'great'), '5', true),
		block('pass', 304, l('aprobado', 'passed'), '9', true),
		block('retake', 428, l('recupera', 'retake'), '13'),
		note('first', 668, 532, 'solo corre el primero que se cumple', 'only the first true one runs', 'violet'),
		note('swapped', 668, 484, 'con el 70 primero…', 'with the 70 first…'),
		note('hidden', 788, 246, 'nunca llega aquí', 'never gets here'),

		// switch statement
		branch('s-br-1', 180),
		{ kind: 'track', id: 's-br-2', points: [[548, 278], [700, 278], [788, 328]] },
		{ kind: 'track', id: 's-br-3', points: [[548, 368], [700, 368], [788, 328]] },
		branch('s-br-4', 456),
		ask('case1', 180, 'case 1', '5'),
		ask('case2', 274, 'case 2', '8'),
		ask('case3', 364, 'case 3', '9'),
		ask('default', 456, 'default', '12'),
		block('create', 180, l('crear', 'create'), '6'),
		block('edit', 324, l('editar', 'edit'), '10'),
		block('unknown', 456, l('no existe', 'unknown'), '13'),
		note('break', 788, 392, 'break: sale del switch', 'break: leaves the switch', 'violet'),

		// switch expression
		ask('r90', 180, '>= 90', '4'),
		ask('r80', 272, '>= 80', '5'),
		ask('r70', 364, '>= 70', '6'),
		ask('r_', 456, '_', '7'),
		{ kind: 'track', id: 'give', points: [[614, 272], [788, 272], [788, 345]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'letter', x: 788, y: 408, w: 62, d: 30, h: 24, tone: 'flow', name: l('letra', 'letter'), front: 'char', values: ["'B'"] },

		// conditional operator
		{ kind: 'track', id: 't-yes', points: [[668, 210], [556, 318], [668, 448]], tone: 'violet' },
		{ kind: 'track', id: 't-no', points: [[668, 210], [780, 318], [668, 448]], tone: 'steel', look: 'dashed' },
		{ kind: 'box', id: 'parity-q', x: 668, y: 206, w: 70, d: 30, tone: 'violet', top: '% 2 == 0', front: '?' },
		{ kind: 'box', id: 'even', x: 552, y: 318, w: 56, d: 28, tone: 'flow', top: l('"par"', '"even"') },
		{ kind: 'box', id: 'odd', x: 784, y: 318, w: 56, d: 28, tone: 'ghost', top: l('"impar"', '"odd"'), front: ':' },
		{ kind: 'box', id: 'parity', x: 668, y: 468, w: 58, d: 30, h: 22, tone: 'flow', name: l('paridad', 'parity'), front: 'string', values: [l('"par"', '"even"')] },

		// the values that fall
		value('v16', '16'),
		value('v74', '74'),
		value('v95', '95'),
		value('v2', '2'),
		value('v83', '83'),
		value('vB', "'B'", 'violet'),
		value('v42', '42'),
	],
	anchors: [
		{ id: 'q1', x: 548, y: 156 },
		{ id: 'q2', x: 548, y: 360 },
		{ id: 'run-no', x: 788, y: 346 },
		{ id: 'g1', x: 548, y: 132 },
		{ id: 'g2', x: 548, y: 256 },
		{ id: 'run-pass', x: 788, y: 256 },
		{ id: 'run-top', x: 788, y: 132 },
		{ id: 'row-1', x: 548, y: 180 },
		{ id: 'row-2', x: 548, y: 304 },
		{ id: 'block-1', x: 788, y: 180 },
		{ id: 'block-2', x: 788, y: 304 },
		{ id: 's1', x: 548, y: 132 },
		{ id: 's2', x: 548, y: 228 },
		{ id: 'run-edit', x: 788, y: 270 },
		{ id: 'r1', x: 548, y: 132 },
		{ id: 'r2', x: 548, y: 224 },
		{ id: 'arm', x: 696, y: 250 },
		{ id: 'in-letter', x: 788, y: 408 },
		{ id: 'at-parity', x: 668, y: 156 },
	],
	shots: [
		{ id: 'shot-if', x: 668, y: 300, zoom: 1.42 },
		{ id: 'shot-chain', x: 668, y: 320, zoom: 1.34 },
	],
	start: 'q-age',
	answers: [
		{ question: '¿Qué bloque corre en un if con else?', es: 'solo uno de los dos caminos', en: 'only one of the two paths' },
		{ question: '¿Qué pasa en una cadena de else if?', es: 'el primero que se cumple', en: 'the first one that is true' },
		{ question: '¿Por qué importa el orden?', es: 'el orden importa', en: 'order matters' },
		{ question: '¿Cómo comparten código dos casos?', es: 'comparten el mismo código', en: 'share the same code' },
		{ question: '¿Qué hace la expresión switch?', es: 'produce un valor', en: 'produces a value' },
		{ question: '¿Qué hace el operador condicional?', es: 'elige entre dos valores', en: 'picks between two values' },
	],
	chapters: [
		{ id: 'if', label: l('if y else', 'if and else') },
		{ id: 'chain', label: l('else if', 'else if') },
		{ id: 'order', label: l('El orden', 'The order') },
		{ id: 'switch', label: l('switch', 'switch') },
		{ id: 'expression', label: l('Expresión', 'Expression') },
		{ id: 'ternary', label: l('?:', '?:') },
	],
	steps: [
		step({
			id: 'if-else',
			chapter: 'if',
			title: l('Una pregunta, dos caminos', 'One question, two paths'),
			captions: [
				say('Una condición es un `bool`: aquí el 16 llega a la pregunta `edad >= 18`.', 'A condition is a `bool`: here 16 reaches the question `age >= 18`.'),
				say('Es falsa, así que el bloque del `if` se salta y el flujo baja hasta `else`.', 'It is false, so the `if` block is skipped and the flow drops to `else`.'),
				say('En un `if` con `else` corre solo uno de los dos caminos.', 'In an `if` with `else`, only one of the two paths runs.'),
			],
			cues: (at) => [
				shot(0, 'shot-if', 1500),
				draw(200, 'trunk', 900),
				enter(700, 'q-age'),
				draw(900, 'br-yes', 500),
				enter(1300, 'yes'),
				enter(1500, 'hl'),
				line(1600, 1),
				enter(1800, 'v16'),
				line(2600, 3),
				fall(2700, 'v16', 'q1', 800),
				pulse(3600, 'q-age'),
				enter(at(1) + 200, 'else'),
				draw(at(1) + 400, 'br-no', 500),
				enter(at(1) + 700, 'no'),
				line(at(1) + 1300, 7),
				fall(at(1) + 1300, 'v16', 'q2', 900),
				line(at(1) + 2700, 9),
				enter(at(1) + 2700, 'fx'),
				move(at(1) + 2700, 'v16', 'run-no', 700),
				run(at(1) + 2800, 9, 'no', 600),
				type(at(1) + 3600, 'out-vote', 500),
				pulse(at(2) + 500, 'no'),
				pulse(at(2) + 1800, 'yes'),
			],
		}),
		step({
			id: 'chain',
			chapter: 'chain',
			title: l('De arriba hacia abajo', 'From top to bottom'),
			captions: [
				say('Con `else if`, las preguntas se hacen en orden, de arriba hacia abajo.', 'With `else if`, the questions are asked in order, from top to bottom.'),
				say('74 no llega a 90, pero sí a 70: es el primero que se cumple.', '74 does not reach 90, but it does reach 70: that is the first one that is true.'),
				say('Corre solo ese bloque; `else` ni siquiera se mira.', 'Only that block runs; `else` is not even looked at.'),
			],
			cues: (at) => [
				shot(0, 'shot-chain', 1400),
				exit(0, 'ed', 'file', 'q-age', 'yes', 'else', 'no', 'br-yes', 'br-no', 'v16', 'out-vote', 'fx'),
				enter(400, 'ed-2', 'file-2', 'q90', 'q70', 'q-else'),
				draw(600, 'br-a', 400),
				draw(700, 'br-b', 400),
				draw(800, 'br-c', 400),
				enter(1100, 'top', 'pass', 'retake'),
				line(600, 1),
				enter(1600, 'v74'),
				line(at(1) - 800, 3),
				fall(at(1) - 800, 'v74', 'g1'),
				pulse(at(1), 'q90'),
				line(at(1) + 1700, 7),
				fall(at(1) + 1700, 'v74', 'g2'),
				pulse(at(1) + 2500, 'q70'),
				line(at(2), 9),
				move(at(2), 'v74', 'run-pass', 700),
				pulse(at(2) + 700, 'pass'),
				type(at(2) + 900, 'out-grade', 400),
				enter(at(2) + 1600, 'first'),
			],
		}),
		step({
			id: 'order',
			chapter: 'order',
			title: l('El orden importa', 'Order matters'),
			captions: [
				say('El orden importa: si `nota >= 70` estuviera primero, mira lo que pasa con un 95.', 'Order matters: if `grade >= 70` came first, watch what happens with a 95.'),
				say('La primera pregunta ya dice que sí, así que el 95 sale como aprobado.', 'The first question already says yes, so 95 comes out as passed.'),
				say('La rama de 90 nunca se alcanza: pon la condición más exigente arriba.', 'The 90 branch is never reached: put the strictest condition on top.'),
			],
			cues: (at) => [
				exit(0, 'v74', 'first', 'out-grade', 'hl'),
				enter(300, 'swapped'),
				move(1200, 'q70', 'row-1', 1200),
				move(1200, 'q90', 'row-2', 1200),
				move(1200, 'pass', 'block-1', 1200),
				move(1200, 'top', 'block-2', 1200),
				enter(at(1) - 1000, 'v95'),
				fall(at(1) - 200, 'v95', 'g1'),
				pulse(at(1) + 500, 'q70'),
				move(at(1) + 1500, 'v95', 'run-top', 700),
				pulse(at(1) + 2300, 'pass'),
				enter(at(2), 'hidden'),
				pulse(at(2) + 800, 'q90'),
				pulse(at(2) + 2400, 'top'),
			],
		}),
		step({
			id: 'switch',
			chapter: 'switch',
			title: l('switch compara un valor', 'switch compares one value'),
			captions: [
				say('`switch` compara un mismo valor con constantes: el 2 busca su `case`.', '`switch` compares one value against constants: 2 looks for its `case`.'),
				say('`case 2` y `case 3` van seguidos y comparten el mismo código.', '`case 2` and `case 3` sit together and share the same code.'),
				say('`break` cierra la sección, y `default` recoge todo lo que no coincidió.', '`break` closes the section, and `default` catches everything that did not match.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'q90', 'q70', 'q-else', 'top', 'pass', 'retake', 'br-a', 'br-b', 'br-c', 'v95', 'swapped', 'hidden'),
				enter(400, 'ed-3', 'file-3', 'case1', 'case2', 'case3', 'default'),
				draw(700, 's-br-1', 400),
				draw(800, 's-br-2', 500),
				draw(900, 's-br-3', 500),
				draw(1000, 's-br-4', 400),
				enter(1400, 'create', 'edit', 'unknown'),
				enter(1600, 'hl', 'v2'),
				line(1600, 3),
				fall(2400, 'v2', 's1'),
				pulse(3200, 'case1'),
				line(at(1) - 500, 8),
				fall(at(1) - 500, 'v2', 's2'),
				pulse(at(1) + 300, 'case2'),
				pulse(at(1) + 1100, 'case3'),
				line(at(1) + 2000, 10),
				move(at(1) + 2000, 'v2', 'run-edit', 800),
				pulse(at(1) + 2900, 'edit'),
				type(at(1) + 3000, 'out-edit', 400),
				line(at(2), 11),
				enter(at(2) + 200, 'break'),
				pulse(at(2) + 1900, 'default'),
				pulse(at(2) + 2800, 'unknown'),
			],
		}),
		step({
			id: 'expression',
			chapter: 'expression',
			title: l('Una expresión que devuelve', 'An expression that returns'),
			captions: [
				say('La expresión `switch` no ejecuta bloques: cada rama produce un valor.', 'A switch expression does not run blocks: each arm produces a value.'),
				say('83 no llega a 90, sí a 80: la rama entrega `B` y queda guardada en `letra`.', '83 does not reach 90 but reaches 80: the arm gives `B`, stored in `letter`.'),
				say('`_` es el caso por defecto: inclúyelo para que ningún valor quede sin respuesta.', '`_` is the default case: include it so no value is left without an answer.'),
			],
			cues: (at) => [
				shot(0, 'shot-chain', 800),
				exit(0, 'ed-3', 'file-3', 'case1', 'case2', 'case3', 'default', 'create', 'edit', 'unknown', 's-br-1', 's-br-2', 's-br-3', 's-br-4', 'v2', 'break', 'out-edit'),
				enter(400, 'ed-4', 'file-4', 'r90', 'r80', 'r70', 'r_', 'letter'),
				line(600, 2),
				enter(1200, 'v83'),
				line(2500, 4),
				fall(2500, 'v83', 'r1'),
				pulse(3300, 'r90'),
				line(at(1), 5),
				fall(at(1), 'v83', 'r2'),
				pulse(at(1) + 700, 'r80'),
				exit(at(1) + 1400, 'v83'),
				enter(at(1) + 1500, 'vB'),
				move(at(1) + 1500, 'vB', 'arm', 1),
				draw(at(1) + 1600, 'give', 600),
				move(at(1) + 2000, 'vB', 'in-letter', 900),
				exit(at(1) + 2900, 'vB'),
				enter(at(1) + 3000, 'letter-v0'),
				line(at(2), 7),
				pulse(at(2) + 200, 'r_'),
				pulse(at(2) + 2200, 'letter-v0'),
			],
		}),
		step({
			id: 'ternary',
			chapter: 'ternary',
			title: l('El operador condicional', 'The conditional operator'),
			captions: [
				say('El operador `?:` elige entre dos valores según una condición.', 'The `?:` operator picks between two values based on a condition.'),
				say('Con 42 la condición es verdadera: sale `"par"` y se guarda en `paridad`.', 'With 42 the condition is true: `"even"` comes out and is stored in `parity`.'),
			],
			cues: (at) => [
				exit(0, 'ed-4', 'file-4', 'r90', 'r80', 'r70', 'r_', 'letter', 'letter-v0', 'give', 'trunk'),
				enter(400, 'ed-5', 'file-5', 'parity-q', 'even', 'odd', 'parity'),
				line(500, 1),
				enter(900, 'v42'),
				move(1000, 'v42', 'at-parity', 800),
				draw(1800, 't-yes', 900),
				enter(1800, 't-no'),
				line(2800, 3),
				pulse(at(1) - 400, 'parity-q'),
				move(at(1) + 200, 'v42', 'a-even', 800),
				pulse(at(1) + 1100, 'even'),
				exit(at(1) + 1500, 'v42'),
				flow(at(1) + 1600, 't-yes'),
				enter(at(1) + 2400, 'parity-v0'),
				line(at(1) + 3000, 4),
				type(at(1) + 3300, 'out-even', 500),
			],
		}),
		step({
			id: 'choose',
			chapter: 'ternary',
			title: l('¿Cuál usar?', 'Which one to use?'),
			captions: [
				say('`if` sirve para condiciones compuestas y `switch` para casos que hacen cosas.', '`if` suits compound conditions and `switch` suits cases that do things.'),
				say('Cuando cada caso produce un valor, la expresión `switch` es más compacta.', 'When each case produces a value, the switch expression is more compact.'),
			],
			cues: (at) => [
				shot(0, 'shot-if', 1500),
				exit(0, 'hl'),
				flow(700, 't-yes'),
				pulse(900, 'parity-q'),
				pulse(2000, 'even'),
				pulse(3200, 'parity-v0'),
				pulse(at(1) + 300, 'parity-q'),
				pulse(at(1) + 1400, 'even'),
				pulse(at(1) + 2500, 'parity'),
			],
		}),
	],
};
