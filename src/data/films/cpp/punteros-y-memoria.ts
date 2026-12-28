import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: an arrow that lives in a box. A pointer keeps the address of another box; through
// it you read and write; it may point nowhere; and on the other bank of memory, what you
// ask for with `new` stays until someone follows the arrow and frees it.

export const film: Film = {
	slug: 'punteros-y-memoria-cpp',
	course: 'cpp',
	lesson: 'punteros-y-memoria',
	title: l('La flecha guardada en una caja', 'The arrow kept in a box'),
	description: l(
		'Un corto donde un puntero es una flecha: toma la dirección con `&`, lee y escribe con `*`, puede no apuntar a nada y, con `new`, obliga a liberar a mano.',
		'A short film where a pointer is an arrow: it takes an address with `&`, reads and writes with `*`, may point nowhere and, with `new`, forces you to free by hand.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('puntero.cpp', 'pointer.cpp'),
			source: l(
				`int main() {
    int puntaje{10};
    int* puntero{&puntaje};  // & obtiene la dirección`,
				`int main() {
    int score{10};
    int* pointer{&score};  // & gets the address`,
			),
		},
		{
			file: l('puntero.cpp', 'pointer.cpp'),
			source: l(
				`    *puntero = 25;
    std::cout << puntaje << '\\n';`,
				`    *pointer = 25;
    std::cout << score << '\\n';`,
			),
		},
		{
			file: l('mostrar.cpp', 'show.cpp'),
			source: l(
				`void mostrar(const int* dato) {
    if (dato == nullptr) {
        std::cout << "sin dato\\n";
        return;
    }
    std::cout << *dato << '\\n';
}

int main() {
    const int a{5};
    const int b{8};
    const int* actual{nullptr};

    mostrar(actual);
    actual = &a;
    mostrar(actual);
    actual = &b;
    mostrar(actual);`,
				`void show(const int* item) {
    if (item == nullptr) {
        std::cout << "no data\\n";
        return;
    }
    std::cout << *item << '\\n';
}

int main() {
    const int a{5};
    const int b{8};
    const int* current{nullptr};

    show(current);
    current = &a;
    show(current);
    current = &b;
    show(current);`,
			),
		},
		{
			file: l('monton.cpp', 'heap.cpp'),
			source: l(
				`int main() {
    int* valor{new int{42}};
    std::cout << *valor << '\\n';
    delete valor;
    valor = nullptr;`,
				`int main() {
    int* value{new int{42}};
    std::cout << *value << '\\n';
    delete value;
    value = nullptr;`,
			),
		},
		{
			file: l('fuga.cpp', 'leak.cpp'),
			source: l(
				`bool procesar(int limite) {
    int* buffer{new int[100]{}};
    if (limite > 100) {
        return false;      // fuga: nunca se libera
    }
    delete[] buffer;`,
				`bool process(int limit) {
    int* buffer{new int[100]{}};
    if (limit > 100) {
        return false;      // leak: never released
    }
    delete[] buffer;`,
			),
		},
	],
	console: [
		{ id: 'o-25', row: 0, text: '25' },
		{ id: 'o-none', row: 0, text: l('sin dato', 'no data') },
		{ id: 'o-5', row: 1, text: '5' },
		{ id: 'o-8', row: 2, text: '8' },
		{ id: 'o-42', row: 0, text: '42' },
	],
	scene: [
		// Address and dereference
		{ kind: 'track', id: 'arrow', points: [[552, 152], [712, 152]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'ptr', x: 500, y: 152, w: 50, d: 24, tone: 'violet', name: l('puntero', 'pointer'), label: 'int*', values: [l('&puntaje', '&score')] },
		{ kind: 'box', id: 'score', x: 778, y: 152, w: 50, d: 24, tone: 'flow', name: l('puntaje', 'score'), label: 'int', values: ['10', '25'] },
		{ kind: 'chip', id: 'addr', x: 640, y: 228, lines: [l('& = la dirección de puntaje', '& = the address of score')], tone: 'violet' },
		{ kind: 'chip', id: 'star', x: 640, y: 112, lines: ['*'], mono: true, travels: true, tone: 'violet' },
		{ kind: 'chip', id: 'varies', x: 640, y: 266, lines: [l('la dirección cambia en cada ejecución', 'the address changes on every run')], tone: 'steel' },

		// nullptr and re-pointing
		{ kind: 'track', id: 'to-a', points: [[550, 330], [730, 290]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'to-b', points: [[550, 340], [730, 392]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'cur', x: 500, y: 334, w: 48, d: 24, tone: 'violet', name: l('actual', 'current'), values: ['nullptr', '&a', '&b'] },
		{ kind: 'box', id: 'va', x: 778, y: 286, w: 40, d: 22, tone: 'flow', name: 'a', values: ['5'] },
		{ kind: 'box', id: 'vb', x: 778, y: 400, w: 40, d: 22, tone: 'flow', name: 'b', values: ['8'] },
		{ kind: 'chip', id: 'nothing', x: 640, y: 334, lines: [l('no apunta a nada', 'points to nothing')], tone: 'magenta' },
		{ kind: 'chip', id: 'check', x: 540, y: 408, lines: [l('compruébalo antes de *', 'check it before *')], tone: 'violet' },

		// Stack and heap
		{ kind: 'shape', id: 'river', x: 640, y: 560, d: 'M0 -92 V92', dashed: true, tone: 'steel' },
		{ kind: 'text', id: 'stack-t', x: 500, y: 478, look: 'value', text: l('pila', 'stack') },
		{ kind: 'text', id: 'heap-t', x: 778, y: 478, look: 'value', text: l('montón', 'heap'), tone: 'violet' },
		{ kind: 'track', id: 'to-heap', points: [[552, 560], [716, 560]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'val', x: 500, y: 560, w: 50, d: 24, tone: 'violet', name: l('valor', 'value'), values: ['0x…', 'nullptr'] },
		{ kind: 'box', id: 'cell', x: 778, y: 560, w: 46, d: 26, h: 22, tone: 'flow', label: 'new int', values: ['42'] },
		{ kind: 'box', id: 'freed', x: 778, y: 560, w: 46, d: 26, h: 22, tone: 'ghost', label: l('liberado', 'freed') },
		{ kind: 'box', id: 'buf', x: 500, y: 560, w: 50, d: 24, tone: 'violet', name: 'buffer' },
		{ kind: 'box', id: 'block', x: 778, y: 560, w: 64, d: 34, h: 30, tone: 'flow', top: 'int[100]', label: 'new int[100]' },
		{ kind: 'box', id: 'leak', x: 778, y: 560, w: 64, d: 34, h: 30, tone: 'magenta', top: 'int[100]', label: l('fuga', 'leak') },
		{ kind: 'chip', id: 'exact', x: 640, y: 668, lines: [l('cada new exige exactamente un delete', 'every new demands exactly one delete')], tone: 'violet' },
		{ kind: 'chip', id: 'auto', x: 640, y: 668, lines: [l('lo local se destruye solo', 'locals are destroyed on their own')], tone: 'flow' },
		{ kind: 'chip', id: 'lost', x: 640, y: 668, lines: [l('nadie guarda ya su dirección', 'nobody keeps its address any more')], tone: 'magenta' },
		{ kind: 'chip', id: 'dangling', x: 500, y: 626, lines: [l('colgante', 'dangling')], tone: 'magenta' },
		{ kind: 'chip', id: 'twice', x: 778, y: 646, lines: [l('delete dos veces', 'delete twice')], tone: 'magenta' },
	],
	anchors: [
		{ id: 'p-score', x: 700, y: 112 },
		{ id: 'p-ptr', x: 570, y: 112 },
	],
	shots: [
		{ id: 'shot-ptr', x: 640, y: 182, zoom: 1.5 },
		{ id: 'shot-null', x: 640, y: 340, zoom: 1.5 },
		{ id: 'shot-heap', x: 640, y: 562, zoom: 1.5 },
	],
	start: 'ptr',
	answers: [
		{ question: '¿Qué guarda un puntero?', es: 'guarda una dirección', en: 'keeps an address' },
		{ question: '¿Qué hace *puntero?', es: 'accede al objeto apuntado', en: 'reaches the pointed object' },
		{ question: '¿Qué significa nullptr?', es: 'apuntar a nada', en: 'point to nothing' },
		{ question: '¿Cuándo se destruye lo local?', es: 'se destruye al salir de su bloque', en: 'is destroyed when its block ends' },
		{ question: '¿Qué hay que hacer con lo creado con new?', es: 'exactamente un `delete`', en: 'exactly one `delete`' },
		{ question: '¿Qué es una fuga?', es: 'la memoria queda ocupada', en: 'the memory stays taken' },
	],
	chapters: [
		{ id: 'address', label: l('Dirección', 'Address') },
		{ id: 'deref', label: l('Desreferenciar', 'Dereference') },
		{ id: 'null', label: l('nullptr', 'nullptr') },
		{ id: 'heap', label: l('new y delete', 'new and delete') },
		{ id: 'leak', label: l('Errores', 'Mistakes') },
		{ id: 'close', label: l('Evitarlo', 'Avoiding it') },
	],
	steps: [
		step({
			id: 'address',
			chapter: 'address',
			title: l('Una caja que guarda dónde', 'A box that keeps where'),
			captions: [
				say('Cada objeto ocupa un lugar en la memoria, que tiene una dirección.', 'Every object occupies a place in memory, and that place has an address.'),
				say('Un puntero es una variable que guarda una dirección: `&puntaje` se la entrega.', 'A pointer is a variable that keeps an address: `&score` hands it over.'),
				say('No mostramos el número: cambia de una ejecución a otra. Importa la flecha.', 'We do not show the number: it changes from run to run. What matters is the arrow.'),
			],
			cues: (at) => [
				shot(0, 'shot-ptr', 1600),
				enter(300, 'hl'),
				enter(500, 'score'),
				line(700, 2),
				enter(1300, 'score-v0'),
				pulse(2800, 'score'),
				line(at(1), 3),
				enter(at(1) + 300, 'ptr', 'fx'),
				enter(at(1) + 1200, 'addr'),
				move(at(1) + 1700, 'fx', 'a-ptr', 600),
				enter(at(1) + 2500, 'ptr-v0'),
				draw(at(1) + 3200, 'arrow', 900),
				pulse(at(2), 'ptr'),
				enter(at(2) + 500, 'varies'),
				pulse(at(2) + 2200, 'score'),
				pulse(at(2) + 3800, 'arrow'),
			],
		}),
		step({
			id: 'deref',
			chapter: 'deref',
			title: l('Seguir la flecha', 'Following the arrow'),
			captions: [
				say('El `*` accede al objeto apuntado: sigue la flecha y lee 10.', 'The `*` reaches the pointed object: it follows the arrow and reads 10.'),
				say('Escribir con `*puntero = 25` cambia `puntaje`, no el puntero.', 'Writing with `*pointer = 25` changes `score`, not the pointer.'),
				say('Al mostrar `puntaje` sale 25: es el mismo objeto visto por otro camino.', 'Showing `score` gives 25: it is the same object seen through another path.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'addr', 'varies', 'fx', 'hl'),
				enter(200, 'ed-2', 'file-2'),
				enter(500, 'star'),
				move(900, 'star', 'p-score', 1200),
				pulse(2200, 'score'),
				pulse(3400, 'score'),
				enter(at(1) - 400, 'hl'),
				line(at(1), 1),
				move(at(1) + 100, 'star', 'p-ptr', 200),
				move(at(1) + 600, 'star', 'p-score', 1200),
				swap(at(1) + 1900, 'score-v0', 'score-v1'),
				pulse(at(1) + 2200, 'score'),
				pulse(at(1) + 3400, 'ptr'),
				line(at(2), 2),
				type(at(2) + 600, 'o-25', 500),
				pulse(at(2) + 1800, 'score'),
				flow(at(2) + 2800, 'arrow'),
				pulse(at(2) + 3800, 'arrow'),
			],
		}),
		step({
			id: 'null',
			chapter: 'null',
			title: l('Apuntar a nada', 'Pointing to nothing'),
			captions: [
				say('Un puntero puede no apuntar a nada: eso se escribe `nullptr`.', 'A pointer may point to nothing: that is written `nullptr`.'),
				say('`mostrar` lo comprueba: desreferenciar un nulo es comportamiento indefinido.', '`show` checks it: dereferencing a null pointer is undefined behavior.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'o-25', 'ptr', 'ptr-v0', 'score', 'score-v1', 'arrow', 'star', 'hl'),
				enter(200, 'ed-3', 'file-3'),
				shot(0, 'shot-null', 1800),
				enter(700, 'va', 'va-v0', 'vb', 'vb-v0', 'hl'),
				line(900, 12),
				enter(1300, 'cur', 'cur-v0'),
				enter(2400, 'nothing'),
				line(3600, 14),
				line(at(1), 2),
				enter(at(1) + 600, 'check'),
				pulse(at(1) + 1200, 'cur'),
				line(at(1) + 2400, 3),
				type(at(1) + 2700, 'o-none', 500),
				line(at(1) + 3600, 4),
				pulse(at(1) + 4200, 'check'),
			],
		}),
		step({
			id: 'retarget',
			chapter: 'null',
			title: l('Cambiar de destino', 'Changing target'),
			captions: [
				say('A diferencia de una referencia, el puntero se puede reasignar: primero a `a`.', 'Unlike a reference, a pointer can be reassigned: first to `a`.'),
				say('Luego a `b`: `actual` cambia de destino y ni `a` ni `b` se modifican.', 'Then to `b`: `current` changes target and neither `a` nor `b` is modified.'),
			],
			cues: (at) => [
				exit(0, 'check'),
				line(100, 15),
				exit(600, 'nothing'),
				swap(800, 'cur-v0', 'cur-v1'),
				draw(1300, 'to-a', 800),
				line(2500, 16),
				pulse(3000, 'va'),
				type(3500, 'o-5', 300),
				line(at(1), 17),
				exit(at(1) + 500, 'to-a'),
				swap(at(1) + 700, 'cur-v1', 'cur-v2'),
				draw(at(1) + 1200, 'to-b', 800),
				line(at(1) + 2300, 18),
				pulse(at(1) + 2700, 'vb'),
				type(at(1) + 3100, 'o-8', 300),
				pulse(at(1) + 4000, 'va', 'vb'),
			],
		}),
		step({
			id: 'heap',
			chapter: 'heap',
			title: l('Pedir memoria', 'Asking for memory'),
			captions: [
				say('Lo local vive en la pila y se destruye al salir de su bloque.', 'Locals live on the stack and each one is destroyed when its block ends.'),
				say('`new int{42}` pide memoria en el montón y devuelve su dirección.', '`new int{42}` asks for memory on the heap and returns its address.'),
				say('Esa memoria no se va sola: cada `new` exige exactamente un `delete`.', 'That memory does not leave on its own: every `new` demands exactly one `delete`.'),
			],
			cues: (at) => [
				exit(0, 'ed-3', 'file-3', 'o-none', 'o-5', 'o-8', 'cur', 'cur-v2', 'va', 'va-v0', 'vb', 'vb-v0', 'to-b', 'hl'),
				enter(200, 'ed-4', 'file-4'),
				shot(0, 'shot-heap', 1800),
				enter(700, 'river', 'stack-t', 'heap-t', 'auto'),
				enter(1300, 'val', 'hl'),
				line(1400, 2),
				pulse(3000, 'val'),
				exit(at(1), 'auto'),
				enter(at(1) + 300, 'cell'),
				enter(at(1) + 900, 'cell-v0'),
				enter(at(1) + 1600, 'val-v0'),
				draw(at(1) + 2200, 'to-heap', 900),
				line(at(1) + 3500, 3),
				type(at(1) + 3900, 'o-42', 400),
				enter(at(2), 'exact'),
				pulse(at(2) + 900, 'cell'),
				pulse(at(2) + 2600, 'cell'),
				pulse(at(2) + 4200, 'exact'),
			],
		}),
		step({
			id: 'delete',
			chapter: 'heap',
			title: l('Liberar', 'Freeing'),
			captions: [
				say('`delete valor` libera la memoria, pero la flecha aún la señala: está colgando.', '`delete value` frees the memory, but the arrow still points there: it dangles.'),
				say('Por eso se anota `nullptr`: ya no hay objeto al que apuntar.', 'So we write `nullptr` into it: there is no object to point to any more.'),
				say('Usar un puntero ya liberado, o hacer `delete` dos veces, es indefinido.', 'Using a freed pointer, or calling `delete` twice, is undefined.'),
			],
			cues: (at) => [
				exit(0, 'exact'),
				line(100, 4),
				exit(900, 'cell', 'cell-v0'),
				enter(1100, 'freed'),
				enter(2400, 'dangling'),
				pulse(3400, 'to-heap'),
				line(at(1), 5),
				exit(at(1) + 500, 'to-heap', 'dangling'),
				swap(at(1) + 300, 'val-v0', 'val-v1'),
				pulse(at(1) + 2400, 'val'),
				pulse(at(1) + 3000, 'freed'),
				enter(at(2), 'twice'),
				pulse(at(2) + 900, 'freed'),
				pulse(at(2) + 2600, 'val'),
				pulse(at(2) + 4200, 'twice'),
			],
		}),
		step({
			id: 'leak',
			chapter: 'leak',
			title: l('La salida temprana', 'The early exit'),
			captions: [
				say('Aquí se piden 100 enteros. Si `limite` pasa de 100, se sale antes del `delete[]`.', 'Here 100 integers are requested. If `limit` is above 100, we leave before `delete[]`.'),
				say('`buffer` es local y desaparece, pero la memoria queda ocupada: es una fuga.', '`buffer` is local and vanishes, but the memory stays taken: that is a leak.'),
			],
			cues: (at) => [
				exit(0, 'ed-4', 'file-4', 'o-42', 'freed', 'val', 'val-v1', 'twice', 'hl'),
				enter(200, 'ed-5', 'file-5'),
				enter(700, 'buf', 'hl'),
				line(800, 2),
				enter(1400, 'block'),
				draw(2000, 'to-heap', 800),
				line(3200, 3),
				pulse(3700, 'buf'),
				line(at(1) - 400, 4),
				exit(at(1) + 500, 'to-heap'),
				exit(at(1) + 800, 'buf'),
				swap(at(1) + 1700, 'block', 'leak'),
				enter(at(1) + 2200, 'lost'),
				pulse(at(1) + 3400, 'leak'),
				pulse(at(1) + 4600, 'lost'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Que libere un objeto', 'Let an object free it'),
			captions: [
				say('C++ moderno deja que un objeto libere por ti, como `std::vector` y `std::string`.', 'Modern C++ lets an object free for you, as `std::vector` and `std::string` do.'),
				say('En código nuevo no escribas `delete`; el puntero crudo sirve para observar.', 'In new code do not write `delete`; a raw pointer is for observing.'),
				say('Referencia si siempre hay objeto; puntero si puede no haberlo.', 'Use a reference if there is always an object; a pointer if there may be none.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl', 'lost'),
				enter(500, 'score', 'score-v1', 'ptr', 'ptr-v0'),
				draw(800, 'arrow', 800),
				enter(1400, 'va', 'va-v0', 'vb', 'vb-v0', 'cur', 'cur-v2'),
				draw(1700, 'to-b', 800),
				pulse(1200, 'leak'),
				swap(2400, 'leak', 'freed'),
				pulse(3600, 'freed'),
				enter(at(1), 'auto'),
				pulse(at(1) + 1000, 'stack-t'),
				pulse(at(1) + 2500, 'heap-t'),
				pulse(at(2) + 400, 'score'),
				pulse(at(2) + 1600, 'ptr'),
				pulse(at(2) + 3400, 'cur'),
			],
		}),
	],
};
