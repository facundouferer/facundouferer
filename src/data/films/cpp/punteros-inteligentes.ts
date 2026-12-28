import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type } from '../kit.ts';
import type { Film } from '../types';

// Story: a dynamic object lives while somebody owns it. Solid arrows own, dashed arrows
// only look. A counter under the object says how many owners keep it alive: when it
// reaches zero the object is gone.

export const film: Film = {
	slug: 'punteros-inteligentes-cpp',
	course: 'cpp',
	lesson: 'punteros-inteligentes',
	title: l('Quién es el dueño', 'Who owns it'),
	description: l(
		'Un corto sobre propiedad: flechas que poseen y flechas que solo miran, un contador de dueños que baja a cero y el momento exacto en que el objeto se destruye.',
		'A short film about ownership: arrows that own and arrows that only look, an owner count that drops to zero and the exact moment the object is destroyed.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('sesion.cpp', 'session.cpp'),
			source: l(
				`int main() {
    {
        const auto sesion = std::make_unique<Sesion>("ada");
        std::cout << "activa: " << sesion->usuario << '\\n';
    }
    std::cout << "fin\\n";
    return 0;
}`,
				`int main() {
    {
        const auto session = std::make_unique<Session>("ada");
        std::cout << "active: " << session->user << '\\n';
    }
    std::cout << "end\\n";
    return 0;
}`,
			),
		},
		{
			file: l('observar.cpp', 'observe.cpp'),
			source: l(
				`void mostrar(const int& n) {
    std::cout << n << '\\n';
}

int main() {
    auto numero = std::make_unique<int>(12);
    mostrar(*numero);
    numero.reset();
    if (!numero) {
        std::cout << "vacío\\n";
    }
    return 0;
}`,
				`void show(const int& n) {
    std::cout << n << '\\n';
}

int main() {
    auto number = std::make_unique<int>(12);
    show(*number);
    number.reset();
    if (!number) {
        std::cout << "empty\\n";
    }
    return 0;
}`,
			),
		},
		{
			file: l('compartir.cpp', 'share.cpp'),
			source: l(
				`int main() {
    const auto a = std::make_shared<int>(5);
    std::cout << a.use_count() << '\\n';
    {
        const auto b = a;  // otro dueño del mismo entero
        std::cout << a.use_count() << '\\n';
    }
    std::cout << a.use_count() << '\\n';
    return 0;
}`,
				`int main() {
    const auto a = std::make_shared<int>(5);
    std::cout << a.use_count() << '\\n';
    {
        const auto b = a;  // another owner of the same integer
        std::cout << a.use_count() << '\\n';
    }
    std::cout << a.use_count() << '\\n';
    return 0;
}`,
			),
		},
		{
			file: l('observador.cpp', 'observer.cpp'),
			source: l(
				`int main() {
    std::weak_ptr<int> observador{};
    {
        const auto dueno = std::make_shared<int>(8);
        observador = dueno;
        if (const auto copia = observador.lock()) {
            std::cout << *copia << '\\n';
        }
    }`,
				`int main() {
    std::weak_ptr<int> observer{};
    {
        const auto owner = std::make_shared<int>(8);
        observer = owner;
        if (const auto copy = observer.lock()) {
            std::cout << *copy << '\\n';
        }
    }`,
			),
		},
	],
	console: [
		{ id: 'active', row: 0, text: l('activa: ada', 'active: ada') },
		{ id: 'closed', row: 1, text: l('cierra la sesión de ada', 'closing the session of ada') },
		{ id: 'end', row: 2, text: l('fin', 'end') },
		{ id: 'twelve', row: 0, text: '12' },
		{ id: 'empty', row: 1, text: l('vacío', 'empty') },
		{ id: 'one', row: 0, text: '1' },
		{ id: 'two', row: 1, text: '2' },
		{ id: 'back', row: 2, text: '1' },
		{ id: 'eight', row: 0, text: '8' },
	],
	scene: [
		// Arrows first: boxes cover their ends
		{ kind: 'track', id: 'own-left', points: [[506, 300], [594, 406]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'own-right', points: [[774, 300], [686, 406]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'look-right', points: [[774, 300], [686, 406]], look: 'dashed', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'look-left', points: [[506, 300], [594, 406]], look: 'dashed', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'denied', points: [[774, 300], [686, 406]], look: 'dashed', tone: 'magenta', arrow: true },

		{ kind: 'box', id: 'sesion', x: 480, y: 270, w: 64, d: 28, tone: 'flow', name: l('sesion', 'session'), top: 'unique_ptr' },
		{ kind: 'box', id: 'second', x: 800, y: 270, w: 64, d: 28, tone: 'magenta', name: l('copia', 'copy'), top: 'unique_ptr' },
		{ kind: 'box', id: 'numero', x: 480, y: 270, w: 64, d: 28, tone: 'flow', name: l('numero', 'number'), values: ['unique_ptr', l('vacío', 'empty')] },
		{ kind: 'box', id: 'reader', x: 800, y: 270, w: 64, d: 28, tone: 'violet', name: l('mostrar', 'show'), top: 'const int&' },
		{ kind: 'box', id: 'a', x: 480, y: 270, w: 64, d: 28, tone: 'flow', name: 'a', top: 'shared_ptr' },
		{ kind: 'box', id: 'b', x: 800, y: 270, w: 64, d: 28, tone: 'flow', name: 'b', top: 'shared_ptr' },
		{ kind: 'box', id: 'watcher', x: 480, y: 270, w: 64, d: 28, tone: 'violet', name: l('observador', 'observer'), top: 'weak_ptr' },
		{ kind: 'box', id: 'owner', x: 800, y: 270, w: 64, d: 28, tone: 'flow', name: l('dueno', 'owner'), top: 'shared_ptr' },
		{ kind: 'box', id: 'locked', x: 640, y: 236, w: 64, d: 28, tone: 'flow', name: l('copia', 'copy'), top: 'shared_ptr' },
		{ kind: 'track', id: 'own-mid', points: [[640, 280], [640, 372]], look: 'wire', arrow: true },

		{ kind: 'box', id: 'obj-s', x: 640, y: 440, w: 70, d: 34, h: 26, tone: 'flow', name: l('Sesion', 'Session'), top: '"ada"' },
		{ kind: 'box', id: 'obj-n', x: 640, y: 440, w: 70, d: 34, h: 26, tone: 'flow', name: 'int', top: '12' },
		{ kind: 'box', id: 'obj-h', x: 640, y: 440, w: 70, d: 34, h: 26, tone: 'flow', name: 'int', top: '5' },
		{ kind: 'box', id: 'obj-w', x: 640, y: 440, w: 70, d: 34, h: 26, tone: 'flow', name: 'int', top: '8' },
		{ kind: 'box', id: 'gone', x: 640, y: 440, w: 70, d: 34, h: 26, tone: 'ghost', top: l('destruido', 'destroyed') },
		{ kind: 'box', id: 'count', x: 640, y: 566, w: 44, d: 24, h: 18, tone: 'steel', label: l('dueños', 'owners'), values: ['0', '1', '2'] },
		{ kind: 'chip', id: 'no-copy', x: 800, y: 374, lines: [l('no se copia', 'cannot be copied')], tone: 'magenta' },
		{ kind: 'chip', id: 'only-use', x: 800, y: 374, lines: [l('solo usa', 'only uses')], tone: 'violet' },
		{ kind: 'chip', id: 'expired', x: 480, y: 374, lines: [l('ya no existe', 'gone')], tone: 'magenta' },

		// The cycle
		{ kind: 'track', id: 'there', points: [[540, 366], [740, 366]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'back-shared', points: [[740, 462], [540, 462]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'back-weak', points: [[740, 462], [540, 462]], look: 'dashed', tone: 'violet', arrow: true },
		{ kind: 'box', id: 'node-a', x: 490, y: 408, w: 56, d: 30, h: 24, tone: 'flow', top: 'A' },
		{ kind: 'box', id: 'node-b', x: 790, y: 408, w: 56, d: 30, h: 24, tone: 'flow', top: 'B' },
		{ kind: 'text', id: 'there-name', x: 640, y: 346, text: 'shared_ptr', look: 'mono', tone: 'flow' },
		{ kind: 'text', id: 'back-name', x: 640, y: 486, text: 'shared_ptr', look: 'mono', tone: 'flow' },
		{ kind: 'text', id: 'weak-name', x: 640, y: 486, text: 'weak_ptr', look: 'mono', tone: 'violet' },
		{ kind: 'chip', id: 'leak', x: 640, y: 540, lines: [l('la cuenta nunca llega a cero: fuga', 'the count never reaches zero: leak')], tone: 'magenta' },
		{ kind: 'chip', id: 'broken', x: 640, y: 540, lines: [l('weak_ptr no suma dueños', 'weak_ptr adds no owners')], tone: 'violet' },

		// How to decide
		{ kind: 'box', id: 'use-unique', x: 520, y: 300, w: 72, d: 30, tone: 'flow', top: 'unique_ptr', label: l('un dueño: por defecto', 'one owner: default') },
		{ kind: 'box', id: 'use-shared', x: 760, y: 300, w: 72, d: 30, tone: 'flow', top: 'shared_ptr', label: l('varios dueños', 'several owners') },
		{ kind: 'box', id: 'use-weak', x: 520, y: 440, w: 72, d: 30, tone: 'violet', top: 'weak_ptr', label: l('observa sin retener', 'watches, holds nothing') },
		{ kind: 'box', id: 'use-ref', x: 760, y: 440, w: 72, d: 30, tone: 'violet', top: 'T&', label: l('solo usar el objeto', 'just use the object') },
	],
	shots: [{ id: 'shot-main', x: 640, y: 410, zoom: 1.34 }],
	start: 'sesion',
	answers: [
		{ question: '¿Qué significa unique_ptr?', es: 'un solo dueño', en: 'a single owner' },
		{ question: '¿Cuándo se destruye el objeto?', es: 'cuando desaparece su dueño', en: 'when its owner disappears' },
		{ question: '¿Cómo usar un objeto sin poseerlo?', es: 'recibe una referencia', en: 'takes a reference' },
		{ question: '¿Cómo cuenta shared_ptr?', es: 'lleva la cuenta de sus dueños', en: 'keeps count of its owners' },
		{ question: '¿Por qué hay fuga en un ciclo?', es: 'la cuenta nunca llega a cero', en: 'the count never reaches zero' },
		{ question: '¿Qué hace weak_ptr?', es: 'observa sin sumar dueños', en: 'watches without adding owners' },
	],
	chapters: [
		{ id: 'unique', label: l('unique_ptr', 'unique_ptr') },
		{ id: 'observe', label: l('Observar', 'Observe') },
		{ id: 'shared', label: l('shared_ptr', 'shared_ptr') },
		{ id: 'cycle', label: l('El ciclo', 'The cycle') },
		{ id: 'weak', label: l('weak_ptr', 'weak_ptr') },
		{ id: 'decide', label: l('Decidir', 'Deciding') },
	],
	steps: [
		step({
			id: 'unique',
			chapter: 'unique',
			title: l('Un dueño', 'One owner'),
			captions: [
				say('`make_unique` crea la sesión y `unique_ptr` es su dueño: un solo dueño.', '`make_unique` creates the session and `unique_ptr` owns it: a single owner.'),
				say('Al cerrar el bloque, el objeto se destruye cuando desaparece su dueño. Sin `delete`.', 'When the block closes, the object is destroyed when its owner disappears. No `delete`.'),
			],
			cues: (at) => [
				shot(0, 'shot-main', 1600),
				enter(300, 'hl'),
				line(300, 3),
				enter(900, 'sesion'),
				enter(1500, 'obj-s'),
				draw(2100, 'own-left', 600),
				enter(2700, 'count', 'count-v1'),
				line(3600, 4),
				type(4000, 'active', 500),
				line(at(1), 5),
				exit(at(1) + 700, 'own-left', 'sesion'),
				swap(at(1) + 1300, 'count-v1', 'count-v0'),
				exit(at(1) + 1800, 'obj-s'),
				enter(at(1) + 2000, 'gone'),
				type(at(1) + 2400, 'closed', 600),
				line(at(1) + 3600, 6),
				type(at(1) + 4000, 'end', 300),
			],
		}),
		step({
			id: 'no-copy',
			chapter: 'unique',
			title: l('No se copia', 'No copies'),
			captions: [
				say('Un `unique_ptr` no se puede copiar: habría dos dueños del mismo objeto.', 'A `unique_ptr` cannot be copied: there would be two owners of the same object.'),
				say('La propiedad sí se puede transferir; eso se ve en la lección de copia y movimiento.', 'Ownership can be transferred, though; you will see it in the lesson on copy and move.'),
			],
			cues: (at) => [
				exit(0, 'gone', 'count-v0', 'count'),
				line(0, 3),
				enter(400, 'sesion', 'obj-s', 'count', 'count-v1'),
				draw(800, 'own-left', 500),
				enter(2000, 'second'),
				enter(2700, 'denied'),
				enter(3500, 'no-copy'),
				exit(at(1), 'denied', 'second'),
				pulse(at(1) + 400, 'sesion'),
				pulse(at(1) + 1400, 'obj-s'),
				pulse(at(1) + 2600, 'count'),
				exit(at(1) + 3400, 'no-copy'),
			],
		}),
		step({
			id: 'observe',
			chapter: 'observe',
			title: l('Mirar sin poseer', 'Look, do not own'),
			captions: [
				say('`mostrar` solo usa el número: recibe una referencia, no el puntero ni la propiedad.', '`show` only uses the number: it takes a reference, not the pointer or the ownership.'),
				say('`reset()` destruye el objeto y deja el puntero vacío, que es falso en un `if`.', '`reset()` destroys the object and leaves the pointer empty, which is false in an `if`.'),
			],
			cues: (at) => [
				exit(0, 'own-left', 'sesion', 'obj-s', 'count-v1', 'count', 'active', 'closed', 'end', 'hl', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2'),
				enter(600, 'hl'),
				line(600, 6),
				enter(900, 'numero', 'numero-v0', 'obj-n', 'count', 'count-v1'),
				draw(1300, 'own-left', 500),
				line(2400, 7),
				enter(2700, 'reader'),
				enter(3200, 'look-right', 'only-use'),
				move(3300, 'fx', 'a-obj-n', 100),
				enter(3500, 'fx'),
				move(3600, 'fx', 'a-reader', 700),
				line(4000, 2),
				type(4400, 'twelve', 400),
				exit(at(1) - 200, 'fx'),
				exit(at(1), 'look-right', 'only-use', 'reader'),
				line(at(1) + 100, 8),
				exit(at(1) + 800, 'own-left', 'obj-n'),
				enter(at(1) + 900, 'gone'),
				swap(at(1) + 1200, 'count-v1', 'count-v0'),
				swap(at(1) + 1600, 'numero-v0', 'numero-v1'),
				line(at(1) + 2500, 9),
				line(at(1) + 3200, 10),
				type(at(1) + 3600, 'empty', 400),
			],
		}),
		step({
			id: 'shared',
			chapter: 'shared',
			title: l('Varios dueños', 'Several owners'),
			captions: [
				say('`shared_ptr` lleva la cuenta de sus dueños. Con `a` la cuenta es 1.', '`shared_ptr` keeps count of its owners. With `a` the count is 1.'),
				say('`b = a` no copia el entero: suma otro dueño al mismo objeto, y la cuenta es 2.', '`b = a` does not copy the integer: it adds another owner to the same object: count 2.'),
			],
			cues: (at) => [
				exit(0, 'numero', 'numero-v1', 'gone', 'count-v0', 'count', 'twelve', 'empty', 'hl', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3'),
				enter(600, 'hl'),
				line(600, 2),
				enter(900, 'a', 'obj-h', 'count', 'count-v1'),
				draw(1300, 'own-left', 500),
				line(2600, 3),
				type(3000, 'one', 300),
				line(at(1), 5),
				enter(at(1) + 500, 'b'),
				draw(at(1) + 1100, 'own-right', 600),
				swap(at(1) + 1800, 'count-v1', 'count-v2'),
				pulse(at(1) + 2500, 'obj-h'),
				line(at(1) + 3300, 6),
				type(at(1) + 3700, 'two', 300),
			],
		}),
		step({
			id: 'release',
			chapter: 'shared',
			title: l('El último apaga la luz', 'The last one out'),
			captions: [
				say('Al cerrar el bloque desaparece `b`: la cuenta vuelve a 1 y el objeto sigue vivo.', 'When the block closes `b` disappears: the count is back to 1 and the object lives on.'),
				say('Recién cuando desaparece `a`, el último dueño, la cuenta llega a 0 y se destruye.', 'Only when `a`, the last owner, disappears does the count reach 0 and the object go.'),
			],
			cues: (at) => [
				line(100, 7),
				exit(700, 'own-right', 'b'),
				swap(1400, 'count-v2', 'count-v1'),
				line(2500, 8),
				type(2900, 'back', 300),
				pulse(3600, 'obj-h'),
				line(at(1), 10),
				exit(at(1) + 800, 'own-left', 'a'),
				swap(at(1) + 1500, 'count-v1', 'count-v0'),
				exit(at(1) + 2300, 'obj-h'),
				enter(at(1) + 2500, 'gone'),
				pulse(at(1) + 3300, 'count'),
			],
		}),
		step({
			id: 'cycle',
			chapter: 'cycle',
			title: l('Dos que se retienen', 'Two that hold each other'),
			captions: [
				say('Si A y B se apuntan con `shared_ptr`, la cuenta nunca llega a cero: fuga.', 'If A and B point at each other with `shared_ptr`, the count never reaches zero: a leak.'),
				say('Con `weak_ptr` en un sentido, ese puntero observa sin sumar dueños y el ciclo se rompe.', 'With `weak_ptr` one way, that pointer watches without adding owners and the cycle breaks.'),
			],
			cues: (at) => [
				exit(0, 'gone', 'count-v0', 'count', 'one', 'two', 'back', 'hl', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4'),
				enter(700, 'node-a', 'node-b'),
				draw(1300, 'there', 700),
				enter(1800, 'there-name'),
				draw(2300, 'back-shared', 700),
				enter(2800, 'back-name'),
				enter(3900, 'leak'),
				exit(at(1), 'back-shared', 'back-name', 'leak'),
				draw(at(1) + 400, 'back-weak', 100),
				enter(at(1) + 500, 'weak-name'),
				enter(at(1) + 1600, 'broken'),
				pulse(at(1) + 2800, 'node-a'),
				pulse(at(1) + 3500, 'node-b'),
			],
		}),
		step({
			id: 'weak',
			chapter: 'weak',
			title: l('Preguntar antes de usar', 'Ask before using'),
			captions: [
				say('`observador` mira al entero sin sumar dueños; `lock()` le presta un `shared_ptr`.', '`observer` watches the integer without adding owners; `lock()` lends it a `shared_ptr`.'),
				say('Mientras `copia` existe la cuenta es 2 y se lee 8. Al salir del `if`, vuelve a 1.', 'While `copy` exists the count is 2 and 8 is read. Leaving the `if`, it is back to 1.'),
				say('Sin dueño, el objeto muere y `lock()` devolvería un puntero vacío.', 'With no owner left the object dies, and `lock()` would return an empty pointer.'),
			],
			cues: (at) => [
				exit(0, 'node-a', 'node-b', 'there', 'there-name', 'back-weak', 'weak-name', 'broken'),
				enter(300, 'hl'),
				line(300, 2),
				enter(600, 'watcher'),
				line(1400, 4),
				enter(1700, 'owner', 'obj-w', 'count', 'count-v1'),
				draw(2100, 'own-right', 400),
				line(2900, 5),
				enter(3200, 'look-left'),
				line(4200, 6),
				pulse(4500, 'watcher'),
				enter(at(1), 'locked', 'own-mid'),
				swap(at(1) + 300, 'count-v1', 'count-v2'),
				line(at(1) + 1200, 7),
				move(at(1) + 800, 'fx', 'a-locked', 100),
				enter(at(1) + 1000, 'fx'),
				move(at(1) + 1300, 'fx', 'a-obj-w', 600),
				type(at(1) + 2000, 'eight', 300),
				exit(at(1) + 2700, 'fx'),
				line(at(1) + 3000, 8),
				exit(at(1) + 3300, 'locked', 'own-mid'),
				swap(at(1) + 3600, 'count-v2', 'count-v1'),
				line(at(2), 9),
				exit(at(2) + 500, 'own-right', 'owner'),
				swap(at(2) + 1000, 'count-v1', 'count-v0'),
				exit(at(2) + 1500, 'obj-w'),
				enter(at(2) + 1700, 'gone'),
				enter(at(2) + 2400, 'expired'),
			],
		}),
		step({
			id: 'decide',
			chapter: 'decide',
			title: l('Cómo decidir', 'How to decide'),
			captions: [
				say('Empieza por `unique_ptr`; usa `shared_ptr` solo si no hay un único responsable.', 'Start with `unique_ptr`; use `shared_ptr` only when there is no single one in charge.'),
				say('`weak_ptr` observa sin retener, y para solo usar un objeto basta una referencia.', '`weak_ptr` watches without holding, and to just use an object a reference is enough.'),
			],
			cues: (at) => [
				exit(0, 'watcher', 'look-left', 'gone', 'count-v0', 'count', 'expired', 'eight', 'hl', 'ed-4', 'file-4'),
				enter(400, 'ed', 'file'),
				enter(800, 'use-unique'),
				pulse(2000, 'use-unique'),
				enter(3200, 'use-shared'),
				pulse(4200, 'use-shared'),
				enter(at(1), 'use-weak'),
				enter(at(1) + 1600, 'use-ref'),
				pulse(at(1) + 3000, 'use-unique'),
			],
		}),
	],
};
