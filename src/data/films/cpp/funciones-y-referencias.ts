import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: what crosses from `main` into a function. Two rooms side by side. Arguments go
// in and a result comes back; by value only a copy crosses, a reference is a wire to the
// original itself, and `const&` is that wire with a lock: look, do not touch.

const room = 'M-98 -196 H98 V196 H-98 Z';

export const film: Film = {
	slug: 'funciones-y-referencias-cpp',
	course: 'cpp',
	lesson: 'funciones-y-referencias',
	title: l('Qué cruza hacia una función', 'What crosses into a function'),
	description: l(
		'Un corto en dos salas, `main` y la función: la copia que viaja por valor, el cable de una referencia al original, el candado de `const&`, la sobrecarga y los valores por defecto.',
		'A short film in two rooms, `main` and the function: the copy that travels by value, the wire of a reference, the lock of `const&`, overloading and defaults.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('maximo.cpp', 'maximum.cpp'),
			source: l(
				`int maximo(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

void separador() {
    std::cout << "----\\n";
}

int main() {
    separador();
    std::cout << maximo(3, 9) << '\\n';
    separador();`,
				`int maximum(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

void separator() {
    std::cout << "----\\n";
}

int main() {
    separator();
    std::cout << maximum(3, 9) << '\\n';
    separator();`,
			),
		},
		{
			file: l('saldo.cpp', 'balance.cpp'),
			source: l(
				`void duplicar_copia(int n) {
    n *= 2;
    std::cout << "copia: " << n << '\\n';
}

void duplicar(int& n) {
    n *= 2;
}

int main() {
    int saldo{50};

    duplicar_copia(saldo);
    std::cout << saldo << '\\n';

    duplicar(saldo);
    std::cout << saldo << '\\n';`,
				`void double_copy(int n) {
    n *= 2;
    std::cout << "copy: " << n << '\\n';
}

void double_it(int& n) {
    n *= 2;
}

int main() {
    int balance{50};

    double_copy(balance);
    std::cout << balance << '\\n';

    double_it(balance);
    std::cout << balance << '\\n';`,
			),
		},
		{
			file: l('saludo.cpp', 'greeting.cpp'),
			source: l(
				`void saludar(const std::string& nombre) {
    std::cout << "Hola, " << nombre << '\\n';
}

int main() {
    const std::string usuario{"Grace"};
    saludar(usuario);
    saludar("Linus");`,
				`void greet(const std::string& name) {
    std::cout << "Hello, " << name << '\\n';
}

int main() {
    const std::string user{"Grace"};
    greet(user);
    greet("Linus");`,
			),
		},
		{
			file: l('areas.cpp', 'areas.cpp'),
			source: l(
				`int area(int lado) {
    return lado * lado;
}

int area(int base, int altura) {
    return base * altura;
}

double con_impuesto(double precio, double tasa = 0.21) {
    return precio * (1.0 + tasa);
}`,
				`int area(int side) {
    return side * side;
}

int area(int base, int height) {
    return base * height;
}

double with_tax(double price, double rate = 0.21) {
    return price * (1.0 + rate);
}`,
			),
		},
	],
	console: [
		{ id: 'sep-1', row: 0, text: '----' },
		{ id: 'nine', row: 1, text: '9' },
		{ id: 'sep-2', row: 2, text: '----' },
		{ id: 'copy', row: 0, text: l('copia: 100', 'copy: 100') },
		{ id: 'fifty', row: 1, text: '50' },
		{ id: 'hundred', row: 2, text: '100' },
		{ id: 'grace', row: 0, text: l('Hola, Grace', 'Hello, Grace') },
		{ id: 'linus', row: 1, text: l('Hola, Linus', 'Hello, Linus') },
	],
	scene: [
		{ kind: 'shape', id: 'room-main', x: 505, y: 292, d: room, dashed: true, tone: 'steel' },
		{ kind: 'shape', id: 'room-fn', x: 775, y: 292, d: room, dashed: true, tone: 'violet' },
		{ kind: 'text', id: 'label-main', x: 505, y: 120, look: 'value', text: 'main', tone: 'steel' },
		{ kind: 'text', id: 'label-max', x: 775, y: 120, look: 'value', text: l('maximo', 'maximum'), tone: 'violet' },
		{ kind: 'text', id: 'label-copy', x: 775, y: 120, look: 'value', text: l('duplicar_copia', 'double_copy'), tone: 'violet' },
		{ kind: 'text', id: 'label-dup', x: 775, y: 120, look: 'value', text: l('duplicar', 'double_it'), tone: 'violet' },
		{ kind: 'text', id: 'label-greet', x: 775, y: 120, look: 'value', text: l('saludar', 'greet'), tone: 'violet' },
		{ kind: 'text', id: 'label-fns', x: 775, y: 120, look: 'value', text: l('funciones', 'functions'), tone: 'violet' },

		// maximum
		{ kind: 'box', id: 'pa', x: 730, y: 214, w: 32, d: 20, tone: 'flow', name: 'a', values: ['3'] },
		{ kind: 'box', id: 'pb', x: 822, y: 214, w: 32, d: 20, tone: 'flow', name: 'b', values: ['9'] },
		{ kind: 'box', id: 'cmp', x: 775, y: 330, w: 48, d: 24, tone: 'violet', top: 'a > b ?', front: '2' },
		{ kind: 'box', id: 'res', x: 505, y: 330, w: 44, d: 24, tone: 'flow', name: l('resultado', 'result'), values: ['9'] },
		{ kind: 'orb', id: 'm3', x: 470, y: 214, r: 16, text: '3', travels: true },
		{ kind: 'orb', id: 'm9', x: 540, y: 214, r: 16, text: '9', travels: true },
		{ kind: 'orb', id: 'back', x: 775, y: 302, r: 16, text: '9', tone: 'violet', travels: true },

		// value and reference
		{ kind: 'track', id: 'wire', points: [[729, 260], [551, 260]], look: 'wire', tone: 'violet' },
		{ kind: 'box', id: 'bal', x: 505, y: 260, w: 46, d: 24, tone: 'flow', name: l('saldo', 'balance'), values: ['50', '100'] },
		{ kind: 'box', id: 'copy-n', x: 775, y: 260, w: 46, d: 24, tone: 'violet', name: 'n', values: ['50', '100'] },
		{ kind: 'box', id: 'ref-n', x: 775, y: 260, w: 46, d: 24, tone: 'ghost', name: 'n', top: 'int&' },
		{ kind: 'orb', id: 'clone', x: 505, y: 232, r: 16, text: '50', travels: true },
		{ kind: 'chip', id: 'untouched', x: 505, y: 344, lines: [l('el original sigue en 50', 'the original stays at 50')], tone: 'flow' },
		{ kind: 'chip', id: 'gone', x: 775, y: 344, lines: [l('la copia desaparece', 'the copy disappears')], tone: 'magenta' },
		{ kind: 'chip', id: 'alias', x: 640, y: 344, lines: [l('n es otro nombre de saldo', 'n is another name for balance')], tone: 'violet' },

		// const reference
		{ kind: 'track', id: 'look', points: [[729, 260], [551, 260]], look: 'dashed', tone: 'violet' },
		{ kind: 'box', id: 'user', x: 505, y: 260, w: 52, d: 24, tone: 'flow', name: l('usuario', 'user'), values: ['"Grace"'] },
		{ kind: 'box', id: 'window', x: 775, y: 260, w: 46, d: 24, tone: 'violet', name: l('nombre', 'name'), top: 'const&' },
		{ kind: 'icon', id: 'lock', x: 640, y: 260, r: 20, tone: 'violet', paths: ['M7 11V7a5 5 0 0 1 10 0v4', 'M5 11h14v10H5z'] },
		{ kind: 'chip', id: 'no-copy', x: 640, y: 320, lines: [l('lee sin copiar ni modificar', 'reads without copying or changing')], tone: 'violet' },
		{ kind: 'box', id: 'temp', x: 505, y: 400, w: 52, d: 24, tone: 'magenta', label: l('temporal', 'temporary'), values: ['"Linus"'] },
		{ kind: 'track', id: 'look-temp', points: [[752, 280], [545, 392]], look: 'dashed', tone: 'magenta' },

		// overloads and defaults
		{ kind: 'box', id: 'f1', x: 775, y: 196, w: 76, d: 24, tone: 'violet', top: 'area(int)', front: '1' },
		{ kind: 'box', id: 'f2', x: 775, y: 296, w: 76, d: 24, tone: 'violet', top: 'area(int,int)', front: '5' },
		{ kind: 'box', id: 'f3', x: 775, y: 412, w: 76, d: 24, tone: 'violet', top: l('con_impuesto', 'with_tax'), front: '9' },
		{ kind: 'chip', id: 'a1', x: 505, y: 196, lines: ['4'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'a2', x: 505, y: 296, lines: ['4, 5'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'a3', x: 505, y: 412, lines: ['100'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'a4', x: 505, y: 450, lines: ['100, 0.1'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'def', x: 775, y: 474, lines: [l('tasa = 0.21', 'rate = 0.21')], mono: true, tone: 'magenta' },
		{ kind: 'box', id: 'r1', x: 505, y: 196, w: 40, d: 22, tone: 'flow', values: ['16'] },
		{ kind: 'box', id: 'r2', x: 505, y: 296, w: 40, d: 22, tone: 'flow', values: ['20'] },
		{ kind: 'box', id: 'r3', x: 505, y: 412, w: 40, d: 22, tone: 'flow', values: ['121', '110'] },

		// summary
		{ kind: 'chip', id: 's-val', x: 640, y: 524, lines: [l('T: copia', 'T: a copy')], tone: 'flow' },
		{ kind: 'chip', id: 's-ref', x: 640, y: 560, lines: [l('T&: modifica el original', 'T&: changes the original')], tone: 'violet' },
		{ kind: 'chip', id: 's-cref', x: 640, y: 596, lines: [l('const T&: lee sin copiar', 'const T&: reads without copying')], tone: 'violet' },
	],
	anchors: [
		{ id: 'p-a', x: 730, y: 190 },
		{ id: 'p-b', x: 822, y: 190 },
		{ id: 'p-res', x: 505, y: 302 },
		{ id: 'p-n', x: 775, y: 232 },
		{ id: 'p-f1', x: 672, y: 196 },
		{ id: 'p-f2', x: 672, y: 296 },
		{ id: 'p-f3', x: 672, y: 412 },
		{ id: 'p-f4', x: 672, y: 450 },
	],
	shots: [
		{ id: 'shot-rooms', x: 640, y: 292, zoom: 1.36 },
		{ id: 'shot-ref', x: 640, y: 282, zoom: 1.36 },
		{ id: 'shot-all', x: 640, y: 340, zoom: 1.12 },
	],
	start: 'cmp',
	answers: [
		{ question: '¿Qué hace return?', es: 'devuelve el resultado a quien llamó', en: 'hands the result back to the caller' },
		{ question: '¿Qué recibe un parámetro por valor?', es: 'una copia del argumento', en: 'a copy of the argument' },
		{ question: '¿Qué es una referencia?', es: 'otro nombre para un objeto que ya existe', en: 'another name for an object that already exists' },
		{ question: '¿Para qué sirve const&?', es: 'evita la copia y promete no modificar', en: 'avoids the copy and promises not to modify' },
		{ question: '¿Qué es la sobrecarga?', es: 'comparten nombre si sus parámetros difieren', en: 'share a name if their parameters differ' },
		{ question: '¿Para qué sirve un valor por defecto?', es: 'se usa si no pasas ese argumento', en: 'is used if you do not pass that argument' },
	],
	chapters: [
		{ id: 'call', label: l('Llamar', 'Calling') },
		{ id: 'value', label: l('Por valor', 'By value') },
		{ id: 'ref', label: l('Referencia', 'Reference') },
		{ id: 'cref', label: l('const&', 'const&') },
		{ id: 'overload', label: l('Sobrecarga', 'Overloads') },
		{ id: 'close', label: l('Elegir la firma', 'Pick a signature') },
	],
	steps: [
		step({
			id: 'call',
			chapter: 'call',
			title: l('Una tarea con nombre', 'A task with a name'),
			captions: [
				say('Una función pone nombre a una tarea: recibe parámetros y da un resultado.', 'A function names a task: it receives parameters and gives a result.'),
				say('`separador` es `void`: no devuelve nada, solo dibuja una línea.', '`separator` is `void`: it returns nothing, it only draws a line.'),
				say('`maximo(3, 9)` envía 3 y 9 a `a` y `b`, y `return` devuelve el resultado a quien llamó.', '`maximum(3, 9)` sends 3 and 9 to `a` and `b`, and `return` hands the result back to the caller.'),
			],
			cues: (at) => [
				shot(0, 'shot-rooms', 1600),
				enter(300, 'room-main', 'room-fn', 'label-main', 'label-max'),
				enter(900, 'cmp', 'pa', 'pb'),
				enter(1600, 'hl', 'fx'),
				run(1700, 1, 'cmp'),
				line(at(1), 13),
				type(at(1) + 500, 'sep-1', 400),
				line(at(1) + 1800, 9),
				pulse(at(1) + 2000, 'cmp'),
				line(at(2), 14),
				enter(at(2) + 200, 'm3', 'm9'),
				move(at(2) + 800, 'm3', 'p-a', 900),
				move(at(2) + 1100, 'm9', 'p-b', 900),
				exit(at(2) + 2100, 'm3', 'm9'),
				enter(at(2) + 2200, 'pa-v0', 'pb-v0'),
				line(at(2) + 2800, 2),
				pulse(at(2) + 2900, 'cmp'),
				line(at(2) + 3900, 5),
				enter(at(2) + 4000, 'back', 'res'),
				move(at(2) + 4400, 'back', 'p-res', 900),
				exit(at(2) + 5400, 'back'),
				enter(at(2) + 5500, 'res-v0'),
				type(at(2) + 5700, 'nine', 300),
				line(at(2) + 6100, 15),
				type(at(2) + 6300, 'sep-2', 300),
			],
		}),
		step({
			id: 'value',
			chapter: 'value',
			title: l('Viaja una copia', 'A copy travels'),
			captions: [
				say('Por valor, el parámetro `n` recibe una copia del argumento.', 'By value, the parameter `n` receives a copy of the argument.'),
				say('La función dobla su copia: dentro vale 100 y lo muestra.', 'The function doubles its copy: inside it is 100 and it shows it.'),
				say('Al volver, `saldo` sigue valiendo 50: la copia no toca el original.', 'Back outside, `balance` is still 50: the copy does not touch the original.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'sep-1', 'nine', 'sep-2', 'pa', 'pb', 'cmp', 'res', 'pa-v0', 'pb-v0', 'res-v0', 'label-max', 'hl', 'fx'),
				enter(300, 'ed-2', 'file-2'),
				shot(0, 'shot-ref', 1600),
				enter(400, 'label-copy'),
				enter(800, 'bal', 'bal-v0', 'hl'),
				line(900, 11),
				line(2600, 13),
				enter(3000, 'clone', 'copy-n'),
				move(3400, 'clone', 'p-n', 1100),
				exit(4600, 'clone'),
				enter(4700, 'copy-n-v0'),
				line(at(1), 2),
				swap(at(1) + 500, 'copy-n-v0', 'copy-n-v1'),
				line(at(1) + 1600, 3),
				type(at(1) + 2000, 'copy', 600),
				pulse(at(1) + 3500, 'copy-n'),
				line(at(2), 14),
				enter(at(2) + 500, 'gone'),
				exit(at(2) + 1200, 'copy-n', 'copy-n-v1'),
				type(at(2) + 1500, 'fifty', 400),
				enter(at(2) + 2100, 'untouched'),
				pulse(at(2) + 3200, 'bal'),
			],
		}),
		step({
			id: 'reference',
			chapter: 'ref',
			title: l('El original mismo', 'The original itself'),
			captions: [
				say('`int& n` es una referencia: otro nombre para un objeto que ya existe.', '`int& n` is a reference: another name for an object that already exists.'),
				say('No llega ninguna copia: lo que hagas con `n`, lo haces sobre `saldo`.', 'No copy arrives: whatever you do with `n`, you do to `balance`.'),
				say('Se dobla el propio `saldo`, y al mostrarlo sale 100.', 'The `balance` itself is doubled, and showing it gives 100.'),
			],
			cues: (at) => [
				exit(0, 'gone', 'untouched', 'label-copy'),
				enter(200, 'label-dup'),
				line(400, 16),
				enter(1200, 'ref-n'),
				draw(1700, 'wire', 900),
				enter(2800, 'alias'),
				pulse(4000, 'bal'),
				line(at(1), 6),
				pulse(at(1) + 600, 'ref-n'),
				pulse(at(1) + 1600, 'bal'),
				pulse(at(1) + 3000, 'wire'),
				line(at(2), 7),
				swap(at(2) + 500, 'bal-v0', 'bal-v1'),
				pulse(at(2) + 800, 'bal'),
				line(at(2) + 1800, 17),
				type(at(2) + 2200, 'hundred', 400),
				pulse(at(2) + 3200, 'bal'),
			],
		}),
		step({
			id: 'const-ref',
			chapter: 'cref',
			title: l('Mirar sin copiar', 'Look without copying'),
			captions: [
				say('Copiar un texto largo cuesta; `const std::string&` evita la copia y promete no modificar.', 'Copying a long text costs; `const std::string&` avoids the copy and promises not to modify.'),
				say('`saludar(usuario)` lee a través de la referencia: `Grace` sigue donde estaba.', '`greet(user)` reads through the reference: `Grace` stays where it was.'),
				say('También acepta un temporal como `"Linus"`, que solo existe para esta llamada.', 'It also accepts a temporary such as `"Linus"`, which exists just for this call.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'copy', 'fifty', 'hundred', 'ref-n', 'wire', 'alias', 'bal', 'bal-v1', 'label-dup', 'hl'),
				enter(300, 'ed-3', 'file-3'),
				enter(400, 'label-greet', 'user', 'user-v0', 'window'),
				enter(900, 'hl'),
				line(1000, 1),
				draw(1800, 'look', 800),
				enter(2900, 'lock', 'no-copy'),
				pulse(4400, 'lock'),
				line(at(1), 7),
				pulse(at(1) + 500, 'window'),
				line(at(1) + 1300, 2),
				pulse(at(1) + 1500, 'user'),
				type(at(1) + 2200, 'grace', 600),
				line(at(2), 8),
				enter(at(2) + 600, 'temp', 'temp-v0'),
				exit(at(2) + 700, 'look'),
				draw(at(2) + 900, 'look-temp', 700),
				line(at(2) + 1900, 2),
				type(at(2) + 2300, 'linus', 600),
				pulse(at(2) + 3400, 'temp'),
				exit(at(2) + 4600, 'temp', 'temp-v0', 'look-temp'),
			],
		}),
		step({
			id: 'overload',
			chapter: 'overload',
			title: l('Un nombre, dos funciones', 'One name, two functions'),
			captions: [
				say('Dos funciones comparten nombre si sus parámetros difieren: es la sobrecarga.', 'Two functions share a name if their parameters differ: that is overloading.'),
				say('`area(4)` llega a la de un parámetro y da 16.', '`area(4)` reaches the one with one parameter and gives 16.'),
				say('`area(4, 5)` llega a la de dos y da 20.', '`area(4, 5)` reaches the one with two and gives 20.'),
			],
			cues: (at) => [
				exit(0, 'ed-3', 'file-3', 'grace', 'linus', 'user', 'user-v0', 'window', 'lock', 'no-copy', 'label-greet', 'hl'),
				enter(300, 'ed-4', 'file-4'),
				shot(0, 'shot-rooms', 1600),
				enter(400, 'label-fns'),
				enter(900, 'f1', 'f2'),
				enter(1600, 'hl'),
				line(1700, 1),
				pulse(2600, 'f1'),
				line(3600, 5),
				pulse(3700, 'f2'),
				enter(at(1) - 300, 'a1'),
				move(at(1), 'a1', 'p-f1', 900),
				line(at(1) + 900, 2),
				pulse(at(1) + 900, 'f1'),
				move(at(1) + 1900, 'a1', 'p-res', 1),
				exit(at(1) + 1700, 'a1'),
				enter(at(1) + 2100, 'r1', 'r1-v0'),
				enter(at(2) - 300, 'a2'),
				move(at(2), 'a2', 'p-f2', 900),
				line(at(2) + 900, 6),
				pulse(at(2) + 900, 'f2'),
				exit(at(2) + 1700, 'a2'),
				enter(at(2) + 2100, 'r2', 'r2-v0'),
			],
		}),
		step({
			id: 'default',
			chapter: 'overload',
			title: l('El valor por defecto', 'The default value'),
			captions: [
				say('Un parámetro puede tener un valor por defecto, que se usa si no pasas ese argumento.', 'A parameter may have a default value, which is used if you do not pass that argument.'),
				say('`con_impuesto(100)` usa la tasa 0.21 y da 121.', '`with_tax(100)` uses the rate 0.21 and gives 121.'),
				say('Si pasas 0.1, manda tu valor: el resultado es 110.', 'If you pass 0.1, your value wins: the result is 110.'),
			],
			cues: (at) => [
				enter(200, 'f3'),
				line(400, 9),
				enter(1500, 'def'),
				pulse(2600, 'def'),
				pulse(4200, 'f3'),
				enter(at(1) - 300, 'a3'),
				move(at(1), 'a3', 'p-f3', 900),
				pulse(at(1) + 1000, 'def'),
				line(at(1) + 1200, 10),
				exit(at(1) + 1800, 'a3'),
				enter(at(1) + 2100, 'r3', 'r3-v0'),
				exit(at(2) - 300, 'def'),
				enter(at(2) - 200, 'a4'),
				move(at(2) + 200, 'a4', 'p-f4', 900),
				pulse(at(2) + 1200, 'f3'),
				exit(at(2) + 1900, 'a4'),
				swap(at(2) + 2100, 'r3-v0', 'r3-v1'),
				pulse(at(2) + 2800, 'r3'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Elegir la firma', 'Picking a signature'),
			captions: [
				say('Para tipos pequeños como `int`, copiar por valor está bien.', 'For small types such as `int`, copying by value is fine.'),
				say('Si la función debe modificar el original, usa `&`; si solo lee algo grande, `const&`.', 'If the function must change the original, use `&`; to only read something big, `const&`.'),
				say('Y nunca devuelvas una referencia a una variable local: desaparece al terminar.', 'And never return a reference to a local variable: it disappears when the function ends.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1800),
				exit(0, 'hl'),
				enter(1400, 's-val'),
				pulse(2600, 'r1', 'r2'),
				enter(at(1), 's-ref'),
				pulse(at(1) + 1200, 'f1', 'f2'),
				enter(at(1) + 2600, 's-cref'),
				pulse(at(1) + 4000, 's-ref'),
				pulse(at(2), 'room-fn'),
				pulse(at(2) + 700, 'room-main'),
				pulse(at(2) + 1400, 'f3'),
				pulse(at(2) + 2800, 'room-fn'),
				pulse(at(2) + 4200, 's-val', 's-cref'),
			],
		}),
	],
};
