import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film, SceneItem } from '../types';

// Story: a call opens a room of its own. Values go down as copies and one result comes
// back up; `ref` and `out` open a passage to the caller's variable instead; recursion
// stacks one room on top of another until the base case answers.

const chip = (id: string, x: number, y: number, text: string, tone: 'flow' | 'violet' = 'flow'): SceneItem => ({
	kind: 'chip', id, x, y, lines: [text], tone, mono: true, travels: true,
});
/** One frame of the recursion. */
const frame = (n: number, y: number, open: string, done: string): SceneItem => ({
	kind: 'box', id: `f${n}`, x: 640, y, w: 74, d: 28, tone: n === 1 ? 'violet' : 'flow', values: [open, done],
});

/** A chip appears, travels and hands over its value. */
const pass = (at: number, id: string, to: string, value: Cues, travel = 800): Cues[] => [
	enter(at, id),
	move(at + 200, id, to, travel),
	exit(at + 200 + travel, id),
	value,
];

export const film: Film = {
	slug: 'metodos-csharp',
	course: 'csharp',
	lesson: 'metodos',
	title: l('Ida y vuelta: los métodos', 'There and back: methods'),
	description: l(
		'Un corto sobre lo que pasa al llamar un método: los argumentos bajan como copias, `return` sube el resultado, `ref` y `out` comparten la variable y la recursión apila.',
		'A short film on what happens in a method call: arguments go down as copies, `return` brings back the result, `ref` and `out` share the variable, recursion stacks up.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'app.cs',
			source: l(
				`int Sumar(int a, int b)
{
    return a + b;
}

bool EsPar(int n) => n % 2 == 0;

int resultado = Sumar(4, 9);
Console.WriteLine(resultado);
Console.WriteLine(EsPar(resultado));`,
				`int Add(int a, int b)
{
    return a + b;
}

bool IsEven(int n) => n % 2 == 0;

int result = Add(4, 9);
Console.WriteLine(result);
Console.WriteLine(IsEven(result));`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`void Duplicar(int valor) => valor *= 2;
void DuplicarOriginal(ref int valor) => valor *= 2;

void Dividir(int a, int b, out int cociente, out int resto)
{
    cociente = a / b;
    resto = a % b;
}

int n = 5;
Duplicar(n);
Console.WriteLine(n);
DuplicarOriginal(ref n);
Console.WriteLine(n);

Dividir(17, 5, out int q, out int r);
Console.WriteLine($"{q} resto {r}");`,
				`void Double(int value) => value *= 2;
void DoubleOriginal(ref int value) => value *= 2;

void Divide(int a, int b, out int quotient, out int remainder)
{
    quotient = a / b;
    remainder = a % b;
}

int n = 5;
Double(n);
Console.WriteLine(n);
DoubleOriginal(ref n);
Console.WriteLine(n);

Divide(17, 5, out int q, out int r);
Console.WriteLine($"{q} remainder {r}");`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);

Console.WriteLine(Factorial(5));`,
				`int Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);

Console.WriteLine(Factorial(5));`,
			),
		},
	],
	console: [
		{ id: 'out-13', row: 0, text: '13' },
		{ id: 'out-false', row: 1, text: 'False' },
		{ id: 'out-5', row: 0, text: '5' },
		{ id: 'out-10', row: 1, text: '10' },
		{ id: 'out-div', row: 2, text: l('3 resto 2', '3 remainder 2') },
		{ id: 'out-120', row: 0, text: '120' },
	],
	scene: [
		// The room of the method
		{ kind: 'shape', id: 'room', x: 640, y: 392, d: 'M-176 -96 H176 V100 H-176 Z', tone: 'violet', dashed: true },
		{ kind: 'text', id: 'room-add', x: 640, y: 478, text: l('dentro de Sumar', 'inside Add'), tone: 'violet' },
		{ kind: 'text', id: 'room-even', x: 640, y: 478, text: l('dentro de EsPar', 'inside IsEven'), tone: 'violet' },
		{ kind: 'text', id: 'room-double', x: 640, y: 478, text: l('dentro de Duplicar', 'inside Double'), tone: 'violet' },
		{ kind: 'text', id: 'room-ref', x: 640, y: 478, text: l('dentro de DuplicarOriginal', 'inside DoubleOriginal'), tone: 'violet' },
		{ kind: 'text', id: 'room-div', x: 640, y: 508, text: l('dentro de Dividir', 'inside Divide'), tone: 'violet' },

		// Add and IsEven
		{ kind: 'box', id: 'result', x: 640, y: 172, w: 56, d: 30, h: 22, tone: 'flow', name: l('resultado', 'result'), values: ['13'] },
		{ kind: 'box', id: 'pa', x: 544, y: 370, w: 46, d: 27, tone: 'flow', name: 'a', values: ['4'] },
		{ kind: 'box', id: 'pb', x: 736, y: 370, w: 46, d: 27, tone: 'flow', name: 'b', values: ['9'] },
		{ kind: 'box', id: 'ret', x: 640, y: 428, w: 72, d: 27, tone: 'violet', top: 'return a + b' },
		{ kind: 'box', id: 'pn', x: 640, y: 370, w: 46, d: 27, tone: 'flow', name: 'n', values: ['13'] },
		{ kind: 'box', id: 'parity', x: 640, y: 428, w: 60, d: 27, tone: 'violet', top: 'n % 2 == 0' },

		// Value, ref, out
		{ kind: 'box', id: 'n', x: 640, y: 172, w: 56, d: 30, h: 22, tone: 'flow', name: 'n', values: ['5', '10'] },
		{ kind: 'box', id: 'copy', x: 640, y: 390, w: 52, d: 28, tone: 'violet', name: l('valor (copia)', 'value (copy)'), values: ['5', '10'] },
		{ kind: 'box', id: 'alias', x: 640, y: 390, w: 52, d: 28, tone: 'ghost', name: l('ref valor', 'ref value') },
		{ kind: 'track', id: 'wire', points: [[692, 390], [734, 390], [734, 172], [698, 172]], tone: 'violet', arrow: true },
		{ kind: 'chip', id: 'same', x: 588, y: 280, lines: [l('la misma variable', 'the same variable')], tone: 'violet' },
		{ kind: 'chip', id: 'untouched', x: 640, y: 254, lines: [l('n no cambió', 'n did not change')], tone: 'flow' },

		{ kind: 'box', id: 'q', x: 548, y: 172, w: 48, d: 28, h: 20, tone: 'flow', name: 'q', values: ['3'] },
		{ kind: 'box', id: 'r', x: 732, y: 172, w: 48, d: 28, h: 20, tone: 'flow', name: 'r', values: ['2'] },
		{ kind: 'box', id: 'da', x: 576, y: 356, w: 44, d: 25, name: 'a', top: '17' },
		{ kind: 'box', id: 'db', x: 704, y: 356, w: 44, d: 25, name: 'b', top: '5' },
		{ kind: 'box', id: 'quot', x: 548, y: 432, w: 54, d: 27, tone: 'violet', top: 'a / b', front: l('out cociente', 'out quotient') },
		{ kind: 'box', id: 'rem', x: 732, y: 432, w: 54, d: 27, tone: 'violet', top: 'a % b', front: l('out resto', 'out remainder') },
		{ kind: 'track', id: 'w-q', points: [[500, 418], [500, 204]], tone: 'violet', arrow: true },
		{ kind: 'track', id: 'w-r', points: [[780, 418], [780, 204]], tone: 'violet', arrow: true },

		// Recursion
		frame(5, 170, '5 × F(4)', '5 × 24 = 120'),
		frame(4, 260, '4 × F(3)', '4 × 6 = 24'),
		frame(3, 350, '3 × F(2)', '3 × 2 = 6'),
		frame(2, 440, '2 × F(1)', '2 × 1 = 2'),
		frame(1, 530, 'n <= 1', '1'),
		{ kind: 'chip', id: 'base', x: 800, y: 530, lines: [l('caso base', 'base case')], tone: 'violet' },
		{ kind: 'chip', id: 'overflow', x: 640, y: 604, lines: [l('sin caso base: la pila se agota', 'no base case: the stack runs out')], tone: 'magenta' },

		chip('arg-4', 612, 132, '4'),
		chip('arg-9', 668, 132, '9'),
		chip('ret-13', 640, 424, '13', 'violet'),
		chip('arg-13', 640, 132, '13'),
		chip('ret-false', 640, 428, 'False', 'violet'),
		chip('copy-5', 640, 132, '5'),
		chip('out-3c', 548, 392, '3', 'violet'),
		chip('out-2c', 732, 392, '2', 'violet'),
		chip('up-1', 748, 500, '1', 'violet'),
		chip('up-2', 748, 410, '2', 'violet'),
		chip('up-6', 748, 320, '6', 'violet'),
		chip('up-24', 748, 230, '24', 'violet'),
	],
	anchors: [
		{ id: 'in-a', x: 544, y: 370 },
		{ id: 'in-b', x: 736, y: 370 },
		{ id: 'in-result', x: 640, y: 172 },
		{ id: 'in-n', x: 640, y: 370 },
		{ id: 'in-copy', x: 640, y: 390 },
		{ id: 'in-q', x: 548, y: 172 },
		{ id: 'in-r', x: 732, y: 172 },
		{ id: 'on-4', x: 748, y: 260 },
		{ id: 'on-3', x: 748, y: 350 },
		{ id: 'on-2', x: 748, y: 440 },
		{ id: 'on-5', x: 748, y: 170 },
	],
	shots: [
		{ id: 'shot-call', x: 640, y: 312, zoom: 1.34 },
		{ id: 'shot-stack', x: 660, y: 360, zoom: 1.28 },
	],
	start: 'result',
	answers: [
		{ question: '¿Qué es un parámetro y qué un argumento?', es: 'los parámetros reciben los argumentos', en: 'parameters receive the arguments' },
		{ question: '¿Qué hace `return`?', es: 'entrega el resultado', en: 'hands back the result' },
		{ question: '¿Cambia la variable al pasarla por valor?', es: 'recibe una copia', en: 'receives a copy' },
		{ question: '¿Qué hace `ref`?', es: 'sobre la variable original', en: 'on the original variable' },
		{ question: '¿Qué hace `out`?', es: 'el método las rellena', en: 'the method fills them in' },
		{ question: '¿Qué detiene la recursión?', es: 'el caso base', en: 'the base case' },
	],
	chapters: [
		{ id: 'call', label: l('La llamada', 'The call') },
		{ id: 'return', label: l('return', 'return') },
		{ id: 'copy', label: l('Copia', 'Copy') },
		{ id: 'ref', label: l('ref', 'ref') },
		{ id: 'out', label: l('out', 'out') },
		{ id: 'recursion', label: l('Recursión', 'Recursion') },
	],
	steps: [
		step({
			id: 'call',
			chapter: 'call',
			title: l('Los argumentos bajan', 'The arguments go down'),
			captions: [
				say('Un método le pone nombre a un bloque de código; se ejecuta cuando lo llamas.', 'A method gives a name to a block of code; it runs when you call it.'),
				say('`Sumar(4, 9)`: los parámetros reciben los argumentos, `a` el 4 y `b` el 9.', '`Add(4, 9)`: the parameters receive the arguments, `a` gets 4 and `b` gets 9.'),
			],
			cues: (at) => [
				shot(0, 'shot-call', 1500),
				enter(300, 'result', 'room', 'room-add'),
				enter(900, 'pa', 'pb', 'ret'),
				enter(1500, 'hl', 'fx'),
				line(1600, 1),
				pulse(2600, 'ret'),
				run(at(1) - 700, 8, 'result', 500),
				pass(at(1), 'arg-4', 'in-a', enter(at(1) + 1000, 'pa-v0')),
				pass(at(1) + 700, 'arg-9', 'in-b', enter(at(1) + 1700, 'pb-v0')),
				line(at(1) + 2800, 1),
			],
		}),
		step({
			id: 'return',
			chapter: 'return',
			title: l('El resultado sube', 'The result comes up'),
			captions: [
				say('`return` entrega el resultado, 13, y además termina el método.', '`return` hands back the result, 13, and also ends the method.'),
				say('El 13 queda en `resultado` y puedes volver a usarlo.', 'The 13 is stored in `result` and you can use it again.'),
				say('`EsPar` recibe ese 13 y devuelve `False`: el resto entre 2 no es 0.', '`IsEven` receives that 13 and returns `False`: the remainder by 2 is not 0.'),
			],
			cues: (at) => [
				run(0, 3, 'ret', 500),
				enter(1100, 'ret-13'),
				move(1500, 'ret-13', 'in-result', 1200),
				exit(2700, 'ret-13'),
				enter(2800, 'result-v0'),
				exit(at(1) - 200, 'pa', 'pb', 'pa-v0', 'pb-v0', 'ret', 'room-add', 'room'),
				run(at(1) + 400, 9, 'result', 500),
				type(at(1) + 1100, 'out-13', 400),
				line(at(2), 10),
				enter(at(2), 'room', 'room-even', 'pn', 'parity'),
				pass(at(2) + 500, 'arg-13', 'in-n', enter(at(2) + 1500, 'pn-v0')),
				line(at(2) + 2100, 6),
				enter(at(2) + 2600, 'ret-false'),
				move(at(2) + 2900, 'ret-false', 'in-result', 900),
				exit(at(2) + 3900, 'ret-false'),
				line(at(2) + 3900, 10),
				type(at(2) + 4200, 'out-false', 400),
			],
		}),
		step({
			id: 'copy',
			chapter: 'copy',
			title: l('Se pasa una copia', 'A copy is passed'),
			captions: [
				say('Por defecto, con un `int` el método recibe una copia del valor de `n`.', 'By default, with an `int` the method receives a copy of the value of `n`.'),
				say('Duplicar la copia la lleva a 10, pero la variable original sigue en 5.', 'Doubling the copy takes it to 10, but the original variable stays at 5.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'result', 'result-v0', 'pn', 'pn-v0', 'parity', 'room-even', 'out-13', 'out-false', 'fx'),
				enter(400, 'ed-2', 'file-2', 'n', 'n-v0', 'room-double', 'copy'),
				line(600, 10),
				line(1800, 11),
				pass(2000, 'copy-5', 'in-copy', enter(3000, 'copy-v0'), 900),
				line(at(1) - 500, 1),
				swap(at(1), 'copy-v0', 'copy-v1'),
				pulse(at(1) + 1400, 'n-v0'),
				line(at(1) + 2200, 12),
				type(at(1) + 2600, 'out-5', 300),
				enter(at(1) + 3000, 'untouched'),
			],
		}),
		step({
			id: 'ref',
			chapter: 'ref',
			title: l('ref comparte la variable', 'ref shares the variable'),
			captions: [
				say('Con `ref` no viaja una copia: el método trabaja sobre la variable original.', 'With `ref` no copy travels: the method works on the original variable.'),
				say('Al duplicar `valor` cambia `n` mismo, que ahora vale 10.', 'Doubling `value` changes `n` itself, which is now 10.'),
			],
			cues: (at) => [
				exit(0, 'copy', 'copy-v1', 'room-double', 'untouched'),
				enter(300, 'alias', 'room-ref'),
				line(600, 13),
				draw(1500, 'wire', 1100),
				enter(2700, 'same'),
				line(at(1) - 700, 2),
				flow(at(1), 'wire'),
				swap(at(1) + 900, 'n-v0', 'n-v1'),
				pulse(at(1) + 1500, 'n'),
				line(at(1) + 2500, 14),
				type(at(1) + 2900, 'out-10', 300),
			],
		}),
		step({
			id: 'out',
			chapter: 'out',
			title: l('out: el método las rellena', 'out: the method fills them in'),
			captions: [
				say('Con `out`, las variables `q` y `r` llegan vacías y el método las rellena.', 'With `out`, the variables `q` and `r` arrive empty and the method fills them in.'),
				say('17 entre 5 deja cociente 3 y resto 2: dos resultados en una sola llamada.', '17 divided by 5 gives quotient 3 and remainder 2: two results from one call.'),
				say('Debe asignarlas todas antes de terminar.', 'It must assign all of them before it ends.'),
			],
			cues: (at) => [
				exit(0, 'n', 'n-v1', 'alias', 'wire', 'same', 'room-ref'),
				enter(300, 'q', 'r', 'room-div'),
				line(700, 16),
				enter(1200, 'da', 'db', 'quot', 'rem'),
				draw(1800, 'w-q', 700),
				draw(1800, 'w-r', 700),
				line(at(1) - 600, 6),
				pulse(at(1) - 400, 'quot'),
				pass(at(1), 'out-3c', 'in-q', enter(at(1) + 1200, 'q-v0'), 1000),
				line(at(1) + 1400, 7),
				pulse(at(1) + 1500, 'rem'),
				pass(at(1) + 1900, 'out-2c', 'in-r', enter(at(1) + 3100, 'r-v0'), 1000),
				line(at(2), 17),
				type(at(2) + 500, 'out-div', 500),
				pulse(at(2) + 1200, 'q', 'r'),
			],
		}),
		step({
			id: 'push',
			chapter: 'recursion',
			title: l('Un método que se llama', 'A method that calls itself'),
			captions: [
				say('La recursión es un método que se llama a sí mismo: cada llamada se apila.', 'Recursion is a method calling itself: each call is stacked on the previous one.'),
				say('Cada llamada espera la respuesta de la siguiente, con un número más chico.', 'Each call waits for the answer of the next one, with a smaller number.'),
				say('En `n <= 1` está el caso base: ahí ya no hay más llamadas.', 'The base case is at `n <= 1`: no more calls happen there.'),
			],
			cues: (at) => [
				shot(0, 'shot-stack', 1700),
				exit(0, 'q', 'q-v0', 'r', 'r-v0', 'da', 'db', 'quot', 'rem', 'w-q', 'w-r', 'room-div', 'room', 'ed-2', 'file-2', 'out-5', 'out-10', 'out-div'),
				enter(300, 'ed-3', 'file-3'),
				line(600, 3),
				enter(1200, 'f5', 'f5-v0'),
				line(2400, 1),
				[4, 3, 2].map((n, i) => enter(at(1) - 1000 + i * 1300, `f${n}`, `f${n}-v0`)),
				enter(at(2), 'f1', 'f1-v0'),
				enter(at(2) + 600, 'base'),
				pulse(at(2) + 2000, 'f1'),
			],
		}),
		step({
			id: 'unwind',
			chapter: 'recursion',
			title: l('Las respuestas vuelven', 'The answers come back'),
			captions: [
				say('El caso base responde 1 y cada llamada completa su multiplicación: 2, 6, 24, 120.', 'The base case answers 1 and each call finishes its multiplication: 2, 6, 24, 120.'),
				say('Sin caso base, las llamadas se acumulan hasta agotar la pila y el programa termina.', 'With no base case, calls pile up until the stack runs out and the program ends.'),
			],
			cues: (at) => [
				swap(200, 'f1-v0', 'f1-v1'),
				[
					['up-1', 'on-2', 'f1', 'f2'],
					['up-2', 'on-3', 'f2', 'f3'],
					['up-6', 'on-4', 'f3', 'f4'],
					['up-24', 'on-5', 'f4', 'f5'],
				].map(([id, to, , into], i) => [
					enter(500 + i * 1200, id),
					move(700 + i * 1200, id, to, 500),
					exit(1300 + i * 1200, id),
					swap(1300 + i * 1200, `${into}-v0`, `${into}-v1`),
				]),
				exit(600, 'base'),
				line(5400, 3),
				type(5600, 'out-120', 400),
				enter(at(1), 'overflow'),
				exit(at(1), 'hl'),
				pulse(at(1) + 1500, 'f5'),
				shot(at(1) + 2500, 'shot-stack', 1500),
			],
		}),
	],
};
