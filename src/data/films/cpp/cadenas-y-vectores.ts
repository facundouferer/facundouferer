import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: rows of numbered places. A string is a row of characters counted from 0; a
// vector is a row of boxes that grows and shrinks; an index is a place in that row, which
// `at` checks and `[]` does not; and the range for walks the row, copying or not.

const WORD = { es: 'Hola, mundo', en: 'Hello, world' };
const CHARS = Array.from({ length: 12 }, (_, i) => i);
const xs = (i: number) => 420 + i * 40;

export const film: Film = {
	slug: 'cadenas-y-vectores-cpp',
	course: 'cpp',
	lesson: 'cadenas-y-vectores',
	title: l('Filas numeradas: cadenas y vectores', 'Numbered rows: strings and vectors'),
	description: l(
		'Un corto sobre filas que empiezan en 0: los caracteres de un `std::string`, las cajas de un `std::vector` que crece, `at` frente a `[]` y el `for` basado en rango.',
		'A short film about rows that start at 0: the characters of a `std::string`, the growing boxes of a `std::vector`, `at` versus `[]` and the range-based `for`.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('saludo.cpp', 'greeting.cpp'),
			source: l(
				`    std::string saludo{"Hola"};
    saludo += ", mundo";`,
				`    std::string greeting{"Hello"};
    greeting += ", world";`,
			),
		},
		{
			file: l('partes.cpp', 'parts.cpp'),
			source: l(
				`    std::cout << saludo[0] << '\\n';
    std::cout << saludo.substr(6, 5) << '\\n';

    const auto posicion = saludo.find("mundo");
    if (posicion != std::string::npos) {
        std::cout << "Encontrado en " << posicion << '\\n';
    }`,
				`    std::cout << greeting[0] << '\\n';
    std::cout << greeting.substr(7, 5) << '\\n';

    const auto position = greeting.find("world");
    if (position != std::string::npos) {
        std::cout << "Found at " << position << '\\n';
    }`,
			),
		},
		{
			file: l('notas.cpp', 'grades.cpp'),
			source: l(
				`    std::vector<int> notas{8, 6, 10};
    notas.push_back(7);
    notas[1] = 9;

    std::cout << "Cantidad: " << notas.size() << '\\n';`,
				`    std::vector<int> grades{8, 6, 10};
    grades.push_back(7);
    grades[1] = 9;

    std::cout << "Count: " << grades.size() << '\\n';`,
			),
		},
		{
			file: l('notas.cpp', 'grades.cpp'),
			source: l(
				`    notas.pop_back();
    std::cout << "Quedan: " << notas.size() << '\\n';`,
				`    grades.pop_back();
    std::cout << "Remaining: " << grades.size() << '\\n';`,
			),
		},
		{
			file: l('indice.cpp', 'index.cpp'),
			source: l(
				`    const std::vector<int> v{10, 20, 30};
    const std::size_t indice{3};

    if (indice < v.size()) {
        std::cout << v.at(indice) << '\\n';
    } else {
        std::cout << "Índice fuera de rango\\n";
    }`,
				`    const std::vector<int> v{10, 20, 30};
    const std::size_t index{3};

    if (index < v.size()) {
        std::cout << v.at(index) << '\\n';
    } else {
        std::cout << "Index out of range\\n";
    }`,
			),
		},
		{
			file: l('equipo.cpp', 'team.cpp'),
			source: l(
				`    std::vector<std::string> equipo{"ana", "beto", "caro"};
    for (auto& nombre : equipo) {
        nombre[0] = static_cast<char>(nombre[0] - 'a' + 'A');
    }
    mostrar(equipo);`,
				`    std::vector<std::string> team{"ana", "beto", "caro"};
    for (auto& name : team) {
        name[0] = static_cast<char>(name[0] - 'a' + 'A');
    }
    show(team);`,
			),
		},
	],
	console: [
		{ id: 'o-h', row: 0, text: 'H' },
		{ id: 'o-sub', row: 1, text: l('mundo', 'world') },
		{ id: 'o-find', row: 2, text: l('Encontrado en 6', 'Found at 7') },
		{ id: 'o-count', row: 0, text: l('Cantidad: 4', 'Count: 4') },
		{ id: 'o-left', row: 1, text: l('Quedan: 3', 'Remaining: 3') },
		{ id: 'o-range', row: 0, text: l('Índice fuera de rango', 'Index out of range') },
		{ id: 'o-team', row: 0, text: 'Ana Beto Caro' },
	],
	scene: [
		// The string
		{ kind: 'track', id: 'base', points: [[396, 166], [884, 166]], tone: 'flow' },
		...CHARS.map((i) => ({
			kind: 'text' as const,
			id: `ch-${i}`,
			x: xs(i),
			y: 142,
			look: 'char' as const,
			tone: 'flow' as const,
			text: l(WORD.es[i] ?? '', WORD.en[i] ?? ''),
		})),
		...CHARS.map((i) => ({
			kind: 'text' as const,
			id: `ix-${i}`,
			x: xs(i),
			y: 190,
			look: 'mono' as const,
			text: l(WORD.es[i] === undefined ? '' : String(i), String(i)),
		})),
		{ kind: 'chip', id: 'size', x: 640, y: 96, lines: [l('size() = 11', 'size() = 12')], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'first', x: 420, y: 96, lines: ['[0]'], mono: true, tone: 'magenta' },
		{ kind: 'chip', id: 'sub', x: 760, y: 118, lines: [l('mundo', 'world')], mono: true, travels: true, tone: 'violet' },
		{ kind: 'chip', id: 'pos', x: 660, y: 232, lines: [l('posicion = 6', 'position = 7')], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'bytes', x: 640, y: 282, lines: [l('size() cuenta bytes', 'size() counts bytes')], tone: 'magenta' },

		// The growing vector
		{ kind: 'box', id: 'n0', x: 466, y: 402, w: 36, d: 22, tone: 'flow', values: ['8'] },
		{ kind: 'box', id: 'n1', x: 556, y: 402, w: 36, d: 22, tone: 'flow', values: ['6', '9'] },
		{ kind: 'box', id: 'n2', x: 646, y: 402, w: 36, d: 22, tone: 'flow', values: ['10'] },
		{ kind: 'box', id: 'n3', x: 736, y: 402, w: 36, d: 22, tone: 'violet', values: ['7'] },
		...[0, 1, 2, 3].map((i) => ({ kind: 'text' as const, id: `ni-${i}`, x: 466 + i * 90, y: 456, look: 'mono' as const, text: `[${i}]` })),
		{ kind: 'chip', id: 'vname', x: 601, y: 332, lines: [l('notas', 'grades')], mono: true, tone: 'violet' },
		{ kind: 'orb', id: 'new', x: 826, y: 350, r: 16, text: '7', tone: 'violet', travels: true },
		{ kind: 'chip', id: 'count', x: 601, y: 492, lines: ['size() = 4'], mono: true, tone: 'violet' },

		// at versus []
		{ kind: 'box', id: 'v0', x: 466, y: 402, w: 36, d: 22, tone: 'flow', values: ['10'] },
		{ kind: 'box', id: 'v1', x: 556, y: 402, w: 36, d: 22, tone: 'flow', values: ['20'] },
		{ kind: 'box', id: 'v2', x: 646, y: 402, w: 36, d: 22, tone: 'flow', values: ['30'] },
		{ kind: 'box', id: 'v3', x: 736, y: 402, w: 36, d: 22, tone: 'ghost' },
		{ kind: 'orb', id: 'idx', x: 556, y: 340, r: 16, text: '3', tone: 'magenta', travels: true },
		{ kind: 'chip', id: 'outside', x: 736, y: 492, lines: [l('v[3]: indefinido', 'v[3]: undefined')], mono: true, tone: 'magenta' },
		{ kind: 'chip', id: 'checks', x: 544, y: 492, lines: [l('at comprueba el índice', 'at checks the index')], tone: 'violet' },

		// The team and the range for
		{ kind: 'box', id: 't0', x: 500, y: 592, w: 46, d: 24, tone: 'flow', values: ['ana', 'Ana'] },
		{ kind: 'box', id: 't1', x: 620, y: 592, w: 46, d: 24, tone: 'flow', values: ['beto', 'Beto'] },
		{ kind: 'box', id: 't2', x: 740, y: 592, w: 46, d: 24, tone: 'flow', values: ['caro', 'Caro'] },
		{ kind: 'orb', id: 'ref', x: 500, y: 540, r: 14, text: '&', tone: 'violet', travels: true },
		{ kind: 'chip', id: 'alias', x: 620, y: 660, lines: [l('auto&: modifica el original', 'auto&: changes the original')], tone: 'violet' },
		{ kind: 'chip', id: 'reads', x: 620, y: 660, lines: [l('const auto&: lee sin copiar', 'const auto&: reads without copying')], tone: 'flow' },
	],
	anchors: [
		{ id: 'p-sub', x: 760, y: 232 },
		{ id: 'p-c0', x: 420, y: 166 },
		{ id: 'p-c3', x: 540, y: 166 },
		{ id: 'p-n3', x: 736, y: 374 },
		{ id: 'p-v3', x: 736, y: 360 },
		{ id: 'p-t0', x: 500, y: 540 },
		{ id: 'p-t1', x: 620, y: 540 },
		{ id: 'p-t2', x: 740, y: 540 },
	],
	shots: [
		{ id: 'shot-str', x: 640, y: 180, zoom: 1.28 },
		{ id: 'shot-vec', x: 620, y: 432, zoom: 1.5 },
		{ id: 'shot-team', x: 620, y: 582, zoom: 1.55 },
	],
	start: 'ix-0',
	answers: [
		{ question: '¿Desde dónde empiezan las posiciones?', es: 'las posiciones empiezan en 0', en: 'positions start at 0' },
		{ question: '¿Qué hace push_back?', es: 'el vector crece', en: 'the vector grows' },
		{ question: '¿En qué se diferencian [] y at?', es: '`at` sí comprueba', en: '`at` does check' },
		{ question: '¿Cuál es el último índice válido?', es: 'el último índice válido es `size() - 1`', en: 'the last valid index is `size() - 1`' },
		{ question: '¿Qué permite auto&?', es: 'modificar cada elemento del original', en: 'change every element of the original' },
		{ question: '¿Para qué sirve const auto&?', es: 'lee sin copiar', en: 'reads without copying' },
	],
	chapters: [
		{ id: 'string', label: l('std::string', 'std::string') },
		{ id: 'parts', label: l('Las partes', 'The parts') },
		{ id: 'vector', label: l('std::vector', 'std::vector') },
		{ id: 'at', label: l('[] y at', '[] and at') },
		{ id: 'range', label: l('for en rango', 'range for') },
		{ id: 'close', label: l('Coleccionar', 'Collecting') },
	],
	steps: [
		step({
			id: 'string',
			chapter: 'string',
			title: l('Un texto es una fila', 'A text is a row'),
			captions: [
				say('Un `std::string` guarda sus caracteres en fila, y sabe cuántos son.', 'A `std::string` keeps its characters in a row and knows how many they are.'),
				say('Las posiciones empiezan en 0, no en 1.', 'The positions start at 0, not at 1.'),
				say('Con `+=` se le agrega texto al final y el tamaño crece.', 'With `+=` text is added at the end and the size grows.'),
			],
			cues: (at) => [
				shot(0, 'shot-str', 1600),
				draw(300, 'base', 800),
				enter(700, 'hl', 'fx'),
				line(800, 1),
				move(800, 'fx', 'p-c0', 500),
				[0, 1, 2, 3].map((i) => enter(1100 + i * 280, `ch-${i}`)),
				enter(at(1), 'ix-0', 'ix-1', 'ix-2', 'ix-3'),
				pulse(at(1) + 600, 'ix-0'),
				pulse(at(1) + 1800, 'ch-0'),
				line(at(2), 2),
				move(at(2), 'fx', 'p-c3', 500),
				CHARS.slice(4).map((i) => [enter(at(2) + 500 + (i - 4) * 200, `ch-${i}`), enter(at(2) + 500 + (i - 4) * 200, `ix-${i}`)]),
				enter(at(2) + 2600, 'size'),
				pulse(at(2) + 3600, 'size'),
			],
		}),
		step({
			id: 'parts',
			chapter: 'parts',
			title: l('Sacar partes', 'Taking parts'),
			captions: [
				say('`saludo[0]` entrega el carácter de la posición 0: la `H`.', '`greeting[0]` gives the character at position 0: the `H`.'),
				say('`substr` copia un tramo: desde una posición, cinco caracteres.', '`substr` copies a stretch: from one position, five characters.'),
				say('`find` devuelve dónde empieza lo buscado, o `std::string::npos` si no está.', '`find` returns where the match starts, or `std::string::npos` if it is not there.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'size', 'fx'),
				enter(200, 'ed-2', 'file-2'),
				line(500, 1),
				enter(800, 'first'),
				pulse(1400, 'ch-0'),
				type(2200, 'o-h', 300),
				pulse(3400, 'first'),
				line(at(1), 2),
				exit(at(1), 'first'),
				enter(at(1) + 500, 'sub'),
				pulse(at(1) + 800, 'ch-7', 'ch-8', 'ch-9'),
				move(at(1) + 1600, 'sub', 'p-sub', 1000),
				type(at(1) + 2800, 'o-sub', 400),
				exit(at(2), 'sub'),
				line(at(2), 4),
				enter(at(2) + 900, 'pos'),
				line(at(2) + 1800, 5),
				pulse(at(2) + 2300, 'ix-6', 'ix-7'),
				line(at(2) + 3200, 6),
				type(at(2) + 3600, 'o-find', 500),
				enter(at(2) + 4800, 'bytes'),
			],
		}),
		step({
			id: 'vector',
			chapter: 'vector',
			title: l('Una fila que crece', 'A row that grows'),
			captions: [
				say('`std::vector` es la misma idea para cualquier tipo: aquí, tres notas.', '`std::vector` is the same idea for any type: here, three grades.'),
				say('`push_back(7)` agrega al final: el vector crece y libera solo su memoria.', '`push_back(7)` adds at the end: the vector grows and frees its own memory.'),
				say('`notas[1] = 9` cambia la segunda nota, y `size()` cuenta cuatro.', '`grades[1] = 9` changes the second grade, and `size()` counts four.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'o-h', 'o-sub', 'o-find', 'pos', 'bytes', 'hl'),
				enter(200, 'ed-3', 'file-3'),
				shot(0, 'shot-vec', 1800),
				enter(800, 'vname', 'hl'),
				line(900, 1),
				enter(1500, 'n0', 'n0-v0', 'ni-0'),
				enter(1900, 'n1', 'n1-v0', 'ni-1'),
				enter(2300, 'n2', 'n2-v0', 'ni-2'),
				line(at(1), 2),
				enter(at(1) + 400, 'new'),
				enter(at(1) + 900, 'n3'),
				move(at(1) + 1000, 'new', 'p-n3', 1000),
				exit(at(1) + 2200, 'new'),
				enter(at(1) + 2300, 'n3-v0', 'ni-3'),
				pulse(at(1) + 3300, 'n3'),
				line(at(2), 3),
				swap(at(2) + 600, 'n1-v0', 'n1-v1'),
				pulse(at(2) + 800, 'n1'),
				line(at(2) + 1900, 5),
				enter(at(2) + 2300, 'count'),
				type(at(2) + 2700, 'o-count', 500),
			],
		}),
		step({
			id: 'pop',
			chapter: 'vector',
			title: l('Y que se achica', 'And that shrinks'),
			captions: [
				say('`pop_back` quita el último elemento: quedan tres.', '`pop_back` removes the last element: three remain.'),
				say('No uses `front` ni `back` en un vector vacío: no hay elemento que mirar.', 'Do not use `front` or `back` on an empty vector: there is no element to look at.'),
			],
			cues: (at) => [
				exit(0, 'ed-3', 'file-3', 'count'),
				enter(200, 'ed-4', 'file-4'),
				line(500, 1),
				pulse(900, 'n3'),
				exit(1800, 'n3-v0', 'ni-3'),
				exit(2000, 'n3'),
				line(2500, 2),
				type(2800, 'o-left', 500),
				pulse(at(1), 'n0'),
				pulse(at(1) + 900, 'n2'),
				pulse(at(1) + 2000, 'vname'),
				pulse(at(1) + 3400, 'n0', 'n1', 'n2'),
			],
		}),
		step({
			id: 'at',
			chapter: 'at',
			title: l('Fuera del vector', 'Outside the vector'),
			captions: [
				say('Tres elementos: índices 0, 1 y 2. El último índice válido es `size() - 1`.', 'Three elements: indexes 0, 1 and 2. The last valid index is `size() - 1`.'),
				say('`v[3]` no comprueba nada: el comportamiento es indefinido; `at` sí comprueba.', '`v[3]` checks nothing: the behavior is undefined; `at` does check.'),
				say('Aquí validamos antes: 3 no es menor que 3, así que va por el `else`.', 'Here we validate first: 3 is not less than 3, so it takes the `else`.'),
			],
			cues: (at) => [
				exit(0, 'ed-4', 'file-4', 'o-count', 'o-left', 'n0', 'n1', 'n2', 'n0-v0', 'n1-v1', 'n2-v0', 'ni-0', 'ni-1', 'ni-2', 'vname', 'hl'),
				enter(200, 'ed-5', 'file-5'),
				enter(600, 'v0', 'v0-v0', 'ni-0', 'v1', 'v1-v0', 'ni-1', 'v2', 'v2-v0', 'ni-2'),
				enter(900, 'v3', 'hl'),
				line(1000, 1),
				pulse(2400, 'ni-2'),
				enter(3400, 'idx'),
				line(3500, 2),
				move(at(1) - 100, 'idx', 'p-v3', 1100),
				enter(at(1) + 700, 'outside'),
				pulse(at(1) + 1900, 'v3'),
				enter(at(1) + 3200, 'checks'),
				line(at(2), 4),
				pulse(at(2) + 500, 'idx'),
				line(at(2) + 1900, 6),
				line(at(2) + 2500, 7),
				type(at(2) + 2900, 'o-range', 600),
			],
		}),
		step({
			id: 'range',
			chapter: 'range',
			title: l('Recorrer sin índices', 'Walking without indexes'),
			captions: [
				say('El `for` basado en rango visita cada elemento sin que manejes índices.', 'The range-based `for` visits every element without you handling indexes.'),
				say('`auto&` es una referencia: permite modificar cada elemento del original.', '`auto&` is a reference: it lets you change every element of the original.'),
				say('Cada vuelta cambia la primera letra por su mayúscula ASCII.', 'Each lap changes the first letter into its ASCII capital.'),
			],
			cues: (at) => [
				exit(0, 'ed-5', 'file-5', 'o-range', 'v3', 'outside', 'checks', 'idx', 'hl', 'v0', 'v1', 'v2', 'v0-v0', 'v1-v0', 'v2-v0', 'ni-0', 'ni-1', 'ni-2'),
				enter(200, 'ed-6', 'file-6'),
				shot(0, 'shot-team', 1800),
				enter(1000, 't0', 't1', 't2', 'hl'),
				enter(1300, 't0-v0', 't1-v0', 't2-v0'),
				line(1400, 1),
				line(3000, 2),
				enter(3400, 'ref'),
				pulse(4400, 't0'),
				enter(at(1), 'alias'),
				pulse(at(1) + 1000, 'ref'),
				pulse(at(1) + 2600, 't0'),
				line(at(2) - 200, 3),
				swap(at(2) + 400, 't0-v0', 't0-v1'),
				move(at(2) + 1400, 'ref', 'p-t1', 600),
				swap(at(2) + 2000, 't1-v0', 't1-v1'),
				move(at(2) + 3000, 'ref', 'p-t2', 600),
				swap(at(2) + 3600, 't2-v0', 't2-v1'),
			],
		}),
		step({
			id: 'read',
			chapter: 'range',
			title: l('Solo leer', 'Read only'),
			captions: [
				say('`mostrar` recibe el vector por `const&` y usa `const auto&`: lee sin copiar.', '`show` takes the vector by `const&` and uses `const auto&`: it reads without copying.'),
				say('No agregues elementos dentro del recorrido: las referencias quedan inválidas.', 'Do not add elements inside the walk: the references become invalid.'),
			],
			cues: (at) => [
				exit(0, 'alias'),
				line(200, 5),
				enter(600, 'reads'),
				move(900, 'ref', 'p-t0', 600),
				pulse(1500, 't0'),
				move(2300, 'ref', 'p-t1', 600),
				pulse(2900, 't1'),
				move(3700, 'ref', 'p-t2', 600),
				pulse(4300, 't2'),
				type(4700, 'o-team', 700),
				exit(at(1), 'ref'),
				pulse(at(1) + 600, 't0', 't1', 't2'),
				pulse(at(1) + 2200, 'reads'),
				pulse(at(1) + 3800, 't2'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Para cien notas', 'For a hundred grades'),
			captions: [
				say('Para cien notas no declaras cien variables: usas una colección.', 'For a hundred grades you do not declare a hundred variables: you use a collection.'),
				say('`std::string` para texto, `std::vector` para secuencias que crecen.', '`std::string` for text, `std::vector` for sequences that grow.'),
				say('Y pasa las colecciones por `const&` cuando solo las leas.', 'And pass collections by `const&` when you only read them.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl', 'reads'),
				enter(300, 'v0', 'v0-v0', 'ni-0', 'v1', 'v1-v0', 'ni-1', 'v2', 'v2-v0', 'ni-2'),
				pulse(1200, 't0'),
				pulse(2000, 't1'),
				pulse(2800, 't2'),
				flow(at(1), 'base'),
				pulse(at(1) + 400, 'ch-0'),
				pulse(at(1) + 1600, 'v0', 'v1', 'v2'),
				pulse(at(1) + 3000, 'v2'),
				pulse(at(2), 't0', 't1', 't2'),
				pulse(at(2) + 1200, 'ch-7'),
				pulse(at(2) + 2500, 'v0'),
			],
		}),
	],
};
