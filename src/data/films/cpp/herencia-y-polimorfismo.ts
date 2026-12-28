import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type } from '../kit.ts';
import type { Film } from '../types';

// Story: one call, `f.area()`, made through a base reference. It lands on the object's real
// type. Every object is a stack of layers, its base part under its own part, so slicing
// is simply copying the bottom layer and leaving the top one behind.

export const film: Film = {
	slug: 'herencia-y-polimorfismo-cpp',
	course: 'cpp',
	lesson: 'herencia-y-polimorfismo',
	title: l('Una llamada, muchas formas', 'One call, many shapes'),
	description: l(
		'Un corto sobre polimorfismo: un contrato abstracto, dos figuras que lo cumplen, la llamada que llega al tipo real y lo que se pierde al copiar solo la base.',
		'A short film on polymorphism: an abstract contract, two shapes that honor it, the call that reaches the real type and what is lost when only the base is copied.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('figura.cpp', 'shape.cpp'),
			source: l(
				`class Figura {
public:
    virtual ~Figura() = default;
    virtual double area() const = 0;
    virtual std::string nombre() const = 0;
};`,
				`class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
    virtual std::string name() const = 0;
};`,
			),
		},
		{
			file: l('figuras.cpp', 'shapes.cpp'),
			source: l(
				`    double area() const override { return base_ * altura_; }
    std::string nombre() const override { return "rectángulo"; }

private:
    double base_;
    double altura_;
};

class Circulo : public Figura {
public:
    explicit Circulo(double radio) : radio_{radio} {}`,
				`    double area() const override { return base_ * height_; }
    std::string name() const override { return "rectangle"; }

private:
    double base_;
    double height_;
};

class Circle : public Shape {
public:
    explicit Circle(double radius) : radius_{radius} {}`,
			),
		},
		{
			file: l('describir.cpp', 'describe.cpp'),
			source: l(
				`void describir(const Figura& f) {
    std::cout << f.nombre() << ": " << f.area() << '\\n';
}

int main() {
    const Rectangulo r{3, 4};
    const Circulo c{1};
    const std::vector<const Figura*> figuras{&r, &c};

    for (const Figura* f : figuras) {
        describir(*f);
    }
    return 0;
}`,
				`void describe(const Shape& s) {
    std::cout << s.name() << ": " << s.area() << '\\n';
}

int main() {
    const Rectangle r{3, 4};
    const Circle c{1};
    const std::vector<const Shape*> shapes{&r, &c};

    for (const Shape* s : shapes) {
        describe(*s);
    }
    return 0;
}`,
			),
		},
		{
			file: 'animal.cpp',
			source: l(
				`struct Animal {
    virtual ~Animal() = default;
    virtual const char* sonido() const { return "..."; }
};

struct Perro : Animal {
    const char* sonido() const override { return "guau"; }
};

int main() {
    const Perro perro{};
    const Animal copia{perro};     // recorte
    const Animal& alias{perro};    // sin copia

    std::cout << copia.sonido() << ' ' << alias.sonido() << '\\n';
    return 0;
}`,
				`struct Animal {
    virtual ~Animal() = default;
    virtual const char* sound() const { return "..."; }
};

struct Dog : Animal {
    const char* sound() const override { return "woof"; }
};

int main() {
    const Dog dog{};
    const Animal copy{dog};     // slicing
    const Animal& alias{dog};   // no copy

    std::cout << copy.sound() << ' ' << alias.sound() << '\\n';
    return 0;
}`,
			),
		},
	],
	console: [
		{ id: 'out-r', row: 0, text: l('rectángulo: 12', 'rectangle: 12') },
		{ id: 'out-c', row: 1, text: l('círculo: 3.14159', 'circle: 3.14159') },
		{ id: 'sounds', row: 0, text: l('... guau', '... woof') },
	],
	scene: [
		// The contract
		{ kind: 'box', id: 'contract', x: 640, y: 220, w: 100, d: 40, h: 12, tone: 'ghost', top: l('Figura', 'Shape'), front: '1' },
		{ kind: 'box', id: 'slot-area', x: 540, y: 330, w: 66, d: 26, tone: 'ghost', top: 'area()', label: l('= 0, sin cuerpo', '= 0, no body') },
		{ kind: 'box', id: 'slot-name', x: 740, y: 330, w: 66, d: 26, tone: 'ghost', top: l('nombre()', 'name()'), label: l('= 0, sin cuerpo', '= 0, no body') },
		{ kind: 'chip', id: 'abstract', x: 640, y: 428, lines: [l('abstracta: no puedes crear una Figura', 'abstract: you cannot create a Shape')], tone: 'magenta' },

		// The call, the observers and the real objects
		{ kind: 'box', id: 'call', x: 640, y: 180, w: 86, d: 28, tone: 'violet', top: l('describir(f)', 'describe(s)'), front: '1' },
		{ kind: 'text', id: 'list-name', x: 640, y: 240, text: l('figuras: solo observan', 'shapes: they only observe'), tone: 'steel' },
		{ kind: 'box', id: 'ptr-r', x: 576, y: 286, w: 40, d: 22, top: '&r' },
		{ kind: 'box', id: 'ptr-c', x: 704, y: 286, w: 40, d: 22, top: '&c' },
		{ kind: 'track', id: 'to-r', points: [[552, 316], [500, 360]], look: 'dashed', arrow: true },
		{ kind: 'track', id: 'to-c', points: [[728, 316], [780, 360]], look: 'dashed', arrow: true },
		{ kind: 'box', id: 'r-base', x: 490, y: 448, w: 64, d: 30, h: 22, front: l('Figura', 'Shape') },
		{ kind: 'box', id: 'r-own', x: 490, y: 426, w: 64, d: 30, h: 22, tone: 'flow', name: 'r', top: '3 x 4' },
		{ kind: 'box', id: 'c-base', x: 790, y: 448, w: 64, d: 30, h: 22, front: l('Figura', 'Shape') },
		{ kind: 'box', id: 'c-own', x: 790, y: 426, w: 64, d: 30, h: 22, tone: 'flow', name: 'c', top: l('radio 1', 'radius 1') },
		{ kind: 'box', id: 'new-base', x: 640, y: 448, w: 58, d: 28, h: 22, tone: 'ghost' },
		{ kind: 'text', id: 'new-name', x: 640, y: 510, text: l('figura nueva', 'new shape'), tone: 'ghost' },
		{ kind: 'chip', id: 'r-says', x: 490, y: 552, lines: [l('12', '12')], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'c-says', x: 790, y: 552, lines: [l('3.14159', '3.14159')], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'real', x: 640, y: 560, lines: [l('decide el tipo real', 'the real type decides')], tone: 'violet' },

		// The virtual destructor
		{ kind: 'box', id: 'pointer', x: 640, y: 208, w: 86, d: 28, top: l('Figura*', 'Shape*') },
		{ kind: 'track', id: 'to-obj', points: [[640, 262], [640, 364]], look: 'wire', arrow: true },
		{ kind: 'box', id: 'd-base', x: 640, y: 450, w: 78, d: 34, h: 24, front: l('Figura', 'Shape') },
		{ kind: 'box', id: 'd-own', x: 640, y: 426, w: 78, d: 34, h: 24, tone: 'flow', top: l('derivada', 'derived') },
		{ kind: 'chip', id: 'delete', x: 640, y: 312, lines: [l('delete por la base', 'delete through the base')], tone: 'magenta' },
		{ kind: 'chip', id: 'safe', x: 640, y: 560, lines: [l('virtual: cae la derivada y después la base', 'virtual: derived part first, then the base')], tone: 'violet' },
		{ kind: 'chip', id: 'unsafe', x: 640, y: 560, lines: [l('sin virtual: comportamiento indefinido', 'without virtual: undefined behavior')], tone: 'magenta' },

		// Slicing
		{ kind: 'box', id: 'dog-base', x: 500, y: 340, w: 66, d: 30, h: 24, front: 'Animal' },
		{ kind: 'box', id: 'dog-own', x: 500, y: 316, w: 66, d: 30, h: 24, tone: 'flow', name: l('perro', 'dog'), top: l('"guau"', '"woof"') },
		{ kind: 'box', id: 'copy', x: 790, y: 340, w: 66, d: 30, h: 24, tone: 'steel', name: l('copia', 'copy'), top: '"..."', front: 'Animal' },
		{ kind: 'box', id: 'lost', x: 645, y: 316, w: 52, d: 26, h: 24, tone: 'ghost' },
		{ kind: 'chip', id: 'sliced', x: 708, y: 424, lines: [l('la parte Perro no se copia', 'the Dog part is not copied')], tone: 'magenta' },
		{ kind: 'track', id: 'alias-wire', points: [[574, 468], [520, 396]], look: 'dashed', tone: 'violet', arrow: true },
		{ kind: 'box', id: 'alias', x: 620, y: 500, w: 60, d: 28, tone: 'violet', top: 'alias', front: l('Animal&', 'Animal&') },
	],
	shots: [
		{ id: 'shot-contract', x: 640, y: 320, zoom: 1.4 },
		{ id: 'shot-call', x: 640, y: 372, zoom: 1.32 },
		{ id: 'shot-destroy', x: 640, y: 380, zoom: 1.35 },
		{ id: 'shot-slice', x: 645, y: 396, zoom: 1.35 },
	],
	start: 'call',
	answers: [
		{ question: '¿Qué es una clase abstracta?', es: 'no se pueden crear objetos', en: 'no objects can be created' },
		{ question: '¿Qué comprueba override?', es: 'el compilador comprueba', en: 'the compiler checks' },
		{ question: '¿Qué hace virtual?', es: 'la versión del tipo real', en: 'the version of the real type' },
		{ question: '¿Por qué un destructor virtual?', es: 'destructor virtual', en: 'virtual destructor' },
		{ question: '¿Qué es el recorte?', es: 'solo se copia la parte base', en: 'only the base part is copied' },
		{ question: '¿Cómo evitar el recorte?', es: 'referencias o punteros', en: 'references or pointers' },
	],
	chapters: [
		{ id: 'contract', label: l('El contrato', 'The contract') },
		{ id: 'override', label: l('override', 'override') },
		{ id: 'call', label: l('La llamada', 'The call') },
		{ id: 'destructor', label: l('Destructor', 'Destructor') },
		{ id: 'slicing', label: l('Recorte', 'Slicing') },
		{ id: 'close', label: l('Extender', 'Extend') },
	],
	steps: [
		step({
			id: 'contract',
			chapter: 'contract',
			title: l('Un contrato sin cuerpo', 'A contract with no body'),
			captions: [
				say('`Figura` promete `area` y `nombre`, pero no los implementa: son virtuales puras.', '`Shape` promises `area` and `name`, but implements neither: they are pure virtual.'),
				say('Con funciones `= 0` la clase es abstracta: de ella no se pueden crear objetos.', 'With `= 0` functions the class is abstract: no objects can be created from it.'),
			],
			cues: (at) => [
				shot(0, 'shot-contract', 1600),
				enter(300, 'contract'),
				enter(900, 'hl'),
				line(900, 1),
				line(2000, 4),
				enter(2200, 'slot-area'),
				line(3400, 5),
				enter(3600, 'slot-name'),
				pulse(at(1) + 200, 'slot-area'),
				pulse(at(1) + 600, 'slot-name'),
				enter(at(1) + 1400, 'abstract'),
				pulse(at(1) + 2600, 'contract'),
			],
		}),
		step({
			id: 'override',
			chapter: 'override',
			title: l('Cada figura cumple', 'Each shape delivers'),
			captions: [
				say('`Rectangulo` y `Circulo` derivan de `Figura`: llevan la parte base y la suya.', '`Rectangle` and `Circle` derive from `Shape`: each carries the base part and its own.'),
				say('Con `override`, el compilador comprueba que de verdad reemplazas una función virtual.', 'With `override`, the compiler checks that you really replace a virtual function.'),
			],
			cues: (at) => [
				shot(0, 'shot-call', 1600),
				exit(0, 'contract', 'slot-area', 'slot-name', 'abstract', 'hl', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2'),
				enter(1000, 'hl'),
				line(1000, 7),
				enter(1200, 'r-base'),
				enter(1900, 'r-own'),
				line(2800, 9),
				enter(3000, 'c-base'),
				enter(3700, 'c-own'),
				line(at(1) + 200, 1),
				pulse(at(1) + 500, 'r-own'),
				line(at(1) + 2000, 2),
				pulse(at(1) + 2300, 'r-own'),
				pulse(at(1) + 3400, 'r-base'),
			],
		}),
		step({
			id: 'first-call',
			chapter: 'call',
			title: l('La referencia a la base', 'The base reference'),
			captions: [
				say('El vector guarda punteros a la base: apuntan a `r` y a `c`, que siguen en `main`.', 'The vector keeps base pointers: they point at `r` and `c`, which stay in `main`.'),
				say('`describir` recibe `r` como `Figura`, y aun así corre la versión del tipo real: 12.', '`describe` receives `r` as a `Shape`, yet the version of the real type runs: 12.'),
			],
			cues: (at) => [
				exit(0, 'hl', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3'),
				enter(700, 'hl'),
				line(700, 8),
				enter(900, 'ptr-r', 'ptr-c', 'list-name'),
				draw(1500, 'to-r', 500),
				draw(2000, 'to-c', 500),
				enter(2600, 'call'),
				line(3200, 10),
				enter(at(1), 'fx'),
				run(at(1) + 100, 11, 'call', 100),
				line(at(1) + 1200, 2),
				move(at(1) + 1500, 'fx', 'a-ptr-r', 500),
				move(at(1) + 2100, 'fx', 'a-r-own', 600),
				pulse(at(1) + 2700, 'r-own'),
				enter(at(1) + 3000, 'r-says'),
				type(at(1) + 3500, 'out-r', 500),
			],
		}),
		step({
			id: 'second-call',
			chapter: 'call',
			title: l('La misma línea, otra forma', 'Same line, another shape'),
			captions: [
				say('Segunda vuelta: la línea es la misma, pero el puntero lleva al círculo: 3.14159.', 'Second lap: the line is the same, but the pointer leads to the circle: 3.14159.'),
				say('Eso es polimorfismo: `virtual` elige según el tipo real, sin ningún `switch`.', 'That is polymorphism: `virtual` picks by the real type, with no `switch` at all.'),
			],
			cues: (at) => [
				line(100, 10),
				run(700, 11, 'call', 600),
				line(1700, 2),
				move(2000, 'fx', 'a-ptr-c', 500),
				move(2700, 'fx', 'a-c-own', 600),
				pulse(3300, 'c-own'),
				enter(3600, 'c-says'),
				type(4100, 'out-c', 500),
				exit(at(1), 'fx'),
				enter(at(1) + 400, 'real'),
				flow(at(1) + 1000, 'to-r', 'to-c'),
				pulse(at(1) + 2000, 'r-own'),
				pulse(at(1) + 2800, 'c-own'),
			],
		}),
		step({
			id: 'destructor',
			chapter: 'destructor',
			title: l('Destruir por la base', 'Destroying through the base'),
			captions: [
				say('Si borras un derivado con `delete` por un puntero base, la base necesita destructor virtual.', 'If you `delete` a derived object through a base pointer, the base needs a virtual destructor.'),
				say('Con él cae primero la parte derivada y luego la base; sin él, el resultado es indefinido.', 'With it the derived part goes first, then the base; without it the result is undefined.'),
			],
			cues: (at) => [
				shot(0, 'shot-destroy', 1400),
				exit(0, 'hl', 'ed-3', 'file-3', 'out-r', 'out-c', 'call', 'ptr-r', 'ptr-c', 'list-name', 'to-r', 'to-c', 'r-base', 'r-own', 'c-base', 'c-own', 'r-says', 'c-says', 'real'),
				enter(400, 'ed', 'file'),
				enter(700, 'pointer', 'd-base', 'd-own'),
				draw(1100, 'to-obj', 600),
				enter(1300, 'hl'),
				line(1300, 3),
				enter(2600, 'delete'),
				pulse(3400, 'pointer'),
				pulse(at(1), 'd-own'),
				exit(at(1) + 700, 'd-own'),
				exit(at(1) + 1800, 'd-base'),
				enter(at(1) + 1900, 'safe'),
				exit(at(1) + 3600, 'safe'),
				enter(at(1) + 3900, 'd-base', 'd-own', 'unsafe'),
			],
		}),
		step({
			id: 'slice',
			chapter: 'slicing',
			title: l('Copiar recorta', 'Copying slices'),
			captions: [
				say('`perro` tiene dos capas: la parte `Animal` y la suya, que responde "guau".', '`dog` has two layers: the `Animal` part and its own, which answers "woof".'),
				say('Al copiarlo en una variable `Animal`, solo se copia la parte base: es el recorte.', 'Copying it into an `Animal` variable, only the base part is copied: that is slicing.'),
			],
			cues: (at) => [
				shot(0, 'shot-slice', 1400),
				exit(0, 'hl', 'ed', 'file', 'pointer', 'to-obj', 'd-base', 'd-own', 'delete', 'unsafe'),
				enter(400, 'ed-4', 'file-4'),
				enter(800, 'hl'),
				line(800, 11),
				enter(1100, 'dog-base'),
				enter(1700, 'dog-own'),
				line(2600, 7),
				pulse(2900, 'dog-own'),
				line(at(1), 12),
				enter(at(1) + 800, 'copy'),
				enter(at(1) + 1800, 'lost'),
				enter(at(1) + 2600, 'sliced'),
				pulse(at(1) + 3600, 'dog-own'),
			],
		}),
		step({
			id: 'alias',
			chapter: 'slicing',
			title: l('Referencia sin copia', 'A reference, no copy'),
			captions: [
				say('`alias` es una referencia: no copia nada, sigue mirando al perro completo.', '`alias` is a reference: it copies nothing and keeps looking at the whole dog.'),
				say('La salida lo delata: `...` la copia y `guau` el alias. Usa referencias o punteros.', 'The output shows it: `...` from the copy, `woof` from the alias. Use references or pointers.'),
			],
			cues: (at) => [
				line(100, 13),
				enter(700, 'alias'),
				draw(1400, 'alias-wire', 700),
				enter(2300, 'fx'),
				move(2300, 'fx', 'a-alias', 100),
				move(3000, 'fx', 'a-dog-own', 900),
				run(at(1), 15, 'copy', 700),
				pulse(at(1) + 1100, 'copy'),
				move(at(1) + 1700, 'fx', 'a-alias', 500),
				move(at(1) + 2300, 'fx', 'a-dog-own', 600),
				type(at(1) + 3000, 'sounds', 600),
			],
		}),
		step({
			id: 'extend',
			chapter: 'close',
			title: l('Llega otra figura', 'Another shape arrives'),
			captions: [
				say('Una figura nueva solo tiene que derivar de `Figura` y cumplir el contrato.', 'A new shape only has to derive from `Shape` and honor the contract.'),
				say('`describir` la atiende sin cambiar una sola línea.', '`describe` serves it without changing a single line.'),
			],
			cues: (at) => [
				shot(0, 'shot-call', 1600),
				exit(0, 'fx', 'hl', 'ed-4', 'file-4', 'sounds', 'dog-base', 'dog-own', 'copy', 'lost', 'sliced', 'alias', 'alias-wire'),
				enter(400, 'ed-3', 'file-3'),
				enter(600, 'call', 'r-base', 'r-own', 'c-base', 'c-own'),
				enter(1800, 'new-base', 'new-name'),
				pulse(3000, 'new-base'),
				enter(at(1), 'hl'),
				line(at(1), 1),
				pulse(at(1) + 300, 'call'),
				enter(at(1) + 900, 'real'),
				pulse(at(1) + 1500, 'new-name'),
			],
		}),
	],
};
