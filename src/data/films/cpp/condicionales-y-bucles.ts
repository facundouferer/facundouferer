import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: the flow stops being a straight line. It forks at `if`, jumps to a label in
// `switch`, goes round in `do while`, keeps reading while `cin` succeeds, and in `for`
// it takes shortcuts back (`continue`) or leaves for good (`break`).

/** One lap of the `do while`: divide, count, ask. */
const lap = (at: number, i: number): Cues[] => [
	run(at, 5, 'div', 350),
	swap(at + 300, `num-v${i}`, `num-v${i + 1}`),
	run(at + 800, 6, 'dig', 350),
	swap(at + 1100, `dig-v${i}`, `dig-v${i + 1}`),
	run(at + 1600, 7, 'cond', 350),
];

/** `cin` takes a number from the stream and adds it. */
const read = (at: number, token: string, valorOld: string, valor: string, sum: number): Cues[] => [
	run(at, 4, 'reader', 300),
	move(at + 100, token, 'p-reader', 500),
	exit(at + 700, token),
	valorOld ? swap(at + 800, valorOld, valor) : enter(at + 800, valor),
	run(at + 1200, 5, 'total', 350),
	swap(at + 1500, `total-v${sum - 1}`, `total-v${sum}`),
];

const TILES = Array.from({ length: 10 }, (_, i) => i + 1);

export const film: Film = {
	slug: 'condicionales-y-bucles-cpp',
	course: 'cpp',
	lesson: 'condicionales-y-bucles',
	title: l('Elegir y repetir: el flujo se bifurca', 'Choose and repeat: the flow forks'),
	description: l(
		'Un corto que sigue el flujo por sus desvíos: la cadena de `if`, los saltos de `switch`, las vueltas de `do while`, la lectura con `cin` y los atajos de `for`.',
		'A short film that follows the flow through its turns: the `if` chain, the `switch` jumps, the `do while` laps, reading with `cin` and the `for` shortcuts.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('entrada.cpp', 'ticket.cpp'),
			source: l(
				`int main() {
    const int edad{20};
    const bool tiene_entrada{true};

    if (edad < 18) {
        std::cout << "Menor de edad\\n";
    } else if (!tiene_entrada) {
        std::cout << "Falta la entrada\\n";
    } else {
        std::cout << "Puede pasar\\n";
    }`,
				`int main() {
    const int age{20};
    const bool has_ticket{true};

    if (age < 18) {
        std::cout << "Underage\\n";
    } else if (!has_ticket) {
        std::cout << "Ticket missing\\n";
    } else {
        std::cout << "May enter\\n";
    }`,
			),
		},
		{
			file: l('opcion.cpp', 'option.cpp'),
			source: l(
				`    const char opcion{'b'};

    switch (opcion) {
        case 'a':
            std::cout << "Alta\\n";
            break;
        case 'b':
        case 'B':
            std::cout << "Baja\\n";
            break;
        default:`,
				`    const char option{'b'};

    switch (option) {
        case 'a':
            std::cout << "Add\\n";
            break;
        case 'b':
        case 'B':
            std::cout << "Remove\\n";
            break;
        default:`,
			),
		},
		{
			file: l('digitos.cpp', 'digits.cpp'),
			source: l(
				`    int numero{4096};
    int digitos{0};

    do {
        numero /= 10;
        ++digitos;
    } while (numero != 0);

    std::cout << "Dígitos: " << digitos << '\\n';`,
				`    int number{4096};
    int digits{0};

    do {
        number /= 10;
        ++digits;
    } while (number != 0);

    std::cout << "Digits: " << digits << '\\n';`,
			),
		},
		{
			file: l('suma.cpp', 'sum.cpp'),
			source: l(
				`    int suma{0};
    int valor{};

    while (std::cin >> valor) {
        suma += valor;
    }
    std::cout << "Suma: " << suma << '\\n';`,
				`    int sum{0};
    int value{};

    while (std::cin >> value) {
        sum += value;
    }
    std::cout << "Sum: " << sum << '\\n';`,
			),
		},
		{
			file: l('pares.cpp', 'evens.cpp'),
			source: l(
				`    for (int i{1}; i <= 10; ++i) {
        if (i % 2 != 0) {
            continue;  // salta los impares
        }
        if (i > 8) {
            break;     // termina el bucle
        }
        std::cout << i << ' ';
    }`,
				`    for (int i{1}; i <= 10; ++i) {
        if (i % 2 != 0) {
            continue;  // skip odd numbers
        }
        if (i > 8) {
            break;     // end the loop
        }
        std::cout << i << ' ';
    }`,
			),
		},
	],
	console: [
		{ id: 'may', row: 0, text: l('Puede pasar', 'May enter') },
		{ id: 'remove', row: 0, text: l('Baja', 'Remove') },
		{ id: 'digits', row: 0, text: l('Dígitos: 4', 'Digits: 4') },
		{ id: 'stdin', row: 0, look: 'cmd', text: l('10 20 5 fin', '10 20 5 end') },
		{ id: 'sum', row: 1, text: l('Suma: 35', 'Sum: 35') },
		{ id: 'e1', row: 0, text: '2' },
		{ id: 'e2', row: 0, text: '2 4 6 8' },
	],
	scene: [
		// if / else if / else
		{ kind: 'track', id: 'chain', points: [[400, 92], [400, 290]] },
		{ kind: 'track', id: 'yes1', points: [[400, 116], [540, 116]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'yes2', points: [[400, 204], [540, 204]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'yes3', points: [[400, 290], [540, 290]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'c1', x: 400, y: 116, w: 50, d: 24, top: '< 18 ?', front: '5' },
		{ kind: 'box', id: 'c2', x: 400, y: 204, w: 50, d: 24, top: l('!entrada', '!ticket'), front: '7' },
		{ kind: 'box', id: 'c3', x: 400, y: 290, w: 50, d: 24, tone: 'violet', top: 'else', front: '9' },
		{ kind: 'box', id: 'o1', x: 570, y: 116, w: 44, d: 22, top: l('menor', 'under'), front: '6' },
		{ kind: 'box', id: 'o2', x: 570, y: 204, w: 44, d: 22, top: l('falta', 'none'), front: '8' },
		{ kind: 'box', id: 'o3', x: 570, y: 290, w: 44, d: 22, tone: 'flow', top: l('pasa', 'enter'), front: '10' },
		{ kind: 'text', id: 'no1', x: 420, y: 164, text: 'false', align: 'start', tone: 'magenta' },
		{ kind: 'text', id: 'no2', x: 420, y: 250, text: 'false', align: 'start', tone: 'magenta' },
		{ kind: 'orb', id: 'person', x: 400, y: 56, r: 18, text: '20', travels: true },
		{ kind: 'chip', id: 'only', x: 480, y: 348, lines: [l('solo la primera rama verdadera', 'only the first true branch')], tone: 'violet' },

		// switch
		{ kind: 'track', id: 'drop', points: [[850, 108], [850, 296]], look: 'dashed' },
		{ kind: 'box', id: 'ca', x: 850, y: 110, w: 54, d: 21, h: 10, top: "case 'a'", front: '4' },
		{ kind: 'box', id: 'cb', x: 850, y: 170, w: 54, d: 21, h: 10, tone: 'flow', top: "case 'b'", front: '7' },
		{ kind: 'box', id: 'cB', x: 850, y: 230, w: 54, d: 21, h: 10, tone: 'flow', top: "case 'B'", front: '8' },
		{ kind: 'box', id: 'cdef', x: 850, y: 302, w: 54, d: 21, h: 10, top: 'default', front: '11' },
		{ kind: 'box', id: 'brk-s', x: 704, y: 262, w: 42, d: 22, tone: 'violet', top: 'break', front: '10' },
		{ kind: 'orb', id: 'key', x: 696, y: 76, r: 18, text: "'b'", travels: true },
		{ kind: 'chip', id: 'jump', x: 704, y: 130, lines: [l('salta a su etiqueta', 'jumps to its label')], tone: 'flow' },
		{ kind: 'chip', id: 'fall', x: 720, y: 334, lines: [l('sin break: sigue abajo', 'no break: falls through')], tone: 'magenta' },

		// do while
		{ kind: 'box', id: 'num', x: 404, y: 462, w: 46, d: 24, tone: 'flow', name: l('numero', 'number'), values: ['4096', '409', '40', '4', '0'] },
		{ kind: 'box', id: 'dig', x: 560, y: 462, w: 38, d: 22, tone: 'violet', name: l('digitos', 'digits'), values: ['0', '1', '2', '3', '4'] },
		{ kind: 'track', id: 'ring', points: [[480, 580], [566, 620], [480, 662], [394, 620]], closed: true },
		{ kind: 'box', id: 'div', x: 480, y: 572, w: 48, d: 24, top: '/= 10', front: '5' },
		{ kind: 'box', id: 'cond', x: 480, y: 654, w: 48, d: 22, top: '!= 0 ?', front: '7' },
		{ kind: 'chip', id: 'atleast', x: 480, y: 526, lines: [l('primero hace, luego pregunta', 'first it does, then it asks')], tone: 'violet' },

		// while with cin
		{ kind: 'box', id: 'reader', x: 800, y: 520, w: 48, d: 24, tone: 'violet', top: 'cin >>', front: '4' },
		{ kind: 'box', id: 'value', x: 718, y: 628, w: 40, d: 22, name: l('valor', 'value'), values: ['10', '20', '5'] },
		{ kind: 'box', id: 'total', x: 882, y: 628, w: 40, d: 22, tone: 'flow', name: l('suma', 'sum'), values: ['0', '10', '30', '35'] },
		{ kind: 'chip', id: 't10', x: 706, y: 430, lines: ['10'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 't20', x: 766, y: 430, lines: ['20'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 't5', x: 826, y: 430, lines: ['5'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'tfin', x: 894, y: 430, lines: [l('fin', 'end')], mono: true, travels: true, tone: 'magenta' },
		{ kind: 'chip', id: 'not-number', x: 800, y: 466, lines: [l('no es número: falsa', 'not a number: false')], tone: 'magenta' },

		// for
		...TILES.map((n) => ({
			kind: 'box' as const,
			id: `tile-${n}`,
			x: 360 + ((n - 1) % 5) * 60,
			y: n > 5 ? 146 : 90,
			w: 26,
			d: 16,
			h: 10,
			top: String(n),
		})),
		{ kind: 'box', id: 'odd', x: 396, y: 240, w: 50, d: 24, top: l('¿impar?', 'odd?'), front: '2' },
		{ kind: 'box', id: 'big', x: 508, y: 240, w: 40, d: 22, top: '> 8 ?', front: '5' },
		{ kind: 'box', id: 'out', x: 604, y: 240, w: 34, d: 20, tone: 'flow', top: 'cout', front: '8' },
		{ kind: 'box', id: 'cont', x: 396, y: 326, w: 54, d: 24, tone: 'violet', top: 'continue', front: '3' },
		{ kind: 'box', id: 'brk', x: 508, y: 326, w: 42, d: 22, tone: 'magenta', top: 'break', front: '6' },
		{ kind: 'box', id: 'ivar', x: 604, y: 326, w: 30, d: 20, tone: 'flow', name: 'i', values: ['1', '2', '8', '9', '10'] },
	],
	anchors: [
		{ id: 'p-top', x: 400, y: 56 },
		{ id: 'p-c1', x: 400, y: 88 },
		{ id: 'p-c2', x: 400, y: 178 },
		{ id: 'p-c3', x: 400, y: 257 },
		{ id: 'p-o3', x: 570, y: 256 },
		{ id: 'p-b', x: 766, y: 170 },
		{ id: 'p-B', x: 766, y: 230 },
		{ id: 'p-brk', x: 704, y: 208 },
		{ id: 'p-reader', x: 800, y: 508 },
		{ id: 'p-bounce', x: 892, y: 512 },
	],
	shots: [
		{ id: 'shot-if', x: 480, y: 202, zoom: 1.8 },
		{ id: 'shot-switch', x: 792, y: 206, zoom: 1.85 },
		{ id: 'shot-do', x: 480, y: 552, zoom: 1.85 },
		{ id: 'shot-cin', x: 800, y: 540, zoom: 1.9 },
		{ id: 'shot-for', x: 480, y: 214, zoom: 1.85 },
	],
	start: 'div',
	answers: [
		{ question: '¿Cuántas ramas de un if se ejecutan?', es: 'solo se ejecuta la primera rama verdadera', en: 'only the first true branch runs' },
		{ question: '¿Qué pasa sin break en un switch?', es: 'sigue en el caso siguiente', en: 'carries on into the next case' },
		{ question: '¿Cuándo comprueba do while?', es: 'comprueba al final', en: 'checks at the end' },
		{ question: '¿Qué indica std::cin >> x?', es: 'es falsa si no se pudo leer', en: 'is false if nothing could be read' },
		{ question: '¿Qué hace continue?', es: 'pasa a la siguiente vuelta', en: 'jumps to the next lap' },
		{ question: '¿Qué hace break en un for?', es: 'termina el bucle', en: 'ends the loop' },
	],
	chapters: [
		{ id: 'if', label: l('if y else', 'if and else') },
		{ id: 'switch', label: l('switch', 'switch') },
		{ id: 'do', label: l('do while', 'do while') },
		{ id: 'cin', label: l('Validar', 'Validate') },
		{ id: 'for', label: l('for', 'for') },
		{ id: 'close', label: l('Elegir y repetir', 'Choose and repeat') },
	],
	steps: [
		step({
			id: 'if',
			chapter: 'if',
			title: l('El flujo se bifurca', 'The flow forks'),
			captions: [
				say('Una condición da `true` o `false`, y `if` elige el camino según la respuesta.', 'A condition yields `true` or `false`, and `if` picks the path from the answer.'),
				say('Tienes 20 años: `edad < 18` es falsa y el flujo baja a la siguiente pregunta.', 'You are 20: `age < 18` is false and the flow goes down to the next question.'),
				say('Tienes entrada, así que `!tiene_entrada` también es falsa: queda el `else`.', 'You have a ticket, so `!has_ticket` is false too: only `else` is left.'),
			],
			cues: (at) => [
				shot(0, 'shot-if', 1600),
				draw(300, 'chain', 700),
				enter(600, 'c1', 'c2', 'c3'),
				draw(900, 'yes1', 400),
				draw(900, 'yes2', 400),
				draw(900, 'yes3', 400),
				enter(1100, 'o1', 'o2', 'o3', 'person'),
				enter(1500, 'hl'),
				line(1600, 2),
				pulse(2000, 'person'),
				line(3400, 5),
				move(3400, 'person', 'p-c1', 500),
				enter(at(1) + 1800, 'no1'),
				move(at(1) + 2200, 'person', 'p-c2', 900),
				line(at(1) + 2200, 7),
				pulse(at(2) + 500, 'c2'),
				enter(at(2) + 1700, 'no2'),
				move(at(2) + 2600, 'person', 'p-c3', 900),
				line(at(2) + 2600, 9),
			],
		}),
		step({
			id: 'first',
			chapter: 'if',
			title: l('Solo una rama', 'Just one branch'),
			captions: [
				say('El `else` recoge todo lo demás y el programa muestra que puedes pasar.', '`else` catches the rest and the program shows that you may enter.'),
				say('En la cadena solo se ejecuta la primera rama verdadera; las demás se saltan.', 'In the chain only the first true branch runs; the others are skipped.'),
			],
			cues: (at) => [
				move(300, 'person', 'p-o3', 900),
				line(300, 10),
				type(1700, 'may', 600),
				pulse(3200, 'o3'),
				enter(at(1), 'only'),
				pulse(at(1) + 900, 'o1'),
				pulse(at(1) + 1800, 'o2'),
				pulse(at(1) + 3000, 'o3'),
				pulse(at(1) + 4200, 'only'),
			],
		}),
		step({
			id: 'switch',
			chapter: 'switch',
			title: l('Saltar a una etiqueta', 'Jump to a label'),
			captions: [
				say('`switch` compara un carácter contra valores fijos y salta a su etiqueta.', '`switch` compares a character with fixed values and jumps to its label.'),
				say('`case \'b\'` y `case \'B\'` comparten código: el flujo cae de una al otro.', '`case \'b\'` and `case \'B\'` share code: the flow falls from one into the other.'),
				say('`break` sale del `switch`; sin él, la ejecución sigue en el caso siguiente.', '`break` leaves the `switch`; without it, the flow carries on into the next case.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'may', 'hl', 'person'),
				enter(300, 'ed-2', 'file-2'),
				shot(0, 'shot-switch', 1800),
				enter(800, 'ca', 'cb', 'cB', 'cdef', 'brk-s'),
				draw(900, 'drop', 600),
				enter(1400, 'key', 'hl'),
				line(1500, 3),
				enter(2300, 'jump'),
				move(3100, 'key', 'p-b', 1000),
				line(3300, 7),
				pulse(4100, 'cb'),
				line(at(1) + 300, 8),
				move(at(1) + 600, 'key', 'p-B', 800),
				pulse(at(1) + 1500, 'cB'),
				line(at(1) + 2600, 9),
				type(at(1) + 3000, 'remove', 500),
				line(at(2), 10),
				move(at(2) + 300, 'key', 'p-brk', 800),
				pulse(at(2) + 1100, 'brk-s'),
				enter(at(2) + 2500, 'fall'),
				pulse(at(2) + 3600, 'cdef'),
			],
		}),
		step({
			id: 'do',
			chapter: 'do',
			title: l('Contar dígitos', 'Counting digits'),
			captions: [
				say('`do while` comprueba al final: el cuerpo se ejecuta al menos una vez.', '`do while` checks at the end: the body runs at least once.'),
				say('Cada vuelta quita un dígito a 4096 y suma uno al contador.', 'Each lap drops a digit from 4096 and adds one to the counter.'),
				say('Cuando queda 0, la pregunta es falsa: eran 4 dígitos.', 'When 0 is left, the question is false: there were 4 digits.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'remove', 'key', 'jump', 'fall', 'hl'),
				enter(300, 'ed-3', 'file-3'),
				shot(0, 'shot-do', 1800),
				enter(800, 'num', 'dig'),
				enter(1100, 'num-v0', 'dig-v0'),
				draw(1300, 'ring', 800),
				enter(1700, 'div', 'cond'),
				enter(2100, 'hl', 'fx'),
				line(2200, 4),
				enter(2800, 'atleast'),
				lap(at(1) - 300, 0),
				lap(at(1) + 1900, 1),
				lap(at(1) + 4100, 2),
				lap(at(2) + 1000, 3),
				line(at(2) + 3000, 9),
				type(at(2) + 3200, 'digits', 500),
			],
		}),
		step({
			id: 'cin',
			chapter: 'cin',
			title: l('Leer mientras se pueda', 'Read while you can'),
			captions: [
				say('La lectura `std::cin >> x` sirve de condición: es falsa si no se pudo leer.', 'The read `std::cin >> x` works as a condition: it is false if nothing could be read.'),
				say('Con 10, 20 y 5 la condición es verdadera y la suma crece hasta 35.', 'With 10, 20 and 5 the condition is true and the sum grows to 35.'),
				say('`fin` no es un número: el bucle termina y se muestra la suma.', '`end` is not a number: the loop ends and the sum is shown.'),
			],
			cues: (at) => [
				exit(0, 'ed-3', 'file-3', 'digits', 'hl', 'fx', 'atleast'),
				enter(300, 'ed-4', 'file-4'),
				shot(0, 'shot-cin', 1800),
				enter(800, 'reader', 'value', 'total'),
				enter(1100, 'total-v0'),
				enter(1600, 't10', 't20', 't5', 'tfin'),
				type(1900, 'stdin', 800),
				enter(2800, 'hl', 'fx'),
				line(3000, 4),
				pulse(3800, 'reader'),
				read(at(1) - 500, 't10', '', 'value-v0', 1),
				read(at(1) + 1500, 't20', 'value-v0', 'value-v1', 2),
				read(at(1) + 3500, 't5', 'value-v1', 'value-v2', 3),
				run(at(2), 4, 'reader', 300),
				move(at(2) + 200, 'tfin', 'p-bounce', 600),
				enter(at(2) + 1100, 'not-number'),
				pulse(at(2) + 1600, 'reader'),
				run(at(2) + 2400, 7, 'total', 500),
				type(at(2) + 3000, 'sum', 500),
			],
		}),
		step({
			id: 'for',
			chapter: 'for',
			title: l('El atajo de continue', 'The continue shortcut'),
			captions: [
				say('`for` reúne inicio, condición y avance: aquí `i` va de 1 hasta 10.', '`for` gathers start, condition and step: here `i` goes from 1 up to 10.'),
				say('Si `i` es impar, `continue` pasa a la siguiente vuelta sin mostrar nada.', 'If `i` is odd, `continue` jumps to the next lap and shows nothing.'),
				say('El 2 es par y no supera 8: cruza las dos preguntas y se muestra.', '2 is even and not above 8: it passes both questions and is shown.'),
			],
			cues: (at) => [
				exit(0, 'ed-4', 'file-4', 'stdin', 'sum', 'hl', 'fx', 'c1', 'c2', 'c3', 'o1', 'o2', 'o3', 'no1', 'no2', 'only', 'chain', 'yes1', 'yes2', 'yes3'),
				enter(300, 'ed-5', 'file-5'),
				shot(0, 'shot-for', 1800),
				TILES.map((n) => enter(700 + n * 130, `tile-${n}`)),
				enter(2400, 'odd', 'big', 'out', 'cont', 'brk', 'ivar'),
				enter(2800, 'hl', 'fx'),
				run(3000, 1, 'ivar'),
				enter(3600, 'ivar-v0'),
				run(at(1), 2, 'odd'),
				pulse(at(1) + 300, 'tile-1'),
				run(at(1) + 1700, 3, 'cont'),
				run(at(1) + 3600, 1, 'ivar'),
				swap(at(1) + 4200, 'ivar-v0', 'ivar-v1'),
				pulse(at(2) + 100, 'tile-2'),
				run(at(2) + 200, 2, 'odd'),
				run(at(2) + 1200, 5, 'big'),
				run(at(2) + 2200, 8, 'out'),
				type(at(2) + 2900, 'e1', 300),
			],
		}),
		step({
			id: 'break',
			chapter: 'for',
			title: l('La salida de break', 'The break exit'),
			captions: [
				say('Se repite hasta el 8: la salida queda en `2 4 6 8`.', 'It repeats up to 8: the output ends up as `2 4 6 8`.'),
				say('El 9 es impar. Con el 10, `i > 8` es verdadera y `break` termina el bucle.', '9 is odd. With 10, `i > 8` is true and `break` ends the loop.'),
			],
			cues: (at) => [
				run(200, 1, 'ivar'),
				[3, 4, 5, 6, 7, 8].map((n, i) => pulse(600 + i * 300, `tile-${n}`)),
				swap(1400, 'ivar-v1', 'ivar-v2'),
				run(2400, 8, 'out'),
				exit(2900, 'e1'),
				type(3000, 'e2', 600),
				run(at(1) - 200, 2, 'odd'),
				swap(at(1) - 100, 'ivar-v2', 'ivar-v3'),
				pulse(at(1), 'tile-9'),
				run(at(1) + 900, 3, 'cont'),
				run(at(1) + 1900, 1, 'ivar'),
				swap(at(1) + 2200, 'ivar-v3', 'ivar-v4'),
				pulse(at(1) + 2400, 'tile-10'),
				run(at(1) + 2900, 5, 'big'),
				run(at(1) + 3900, 6, 'brk', 700),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Elegir y repetir', 'Choose and repeat'),
			captions: [
				say('`if` y `switch` eligen un camino según los datos.', '`if` and `switch` choose a path from the data.'),
				say('`while`, `do while` y `for` repiten sin copiar código; `break` corta.', '`while`, `do while` and `for` repeat without copying code; `break` cuts it short.'),
				say('Cuida `<` y `<=`: cambiar uno por otro equivoca las vueltas en uno.', 'Mind `<` and `<=`: swapping one for the other gets the laps wrong by one.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl', 'fx'),
				pulse(1200, 'cb', 'cB'),
				pulse(2400, 'ca', 'cdef'),
				flow(at(1), 'ring'),
				pulse(at(1) + 900, 'cond'),
				pulse(at(1) + 1800, 'reader'),
				pulse(at(1) + 2700, 'ivar'),
				pulse(at(1) + 3800, 'brk'),
				pulse(at(2) + 200, 'ivar'),
				pulse(at(2) + 1600, 'tile-10'),
				pulse(at(2) + 3000, 'tile-9', 'tile-10'),
			],
		}),
	],
};
