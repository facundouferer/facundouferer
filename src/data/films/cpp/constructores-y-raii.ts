import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: the life of an object. It is born through its constructor and dies, alone, through
// its destructor when its block closes. A tower shows who is alive: the last one up is the
// first one down. RAII ties a heap block to that life, and the rule of zero delegates it.

/** The seven lines the trace prints, in order. */
const OUTPUT = [
	l('entra A', 'enter A'),
	l('entra B', 'enter B'),
	l('sale B', 'leave B'),
	l('entra C', 'enter C'),
	l('fin de main', 'end of main'),
	l('sale C', 'leave C'),
	l('sale A', 'leave A'),
];

/** The console keeps the last four lines: `s<screen>-<row>`, screen 0 starts at line 1. */
const SCREENS = [1, 2, 3];
const screen = (n: number) => [0, 1, 2, 3].map((row) => `s${n}-${row}`);
const FIRST = ['out-0', 'out-1', 'out-2', 'out-3'];

/** The console moves up one line and types the new one at the bottom. */
const scroll = (at: number, n: number): Cues[] => [
	exit(at, ...(n === 1 ? FIRST : screen(n - 1))),
	enter(at + 360, ...screen(n).slice(0, 3)),
	type(at + 400, `s${n}-3`, 500),
];

export const film: Film = {
	slug: 'constructores-y-raii-cpp',
	course: 'cpp',
	lesson: 'constructores-y-raii',
	title: l('Nacer y morir: constructores y RAII', 'Born and gone: constructors and RAII'),
	description: l(
		'Un corto sobre la vida de un objeto: cuándo corre el constructor, por qué los destructores van en orden inverso y cómo RAII libera la memoria sin que la pidas.',
		'A short film about the life of an object: when the constructor runs, why destructors go in reverse order and how RAII releases memory without being asked.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('traza.cpp', 'trace.cpp'),
			source: l(
				`public:
    explicit Traza(const std::string& nombre) : nombre_{nombre} {
        std::cout << "entra " << nombre_ << '\\n';
    }
    ~Traza() {
        std::cout << "sale " << nombre_ << '\\n';
    }

private:
    std::string nombre_;
};

int main() {
    const Traza a{"A"};
    {
        const Traza b{"B"};
    }
    const Traza c{"C"};
    std::cout << "fin de main\\n";
    return 0;
}`,
				`public:
    explicit Trace(const std::string& name) : name_{name} {
        std::cout << "enter " << name_ << '\\n';
    }
    ~Trace() {
        std::cout << "leave " << name_ << '\\n';
    }

private:
    std::string name_;
};

int main() {
    const Trace a{"A"};
    {
        const Trace b{"B"};
    }
    const Trace c{"C"};
    std::cout << "end of main\\n";
    return 0;
}`,
			),
		},
		{
			file: 'buffer.cpp',
			source: l(
				`class Buffer {
public:
    explicit Buffer(int tamano) : datos_{new int[tamano]{}} {}
    ~Buffer() { delete[] datos_; }

    Buffer(const Buffer&) = delete;`,
				`class Buffer {
public:
    explicit Buffer(int size) : data_{new int[size]{}} {}
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer&) = delete;`,
			),
		},
		{
			file: 'buffer.cpp',
			source: l(
				`    Buffer& operator=(const Buffer&) = delete;  // y asignar

    void poner(int i, int valor) { datos_[i] = valor; }
    int leer(int i) const { return datos_[i]; }

private:
    int* datos_;
};

int main() {
    Buffer b{3};
    b.poner(0, 99);
    std::cout << b.leer(0) << ' ' << b.leer(1) << '\\n';
    return 0;
}  // aquí se libera la memoria`,
				`    Buffer& operator=(const Buffer&) = delete;  // and assigning

    void set(int i, int value) { data_[i] = value; }
    int get(int i) const { return data_[i]; }

private:
    int* data_;
};

int main() {
    Buffer b{3};
    b.set(0, 99);
    std::cout << b.get(0) << ' ' << b.get(1) << '\\n';
    return 0;
}  // the memory is released here`,
			),
		},
		{
			file: l('lecturas.cpp', 'readings.cpp'),
			source: l(
				`class Lecturas {
public:
    void agregar(int valor) { valores_.push_back(valor); }
    std::size_t cantidad() const { return valores_.size(); }

private:
    std::vector<int> valores_{};  // se libera solo
};

int main() {
    Lecturas lecturas{};
    lecturas.agregar(5);
    lecturas.agregar(9);
    std::cout << lecturas.cantidad() << '\\n';
    return 0;
}`,
				`class Readings {
public:
    void add(int value) { values_.push_back(value); }
    std::size_t count() const { return values_.size(); }

private:
    std::vector<int> values_{};  // releases itself
};

int main() {
    Readings readings{};
    readings.add(5);
    readings.add(9);
    std::cout << readings.count() << '\\n';
    return 0;
}`,
			),
		},
	],
	console: [
		...OUTPUT.slice(0, 4).map((text, row) => ({ id: `out-${row}`, row, text })),
		...SCREENS.flatMap((n) => screen(n).map((id, row) => ({ id, row, text: OUTPUT[n + row] }))),
		{ id: 'buf', row: 0, text: '99 0' },
		{ id: 'two', row: 0, text: '2' },
	],
	scene: [
		// Lifetimes: a tower of living objects
		{ kind: 'box', id: 'floor', x: 625, y: 424, w: 96, d: 32, h: 10, top: 'main', front: '13' },
		{ kind: 'box', id: 'ctor', x: 454, y: 250, w: 56, d: 26, tone: 'flow', top: l('Traza()', 'Trace()'), front: '2', label: l('constructor', 'constructor') },
		{ kind: 'box', id: 'dtor', x: 796, y: 250, w: 56, d: 26, tone: 'violet', top: l('~Traza()', '~Trace()'), front: '5', label: l('destructor', 'destructor') },
		{ kind: 'shape', id: 'block', x: 625, y: 258, d: 'M-78 -46 H78 V46 H-78 Z', tone: 'steel', dashed: true },
		{ kind: 'text', id: 'block-name', x: 625, y: 198, text: l('bloque { }', 'block { }'), tone: 'steel' },
		{ kind: 'box', id: 'obj-a', x: 625, y: 344, w: 58, d: 26, h: 22, tone: 'flow', top: 'a: "A"', front: '14' },
		{ kind: 'box', id: 'obj-b', x: 625, y: 248, w: 58, d: 26, h: 22, tone: 'flow', top: 'b: "B"', front: '16' },
		{ kind: 'box', id: 'obj-c', x: 625, y: 248, w: 58, d: 26, h: 22, tone: 'flow', top: 'c: "C"', front: '18' },
		{ kind: 'box', id: 'gone-b', x: 625, y: 248, w: 58, d: 26, h: 22, tone: 'ghost' },
		{ kind: 'chip', id: 'born', x: 625, y: 134, lines: [l('nace: corre el constructor', 'born: the constructor runs')], tone: 'flow' },
		{ kind: 'chip', id: 'dies', x: 625, y: 134, lines: [l('muere: corre el destructor', 'gone: the destructor runs')], tone: 'violet' },
		{ kind: 'chip', id: 'reverse', x: 625, y: 494, lines: [l('construidos: A, B, C', 'built: A, B, C'), l('destruidos: B, C, A', 'destroyed: B, C, A')], tone: 'violet' },

		// RAII: the object and the heap block it owns
		{ kind: 'box', id: 'make', x: 470, y: 436, w: 56, d: 26, tone: 'flow', top: 'Buffer()', front: '3', label: l('adquiere', 'acquires') },
		{ kind: 'box', id: 'free', x: 800, y: 436, w: 56, d: 26, tone: 'violet', top: '~Buffer()', front: '4', label: l('libera', 'releases') },
		{ kind: 'track', id: 'own', points: [[528, 574], [642, 574]], look: 'wire', arrow: true },
		{ kind: 'text', id: 'own-name', x: 585, y: 556, text: l('datos_', 'data_'), look: 'mono', tone: 'flow' },
		{ kind: 'box', id: 'buffer', x: 470, y: 574, w: 52, d: 26, h: 22, tone: 'flow', name: 'b', top: 'Buffer', front: '11' },
		{ kind: 'box', id: 'cell-0', x: 678, y: 574, w: 32, d: 19, h: 18, tone: 'steel', values: ['0', '99'] },
		{ kind: 'box', id: 'cell-1', x: 746, y: 574, w: 32, d: 19, h: 18, tone: 'steel', values: ['0'] },
		{ kind: 'box', id: 'cell-2', x: 814, y: 574, w: 32, d: 19, h: 18, tone: 'steel', values: ['0'] },
		{ kind: 'box', id: 'dead-0', x: 678, y: 574, w: 32, d: 19, h: 18, tone: 'ghost' },
		{ kind: 'box', id: 'dead-1', x: 746, y: 574, w: 32, d: 19, h: 18, tone: 'ghost' },
		{ kind: 'box', id: 'dead-2', x: 814, y: 574, w: 32, d: 19, h: 18, tone: 'ghost' },
		{ kind: 'text', id: 'heap', x: 746, y: 628, text: l('new int[3]{}', 'new int[3]{}'), look: 'mono', tone: 'steel' },
		{ kind: 'text', id: 'freed', x: 746, y: 628, text: l('memoria liberada', 'memory released'), look: 'mono', tone: 'violet' },
		{ kind: 'track', id: 'second', points: [[584, 662], [700, 610]], look: 'dashed', tone: 'magenta', arrow: true },
		{ kind: 'box', id: 'copy', x: 528, y: 662, w: 52, d: 24, tone: 'magenta', top: l('copia', 'copy'), front: '6' },
		{ kind: 'chip', id: 'no-copy', x: 738, y: 668, lines: [l('= delete: no compila', '= delete: does not compile')], tone: 'magenta' },

		// Rule of zero
		{ kind: 'box', id: 'readings', x: 470, y: 560, w: 62, d: 28, h: 22, tone: 'flow', top: l('lecturas', 'readings'), front: '11' },
		{ kind: 'track', id: 'holds', points: [[540, 560], [668, 560]], look: 'wire', arrow: true },
		{ kind: 'text', id: 'holds-name', x: 604, y: 542, text: l('valores_', 'values_'), look: 'mono', tone: 'flow' },
		{ kind: 'box', id: 'vector', x: 750, y: 560, w: 78, d: 30, h: 22, tone: 'violet', name: 'std::vector', values: ['{}', '{5}', '{5, 9}'] },
		{ kind: 'chip', id: 'zero', x: 625, y: 452, lines: [l('sin destructor escrito por ti', 'no destructor written by you'), l('sin operaciones de copia', 'no copy operations')], tone: 'violet' },

		// The whole idea as one lifeline
		{ kind: 'track', id: 'lifeline', points: [[468, 260], [812, 260]], arrow: true },
		{ kind: 'box', id: 'birth', x: 484, y: 252, w: 56, d: 26, tone: 'flow', top: l('nace', 'born'), label: l('adquiere', 'acquires') },
		{ kind: 'box', id: 'life', x: 640, y: 252, w: 56, d: 26, tone: 'steel', top: l('vive', 'lives'), label: l('usa el recurso', 'uses the resource') },
		{ kind: 'box', id: 'death', x: 796, y: 252, w: 56, d: 26, tone: 'violet', top: l('muere', 'gone'), label: l('libera', 'releases') },
		{ kind: 'chip', id: 'raii', x: 640, y: 372, lines: [l('RAII: cada recurso vive dentro de un objeto', 'RAII: every resource lives inside an object')], tone: 'violet' },
		{ kind: 'chip', id: 'standard', x: 640, y: 424, lines: [l('std::vector ya lo hace por ti', 'std::vector already does it for you')], tone: 'flow' },
	],
	anchors: [{ id: 'p-floor', x: 521, y: 424 }],
	shots: [
		{ id: 'shot-end', x: 640, y: 316, zoom: 1.38 },
		{ id: 'shot-life', x: 625, y: 318, zoom: 1.32 },
		{ id: 'shot-mem', x: 640, y: 546, zoom: 1.36 },
		{ id: 'shot-zero', x: 640, y: 528, zoom: 1.36 },
	],
	start: 'floor',
	answers: [
		{ question: '¿Cuándo se ejecuta el constructor?', es: 'al crear el objeto', en: 'when the object is created' },
		{ question: '¿Cuándo se ejecuta el destructor?', es: 'al salir de su bloque', en: 'when its block is left' },
		{ question: '¿En qué orden se destruyen los objetos locales?', es: 'en orden inverso', en: 'in reverse order' },
		{ question: '¿Qué es RAII?', es: 'adquiere el recurso en el constructor', en: 'acquires the resource in the constructor' },
		{ question: '¿Por qué prohibir la copia?', es: 'dos dueños de la misma memoria', en: 'two owners of the same memory' },
		{ question: '¿Qué dice la regla del cero?', es: 'no escribas destructor', en: 'write no destructor' },
	],
	chapters: [
		{ id: 'born', label: l('Nacer', 'Birth') },
		{ id: 'block', label: l('El bloque', 'The block') },
		{ id: 'order', label: l('Orden inverso', 'Reverse order') },
		{ id: 'raii', label: l('RAII', 'RAII') },
		{ id: 'owner', label: l('Un dueño', 'One owner') },
		{ id: 'zero', label: l('Regla del cero', 'Rule of zero') },
	],
	steps: [
		step({
			id: 'birth',
			chapter: 'born',
			title: l('El objeto nace', 'The object is born'),
			captions: [
				say('El constructor se ejecuta al crear el objeto y lo deja listo para usar.', 'The constructor runs when the object is created and leaves it ready to use.'),
				say('La lista tras `:` construye `nombre_` directamente; después el cuerpo avisa: entra A.', 'The list after `:` builds `name_` directly; then the body reports: enter A.'),
			],
			cues: (at) => [
				shot(0, 'shot-life', 1600),
				enter(300, 'floor'),
				enter(800, 'ctor'),
				enter(1100, 'dtor'),
				enter(1500, 'hl', 'fx'),
				run(1800, 14, 'ctor', 700),
				enter(3000, 'obj-a', 'born'),
				pulse(3700, 'obj-a'),
				line(at(1) + 200, 2),
				pulse(at(1) + 500, 'ctor'),
				line(at(1) + 2500, 3),
				type(at(1) + 2900, 'out-0', 600),
				move(at(1) + 3800, 'fx', 'a-obj-a', 500),
			],
		}),
		step({
			id: 'inner',
			chapter: 'block',
			title: l('Un bloque dentro', 'A block inside'),
			captions: [
				say('Dentro de las llaves nace `b`: entra B. Vive solo mientras el bloque esté abierto.', 'Inside the braces `b` is born: enter B. It lives only while the block is open.'),
				say('La llave que cierra lo destruye: el destructor corre al salir de su bloque, sin que lo llames.', 'The closing brace destroys it: the destructor runs when its block is left, without a call.'),
			],
			cues: (at) => [
				exit(0, 'born'),
				line(200, 15),
				enter(500, 'block', 'block-name'),
				run(1400, 16, 'ctor', 600),
				enter(2200, 'obj-b', 'born'),
				type(2700, 'out-1', 500),
				exit(at(1), 'born'),
				run(at(1) + 200, 17, 'dtor', 700),
				enter(at(1) + 900, 'dies'),
				pulse(at(1) + 1400, 'obj-b'),
				line(at(1) + 2200, 6),
				type(at(1) + 2600, 'out-2', 500),
				exit(at(1) + 3200, 'obj-b'),
				enter(at(1) + 3300, 'gone-b'),
				pulse(at(1) + 4200, 'obj-a'),
			],
		}),
		step({
			id: 'third',
			chapter: 'order',
			title: l('Otro objeto arriba', 'Another object on top'),
			captions: [
				say('El bloque terminó. Ahora nace `c` y se apila sobre `a`, que sigue vivo.', 'The block is over. Now `c` is born and stacks on top of `a`, which is still alive.'),
				say('`main` imprime su último mensaje: `a` y `c` todavía existen en ese momento.', '`main` prints its last message: `a` and `c` still exist at that moment.'),
			],
			cues: (at) => [
				exit(0, 'dies', 'gone-b', 'block', 'block-name'),
				run(700, 18, 'ctor', 700),
				enter(1600, 'obj-c', 'born'),
				type(2200, 'out-3', 500),
				pulse(3400, 'obj-a'),
				exit(at(1), 'born'),
				line(at(1) + 200, 19), move(at(1) + 200, 'fx', 'p-floor', 600), pulse(at(1) + 800, 'floor'),
				scroll(at(1) + 900, 1),
				pulse(at(1) + 2400, 'obj-a'),
				pulse(at(1) + 3100, 'obj-c'),
			],
		}),
		step({
			id: 'reverse',
			chapter: 'order',
			title: l('El último es el primero', 'Last in, first out'),
			captions: [
				say('Al terminar `main`, los objetos locales se destruyen en orden inverso: primero `c`.', 'When `main` ends, local objects are destroyed in reverse order: `c` goes first.'),
				say('Después cae `a`. Un objeto posterior puede depender de uno anterior, por eso se va antes.', 'Then `a` goes. A later object may depend on an earlier one, so it leaves first.'),
			],
			cues: (at) => [
				line(100, 21),
				enter(600, 'dies'),
				move(900, 'fx', 'a-dtor', 600),
				pulse(1500, 'dtor'),
				line(1900, 6),
				scroll(2200, 2),
				exit(2900, 'obj-c'),
				pulse(at(1) + 200, 'dtor'),
				scroll(at(1) + 600, 3),
				exit(at(1) + 1400, 'obj-a'),
				enter(at(1) + 2400, 'reverse'),
				pulse(at(1) + 3600, 'reverse'),
			],
		}),
		step({
			id: 'acquire',
			chapter: 'raii',
			title: l('Adquirir al nacer', 'Acquire at birth'),
			captions: [
				say('RAII: el objeto adquiere el recurso en el constructor. `b` pide memoria para 3 enteros.', 'RAII: the object acquires the resource in the constructor. `b` asks memory for 3 ints.'),
				say('Los tres nacen en 0. Tras poner 99 en la posición 0, el programa lee 99 y 0.', 'All three start at 0. After storing 99 at position 0, the program reads 99 and 0.'),
			],
			cues: (at) => [
				shot(0, 'shot-mem', 1800),
				exit(0, 'dies', 'reverse', 'floor', 'ctor', 'dtor', ...screen(3), 'ed', 'file', 'hl', 'fx'),
				enter(500, 'ed-2', 'file-2'),
				enter(900, 'make', 'free'),
				line(1400, 3),
				enter(1500, 'hl', 'fx'),
				run(1900, 3, 'make', 500),
				enter(2600, 'buffer'),
				line(3100, 3),
				enter(3400, 'cell-0', 'cell-0-v0', 'cell-1', 'cell-1-v0', 'cell-2', 'cell-2-v0', 'heap'),
				draw(4100, 'own', 700),
				enter(4300, 'own-name'),
				swap(at(1) - 300, 'ed-2', 'ed-3'),
				swap(at(1) - 300, 'file-2', 'file-3'),
				run(at(1) + 300, 12, 'cell-0', 600),
				swap(at(1) + 1100, 'cell-0-v0', 'cell-0-v1'),
				run(at(1) + 2500, 13, 'buffer', 600),
				type(at(1) + 3300, 'buf', 500),
				pulse(at(1) + 3900, 'cell-1'),
			],
		}),
		step({
			id: 'release',
			chapter: 'raii',
			title: l('Liberar al morir', 'Release at death'),
			captions: [
				say('Al cerrar `main`, `b` muere y su destructor ejecuta `delete[]`: la memoria se libera.', 'When `main` closes, `b` dies and its destructor runs `delete[]`: the memory is released.'),
				say('No importa por cuántos caminos salga la función: el recurso está atado a la vida de `b`.', 'It does not matter through how many paths the function is left: the resource is tied to `b`.'),
			],
			cues: (at) => [
				line(200, 15),
				pulse(900, 'buffer'),
				swap(1500, 'ed-3', 'ed-2'),
				swap(1500, 'file-3', 'file-2'),
				run(1800, 4, 'free', 700),
				exit(2500, 'cell-0', 'cell-0-v1', 'cell-1', 'cell-1-v0', 'cell-2', 'cell-2-v0', 'own', 'own-name'),
				enter(2600, 'dead-0', 'dead-1', 'dead-2'),
				exit(2600, 'heap'),
				enter(3000, 'freed'),
				exit(3600, 'buffer'),
				swap(at(1), 'ed-2', 'ed-3'),
				swap(at(1), 'file-2', 'file-3'),
				line(at(1) + 300, 14),
				pulse(at(1) + 900, 'free'),
				line(at(1) + 2000, 15),
				pulse(at(1) + 2500, 'dead-1'),
			],
		}),
		step({
			id: 'owner',
			chapter: 'owner',
			title: l('Un solo dueño', 'Only one owner'),
			captions: [
				say('Una copia tendría el mismo puntero: habría dos dueños de la misma memoria.', 'A copy would hold the same pointer: there would be two owners of the same memory.'),
				say('Por eso `= delete` prohíbe copiar y asignar: el intento no llega a compilar.', 'That is why `= delete` forbids copying and assigning: the attempt does not even compile.'),
			],
			cues: (at) => [
				exit(0, 'dead-0', 'dead-1', 'dead-2', 'freed', 'fx', 'buf'),
				enter(300, 'heap'),
				enter(300, 'buffer', 'cell-0', 'cell-0-v1', 'cell-1', 'cell-1-v0', 'cell-2', 'cell-2-v0'),
				draw(700, 'own', 600),
				enter(900, 'own-name'),
				swap(800, 'ed-3', 'ed-2'),
				swap(800, 'file-3', 'file-2'),
				line(1100, 3),
				enter(1900, 'copy'),
				enter(2700, 'second'),
				pulse(3500, 'cell-0'),
				line(at(1) + 100, 6),
				enter(at(1) + 700, 'no-copy'),
				exit(at(1) + 1900, 'second'),
				swap(at(1) + 2100, 'ed-2', 'ed-3'),
				swap(at(1) + 2100, 'file-2', 'file-3'),
				line(at(1) + 2400, 1),
				pulse(at(1) + 2800, 'copy'),
				exit(at(1) + 3600, 'copy'),
			],
		}),
		step({
			id: 'zero',
			chapter: 'zero',
			title: l('La regla del cero', 'The rule of zero'),
			captions: [
				say('`std::vector` ya aplica RAII: aquí guarda 5 y 9, y el programa muestra 2.', '`std::vector` already applies RAII: here it stores 5 and 9, and the program shows 2.'),
				say('Regla del cero: si tus miembros cuidan sus recursos, no escribas destructor.', 'Rule of zero: if your members look after their resources, write no destructor.'),
			],
			cues: (at) => [
				shot(0, 'shot-zero', 1200),
				exit(0, 'no-copy', 'buffer', 'cell-0', 'cell-0-v1', 'cell-1', 'cell-1-v0', 'cell-2', 'cell-2-v0', 'heap', 'own', 'own-name', 'make', 'free', 'hl', 'ed-3', 'file-3'),
				enter(500, 'ed-4', 'file-4'),
				line(700, 11),
				enter(800, 'hl', 'fx'),
				enter(1000, 'readings', 'vector', 'vector-v0'),
				draw(1300, 'holds', 600),
				enter(1500, 'holds-name'),
				run(2000, 12, 'vector', 500),
				swap(2700, 'vector-v0', 'vector-v1'),
				run(3400, 13, 'vector', 300),
				swap(3900, 'vector-v1', 'vector-v2'),
				run(4500, 14, 'readings', 500),
				type(5100, 'two', 300),
				line(at(1) + 200, 7),
				enter(at(1) + 400, 'zero'),
				line(at(1) + 2600, 16),
				exit(at(1) + 3000, 'readings', 'holds', 'holds-name'),
				exit(at(1) + 3500, 'vector', 'vector-v2', 'fx', 'hl'),
			],
		}),
		step({
			id: 'summary',
			chapter: 'zero',
			title: l('Atado a una vida', 'Tied to a lifetime'),
			captions: [
				say('El constructor deja el objeto válido; el destructor limpia solo.', 'The constructor leaves the object valid; the destructor cleans up by itself.'),
				say('Ata cada recurso a un objeto y prefiere los tipos que ya lo hacen.', 'Tie each resource to an object, and prefer the types that already do it.'),
			],
			cues: (at) => [
				shot(0, 'shot-end', 2000),
				exit(0, 'zero'),
				draw(500, 'lifeline', 900),
				enter(900, 'birth'),
				enter(1700, 'life'),
				enter(2500, 'death'),
				enter(3200, 'raii'),
				enter(at(1) + 2300, 'standard'),
				pulse(at(1), 'birth'),
				pulse(at(1) + 700, 'life'),
				pulse(at(1) + 1400, 'death'),
			],
		}),
	],
};
