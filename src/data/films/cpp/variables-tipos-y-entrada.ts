import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: the type rules the value. Four rooms of one workshop: typed boxes that only
// hold their own kind, a gate that braces keep shut for 3.9, a divider that drops
// decimals until one value is cast, and the keyboard stream that `cin` cuts at spaces.

export const film: Film = {
	slug: 'variables-tipos-y-entrada-cpp',
	course: 'cpp',
	lesson: 'variables-tipos-y-entrada',
	title: l('El tipo manda: variables y entrada', 'The type rules: variables and input'),
	description: l(
		'Un corto sobre cajas con tipo: las llaves que rechazan `3.9`, `auto` y `const`, la división entera, `static_cast` y cómo `cin` y `getline` reparten lo que se escribe.',
		'A short film about typed boxes: braces that reject `3.9`, `auto` and `const`, integer division, `static_cast` and how `cin` and `getline` share out what is typed.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('datos.cpp', 'data.cpp'),
			source: l(
				`int main() {
    int edad{30};
    double altura{1.68};
    char inicial{'M'};
    bool activo{true};
    std::string ciudad{"Lima"};`,
				`int main() {
    int age{30};
    double height{1.68};
    char initial{'M'};
    bool active{true};
    std::string city{"Lima"};`,
			),
		},
		{
			file: l('llaves.cpp', 'braces.cpp'),
			source: l(
				`int main() {
    int total{3.9};  // error: se perderían los decimales
    return total;
}`,
				`int main() {
    int total{3.9};  // error: the decimals would be lost
    return total;
}`,
			),
		},
		{
			file: l('precio.cpp', 'price.cpp'),
			source: l(
				`int main() {
    const double iva{0.21};
    const auto precio = 200.0;      // double
    auto cantidad = 3;              // int
    cantidad = cantidad + 1;

    const double total{precio * cantidad * (1.0 + iva)};
    std::cout << "Total: " << total << '\\n';`,
				`int main() {
    const double tax{0.21};
    const auto price = 200.0;       // double
    auto quantity = 3;              // int
    quantity = quantity + 1;

    const double total{price * quantity * (1.0 + tax)};
    std::cout << "Total: " << total << '\\n';`,
			),
		},
		{
			file: l('division.cpp', 'division.cpp'),
			source: l(
				`int main() {
    const int puntos{17};
    const int partidas{5};

    std::cout << puntos / partidas << '\\n';
    std::cout << puntos % partidas << '\\n';
    std::cout << static_cast<double>(puntos) / partidas << '\\n';`,
				`int main() {
    const int points{17};
    const int games{5};

    std::cout << points / games << '\\n';
    std::cout << points % games << '\\n';
    std::cout << static_cast<double>(points) / games << '\\n';`,
			),
		},
		{
			file: l('lectura.cpp', 'reading.cpp'),
			source: l(
				`int main() {
    std::string nombre{};
    int edad{};
    double altura{};

    std::cout << "Nombre completo: ";
    std::getline(std::cin, nombre);
    std::cout << "Edad y altura: ";
    std::cin >> edad >> altura;`,
				`int main() {
    std::string name{};
    int age{};
    double height{};

    std::cout << "Full name: ";
    std::getline(std::cin, name);
    std::cout << "Age and height: ";
    std::cin >> age >> height;`,
			),
		},
	],
	console: [
		{ id: 'total-out', row: 0, text: 'Total: 968' },
		{ id: 'q', row: 0, text: '3' },
		{ id: 'r', row: 1, text: '2' },
		{ id: 'd', row: 2, text: '3.4' },
		{ id: 'ask-name', row: 0, text: l('Nombre completo: Ana Torres', 'Full name: Ana Torres') },
		{ id: 'ask-age', row: 1, text: l('Edad y altura: 25 1.70', 'Age and height: 25 1.70') },
	],
	scene: [
		// Room 1: typed boxes
		{ kind: 'box', id: 'age', x: 410, y: 100, w: 40, d: 22, tone: 'flow', name: l('edad', 'age'), front: 'int', values: ['30'] },
		{ kind: 'box', id: 'height', x: 550, y: 100, w: 40, d: 22, tone: 'flow', name: l('altura', 'height'), front: 'double', values: ['1.68'] },
		{ kind: 'box', id: 'initial', x: 410, y: 206, w: 40, d: 22, tone: 'violet', name: l('inicial', 'initial'), front: 'char', values: ["'M'"] },
		{ kind: 'box', id: 'active', x: 550, y: 206, w: 40, d: 22, tone: 'violet', name: l('activo', 'active'), front: 'bool', values: ['true'] },
		{ kind: 'box', id: 'city', x: 480, y: 306, w: 56, d: 24, name: l('ciudad', 'city'), front: 'std::string', values: ['"Lima"'] },

		// Room 1 again: constants and deduced types
		{ kind: 'box', id: 'tax', x: 396, y: 90, w: 40, d: 22, tone: 'violet', name: l('iva', 'tax'), front: 'const double', values: ['0.21'] },
		{ kind: 'box', id: 'price', x: 564, y: 90, w: 40, d: 22, tone: 'violet', name: l('precio', 'price'), front: 'const auto', values: ['200.0'] },
		{ kind: 'box', id: 'qty', x: 480, y: 186, w: 40, d: 22, tone: 'flow', name: l('cantidad', 'quantity'), front: 'auto → int', values: ['3', '4'] },
		{ kind: 'box', id: 'sum', x: 480, y: 298, w: 44, d: 24, tone: 'violet', name: 'total', front: 'const double', values: ['968'] },
		{ kind: 'chip', id: 'fixed', x: 480, y: 370, lines: [l('auto deduce; el tipo sigue fijo', 'auto deduces; the type stays fixed')], tone: 'violet' },

		// Room 2: the gate
		{ kind: 'track', id: 'rail', points: [[676, 200], [842, 200]] },
		{ kind: 'box', id: 'whole', x: 892, y: 200, w: 40, d: 22, tone: 'flow', name: 'total', front: 'int', values: ['3'] },
		{ kind: 'orb', id: 'v39', x: 694, y: 180, r: 20, text: '3.9', tone: 'magenta', travels: true },
		{ kind: 'gate', id: 'gate', x: 780, y: 218, tone: 'violet', height: 74 },
		{ kind: 'chip', id: 'reject', x: 786, y: 252, lines: [l('{ } : no compila', '{ } : it does not compile')], tone: 'magenta' },
		{ kind: 'chip', id: 'cut', x: 786, y: 110, lines: [l('int total = 3.9;', 'int total = 3.9;'), l('recorta en silencio', 'cuts silently')], tone: 'magenta' },
		{ kind: 'chip', id: 'zero', x: 800, y: 300, lines: [l('int contador{}; vale 0', 'int counter{}; is 0')], mono: false, tone: 'violet' },

		// Room 3: division
		{ kind: 'box', id: 'points', x: 396, y: 430, w: 38, d: 22, tone: 'flow', name: l('puntos', 'points'), front: 'int', values: ['17'] },
		{ kind: 'box', id: 'games', x: 566, y: 430, w: 40, d: 22, tone: 'flow', name: l('partidas', 'games'), front: 'int', values: ['5'] },
		{ kind: 'track', id: 'feed-a', points: [[396, 488], [396, 530], [424, 530]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'feed-b', points: [[566, 488], [566, 530], [538, 530]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'divide', x: 480, y: 528, w: 52, d: 26, top: '/' },
		{ kind: 'box', id: 'modulo', x: 480, y: 528, w: 52, d: 26, tone: 'violet', top: '%' },
		{ kind: 'box', id: 'result', x: 480, y: 626, w: 44, d: 24, tone: 'flow', values: ['3', '2', '3.4'] },
		{ kind: 'chip', id: 'cast', x: 480, y: 476, lines: ['static_cast', '<double>'], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'lost', x: 480, y: 680, lines: [l('enteros: sin decimales', 'integers: no decimals')], tone: 'magenta' },
		{ kind: 'chip', id: 'kept', x: 480, y: 680, lines: [l('17.0 / 5: con decimales', '17.0 / 5: with decimals')], tone: 'violet' },

		// Room 4: the keyboard stream
		{ kind: 'chip', id: 'keys', x: 794, y: 382, lines: [l('lo que escribe el usuario', 'what the user types')], tone: 'steel' },
		{ kind: 'box', id: 'cin', x: 794, y: 506, w: 46, d: 24, tone: 'violet', top: 'cin' },
		{ kind: 'box', id: 'name-in', x: 702, y: 616, w: 58, d: 24, tone: 'flow', name: l('nombre', 'name'), front: 'string', values: ['Ana Torres', 'Ana'] },
		{ kind: 'box', id: 'age-in', x: 808, y: 616, w: 32, d: 24, tone: 'flow', name: l('edad', 'age'), front: 'int', values: ['25'] },
		{ kind: 'box', id: 'height-in', x: 892, y: 616, w: 36, d: 24, tone: 'flow', name: l('altura', 'height'), front: 'double', values: ['1.7'] },
		{ kind: 'chip', id: 'tk-name', x: 722, y: 430, lines: ['Ana Torres⏎'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'tk-age', x: 836, y: 430, lines: ['25'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'tk-height', x: 896, y: 430, lines: ['1.70'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'split', x: 794, y: 685, lines: [l('>> se detiene en los espacios', '>> stops at spaces')], tone: 'violet' },
		{ kind: 'chip', id: 'first-word', x: 794, y: 685, lines: [l('>> tomaría solo Ana', '>> would take just Ana')], tone: 'magenta' },
		{ kind: 'chip', id: 'letters', x: 794, y: 685, lines: [l('letras en un int: falla', 'letters into an int: it fails')], tone: 'magenta' },
	],
	anchors: [
		{ id: 'p-gate', x: 752, y: 180 },
		{ id: 'p-whole', x: 884, y: 198 },
		{ id: 'p-start', x: 694, y: 180 },
		{ id: 'p-cin', x: 794, y: 494 },
		{ id: 'p-name', x: 702, y: 592 },
		{ id: 'p-age', x: 808, y: 592 },
		{ id: 'p-height', x: 892, y: 592 },
		{ id: 'h-name', x: 722, y: 430 },
		{ id: 'h-age', x: 836, y: 430 },
		{ id: 'h-height', x: 896, y: 430 },
	],
	shots: [
		{ id: 'shot-types', x: 480, y: 212, zoom: 1.75 },
		{ id: 'shot-gate', x: 798, y: 214, zoom: 1.9 },
		{ id: 'shot-div', x: 480, y: 532, zoom: 1.9 },
		{ id: 'shot-in', x: 800, y: 532, zoom: 1.9 },
	],
	start: 'age',
	answers: [
		{ question: '¿Qué decide el tipo?', es: 'qué valores admite', en: 'which values it holds' },
		{ question: '¿Por qué inicializar con llaves?', es: 'rechazan las conversiones que pierden información', en: 'reject conversions that lose information' },
		{ question: '¿Qué hace auto?', es: 'el compilador deduce el tipo', en: 'the compiler deduces the type' },
		{ question: '¿Cuánto da 17 / 5 entre enteros?', es: 'la división también es entera', en: 'the division is integer too' },
		{ question: '¿Cómo obtengo decimales?', es: 'convierte uno con `static_cast`', en: 'convert one with `static_cast`' },
		{ question: '¿En qué se diferencian >> y getline?', es: '`getline` toma la línea completa', en: '`getline` takes the whole line' },
	],
	chapters: [
		{ id: 'types', label: l('Tipos', 'Types') },
		{ id: 'braces', label: l('Llaves', 'Braces') },
		{ id: 'auto', label: l('const y auto', 'const and auto') },
		{ id: 'divide', label: l('Dividir', 'Division') },
		{ id: 'input', label: l('Entrada', 'Input') },
		{ id: 'close', label: l('El tipo manda', 'The type rules') },
	],
	steps: [
		step({
			id: 'boxes',
			chapter: 'types',
			title: l('Cada caja tiene un tipo', 'Every box has a type'),
			captions: [
				say('Una variable es memoria con nombre y tipo; el tipo decide qué valores admite.', 'A variable is named, typed memory; the type decides which values it holds.'),
				say('`int` guarda enteros, `double` decimales, `char` un carácter y `bool` sí o no.', '`int` holds integers, `double` decimals, `char` one character and `bool` yes or no.'),
				say('Y `std::string` guarda texto. El tipo no cambia mientras la variable viva.', 'And `std::string` holds text. The type never changes while the variable lives.'),
			],
			cues: (at) => [
				shot(0, 'shot-types', 1600),
				enter(400, 'age'),
				enter(900, 'hl', 'fx'),
				run(1200, 2, 'age'),
				enter(1900, 'age-v0'),
				pulse(3600, 'age'),
				enter(at(1) - 200, 'height'),
				run(at(1) + 100, 3, 'height'),
				enter(at(1) + 700, 'height-v0'),
				enter(at(1) + 1500, 'initial'),
				run(at(1) + 1800, 4, 'initial'),
				enter(at(1) + 2400, 'initial-v0'),
				enter(at(1) + 3100, 'active'),
				run(at(1) + 3400, 5, 'active'),
				enter(at(1) + 4000, 'active-v0'),
				enter(at(2), 'city'),
				run(at(2) + 300, 6, 'city'),
				enter(at(2) + 1000, 'city-v0'),
				pulse(at(2) + 2500, 'age', 'height'),
				pulse(at(2) + 4000, 'initial', 'active', 'city'),
			],
		}),
		step({
			id: 'braces',
			chapter: 'braces',
			title: l('Las llaves cierran el paso', 'Braces shut the way'),
			captions: [
				say('Las llaves rechazan las conversiones que pierden información: `3.9` no entra.', 'Braces reject conversions that lose information: `3.9` does not get in.'),
				say('Con `=`, en cambio, `3.9` se recorta a `3` sin decir nada.', 'With `=`, on the other hand, `3.9` is cut to `3` without a word.'),
				say('Y las llaves vacías dan un valor conocido: cero. Inicializa siempre.', 'And empty braces give a known value: zero. Always initialize.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'fx', 'hl'),
				enter(300, 'ed-2', 'file-2'),
				shot(0, 'shot-gate', 1800),
				draw(1000, 'rail', 600),
				enter(1300, 'whole', 'gate', 'v39'),
				enter(1800, 'hl'),
				line(1900, 2),
				move(2600, 'v39', 'p-gate', 900),
				pulse(3500, 'gate'),
				enter(3700, 'reject'),
				move(4000, 'v39', 'p-start', 700),
				exit(at(1), 'reject', 'hl'),
				enter(at(1), 'cut'),
				exit(at(1) + 500, 'gate'),
				move(at(1) + 900, 'v39', 'p-whole', 1200),
				exit(at(1) + 2000, 'v39'),
				enter(at(1) + 2200, 'whole-v0'),
				pulse(at(1) + 3200, 'whole'),
				enter(at(2), 'zero'),
				pulse(at(2) + 1200, 'zero'),
				pulse(at(2) + 2800, 'whole'),
			],
		}),
		step({
			id: 'auto',
			chapter: 'auto',
			title: l('Constantes y tipos deducidos', 'Constants and deduced types'),
			captions: [
				say('`const` declara un valor que no cambiará: si intentas modificarlo, no compila.', '`const` declares a value that will not change: trying to modify it does not compile.'),
				say('Con `auto` el compilador deduce el tipo: `200.0` es `double` y `3` es `int`.', 'With `auto` the compiler deduces the type: `200.0` is a `double` and `3` an `int`.'),
				say('`cantidad` sí cambia a 4, y el total queda en 968.', '`quantity` does change to 4, and the total comes to 968.'),
			],
			cues: (at) => [
				exit(0, 'age', 'height', 'initial', 'active', 'city', 'age-v0', 'height-v0', 'initial-v0', 'active-v0', 'city-v0', 'ed-2', 'file-2'),
				enter(300, 'ed-3', 'file-3'),
				shot(0, 'shot-types', 1800),
				enter(1400, 'hl', 'fx'),
				enter(1500, 'tax'),
				run(1700, 2, 'tax'),
				enter(2300, 'tax-v0'),
				enter(at(1) - 300, 'price'),
				run(at(1), 3, 'price'),
				enter(at(1) + 600, 'price-v0'),
				enter(at(1) + 1600, 'qty'),
				run(at(1) + 1900, 4, 'qty'),
				enter(at(1) + 2500, 'qty-v0'),
				enter(at(1) + 3600, 'fixed'),
				run(at(2), 5, 'qty'),
				swap(at(2) + 500, 'qty-v0', 'qty-v1'),
				enter(at(2) + 900, 'sum'),
				run(at(2) + 1200, 7, 'sum'),
				enter(at(2) + 1800, 'sum-v0'),
				line(at(2) + 2600, 8),
				type(at(2) + 2900, 'total-out', 500),
			],
		}),
		step({
			id: 'integer',
			chapter: 'divide',
			title: l('División entre enteros', 'Dividing integers'),
			captions: [
				say('Si ambos operandos son enteros, la división también es entera: `17 / 5` da 3.', 'If both operands are integers, the division is integer too: `17 / 5` gives 3.'),
				say('Lo que sobra lo entrega `%`, el resto: 2.', 'What is left over comes from `%`, the remainder: 2.'),
			],
			cues: (at) => [
				exit(0, 'ed-3', 'file-3', 'total-out', 'hl', 'fx', 'fixed'),
				enter(300, 'ed-4', 'file-4'),
				shot(0, 'shot-div', 1800),
				enter(900, 'points', 'games'),
				enter(1300, 'points-v0', 'games-v0'),
				draw(1700, 'feed-a', 500),
				draw(1700, 'feed-b', 500),
				enter(2200, 'divide', 'result'),
				enter(2500, 'hl'),
				line(2600, 5),
				pulse(3300, 'divide'),
				enter(3900, 'result-v0'),
				type(4200, 'q', 300),
				enter(4700, 'lost'),
				line(at(1), 6),
				swap(at(1) + 400, 'divide', 'modulo'),
				swap(at(1) + 900, 'result-v0', 'result-v1'),
				type(at(1) + 1300, 'r', 300),
				pulse(at(1) + 2300, 'result'),
			],
		}),
		step({
			id: 'cast',
			chapter: 'divide',
			title: l('Conversión explícita', 'An explicit conversion'),
			captions: [
				say('Para obtener decimales, convierte uno con `static_cast<double>` antes de dividir.', 'To get decimals, convert one with `static_cast<double>` before dividing.'),
				say('Ahora se divide 17.0 entre 5 y sale 3.4. La conversión se ve en el código.', 'Now 17.0 is divided by 5 and 3.4 comes out. The conversion is visible in the code.'),
			],
			cues: (at) => [
				exit(0, 'lost'),
				swap(100, 'modulo', 'divide'),
				line(300, 7),
				enter(800, 'cast'),
				pulse(1500, 'points'),
				pulse(2500, 'cast'),
				pulse(4000, 'cast'),
				pulse(at(1), 'divide'),
				swap(at(1) + 700, 'result-v1', 'result-v2'),
				type(at(1) + 1100, 'd', 400),
				enter(at(1) + 1900, 'kept'),
				pulse(at(1) + 3300, 'result'),
			],
		}),
		step({
			id: 'getline',
			chapter: 'input',
			title: l('Una línea completa', 'A whole line'),
			captions: [
				say('Lo que escribe el usuario llega como texto y debe ir a una variable con tipo.', 'What the user types arrives as text and has to go into a typed variable.'),
				say('`getline` toma la línea completa, con espacios: `Ana Torres` queda entero.', '`getline` takes the whole line, spaces included: `Ana Torres` stays whole.'),
			],
			cues: (at) => [
				exit(0, 'ed-4', 'file-4', 'q', 'r', 'd', 'hl', 'kept'),
				enter(300, 'ed-5', 'file-5'),
				shot(0, 'shot-in', 1800),
				enter(900, 'keys', 'cin', 'name-in', 'age-in', 'height-in'),
				enter(1400, 'hl'),
				line(1500, 6),
				enter(2400, 'tk-name', 'tk-age', 'tk-height'),
				type(2600, 'ask-name', 1100),
				line(at(1), 7),
				move(at(1) + 300, 'tk-name', 'p-cin', 800),
				pulse(at(1) + 1100, 'cin'),
				move(at(1) + 1900, 'tk-name', 'p-name', 800),
				exit(at(1) + 2700, 'tk-name'),
				enter(at(1) + 2900, 'name-in-v0'),
				pulse(at(1) + 3700, 'name-in'),
			],
		}),
		step({
			id: 'cin',
			chapter: 'input',
			title: l('Hasta el espacio', 'Up to the space'),
			captions: [
				say('`>>` lee un valor, lo convierte al tipo de la variable y se detiene en un espacio.', '`>>` reads a value, converts it to the type of the variable and stops at a space.'),
				say('Por eso con `25 1.70` reparte: 25 para `edad` y 1.70 para `altura`.', 'So `25 1.70` gets shared out: 25 goes to `age` and 1.70 to `height`.'),
				say('Con un nombre, `>>` solo tomaría `Ana` y dejaría el resto sin leer.', 'With a name, `>>` would take only `Ana` and leave the rest unread.'),
			],
			cues: (at) => [
				line(100, 8),
				type(400, 'ask-age', 900),
				line(1600, 9),
				pulse(2100, 'cin'),
				enter(2800, 'split'),
				pulse(4400, 'tk-age', 'tk-height'),
				move(at(1), 'tk-age', 'p-cin', 600),
				move(at(1) + 800, 'tk-age', 'p-age', 700),
				exit(at(1) + 1500, 'tk-age'),
				enter(at(1) + 1700, 'age-in-v0'),
				move(at(1) + 2100, 'tk-height', 'p-cin', 600),
				move(at(1) + 2900, 'tk-height', 'p-height', 700),
				exit(at(1) + 3600, 'tk-height'),
				enter(at(1) + 3800, 'height-in-v0'),
				exit(at(2), 'split'),
				enter(at(2), 'first-word'),
				swap(at(2) + 900, 'name-in-v0', 'name-in-v1'),
				pulse(at(2) + 2200, 'name-in'),
				swap(at(2) + 3600, 'name-in-v1', 'name-in-v0'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('El tipo decide', 'The type decides'),
			captions: [
				say('Si escribe letras donde se espera un número, la lectura falla.', 'If letters are typed where a number is expected, the read fails.'),
				say('El tipo decide qué entra, cómo se opera y cómo se lee. Elígelo a conciencia.', 'The type decides what gets in, how it computes and how it is read. Choose it well.'),
			],
			cues: (at) => [
				exit(0, 'first-word'),
				enter(300, 'letters'),
				pulse(1100, 'age-in'),
				pulse(2600, 'letters'),
				wide(at(1) - 300, 2200),
				exit(at(1) - 700, 'letters'),
				exit(at(1), 'hl', 'keys'),
				pulse(at(1) + 1500, 'whole', 'result'),
				pulse(at(1) + 2500, 'sum', 'tax', 'price'),
				pulse(at(1) + 3500, 'name-in', 'age-in', 'height-in'),
			],
		}),
	],
};
