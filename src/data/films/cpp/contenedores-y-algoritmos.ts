import { enter, exit, l, line, move, pulse, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: containers keep the data and algorithms walk over it, with a lambda saying what
// to do. Votes fall into a map, a predicate stops a search, students change places and
// numbers cross two lazy stations.

const VOTES = [l('sol', 'sun'), l('luna', 'moon'), l('sol', 'sun'), l('mar', 'sea'), l('sol', 'sun')];
const AGES = ['15', '22', '40', '17', '33'];
const ageX = (i: number) => 455 + i * 92;
const numX = (n: number) => 379 + n * 74;

/** One vote leaves the line and falls into its bucket. */
const drop = (at: number, vote: number, bucket: string): Cues[] => [
	move(at, `vote-${vote}`, `in-${bucket}`, 600),
	exit(at + 700, `vote-${vote}`),
];

/** An odd number stops at the filter; an even one crosses it and gets squared. */
const rejected = (at: number, n: number): Cues[] => [enter(at, `ball-${n}`), move(at + 200, `ball-${n}`, `filter-${n}`, 450), exit(at + 800, `ball-${n}`)];
const squared = (at: number, n: number): Cues[] => [
	enter(at, `ball-${n}`),
	move(at + 200, `ball-${n}`, `filter-${n}`, 450),
	move(at + 800, `ball-${n}`, `square-${n}`, 500),
	exit(at + 1500, `ball-${n}`),
	enter(at + 1600, `out-${n}`),
];

export const film: Film = {
	slug: 'contenedores-y-algoritmos-cpp',
	course: 'cpp',
	lesson: 'contenedores-y-algoritmos',
	title: l('Guardar y recorrer', 'Keep and walk'),
	description: l(
		'Un corto sobre la biblioteca estándar: votos que un `map` cuenta, una lambda que detiene la búsqueda, un orden nuevo y vistas que calculan solo al pedirlo.',
		'A short film on the standard library: votes a `map` counts, a lambda that stops the search, a new order and views that compute only when asked.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('votos.cpp', 'votes.cpp'),
			source: l(
				`    std::map<std::string, int> conteo{};
    for (const auto& voto : votos) {
        ++conteo[voto];
    }
    for (const auto& [opcion, total] : conteo) {
        std::cout << opcion << ": " << total << '\\n';
    }`,
				`    std::map<std::string, int> tally{};
    for (const auto& vote : votes) {
        ++tally[vote];
    }
    for (const auto& [option, total] : tally) {
        std::cout << option << ": " << total << '\\n';
    }`,
			),
		},
		{
			file: l('edades.cpp', 'ages.cpp'),
			source: l(
				`    if (primero != edades.end()) {
        std::cout << "Primer mayor: " << *primero << '\\n';
    }`,
				`    if (first != ages.end()) {
        std::cout << "First adult: " << *first << '\\n';
    }`,
			),
		},
		{
			file: l('alumnos.cpp', 'students.cpp'),
			source: l(
				`        return a.nota > b.nota;
    });
    for (const auto& a : alumnos) {
        std::cout << a.nombre << ' ' << a.nota << '\\n';
    }`,
				`        return a.grade > b.grade;
    });
    for (const auto& s : students) {
        std::cout << s.name << ' ' << s.grade << '\\n';
    }`,
			),
		},
		{
			file: l('vistas.cpp', 'views.cpp'),
			source: l(
				`int main() {
    std::vector<int> numeros{1, 2, 3, 4, 5, 6};

    auto cuadrados_pares = numeros
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([](int n) { return n * n; });
    for (const int n : cuadrados_pares) {
        std::cout << n << ' ';
    }
    std::cout << '\\n';

    std::erase_if(numeros, [](int n) { return n > 3; });
    std::cout << numeros.size() << '\\n';
    return 0;
}`,
				`int main() {
    std::vector<int> numbers{1, 2, 3, 4, 5, 6};

    auto even_squares = numbers
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([](int n) { return n * n; });
    for (const int n : even_squares) {
        std::cout << n << ' ';
    }
    std::cout << '\\n';

    std::erase_if(numbers, [](int n) { return n > 3; });
    std::cout << numbers.size() << '\\n';
    return 0;
}`,
			),
		},
	],
	console: [
		{ id: 'c-moon', row: 0, text: l('luna: 1', 'moon: 1') },
		{ id: 'c-sea', row: 1, text: l('mar: 1', 'sea: 1') },
		{ id: 'c-sun', row: 2, text: l('sol: 3', 'sun: 3') },
		{ id: 'c-first', row: 0, text: l('Primer mayor: 22', 'First adult: 22') },
		{ id: 'c-caro', row: 0, text: 'Caro 10' },
		{ id: 'c-ana', row: 1, text: 'Ana 8' },
		{ id: 'c-beto', row: 2, text: 'Beto 5' },
		{ id: 'c-squares', row: 0, text: '4 16 36' },
		{ id: 'c-size', row: 1, text: '3' },
	],
	scene: [
		// Votes and the map
		...VOTES.map((vote, i) => ({ kind: 'chip' as const, id: `vote-${i}`, x: 456 + i * 92, y: 262, lines: [vote], mono: true, tone: 'flow' as const, travels: true })),
		{ kind: 'box', id: 'k-moon', x: 500, y: 440, w: 56, d: 28, h: 22, tone: 'violet', name: l('luna', 'moon'), values: ['0', '1'] },
		{ kind: 'box', id: 'k-sea', x: 640, y: 440, w: 56, d: 28, h: 22, tone: 'violet', name: l('mar', 'sea'), values: ['0', '1'] },
		{ kind: 'box', id: 'k-sun', x: 780, y: 440, w: 56, d: 28, h: 22, tone: 'violet', name: l('sol', 'sun'), values: ['0', '1', '2', '3'] },
		{ kind: 'chip', id: 'creates', x: 640, y: 542, lines: [l('clave nueva: nace con 0', 'new key: born with 0')], tone: 'violet' },
		{ kind: 'chip', id: 'sorted', x: 640, y: 542, lines: [l('std::map recorre ordenado por clave', 'std::map walks in key order')], tone: 'violet' },

		// Search with a predicate
		{ kind: 'chip', id: 'lambda', x: 640, y: 278, lines: ['[limite](int edad)', '{ return edad >= limite; }'].map((text, i) => (i === 0 ? l(text, '[limit](int age)') : l(text, '{ return age >= limit; }'))), mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'limit', x: 640, y: 338, lines: [l('limite = 18', 'limit = 18')], mono: true, tone: 'violet' },
		...AGES.map((age, i) => ({ kind: 'box' as const, id: `age-${i}`, x: ageX(i), y: 436, w: 36, d: 21, h: 18, tone: 'flow' as const, top: age })),
		{ kind: 'chip', id: 'no-15', x: ageX(0), y: 508, lines: ['false'], mono: true, tone: 'magenta' },
		{ kind: 'chip', id: 'yes-22', x: ageX(1), y: 508, lines: ['true'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'yes-40', x: ageX(2), y: 508, lines: ['true'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'no-17', x: ageX(3), y: 508, lines: ['false'], mono: true, tone: 'magenta' },
		{ kind: 'chip', id: 'yes-33', x: ageX(4), y: 508, lines: ['true'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'at-end', x: 640, y: 566, lines: [l('si no encuentra, devuelve end()', 'if nothing matches, it returns end()')], tone: 'steel' },
		{ kind: 'chip', id: 'total', x: 640, y: 566, lines: [l('count_if: 3 mayores', 'count_if: 3 adults')], tone: 'violet' },

		// Sorting
		{ kind: 'text', id: 'rank-1', x: 486, y: 288, text: '1.', look: 'char' },
		{ kind: 'text', id: 'rank-2', x: 486, y: 388, text: '2.', look: 'char' },
		{ kind: 'text', id: 'rank-3', x: 486, y: 488, text: '3.', look: 'char' },
		{ kind: 'box', id: 'ana', x: 640, y: 280, w: 92, d: 30, tone: 'flow', top: 'Ana 8', travels: true },
		{ kind: 'box', id: 'beto', x: 640, y: 380, w: 92, d: 30, tone: 'flow', top: 'Beto 5', travels: true },
		{ kind: 'box', id: 'caro', x: 640, y: 480, w: 92, d: 30, tone: 'violet', top: 'Caro 10', travels: true },
		{ kind: 'chip', id: 'strict', x: 640, y: 562, lines: [l('el comparador es estricto: > y no >=', 'the comparator is strict: > not >=')], tone: 'violet' },

		// Lazy views
		...[1, 2, 3, 4, 5, 6].map((n) => ({ kind: 'box' as const, id: `n-${n}`, x: numX(n), y: 252, w: 29, d: 18, h: 16, tone: 'flow' as const, top: String(n) })),
		...[4, 5, 6].map((n) => ({ kind: 'box' as const, id: `gone-${n}`, x: numX(n), y: 252, w: 29, d: 18, h: 16, tone: 'ghost' as const })),
		{ kind: 'gate', id: 'filter', x: 416, y: 390, height: 40 },
		{ kind: 'track', id: 'filter-line', points: [[432, 370], [848, 370]], look: 'dashed', tone: 'violet' },
		{ kind: 'text', id: 'filter-name', x: 640, y: 346, text: 'filter: n % 2 == 0', look: 'mono', tone: 'violet' },
		{ kind: 'track', id: 'square-line', points: [[432, 462], [848, 462]], look: 'dashed' },
		{ kind: 'text', id: 'square-name', x: 640, y: 438, text: 'transform: n * n', look: 'mono', tone: 'flow' },
		{ kind: 'box', id: 'out-2', x: numX(2), y: 540, w: 34, d: 20, h: 18, tone: 'violet', top: '4' },
		{ kind: 'box', id: 'out-4', x: numX(4), y: 540, w: 34, d: 20, h: 18, tone: 'violet', top: '16' },
		{ kind: 'box', id: 'out-6', x: numX(6), y: 540, w: 34, d: 20, h: 18, tone: 'violet', top: '36' },
		...[1, 2, 3, 4, 5, 6].map((n) => ({ kind: 'orb' as const, id: `ball-${n}`, x: numX(n), y: 300, r: 13, text: String(n), tone: n % 2 ? ('magenta' as const) : ('flow' as const), travels: true })),
		{ kind: 'chip', id: 'lazy', x: 640, y: 544, lines: [l('aún no se calculó nada', 'nothing has been computed yet')], tone: 'violet' },

		// Choosing
		{ kind: 'box', id: 'use-vector', x: 520, y: 300, w: 72, d: 30, tone: 'flow', top: 'vector', label: l('la opción por defecto', 'the default choice') },
		{ kind: 'box', id: 'use-map', x: 760, y: 300, w: 72, d: 30, tone: 'violet', top: 'map', label: l('buscar por clave', 'look up by key') },
		{ kind: 'box', id: 'use-set', x: 520, y: 440, w: 72, d: 30, tone: 'violet', top: 'set', label: l('valores únicos', 'unique values') },
		{ kind: 'box', id: 'use-hash', x: 760, y: 440, w: 72, d: 30, tone: 'violet', top: 'unordered_map', label: l('clave sin orden', 'keys, no order') },
		{ kind: 'chip', id: 'algorithm', x: 640, y: 540, lines: [l('antes de un bucle, mira <algorithm>', 'before a loop, check <algorithm>')], tone: 'flow' },
	],
	anchors: [
		{ id: 'in-moon', x: 500, y: 520 },
		{ id: 'in-sea', x: 640, y: 520 },
		{ id: 'in-sun', x: 780, y: 520 },
		{ id: 'slot-1', x: 640, y: 280 },
		{ id: 'slot-2', x: 640, y: 380 },
		{ id: 'slot-3', x: 640, y: 480 },
		...[1, 2, 3, 4, 5, 6].map((n) => ({ id: `filter-${n}`, x: numX(n), y: 370 })),
		...[2, 4, 6].map((n) => ({ id: `square-${n}`, x: numX(n), y: 462 })),
	],
	shots: [{ id: 'shot-main', x: 640, y: 408, zoom: 1.32 }],
	start: 'age-0',
	answers: [
		{ question: '¿Qué hace conteo[voto] si la clave no existe?', es: 'crea la clave con 0', en: 'creates the key with 0' },
		{ question: '¿Cómo recorre std::map?', es: 'ordenado por clave', en: 'in key order' },
		{ question: '¿Qué es una lambda?', es: 'una función sin nombre', en: 'a function with no name' },
		{ question: '¿Qué devuelve find_if si no encuentra?', es: 'devuelve `end()`', en: 'returns `end()`' },
		{ question: '¿Cuándo calculan las vistas?', es: 'solo cuando el bucle las pide', en: 'only when the loop asks for them' },
		{ question: '¿Qué contenedor elegir primero?', es: 'empieza con `std::vector`', en: 'start with `std::vector`' },
	],
	chapters: [
		{ id: 'map', label: l('map', 'map') },
		{ id: 'lambda', label: l('Lambdas', 'Lambdas') },
		{ id: 'sort', label: l('Ordenar', 'Sort') },
		{ id: 'views', label: l('Vistas', 'Views') },
		{ id: 'erase', label: l('Borrar', 'Erase') },
		{ id: 'choose', label: l('Elegir', 'Choosing') },
	],
	steps: [
		step({
			id: 'count',
			chapter: 'map',
			title: l('Votos que caen', 'Falling votes'),
			captions: [
				say('Un `map` guarda clave y valor. Cada voto busca su clave y suma uno.', 'A `map` keeps key and value. Each vote looks for its key and adds one.'),
				say('Si la clave no existe, `conteo[voto]` crea la clave con 0 antes de sumar.', 'If the key is missing, `tally[vote]` creates the key with 0 before adding.'),
			],
			cues: (at) => [
				shot(0, 'shot-main', 1600),
				enter(300, 'hl'),
				line(300, 1),
				enter(500, 'vote-0', 'vote-1', 'vote-2', 'vote-3', 'vote-4'),
				line(1500, 3),
				enter(1700, 'k-sun', 'k-sun-v0'),
				drop(2000, 0, 'sun'),
				swap(2800, 'k-sun-v0', 'k-sun-v1'),
				enter(at(1), 'k-moon', 'k-moon-v0', 'creates'),
				drop(at(1) + 500, 1, 'moon'),
				swap(at(1) + 1300, 'k-moon-v0', 'k-moon-v1'),
				drop(at(1) + 1700, 2, 'sun'),
				swap(at(1) + 2500, 'k-sun-v1', 'k-sun-v2'),
				enter(at(1) + 2700, 'k-sea', 'k-sea-v0'),
				drop(at(1) + 2900, 3, 'sea'),
				swap(at(1) + 3700, 'k-sea-v0', 'k-sea-v1'),
				drop(at(1) + 3900, 4, 'sun'),
				swap(at(1) + 4700, 'k-sun-v2', 'k-sun-v3'),
			],
		}),
		step({
			id: 'walk',
			chapter: 'map',
			title: l('Recorrido ordenado', 'An ordered walk'),
			captions: [
				say('El recorrido sale ordenado por clave, no por orden de llegada de los votos.', 'The walk comes out in key order, not in the order the votes arrived.'),
				say('`[opcion, total]` da nombre a las dos partes de cada par.', '`[option, total]` names the two halves of each pair.'),
			],
			cues: (at) => [
				exit(0, 'creates'),
				enter(300, 'sorted'),
				line(500, 5),
				pulse(1400, 'k-moon'),
				line(1700, 6),
				type(2000, 'c-moon', 400),
				pulse(2700, 'k-sea'),
				type(3000, 'c-sea', 400),
				pulse(at(1), 'k-sun'),
				type(at(1) + 400, 'c-sun', 400),
				pulse(at(1) + 1400, 'k-moon'),
				pulse(at(1) + 2000, 'k-sea'),
			],
		}),
		step({
			id: 'find',
			chapter: 'lambda',
			title: l('Una regla sin nombre', 'A rule with no name'),
			captions: [
				say('Una lambda es una función sin nombre. Esta captura `limite` y pregunta por cada edad.', 'A lambda is a function with no name. This one captures `limit` and tests each age.'),
				say('`find_if` se detiene en el primer `true`: el 22. Si no encuentra, devuelve `end()`.', '`find_if` stops at the first `true`: 22. If nothing matches, it returns `end()`.'),
			],
			cues: (at) => [
				exit(0, 'sorted', 'k-moon', 'k-moon-v1', 'k-sea', 'k-sea-v1', 'k-sun', 'k-sun-v3', 'c-moon', 'c-sea', 'c-sun', 'hl', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2'),
				enter(700, 'age-0', 'age-1', 'age-2', 'age-3', 'age-4'),
				enter(1500, 'lambda'),
				enter(2400, 'limit'),
				enter(at(1) - 300, 'fx'),
				pulse(at(1), 'age-0'),
				enter(at(1) + 400, 'no-15'),
				move(at(1) + 1000, 'fx', 'a-age-1', 500),
				enter(at(1) + 1700, 'yes-22'),
				enter(at(1) + 2200, 'hl'),
				line(at(1) + 2200, 1),
				line(at(1) + 2900, 2),
				type(at(1) + 3200, 'c-first', 500),
				enter(at(1) + 3900, 'at-end'),
			],
		}),
		step({
			id: 'count-if',
			chapter: 'lambda',
			title: l('La misma regla, contar', 'Same rule, counting'),
			captions: [
				say('La misma lambda sirve para otro algoritmo: `count_if` revisa todas las edades.', 'The same lambda serves another algorithm: `count_if` checks every age.'),
				say('El 22, el 40 y el 33 cumplen la condición: hay 3 mayores.', '22, 40 and 33 meet the condition: there are 3 adults.'),
			],
			cues: (at) => [
				exit(0, 'at-end', 'hl'),
				move(100, 'fx', 'a-age-0', 500),
				pulse(900, 'lambda'),
				move(1600, 'fx', 'a-age-1', 400),
				pulse(2000, 'yes-22'),
				move(2500, 'fx', 'a-age-2', 400),
				enter(2900, 'yes-40'),
				move(3500, 'fx', 'a-age-3', 400),
				enter(3900, 'no-17'),
				move(at(1), 'fx', 'a-age-4', 400),
				enter(at(1) + 500, 'yes-33'),
				enter(at(1) + 1300, 'total'),
				pulse(at(1) + 2300, 'total'),
			],
		}),
		step({
			id: 'sort',
			chapter: 'sort',
			title: l('Un orden nuevo', 'A new order'),
			captions: [
				say('`std::ranges::sort` recibe todo el vector y una lambda que dice quién va antes.', '`std::ranges::sort` takes the whole vector and a lambda saying who goes first.'),
				say('Con `>` queda de mayor a menor nota: Caro, Ana y Beto.', 'With `>` they end up from highest to lowest grade: Caro, Ana and Beto.'),
			],
			cues: (at) => [
				exit(0, 'fx', 'lambda', 'limit', 'age-0', 'age-1', 'age-2', 'age-3', 'age-4', 'no-15', 'yes-22', 'yes-40', 'no-17', 'yes-33', 'total', 'c-first', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3'),
				enter(700, 'ana', 'beto', 'caro', 'rank-1', 'rank-2', 'rank-3'),
				enter(1500, 'hl'),
				line(1500, 1),
				pulse(2500, 'rank-1'),
				move(at(1) - 1600, 'caro', 'slot-1', 1000),
				move(at(1) - 1600, 'ana', 'slot-2', 1000),
				move(at(1) - 1600, 'beto', 'slot-3', 1000),
				line(at(1), 4),
				type(at(1) + 400, 'c-caro', 400),
				type(at(1) + 1000, 'c-ana', 400),
				type(at(1) + 1600, 'c-beto', 400),
				enter(at(1) + 2300, 'strict'),
			],
		}),
		step({
			id: 'views',
			chapter: 'views',
			title: l('Dos estaciones perezosas', 'Two lazy stations'),
			captions: [
				say('Una vista filtra y transforma sin crear otro contenedor. Al declararla no calcula nada.', 'A view filters and transforms without building another container. Declaring it computes nothing.'),
				say('Calcula solo cuando el bucle las pide: los impares no cruzan el filtro.', 'It computes only when the loop asks for them: odd numbers do not cross the filter.'),
				say('Los pares pasan y se elevan al cuadrado: 4, 16 y 36.', 'Even numbers pass and get squared: 4, 16 and 36.'),
			],
			cues: (at) => [
				exit(0, 'ana', 'beto', 'caro', 'rank-1', 'rank-2', 'rank-3', 'strict', 'c-caro', 'c-ana', 'c-beto', 'hl', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4'),
				enter(700, 'hl'),
				line(700, 2),
				enter(1000, 'n-1', 'n-2', 'n-3', 'n-4', 'n-5', 'n-6'),
				line(2300, 5),
				enter(2500, 'filter', 'filter-line', 'filter-name'),
				line(3500, 6),
				enter(3700, 'square-line', 'square-name'),
				enter(4500, 'lazy'),
				exit(at(1), 'lazy'),
				line(at(1), 7),
				rejected(at(1) + 300, 1),
				squared(at(1) + 1200, 2),
				rejected(at(1) + 3100, 3),
				squared(at(2), 4),
				rejected(at(2) + 1000, 5),
				squared(at(2) + 1600, 6),
				line(at(2) + 3000, 8),
				type(at(2) + 3200, 'c-squares', 500),
			],
		}),
		step({
			id: 'erase',
			chapter: 'erase',
			title: l('Borrar con condición', 'Erasing by rule'),
			captions: [
				say('`std::erase_if` sí cambia el vector: elimina los que cumplen `n > 3`.', '`std::erase_if` does change the vector: it removes those meeting `n > 3`.'),
				say('Quedan 1, 2 y 3, por eso el tamaño que se muestra es 3.', '1, 2 and 3 remain, which is why the size shown is 3.'),
			],
			cues: (at) => [
				line(100, 12),
				pulse(900, 'n-4'),
				exit(1800, 'n-4', 'n-5', 'n-6'),
				enter(1900, 'gone-4', 'gone-5', 'gone-6'),
				exit(3400, 'gone-4', 'gone-5', 'gone-6'),
				pulse(at(1), 'n-1'),
				pulse(at(1) + 400, 'n-2'),
				pulse(at(1) + 800, 'n-3'),
				line(at(1) + 1400, 13),
				type(at(1) + 1800, 'c-size', 300),
			],
		}),
		step({
			id: 'choose',
			chapter: 'choose',
			title: l('Elegir el contenedor', 'Choosing the container'),
			captions: [
				say('Empieza con `std::vector`; usa `map` o `set` si necesitas claves o valores únicos.', 'Start with `std::vector`; use `map` or `set` when you need keys or unique values.'),
				say('Antes de escribir un bucle, revisa `<algorithm>`: quizá ya exista la función.', 'Before writing a loop, check `<algorithm>`: the function may already exist.'),
			],
			cues: (at) => [
				exit(0, 'n-1', 'n-2', 'n-3', 'filter', 'filter-line', 'filter-name', 'square-line', 'square-name', 'out-2', 'out-4', 'out-6', 'c-squares', 'c-size', 'hl'),
				enter(400, 'use-vector'),
				enter(1600, 'use-map'),
				enter(2500, 'use-set'),
				enter(3400, 'use-hash'),
				pulse(4400, 'use-vector'),
				enter(at(1), 'algorithm'),
				pulse(at(1) + 1400, 'use-map'),
				pulse(at(1) + 2400, 'algorithm'),
			],
		}),
	],
};
