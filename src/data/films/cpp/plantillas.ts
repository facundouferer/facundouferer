import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: a template is a mold. Nothing exists until a call uses it; then the compiler
// stamps out a concrete function for that type. A concept is a gate in front of the mold.

/** A value arrives at a concept gate and crosses it. */
const cross = (at: number, orb: string): Cues[] => [enter(at, orb), move(at + 400, orb, `end-${orb}`, 1100)];

export const film: Film = {
	slug: 'plantillas-cpp',
	course: 'cpp',
	lesson: 'plantillas',
	title: l('Un molde, muchas funciones', 'One mold, many functions'),
	description: l(
		'Un corto sobre plantillas: un molde que el compilador estampa según el tipo de cada llamada, la puerta de un concepto y los parámetros que son números.',
		'A short film on templates: a mold the compiler stamps out for the type of each call, the gate of a concept and the parameters that are numbers.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('maximo.cpp', 'maximum.cpp'),
			source: l(
				`template <typename T>
const T& maximo(const T& a, const T& b) {
    return (a < b) ? b : a;
}

int main() {
    std::cout << maximo(3, 9) << '\\n';
    std::cout << maximo(2.5, 1.5) << '\\n';`,
				`template <typename T>
const T& maximum(const T& a, const T& b) {
    return (a < b) ? b : a;
}

int main() {
    std::cout << maximum(3, 9) << '\\n';
    std::cout << maximum(2.5, 1.5) << '\\n';`,
			),
		},
		{
			file: l('maximo.cpp', 'maximum.cpp'),
			source: l(
				`    std::cout << maximo<double>(3, 4.5) << '\\n';
    return 0;
}`,
				`    std::cout << maximum<double>(3, 4.5) << '\\n';
    return 0;
}`,
			),
		},
		{
			file: l('conceptos.cpp', 'concepts.cpp'),
			source: l(
				`template <std::integral T>
bool es_par(T n) {
    return n % 2 == 0;
}

template <typename T>
concept Sumable = requires(T a, T b) {
    { a + b } -> std::convertible_to<T>;
};

template <Sumable T>
T duplicar(const T& x) {
    return x + x;
}`,
				`template <std::integral T>
bool is_even(T n) {
    return n % 2 == 0;
}

template <typename T>
concept Addable = requires(T a, T b) {
    { a + b } -> std::convertible_to<T>;
};

template <Addable T>
T twice(const T& x) {
    return x + x;
}`,
			),
		},
		{
			file: l('sumar.cpp', 'total.cpp'),
			source: l(
				`template <std::size_t N>
int sumar(const std::array<int, N>& valores) {
    int total{0};
    for (const int v : valores) {
        total += v;
    }
    return total;
}

int main() {
    const std::array<int, 3> a{1, 2, 3};
    const std::array<int, 5> b{1, 1, 1, 1, 1};
    std::cout << sumar(a) << ' ' << sumar(b) << '\\n';
    return 0;
}`,
				`template <std::size_t N>
int total_of(const std::array<int, N>& values) {
    int total{0};
    for (const int v : values) {
        total += v;
    }
    return total;
}

int main() {
    const std::array<int, 3> a{1, 2, 3};
    const std::array<int, 5> b{1, 1, 1, 1, 1};
    std::cout << total_of(a) << ' ' << total_of(b) << '\\n';
    return 0;
}`,
			),
		},
	],
	console: [
		{ id: 'nine', row: 0, text: '9' },
		{ id: 'two-five', row: 1, text: '2.5' },
		{ id: 'four-five', row: 2, text: '4.5' },
		{ id: 'sums', row: 0, text: '6 5' },
	],
	scene: [
		// The mold and what it stamps
		{ kind: 'track', id: 'to-int', points: [[590, 290], [505, 392]], look: 'dashed', arrow: true },
		{ kind: 'track', id: 'to-double', points: [[690, 290], [775, 392]], look: 'dashed', arrow: true },
		{ kind: 'box', id: 'mold', x: 640, y: 240, w: 92, d: 40, h: 26, tone: 'violet', name: l('molde', 'mold'), top: l('maximo<T>', 'maximum<T>'), front: '2' },
		{ kind: 'box', id: 'int', x: 505, y: 430, w: 84, d: 34, h: 22, tone: 'flow', top: l('maximo<int>', 'maximum<int>'), front: '7' },
		{ kind: 'box', id: 'double', x: 775, y: 430, w: 84, d: 34, h: 22, tone: 'flow', top: l('maximo<double>', 'maximum<double>'), front: '8' },
		{ kind: 'chip', id: 'args-int', x: 505, y: 520, lines: ['(3, 9) → 9'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'args-double', x: 775, y: 520, lines: ['(2.5, 1.5) → 2.5'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'args-mixed', x: 775, y: 560, lines: ['(3, 4.5) → 4.5'], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'clash', x: 640, y: 344, lines: [l('(3, 4.5): ¿T es int o double?', '(3, 4.5): is T int or double?')], tone: 'magenta' },
		{ kind: 'chip', id: 'compile', x: 640, y: 576, lines: [l('dos funciones distintas, creadas al compilar', 'two different functions, built at compile time')], tone: 'violet' },

		// The gate of a concept
		{ kind: 'box', id: 'rule', x: 640, y: 270, w: 90, d: 36, h: 22, tone: 'violet', values: ['integral', l('Sumable', 'Addable')], name: l('concepto', 'concept') },
		{ kind: 'gate', id: 'gate', x: 640, y: 492, height: 100 },
		{ kind: 'orb', id: 'eight', x: 480, y: 440, r: 18, text: '8', travels: true },
		{ kind: 'orb', id: 'half', x: 480, y: 440, r: 18, text: '2.5', tone: 'magenta', travels: true },
		{ kind: 'orb', id: 'n21', x: 480, y: 420, r: 18, text: '21', travels: true },
		{ kind: 'orb', id: 'n15', x: 480, y: 500, r: 18, text: '1.5', travels: true },
		{ kind: 'chip', id: 'even', x: 808, y: 514, lines: [l('es_par(8) → 1', 'is_even(8) → 1')], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'rejected', x: 540, y: 532, lines: [l('double no cumple: no compila', 'double fails it: no compile')], tone: 'magenta' },
		{ kind: 'chip', id: 'd21', x: 790, y: 456, lines: ['→ 42'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'd15', x: 790, y: 536, lines: ['→ 3'], mono: true, tone: 'flow' },

		// Values as parameters
		...[1, 2, 3].map((n) => ({ kind: 'box' as const, id: `a${n}`, x: 420 + n * 46, y: 308, w: 21, d: 14, h: 14, tone: 'flow' as const, top: String(n) })),
		...[1, 2, 3, 4, 5].map((n) => ({ kind: 'box' as const, id: `b${n}`, x: 420 + n * 46, y: 468, w: 21, d: 14, h: 14, tone: 'flow' as const, top: '1' })),
		{ kind: 'box', id: 'sum3', x: 788, y: 308, w: 74, d: 32, h: 22, tone: 'violet', top: l('sumar<3>', 'total_of<3>') },
		{ kind: 'box', id: 'sum5', x: 788, y: 468, w: 74, d: 32, h: 22, tone: 'violet', top: l('sumar<5>', 'total_of<5>') },
		{ kind: 'chip', id: 'r3', x: 788, y: 394, lines: ['→ 6'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'r5', x: 788, y: 554, lines: ['→ 5'], mono: true, tone: 'flow' },

		// When to use each
		{ kind: 'box', id: 'templates', x: 520, y: 340, w: 72, d: 32, h: 22, tone: 'violet', top: l('template', 'template'), label: l('elige al compilar', 'picks at compile time') },
		{ kind: 'box', id: 'virtuals', x: 760, y: 340, w: 72, d: 32, h: 22, tone: 'flow', top: 'virtual', label: l('elige al ejecutar', 'picks while running') },
		{ kind: 'chip', id: 'header', x: 640, y: 472, lines: [l('define las plantillas en la cabecera', 'define templates in the header')], tone: 'violet' },
		{ kind: 'chip', id: 'price', x: 640, y: 524, lines: [l('precio: compilar tarda más', 'price: slower compilation')], tone: 'steel' },
	],
	anchors: [
		{ id: 'end-eight', x: 700, y: 462 },
		{ id: 'end-half', x: 590, y: 462 },
		{ id: 'end-n21', x: 700, y: 440 },
		{ id: 'end-n15', x: 700, y: 512 },
	],
	shots: [{ id: 'shot-main', x: 640, y: 400, zoom: 1.34 }],
	start: 'mold',
	answers: [
		{ question: '¿Qué es una plantilla?', es: 'el tipo queda como parámetro', en: 'the type stays as a parameter' },
		{ question: '¿Cuándo genera código?', es: 'genera una función concreta', en: 'generates a concrete function' },
		{ question: '¿Qué pasa si la deducción falla?', es: 'la deducción falla', en: 'deduction fails' },
		{ question: '¿Para qué sirve un concepto?', es: 'declara el requisito', en: 'declares the requirement' },
		{ question: '¿Puede un parámetro ser un valor?', es: 'un número conocido al compilar', en: 'a number known at compile time' },
		{ question: '¿En qué se diferencia de virtual?', es: 'se resuelve al compilar', en: 'resolved at compile time' },
	],
	chapters: [
		{ id: 'mold', label: l('El molde', 'The mold') },
		{ id: 'stamp', label: l('Instanciar', 'Instantiate') },
		{ id: 'deduce', label: l('Deducción', 'Deduction') },
		{ id: 'concept', label: l('Conceptos', 'Concepts') },
		{ id: 'value', label: l('Valores', 'Values') },
		{ id: 'when', label: l('Cuándo', 'When') },
	],
	steps: [
		step({
			id: 'mold',
			chapter: 'mold',
			title: l('El código, una sola vez', 'The code, only once'),
			captions: [
				say('En vez de repetir `maximo` por tipo, lo escribes una vez y el tipo queda como parámetro.', 'Instead of repeating `maximum` per type, write it once: the type stays as a parameter.'),
				say('El molde por sí solo no genera código: todavía no existe ninguna función.', 'The mold alone generates no code: no function exists yet.'),
			],
			cues: (at) => [
				shot(0, 'shot-main', 1600),
				enter(300, 'hl'),
				line(300, 1),
				enter(900, 'mold'),
				line(2200, 2),
				pulse(2500, 'mold'),
				line(3800, 3),
				pulse(4100, 'mold'),
				line(at(1), 1),
				pulse(at(1) + 500, 'mold'),
				pulse(at(1) + 2500, 'mold'),
			],
		}),
		step({
			id: 'int',
			chapter: 'stamp',
			title: l('La primera llamada', 'The first call'),
			captions: [
				say('`maximo(3, 9)`: el compilador deduce que `T` es `int` de los argumentos.', '`maximum(3, 9)`: the compiler deduces from the arguments that `T` is `int`.'),
				say('Con eso genera una función concreta, `maximo<int>`, que devuelve 9.', 'With that it generates a concrete function, `maximum<int>`, which returns 9.'),
			],
			cues: (at) => [
				line(100, 7),
				enter(600, 'fx'),
				move(600, 'fx', 'a-mold', 100),
				pulse(1200, 'mold'),
				pulse(3000, 'mold'),
				draw(at(1) - 200, 'to-int', 600),
				move(at(1), 'fx', 'a-int', 800),
				enter(at(1) + 700, 'int'),
				enter(at(1) + 1700, 'args-int'),
				type(at(1) + 2400, 'nine', 300),
				pulse(at(1) + 3000, 'int'),
			],
		}),
		step({
			id: 'double',
			chapter: 'stamp',
			title: l('Otro tipo, otra función', 'Another type, another function'),
			captions: [
				say('Con `2.5` y `1.5`, `T` es `double`: se genera `maximo<double>`.', 'With `2.5` and `1.5`, `T` is `double`: `maximum<double>` is generated.'),
				say('Cada combinación de tipos usada es una instanciación: son dos funciones distintas.', 'Every combination of types in use is an instantiation: two different functions.'),
			],
			cues: (at) => [
				line(100, 8),
				move(400, 'fx', 'a-mold', 700),
				pulse(1200, 'mold'),
				draw(1700, 'to-double', 600),
				move(2000, 'fx', 'a-double', 800),
				enter(2700, 'double'),
				enter(3500, 'args-double'),
				type(4200, 'two-five', 300),
				exit(at(1), 'fx'),
				enter(at(1) + 500, 'compile'),
				pulse(at(1) + 1400, 'int'),
				pulse(at(1) + 2200, 'double'),
			],
		}),
		step({
			id: 'mixed',
			chapter: 'deduce',
			title: l('Dos candidatos', 'Two candidates'),
			captions: [
				say('Con `3` y `4.5` la deducción falla: hay dos candidatos para `T`.', 'With `3` and `4.5` deduction fails: there are two candidates for `T`.'),
				say('Escribes `<double>` y lo decides tú: se usa `maximo<double>` y sale 4.5.', 'You write `<double>` and decide it yourself: `maximum<double>` is used and 4.5 comes out.'),
			],
			cues: (at) => [
				exit(0, 'compile', 'to-int', 'to-double', 'hl', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2'),
				enter(800, 'clash'),
				pulse(1800, 'mold'),
				pulse(2800, 'clash'),
				enter(at(1), 'hl'),
				line(at(1), 1),
				exit(at(1) + 400, 'clash'),
				enter(at(1) + 600, 'fx'),
				move(at(1) + 600, 'fx', 'a-double', 700),
				pulse(at(1) + 1400, 'double'),
				enter(at(1) + 1800, 'args-mixed'),
				type(at(1) + 2400, 'four-five', 300),
			],
		}),
		step({
			id: 'integral',
			chapter: 'concept',
			title: l('Una puerta con requisito', 'A gate with a requirement'),
			captions: [
				say('Un concepto declara el requisito en la firma: aquí `T` debe ser entero.', 'A concept declares the requirement in the signature: here `T` must be an integer.'),
				say('El 8 cruza y da 1. El 2.5 no cumple `std::integral`: ni siquiera compila.', '8 goes through and gives 1. 2.5 does not meet `std::integral`: it does not even compile.'),
			],
			cues: (at) => [
				exit(0, 'fx', 'mold', 'int', 'double', 'args-int', 'args-double', 'args-mixed', 'nine', 'two-five', 'four-five', 'hl', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3'),
				enter(700, 'hl'),
				line(700, 1),
				enter(1000, 'rule', 'rule-v0'),
				enter(1600, 'gate'),
				line(2600, 2),
				pulse(3000, 'gate'),
				cross(at(1), 'eight'),
				enter(at(1) + 1700, 'even'),
				cross(at(1) + 2500, 'half'),
				pulse(at(1) + 4100, 'gate'),
				enter(at(1) + 4200, 'rejected'),
			],
		}),
		step({
			id: 'addable',
			chapter: 'concept',
			title: l('Tu propio concepto', 'Your own concept'),
			captions: [
				say('`requires` enumera lo que debe ser válido: poder sumar dos `T` y obtener un `T`.', '`requires` lists what must be valid: adding two `T` values and getting a `T`.'),
				say('`duplicar` acepta los dos: 21 da 42 y 1.5 da 3.', '`twice` accepts both: 21 gives 42 and 1.5 gives 3.'),
			],
			cues: (at) => [
				exit(0, 'eight', 'half', 'even', 'rejected'),
				line(200, 7),
				swap(400, 'rule-v0', 'rule-v1'),
				line(2300, 8),
				pulse(2600, 'gate'),
				line(at(1), 11),
				line(at(1) + 500, 13),
				cross(at(1) + 700, 'n21'),
				enter(at(1) + 2200, 'd21'),
				cross(at(1) + 1400, 'n15'),
				enter(at(1) + 2900, 'd15'),
			],
		}),
		step({
			id: 'values',
			chapter: 'value',
			title: l('Un número como parámetro', 'A number as a parameter'),
			captions: [
				say('El parámetro `N` es un número conocido al compilar: el tamaño del arreglo.', 'The parameter `N` is a number known at compile time: the size of the array.'),
				say('Así hay una función para 3 elementos y otra para 5: la salida es 6 y 5.', 'So there is one function for 3 elements and another for 5: the output is 6 and 5.'),
			],
			cues: (at) => [
				exit(0, 'rule', 'rule-v1', 'gate', 'n21', 'n15', 'd21', 'd15', 'hl', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4'),
				enter(700, 'hl'),
				line(700, 11),
				enter(1000, 'a1', 'a2', 'a3'),
				line(2000, 12),
				enter(2300, 'b1', 'b2', 'b3', 'b4', 'b5'),
				line(at(1), 1),
				enter(at(1) + 400, 'sum3'),
				enter(at(1) + 1100, 'sum5'),
				run(at(1) + 1900, 13, 'sum3', 100),
				enter(at(1) + 1900, 'fx'),
				enter(at(1) + 2400, 'r3'),
				move(at(1) + 2800, 'fx', 'a-sum5', 500),
				enter(at(1) + 3400, 'r5'),
				type(at(1) + 3900, 'sums', 300),
			],
		}),
		step({
			id: 'when',
			chapter: 'when',
			title: l('Plantillas o herencia', 'Templates or inheritance'),
			captions: [
				say('Este polimorfismo se resuelve al compilar; las funciones virtuales, al ejecutar.', 'This polymorphism is resolved at compile time; virtual functions, while running.'),
				say('Usa plantillas si el algoritmo es el mismo y conoces los tipos; herencia si los mezclas.', 'Use templates when the algorithm is the same and types are known; inheritance to mix them.'),
			],
			cues: (at) => [
				exit(0, 'fx', 'a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'b5', 'sum3', 'sum5', 'r3', 'r5', 'sums', 'hl'),
				enter(400, 'templates'),
				enter(1500, 'virtuals'),
				pulse(2800, 'templates'),
				enter(at(1), 'header'),
				enter(at(1) + 1500, 'price'),
				pulse(at(1) + 2800, 'templates'),
				pulse(at(1) + 3600, 'virtuals'),
			],
		}),
	],
};
