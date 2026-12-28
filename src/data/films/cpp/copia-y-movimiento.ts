import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type } from '../kit.ts';
import type { Film } from '../types';

// Story: the same "pass it on" done two ways. Copying builds a second set of data; moving
// keeps the data where it is and changes who holds it. `std::move` only asks for the
// second one. In the box class the arrow to the heap is unplugged and plugged elsewhere.

export const film: Film = {
	slug: 'copia-y-movimiento-cpp',
	course: 'cpp',
	lesson: 'copia-y-movimiento',
	title: l('Duplicar o ceder', 'Duplicate or hand over'),
	description: l(
		'Un corto que compara copiar y mover: datos que se duplican, un puntero que cambia de dueño, lo que `std::move` hace de verdad y la regla de los cinco.',
		'A short film comparing copy and move: data that gets duplicated, a pointer that changes owner, what `std::move` really does and the rule of five.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('copiar.cpp', 'copy.cpp'),
			source: l(
				`int main() {
    std::vector<int> a{1, 2, 3};
    std::vector<int> b{a};  // copia
    b.push_back(4);
    std::cout << a.size() << ' ' << b.size() << '\\n';
    return 0;
}`,
				`int main() {
    std::vector<int> a{1, 2, 3};
    std::vector<int> b{a};  // copy
    b.push_back(4);
    std::cout << a.size() << ' ' << b.size() << '\\n';
    return 0;
}`,
			),
		},
		{
			file: l('recibir.cpp', 'receive.cpp'),
			source: l(
				`void recibir(const std::string&) { std::cout << "copiaría\\n"; }
void recibir(std::string&&) { std::cout << "puede mover\\n"; }

int main() {
    std::string s{"dato"};
    recibir(s);
    recibir(std::string{"temporal"});
    recibir(std::move(s));
    return 0;
}`,
				`void receive(const std::string&) { std::cout << "would copy\\n"; }
void receive(std::string&&) { std::cout << "may move\\n"; }

int main() {
    std::string s{"data"};
    receive(s);
    receive(std::string{"temporary"});
    receive(std::move(s));
    return 0;
}`,
			),
		},
		{
			file: l('mover.cpp', 'move.cpp'),
			source: l(
				`int main() {
    std::vector<std::string> nombres{};
    std::string nombre{"Margaret Hamilton"};
    nombres.push_back(std::move(nombre));

    auto primero = std::make_unique<int>(10);
    auto segundo = std::move(primero);

    std::cout << nombres.at(0) << '\\n';
    std::cout << (primero == nullptr) << ' ' << *segundo << '\\n';
    return 0;
}`,
				`int main() {
    std::vector<std::string> names{};
    std::string name{"Margaret Hamilton"};
    names.push_back(std::move(name));

    auto first = std::make_unique<int>(10);
    auto second = std::move(first);

    std::cout << names.at(0) << '\\n';
    std::cout << (first == nullptr) << ' ' << *second << '\\n';
    return 0;
}`,
			),
		},
		{
			file: l('caja.cpp', 'box.cpp'),
			source: l(
				`int main() {
    Caja a{5};
    const Caja b{a};             // copia
    const Caja c{std::move(a)};  // movimiento`,
				`int main() {
    Box a{5};
    const Box b{a};             // copy
    const Box c{std::move(a)};  // move`,
			),
		},
	],
	console: [
		{ id: 'sizes', row: 0, text: '3 4' },
		{ id: 'r-0', row: 0, text: l('copiaría', 'would copy') },
		{ id: 'r-1', row: 1, text: l('puede mover', 'may move') },
		{ id: 'r-2', row: 2, text: l('puede mover', 'may move') },
		{ id: 'who', row: 0, text: 'Margaret Hamilton' },
		{ id: 'ptr', row: 1, text: '1 10' },
	],
	scene: [
		// Copy: two rows of data
		{ kind: 'text', id: 'a-name', x: 462, y: 300, text: 'a', look: 'char', tone: 'flow' },
		{ kind: 'text', id: 'b-name', x: 462, y: 440, text: 'b', look: 'char', tone: 'flow' },
		...[1, 2, 3].map((n) => ({ kind: 'box' as const, id: `a${n}`, x: 462 + n * 72, y: 292, w: 31, d: 19, h: 16, tone: 'flow' as const, top: String(n) })),
		...[1, 2, 3, 4].map((n) => ({ kind: 'box' as const, id: `b${n}`, x: 462 + n * 72, y: 432, w: 31, d: 19, h: 16, tone: n === 4 ? ('violet' as const) : ('flow' as const), top: String(n) })),
		{ kind: 'track', id: 'dup', points: [[678, 334], [678, 402]], look: 'wire', arrow: true },
		{ kind: 'chip', id: 'dup-note', x: 640, y: 520, lines: [l('b es independiente de a', 'b is independent from a')], tone: 'flow' },

		// std::move only marks
		{ kind: 'box', id: 's', x: 640, y: 262, w: 56, d: 28, h: 22, tone: 'flow', name: 's', top: l('"dato"', '"data"'), front: '5' },
		{ kind: 'box', id: 'by-copy', x: 510, y: 440, w: 70, d: 30, top: 'const&', front: '1', label: l('copiaría', 'would copy') },
		{ kind: 'box', id: 'by-move', x: 770, y: 440, w: 70, d: 30, tone: 'violet', top: '&&', front: '2', label: l('puede mover', 'may move') },
		{ kind: 'box', id: 'temp', x: 812, y: 262, w: 56, d: 28, h: 22, tone: 'ghost', top: l('temporal', 'temporary') },
		{ kind: 'chip', id: 'only-mark', x: 640, y: 560, lines: [l('s sigue igual: std::move no mueve nada', 's is unchanged: std::move moves nothing')], tone: 'violet' },

		// Move into a vector
		{ kind: 'box', id: 'name', x: 500, y: 320, w: 66, d: 32, h: 22, tone: 'flow', name: l('nombre', 'name'), front: '3' },
		{ kind: 'box', id: 'names', x: 780, y: 320, w: 66, d: 32, h: 22, tone: 'violet', name: l('nombres', 'names'), front: '2' },
		{ kind: 'chip', id: 'data', x: 500, y: 412, lines: ['Margaret Hamilton'], mono: true, tone: 'flow', travels: true },
		{ kind: 'chip', id: 'unspecified', x: 540, y: 490, lines: [l('válido, sin valor especificado', 'valid, unspecified value')], tone: 'magenta' },

		// Move a unique_ptr
		{ kind: 'track', id: 'from-first', points: [[540, 366], [612, 462]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'from-second', points: [[740, 366], [668, 462]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'first', x: 500, y: 320, w: 62, d: 30, tone: 'flow', name: l('primero', 'first'), values: ['unique_ptr', 'nullptr'] },
		{ kind: 'box', id: 'second', x: 780, y: 320, w: 62, d: 30, tone: 'flow', name: l('segundo', 'second'), top: 'unique_ptr' },
		{ kind: 'box', id: 'ten', x: 640, y: 492, w: 50, d: 28, h: 22, tone: 'flow', top: '10' },

		// The box class
		{ kind: 'track', id: 'b-heap', points: [[480, 340], [480, 438]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'a-heap', points: [[640, 340], [640, 438]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'c-heap', points: [[782, 340], [678, 450]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'box-b', x: 480, y: 300, w: 54, d: 28, h: 22, tone: 'flow', name: 'b', values: [l('valor_', 'value_')] },
		{ kind: 'box', id: 'box-a', x: 640, y: 300, w: 54, d: 28, h: 22, tone: 'flow', name: 'a', values: [l('valor_', 'value_'), 'nullptr'] },
		{ kind: 'box', id: 'box-c', x: 800, y: 300, w: 54, d: 28, h: 22, tone: 'violet', name: 'c', values: [l('valor_', 'value_')] },
		{ kind: 'box', id: 'heap-b', x: 480, y: 466, w: 38, d: 22, h: 18, top: '5' },
		{ kind: 'box', id: 'heap-a', x: 640, y: 466, w: 38, d: 22, h: 18, top: '5' },
		{ kind: 'chip', id: 'exchange', x: 640, y: 552, lines: [l('std::exchange entrega el puntero', 'std::exchange hands the pointer over'), l('y deja nullptr en el origen', 'and leaves nullptr behind')], tone: 'violet' },

		// Rule of five
		{ kind: 'box', id: 'f-dtor', x: 500, y: 300, w: 62, d: 30, tone: 'steel', top: 'destructor' },
		{ kind: 'box', id: 'f-copy', x: 640, y: 376, w: 62, d: 30, tone: 'flow', top: l('copia', 'copy'), label: l('constructor', 'constructor') },
		{ kind: 'box', id: 'f-copy-eq', x: 780, y: 300, w: 62, d: 30, tone: 'flow', top: l('copia =', 'copy ='), label: l('asignación', 'assignment') },
		{ kind: 'box', id: 'f-move', x: 500, y: 450, w: 62, d: 30, tone: 'violet', top: l('mover', 'move'), label: l('constructor', 'constructor') },
		{ kind: 'box', id: 'f-move-eq', x: 780, y: 450, w: 62, d: 30, tone: 'violet', top: l('mover =', 'move ='), label: l('asignación', 'assignment') },
		{ kind: 'chip', id: 'noexcept', x: 640, y: 558, lines: [l('marca el movimiento como noexcept', 'mark the move as noexcept')], tone: 'violet' },

		// Rule of zero
		{ kind: 'box', id: 'z-ptr', x: 640, y: 320, w: 90, d: 36, h: 22, tone: 'violet', top: 'unique_ptr<int>' },
		{ kind: 'box', id: 'z-int', x: 640, y: 460, w: 56, d: 30, h: 22, tone: 'flow', top: 'int' },
		{ kind: 'chip', id: 'z-ptr-note', x: 640, y: 402, lines: [l('destructor y movimiento gratis', 'destructor and move for free')], tone: 'violet' },
		{ kind: 'chip', id: 'z-int-note', x: 640, y: 542, lines: [l('todo gratis: regla del cero', 'everything free: rule of zero')], tone: 'flow' },
	],
	anchors: [{ id: 'into', x: 780, y: 412 }],
	shots: [{ id: 'shot-main', x: 640, y: 398, zoom: 1.34 }],
	start: 's',
	answers: [
		{ question: '¿Qué hace copiar?', es: 'crea un objeto independiente', en: 'creates an independent object' },
		{ question: '¿std::move mueve algo?', es: 'no mueve nada por sí mismo', en: 'moves nothing by itself' },
		{ question: '¿Qué queda en el origen tras mover?', es: 'queda nulo', en: 'is left null' },
		{ question: '¿Qué es un rvalue y &&?', es: 'solo se enlaza a rvalues', en: 'binds only to rvalues' },
		{ question: '¿Qué es la regla de los cinco?', es: 'regla de los cinco', en: 'rule of five' },
		{ question: '¿Qué es la regla del cero?', es: 'regla del cero', en: 'rule of zero' },
	],
	chapters: [
		{ id: 'copy', label: l('Copiar', 'Copy') },
		{ id: 'mark', label: l('std::move', 'std::move') },
		{ id: 'move', label: l('Mover', 'Move') },
		{ id: 'box', label: l('Una clase', 'A class') },
		{ id: 'five', label: l('Los cinco', 'The five') },
		{ id: 'zero', label: l('El cero', 'The zero') },
	],
	steps: [
		step({
			id: 'copy',
			chapter: 'copy',
			title: l('Copiar duplica', 'Copying duplicates'),
			captions: [
				say('Copiar crea un objeto independiente: `b` recibe su propia copia de los datos.', 'Copying creates an independent object: `b` gets its own copy of the data.'),
				say('Agregar 4 a `b` no toca a `a`: los tamaños quedan en 3 y 4.', 'Adding 4 to `b` leaves `a` alone: the sizes end up being 3 and 4.'),
			],
			cues: (at) => [
				shot(0, 'shot-main', 1600),
				enter(300, 'hl'),
				line(300, 2),
				enter(700, 'a-name', 'a1', 'a2', 'a3'),
				line(2200, 3),
				draw(2500, 'dup', 600),
				enter(3000, 'b-name', 'b1'),
				enter(3300, 'b2'),
				enter(3600, 'b3'),
				line(at(1), 4),
				enter(at(1) + 600, 'b4'),
				pulse(at(1) + 1500, 'a3'),
				line(at(1) + 2200, 5),
				type(at(1) + 2600, 'sizes', 500),
				enter(at(1) + 3200, 'dup-note'),
			],
		}),
		step({
			id: 'mark',
			chapter: 'mark',
			title: l('std::move solo marca', 'std::move only marks'),
			captions: [
				say('`&&` solo se enlaza a rvalues: un temporal o algo marcado con `std::move`.', '`&&` binds only to rvalues: a temporary or something marked with `std::move`.'),
				say('`s` tiene nombre: va a `const&`. El temporal va a `&&`.', '`s` has a name: it goes to `const&`. The temporary goes to `&&`.'),
				say('`std::move(s)` no mueve nada por sí mismo: solo permite que se pueda mover.', '`std::move(s)` moves nothing by itself: it only allows a move to happen.'),
			],
			cues: (at) => [
				exit(0, 'a-name', 'b-name', 'a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'dup', 'dup-note', 'sizes', 'hl', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2'),
				enter(700, 'by-copy', 'by-move', 's', 'hl'),
				line(700, 5),
				pulse(2000, 'by-move'),
				line(at(1), 6),
				enter(at(1), 'fx'),
				move(at(1) + 300, 'fx', 'a-by-copy', 600),
				type(at(1) + 1000, 'r-0', 400),
				line(at(1) + 1900, 7),
				enter(at(1) + 2000, 'temp'),
				move(at(1) + 2300, 'fx', 'a-temp', 300),
				move(at(1) + 2700, 'fx', 'a-by-move', 600),
				type(at(1) + 3200, 'r-1', 400),
				exit(at(2) - 100, 'temp'),
				line(at(2), 8),
				move(at(2) + 100, 'fx', 'a-s', 500),
				move(at(2) + 900, 'fx', 'a-by-move', 700),
				type(at(2) + 1600, 'r-2', 400),
				enter(at(2) + 2400, 'only-mark'),
				pulse(at(2) + 3400, 's'),
			],
		}),
		step({
			id: 'into-vector',
			chapter: 'move',
			title: l('Los datos cambian de casa', 'The data changes home'),
			captions: [
				say('Mover entrega los recursos internos: el texto pasa de `nombre` al vector sin duplicarse.', 'Moving hands over the inner resources: the text goes from `name` to the vector, no duplicate.'),
				say('`nombre` sigue válido, pero sin un valor especificado: no supongas qué contiene.', '`name` is still valid, but its value is unspecified: do not assume what it holds.'),
			],
			cues: (at) => [
				exit(0, 'fx', 's', 'by-copy', 'by-move', 'only-mark', 'r-0', 'r-1', 'r-2', 'hl', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3'),
				enter(700, 'hl', 'names'),
				line(700, 2),
				line(1500, 3),
				enter(1700, 'name', 'data'),
				line(3000, 4),
				move(3400, 'data', 'into', 900),
				pulse(3600, 'names'),
				enter(at(1) + 300, 'unspecified'),
				pulse(at(1) + 1500, 'name'),
				line(at(1) + 2500, 9),
				type(at(1) + 2900, 'who', 700),
			],
		}),
		step({
			id: 'pointer',
			chapter: 'move',
			title: l('El puntero cambia de dueño', 'The pointer changes owner'),
			captions: [
				say('Con `unique_ptr` el traspaso es claro: `segundo` recibe el entero 10.', 'With `unique_ptr` the handover is clear: `second` receives the integer 10.'),
				say('Aquí sí hay garantía: `primero` queda nulo. La salida dice 1 y 10.', 'Here there is a guarantee: `first` is left null. The output says 1 and 10.'),
			],
			cues: (at) => [
				exit(0, 'name', 'names', 'data', 'unspecified'),
				line(200, 6),
				enter(500, 'first', 'first-v0', 'ten'),
				draw(1000, 'from-first', 600),
				line(2100, 7),
				enter(2500, 'second'),
				exit(3100, 'from-first'),
				draw(3400, 'from-second', 600),
				swap(at(1), 'first-v0', 'first-v1'),
				pulse(at(1) + 600, 'first'),
				line(at(1) + 1900, 10),
				type(at(1) + 2300, 'ptr', 500),
				pulse(at(1) + 3000, 'ten'),
			],
		}),
		step({
			id: 'copy-box',
			chapter: 'box',
			title: l('Copiar una caja', 'Copying a box'),
			captions: [
				say('`Caja` guarda un `int*`. La copia reserva otro entero con el mismo valor 5.', '`Box` holds an `int*`. The copy reserves another integer with the same value 5.'),
				say('Cada caja libera el suyo: nunca hay dos dueños del mismo puntero.', 'Each box releases its own: there are never two owners of the same pointer.'),
			],
			cues: (at) => [
				exit(0, 'first', 'first-v1', 'second', 'from-second', 'ten', 'who', 'ptr', 'hl', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4'),
				enter(600, 'hl'),
				line(600, 2),
				enter(900, 'box-a', 'box-a-v0', 'heap-a'),
				draw(1300, 'a-heap', 600),
				line(2500, 3),
				enter(2900, 'box-b', 'box-b-v0'),
				enter(3300, 'heap-b'),
				draw(3500, 'b-heap', 500),
				pulse(at(1), 'heap-a'),
				pulse(at(1) + 700, 'heap-b'),
				pulse(at(1) + 2000, 'box-a'),
				pulse(at(1) + 2700, 'box-b'),
			],
		}),
		step({
			id: 'move-box',
			chapter: 'box',
			title: l('Mover una caja', 'Moving a box'),
			captions: [
				say('Al mover `a` hacia `c`, no se reserva nada: `c` se queda con el mismo entero.', 'Moving `a` into `c` reserves nothing: `c` keeps the very same integer.'),
				say('`a` queda nulo y ya no libera nada: copiar duplica, mover transfiere.', '`a` is left null and releases nothing now: copy duplicates, move transfers.'),
			],
			cues: (at) => [
				line(100, 4),
				enter(600, 'box-c', 'box-c-v0'),
				exit(1700, 'a-heap'),
				draw(2100, 'c-heap', 800),
				enter(3000, 'fx'),
				move(3000, 'fx', 'a-box-c', 100),
				pulse(3400, 'heap-a'),
				exit(at(1) - 100, 'fx'),
				swap(at(1), 'box-a-v0', 'box-a-v1'),
				pulse(at(1) + 500, 'box-a'),
				enter(at(1) + 1200, 'exchange'),
				pulse(at(1) + 2800, 'box-c'),
			],
		}),
		step({
			id: 'five',
			chapter: 'five',
			title: l('La regla de los cinco', 'The rule of five'),
			captions: [
				say('Si gestionas un recurso a mano, define las cinco: es la regla de los cinco.', 'If you manage a resource by hand, define all five: this is the rule of five.'),
				say('Con `noexcept`, `std::vector` puede mover al crecer en vez de preferir copiar.', 'With `noexcept`, `std::vector` can move when it grows instead of preferring to copy.'),
			],
			cues: (at) => [
				exit(0, 'box-a', 'box-a-v1', 'box-b', 'box-b-v0', 'box-c', 'box-c-v0', 'heap-a', 'heap-b', 'b-heap', 'c-heap', 'exchange', 'hl'),
				enter(400, 'f-dtor'),
				enter(900, 'f-copy'),
				enter(1400, 'f-copy-eq'),
				enter(1900, 'f-move'),
				enter(2400, 'f-move-eq'),
				pulse(3500, 'f-dtor'),
				enter(at(1), 'noexcept'),
				pulse(at(1) + 1000, 'f-move'),
				pulse(at(1) + 1700, 'f-move-eq'),
				pulse(at(1) + 3200, 'noexcept'),
			],
		}),
		step({
			id: 'zero',
			chapter: 'zero',
			title: l('Vuelve al cero', 'Back to zero'),
			captions: [
				say('Cambia `int*` por `unique_ptr<int>` y el destructor y el movimiento salen gratis.', 'Swap `int*` for `unique_ptr<int>` and the destructor and the move come for free.'),
				say('Con un `int` normal, todo sale gratis. Prefiere la regla del cero.', 'With a plain `int`, everything comes for free. Prefer the rule of zero.'),
			],
			cues: (at) => [
				exit(0, 'f-dtor', 'f-copy', 'f-copy-eq', 'f-move', 'f-move-eq', 'noexcept'),
				enter(500, 'z-ptr'),
				enter(1500, 'z-ptr-note'),
				pulse(2800, 'z-ptr'),
				enter(at(1), 'z-int'),
				enter(at(1) + 700, 'z-int-note'),
				pulse(at(1) + 2000, 'z-int'),
				pulse(at(1) + 2800, 'z-int-note'),
			],
		}),
	],
};
