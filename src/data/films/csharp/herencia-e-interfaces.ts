import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: one call, `animal.Sonido()`, lands on whatever object is behind a base type
// variable. An `override` is a cover stacked on the inherited method: it catches the call.
// Then the same idea without a family tree: a contract two unrelated types sign.

/** Shows one of the three programs: 1 the animals, 2 the flyers' calls, 3 the contracts. */
const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

/** The variable `animal` goes over one object and the call travels down to it. */
const visit = (at: number, slot: number): Cues[] => [
	line(at, 3),
	move(at, 'ref', `a-s${slot}`, 700),
	line(at + 900, 5),
	draw(at + 900, `call-${slot}`, 500),
	move(at + 900, 'fx', `a-hit${slot}`, 600),
];

export const film: Film = {
	slug: 'herencia-e-interfaces-csharp',
	course: 'csharp',
	lesson: 'herencia-e-interfaces',
	title: l('Una llamada, varias respuestas', 'One call, several answers'),
	description: l(
		'Un corto que sigue a `animal.Sonido()` por tres objetos: lo que se hereda, lo que `override` reemplaza y los contratos que dos tipos sin parentesco firman.',
		'A short film following `animal.Sound()` across three objects: what is inherited, what `override` replaces and the contracts two unrelated types sign.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'Program.cs',
			source: l(
				`Animal[] animales = [new Perro(), new Gato(), new Animal()];

foreach (Animal animal in animales)
{
    Console.WriteLine(animal.Sonido());
}

class Animal
{
    public virtual string Sonido() => "...";
}

class Perro : Animal
{
    public override string Sonido() => "Guau";
}

class Gato : Animal
{
    public override string Sonido() => "Miau";
}`,
				`Animal[] animals = [new Dog(), new Cat(), new Animal()];

foreach (Animal animal in animals)
{
    Console.WriteLine(animal.Sound());
}

class Animal
{
    public virtual string Sound() => "...";
}

class Dog : Animal
{
    public override string Sound() => "Woof";
}

class Cat : Animal
{
    public override string Sound() => "Meow";
}`,
			),
		},
		{
			file: 'Program.cs',
			source: l(
				`IVolador[] voladores = [new Pato(), new Avion()];

foreach (IVolador v in voladores)
{
    v.Volar();
}

new Pato().Nadar();`,
				`IFlyer[] flyers = [new Duck(), new Plane()];

foreach (IFlyer f in flyers)
{
    f.Fly();
}

new Duck().Swim();`,
			),
		},
		{
			file: l('Pato.cs', 'Duck.cs'),
			source: l(
				`interface IVolador
{
    void Volar();
}

interface INadador
{
    void Nadar();
}

class Pato : IVolador, INadador
{
    public void Volar() => Console.WriteLine("El pato aletea");
    public void Nadar() => Console.WriteLine("El pato nada");
}`,
				`interface IFlyer
{
    void Fly();
}

interface ISwimmer
{
    void Swim();
}

class Duck : IFlyer, ISwimmer
{
    public void Fly() => Console.WriteLine("The duck flaps");
    public void Swim() => Console.WriteLine("The duck swims");
}`,
			),
		},
	],
	console: [
		{ id: 'out-dog', row: 0, text: l('Guau', 'Woof') },
		{ id: 'out-cat', row: 1, text: l('Miau', 'Meow') },
		{ id: 'out-base', row: 2, text: '...' },
		{ id: 'fly-duck', row: 0, text: l('El pato aletea', 'The duck flaps') },
		{ id: 'fly-plane', row: 1, text: l('El avión despega', 'The plane takes off') },
		{ id: 'swim', row: 2, text: l('El pato nada', 'The duck swims') },
	],
	scene: [
		// The array of animals
		{ kind: 'track', id: 'call-0', points: [[480, 214], [480, 270]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'call-1', points: [[640, 214], [640, 270]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'call-2', points: [[800, 214], [800, 368]], look: 'wire', arrow: true },
		{ kind: 'shape', id: 'array', x: 0, y: 0, d: 'M400 290 V486 H880 V290', tone: 'steel' },
		{ kind: 'box', id: 'base-0', x: 480, y: 402, w: 56, d: 28, h: 22, top: '"..."', label: l('Perro', 'Dog') },
		{ kind: 'box', id: 'base-1', x: 640, y: 402, w: 56, d: 28, h: 22, top: '"..."', label: l('Gato', 'Cat') },
		{ kind: 'box', id: 'base-2', x: 800, y: 402, w: 56, d: 28, h: 22, top: '"..."', label: 'Animal: virtual' },
		{ kind: 'box', id: 'over-0', x: 480, y: 314, w: 56, d: 28, h: 22, tone: 'violet', top: l('"Guau"', '"Woof"'), front: 'override' },
		{ kind: 'box', id: 'over-1', x: 640, y: 314, w: 56, d: 28, h: 22, tone: 'violet', top: l('"Miau"', '"Meow"'), front: 'override' },
		{ kind: 'box', id: 'ref', x: 640, y: 174, w: 50, d: 24, tone: 'flow', top: 'animal', travels: true },
		{ kind: 'chip', id: 'type', x: 640, y: 116, lines: [l('Animal[] animales', 'Animal[] animals')], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'poly', x: 640, y: 510, lines: [l('el objeto real decide el método', 'the real object picks the method')], tone: 'violet' },

		// The contracts
		{ kind: 'track', id: 'w-pf', points: [[560, 620], [700, 556]], look: 'wire', tone: 'violet' },
		{ kind: 'track', id: 'w-ps', points: [[560, 620], [470, 556]], look: 'wire', tone: 'violet' },
		{ kind: 'track', id: 'w-af', points: [[820, 620], [700, 556]], look: 'wire', tone: 'violet' },
		{ kind: 'box', id: 'flyer', x: 700, y: 540, w: 58, d: 26, h: 12, tone: 'violet', top: l('IVolador', 'IFlyer') },
		{ kind: 'box', id: 'swimmer', x: 470, y: 540, w: 58, d: 26, h: 12, tone: 'violet', top: l('INadador', 'ISwimmer') },
		{ kind: 'box', id: 'duck', x: 560, y: 644, w: 50, d: 24, h: 18, top: l('Pato', 'Duck') },
		{ kind: 'box', id: 'plane', x: 820, y: 644, w: 50, d: 24, h: 18, top: l('Avion', 'Plane') },
	],
	anchors: [
		{ id: 'a-s0', x: 480, y: 174 },
		{ id: 'a-s1', x: 640, y: 174 },
		{ id: 'a-s2', x: 800, y: 174 },
		{ id: 'a-hit0', x: 480, y: 281 },
		{ id: 'a-hit1', x: 640, y: 281 },
		{ id: 'a-hit2', x: 800, y: 373 },
	],
	shots: [
		{ id: 'shot-animals', x: 640, y: 312, zoom: 1.28 },
		{ id: 'shot-contracts', x: 642, y: 570, zoom: 1.34 },
	],
	start: 'ref',
	answers: [
		{ question: '¿Qué recibe una clase derivada?', es: 'recibe sus miembros', en: 'gets its members' },
		{ question: '¿Puede una variable base apuntar a un derivado?', es: 'un derivado también es un', en: 'a derived object is also an' },
		{ question: '¿Qué hace override?', es: 'lo reemplaza', en: 'replaces it' },
		{ question: '¿Qué se ejecuta sin override?', es: 'responde la base', en: 'the base answers' },
		{ question: '¿Qué define una interfaz?', es: 'dice qué puede hacer un tipo', en: 'says what a type can do' },
		{ question: '¿Sirve para tipos sin parentesco?', es: 'no comparten origen', en: 'share no origin' },
	],
	chapters: [
		{ id: 'inherit', label: l('Heredar', 'Inherit') },
		{ id: 'array', label: l('Tipo base', 'Base type') },
		{ id: 'override', label: l('override', 'override') },
		{ id: 'poly', label: l('Polimorfismo', 'Polymorphism') },
		{ id: 'interface', label: l('Interfaz', 'Interface') },
		{ id: 'contract', label: l('Contratos', 'Contracts') },
	],
	steps: [
		step({
			id: 'inherit',
			chapter: 'inherit',
			title: l('Lo que ya viene', 'What comes for free'),
			captions: [
				say('`class Perro : Animal` hereda de la base: recibe sus miembros sin volver a escribirlos.', '`class Dog : Animal` inherits from the base: it gets its members without writing them again.'),
				say('`Gato` hace lo mismo. Con un `Animal` a secas, ya son tres objetos que saben `Sonido`.', '`Cat` does the same. With a plain `Animal`, that makes three objects that know `Sound`.'),
			],
			cues: (at) => [
				shot(0, 'shot-animals', 1600),
				enter(300, 'hl'),
				line(300, 13),
				enter(600, 'base-2'),
				enter(1700, 'base-0'),
				pulse(2800, 'base-2'),
				pulse(3600, 'base-0'),
				line(at(1), 18),
				enter(at(1) + 300, 'base-1'),
				pulse(at(1) + 1800, 'base-2'),
				line(at(1) + 2400, 10),
				pulse(at(1) + 3000, 'base-0', 'base-1', 'base-2'),
				pulse(at(1) + 4600, 'base-2'),
			],
		}),
		step({
			id: 'array',
			chapter: 'array',
			title: l('Todos caben como Animal', 'All fit as Animal'),
			captions: [
				say('Un arreglo de tipo `Animal` admite a los tres, porque un derivado también es un `Animal`.', 'An `Animal` array takes all three, because a derived object is also an `Animal`.'),
				say('La variable `animal` es del tipo base y en cada vuelta apunta a un objeto distinto.', 'The variable `animal` has the base type and each turn points to a different object.'),
			],
			cues: (at) => [
				line(0, 1),
				enter(600, 'type', 'array'),
				pulse(1800, 'base-0'),
				pulse(2500, 'base-1'),
				pulse(3200, 'base-2'),
				pulse(4400, 'type'),
				line(at(1), 3),
				enter(at(1) + 300, 'ref'),
				enter(at(1) + 500, 'fx'),
				move(at(1) + 1200, 'ref', 'a-s0', 800),
				move(at(1) + 2600, 'ref', 'a-s1', 800),
				move(at(1) + 4000, 'ref', 'a-s2', 800),
			],
		}),
		step({
			id: 'override',
			chapter: 'override',
			title: l('Una capa que reemplaza', 'A layer that replaces'),
			captions: [
				say('`virtual` permite redefinir `Sonido`, y `override` en la derivada lo reemplaza.', '`virtual` allows redefining `Sound`, and `override` in the derived class replaces it.'),
				say('Al llamar, la capa del objeto real atrapa la llamada: el perro responde "Guau".', 'On the call, the layer of the real object catches it: the dog answers "Woof".'),
			],
			cues: (at) => [
				line(100, 10),
				pulse(400, 'base-2'),
				line(1600, 15),
				move(1600, 'ref', 'a-s0', 700),
				enter(2100, 'over-0'),
				line(3300, 20),
				enter(3600, 'over-1'),
				visit(at(1), 0),
				pulse(at(1) + 1600, 'over-0'),
				type(at(1) + 2500, 'out-dog', 500),
				pulse(at(1) + 3800, 'over-0'),
			],
		}),
		step({
			id: 'dispatch',
			chapter: 'override',
			title: l('La misma línea, otra respuesta', 'Same line, another answer'),
			captions: [
				say('La misma línea, `animal.Sonido()`, llega ahora a un `Gato` y ejecuta su versión: "Miau".', 'The same line, `animal.Sound()`, now reaches a `Cat` and runs its version: "Meow".'),
				say('El `Animal` a secas no tiene ninguna capa encima, así que responde la base: "...".', 'The plain `Animal` has no layer on top, so the base answers: "...".'),
			],
			cues: (at) => [
				exit(0, 'call-0'),
				visit(300, 1),
				pulse(2000, 'over-1'),
				type(2900, 'out-cat', 500),
				pulse(4400, 'over-1'),
				exit(at(1) - 100, 'call-1'),
				visit(at(1), 2),
				pulse(at(1) + 1600, 'base-2'),
				type(at(1) + 2500, 'out-base', 500),
				pulse(at(1) + 3900, 'base-2'),
			],
		}),
		step({
			id: 'polymorphism',
			chapter: 'poly',
			title: l('El objeto decide', 'The object decides'),
			captions: [
				say('El código que recorre el arreglo no necesita saber qué animal es cada uno.', 'The code that walks the array does not need to know which animal each one is.'),
				say('Eso es polimorfismo: una sola llamada, y el objeto real decide qué método corre.', 'That is polymorphism: one call, and the real object decides which method runs.'),
			],
			cues: (at) => [
				exit(0, 'call-2'),
				line(0, 3),
				move(200, 'ref', 'a-s0', 800),
				move(200, 'fx', 'a-hit0', 800),
				move(1600, 'ref', 'a-s1', 800),
				move(1600, 'fx', 'a-hit1', 800),
				move(3000, 'ref', 'a-s2', 800),
				move(3000, 'fx', 'a-hit2', 800),
				line(at(1), 5),
				enter(at(1) + 300, 'poly'),
				pulse(at(1) + 1000, 'over-0'),
				pulse(at(1) + 2000, 'over-1'),
				pulse(at(1) + 3000, 'base-2'),
				pulse(at(1) + 4400, 'poly'),
			],
		}),
		step({
			id: 'contract',
			chapter: 'interface',
			title: l('Un contrato', 'A contract'),
			captions: [
				say('Una interfaz es un contrato: dice qué puede hacer un tipo, no cómo lo hace.', 'An interface is a contract: it says what a type can do, not how it does it.'),
				say('El pato firma dos, `IVolador` e `INadador`; el avión firma solamente `IVolador`.', 'The duck signs two, `IFlyer` and `ISwimmer`; the plane signs only `IFlyer`.'),
			],
			cues: (at) => [
				exit(0, 'fx', 'out-dog', 'out-cat', 'out-base'),
				exit(0, 'array', 'type', 'ref', 'poly', 'base-0', 'base-1', 'base-2', 'over-0', 'over-1'),
				program(0, 1, 3),
				shot(200, 'shot-contracts', 1800),
				line(600, 1),
				enter(900, 'flyer'),
				line(2400, 6),
				enter(2700, 'swimmer'),
				pulse(4000, 'flyer', 'swimmer'),
				line(at(1), 11),
				enter(at(1) + 200, 'duck'),
				draw(at(1) + 600, 'w-pf', 700),
				draw(at(1) + 1400, 'w-ps', 700),
				enter(at(1) + 2600, 'plane'),
				draw(at(1) + 3100, 'w-af', 700),
				pulse(at(1) + 4400, 'flyer'),
			],
		}),
		step({
			id: 'flyers',
			chapter: 'contract',
			title: l('Sin parentesco, mismo trato', 'No family, same treatment'),
			captions: [
				say('Pato y avión no comparten origen, pero ambos caben en un arreglo de `IVolador`.', 'Duck and plane share no origin, yet both fit in an array of `IFlyer`.'),
				say('`v.Volar()` ejecuta el método de cada uno: el pato aletea y después el avión despega.', '`f.Fly()` runs the method of each one: the duck flaps and then the plane takes off.'),
			],
			cues: (at) => [
				program(0, 3, 2),
				line(400, 1),
				enter(500, 'fx'),
				move(500, 'fx', 'a-flyer', 500),
				pulse(1400, 'duck'),
				pulse(2400, 'plane'),
				line(3200, 3),
				pulse(3600, 'flyer'),
				run(at(1), 5, 'duck', 600),
				type(at(1) + 800, 'fly-duck', 600),
				run(at(1) + 2600, 5, 'plane', 600),
				type(at(1) + 3400, 'fly-plane', 600),
			],
		}),
		step({
			id: 'swim',
			chapter: 'contract',
			title: l('Varias interfaces', 'Several interfaces'),
			captions: [
				say('`new Pato().Nadar()` usa el otro contrato, ese que el avión nunca firmó.', '`new Duck().Swim()` uses the other contract, the one the plane never signed.'),
				say('Heredas de una sola clase base, pero puedes implementar varias interfaces.', 'You inherit from a single base class, but you can implement several interfaces.'),
			],
			cues: (at) => [
				run(100, 8, 'swimmer', 600),
				run(1100, 8, 'duck', 600),
				type(2000, 'swim', 600),
				pulse(3500, 'plane'),
				wide(at(1)),
				exit(at(1), 'fx', 'hl'),
				enter(at(1) + 300, 'array', 'type', 'base-0', 'base-1', 'base-2', 'over-0', 'over-1'),
				pulse(at(1) + 1200, 'w-pf', 'w-ps'),
				pulse(at(1) + 2400, 'base-0', 'base-1', 'base-2'),
				pulse(at(1) + 3600, 'flyer', 'swimmer'),
			],
		}),
	],
};
