import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: an object gets a message and Python looks for who answers it: first its own
// class, then the base class. The same question then works with no inheritance at all,
// is passed on to a part (composition), and a dataclass writes the boilerplate methods.

export const film: Film = {
	slug: 'herencia-y-dataclasses-python',
	course: 'python',
	lesson: 'herencia-y-dataclasses',
	title: l('¿Quién responde? Herencia y más', 'Who answers? Inheritance and more'),
	description: l(
		'Un corto que sigue un mensaje hasta el método que lo responde: herencia, `super()`, polimorfismo, composición y los métodos que escribe `@dataclass`.',
		'A short film that follows a message to the method that answers it: inheritance, `super()`, polymorphism, composition and the methods `@dataclass` writes.',
	),
	language: 'python',
	programs: [
		{
			file: l('empleados.py', 'employees.py'),
			source: l(
				`class Empleado:
    def __init__(self, nombre, sueldo):
        self.nombre = nombre
        self.sueldo = sueldo

    def pago_mensual(self):
        return self.sueldo

    def describir(self):
        return f"{self.nombre}: \${self.pago_mensual()}"

class Gerente(Empleado):
    def __init__(self, nombre, sueldo, bono):
        super().__init__(nombre, sueldo)
        self.bono = bono

    def pago_mensual(self):
        return super().pago_mensual() + self.bono`,
				`class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def monthly_pay(self):
        return self.salary

    def describe(self):
        return f"{self.name}: \${self.monthly_pay()}"

class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def monthly_pay(self):
        return super().monthly_pay() + self.bonus`,
			),
		},
		{
			file: l('equipo.py', 'team.py'),
			source: l(
				`equipo = [Empleado("Ana", 1000), Gerente("Luis", 1500, 300)]

for persona in equipo:
    print(persona.describir())

print(isinstance(equipo[1], Empleado))`,
				`team = [Employee("Anna", 1000), Manager("Luke", 1500, 300)]

for person in team:
    print(person.describe())

print(isinstance(team[1], Employee))`,
			),
		},
		{
			file: l('sonidos.py', 'sounds.py'),
			source: l(
				`class Pato:
    def sonido(self):
        return "cuac"

class Robot:
    def sonido(self):
        return "bip"

for cosa in [Pato(), Robot()]:
    print(cosa.sonido())`,
				`class Duck:
    def sound(self):
        return "quack"

class Robot:
    def sound(self):
        return "beep"

for thing in [Duck(), Robot()]:
    print(thing.sound())`,
			),
		},
		{
			file: l('auto.py', 'car.py'),
			source: l(
				`class Motor:
    def __init__(self, potencia):
        self.potencia = potencia

    def arrancar(self):
        return f"motor de {self.potencia} CV en marcha"

class Auto:
    def __init__(self, modelo, motor):
        self.modelo = modelo
        self.motor = motor

    def arrancar(self):
        return f"{self.modelo}: {self.motor.arrancar()}"

print(Auto("Sedán", Motor(110)).arrancar())`,
				`class Engine:
    def __init__(self, power):
        self.power = power

    def start(self):
        return f"{self.power} hp engine running"

class Car:
    def __init__(self, model, engine):
        self.model = model
        self.engine = engine

    def start(self):
        return f"{self.model}: {self.engine.start()}"

print(Car("Sedan", Engine(110)).start())`,
			),
		},
		{
			file: l('libro.py', 'book.py'),
			source: l(
				`from dataclasses import dataclass, field

@dataclass
class Libro:
    titulo: str
    autor: str
    paginas: int = 0
    etiquetas: list = field(default_factory=list)

    def es_largo(self):
        return self.paginas > 300

a = Libro("Rayuela", "Cortázar", 600)
b = Libro("Rayuela", "Cortázar", 600)

print(a)
print(a == b, a is b)
print(a.es_largo())`,
				`from dataclasses import dataclass, field

@dataclass
class Book:
    title: str
    author: str
    pages: int = 0
    tags: list = field(default_factory=list)

    def is_long(self):
        return self.pages > 300

a = Book("Hopscotch", "Cortazar", 600)
b = Book("Hopscotch", "Cortazar", 600)

print(a)
print(a == b, a is b)
print(a.is_long())`,
			),
		},
	],
	console: [
		{ id: 'o-ana', row: 0, text: l('Ana: $1000', 'Anna: $1000') },
		{ id: 'o-luis', row: 1, text: l('Luis: $1800', 'Luke: $1800') },
		{ id: 'o-isa', row: 2, text: 'True' },
		{ id: 'o-cuac', row: 0, text: l('cuac', 'quack') },
		{ id: 'o-bip', row: 1, text: l('bip', 'beep') },
		{ id: 'o-car', row: 0, text: l('Sedán: motor de 110 CV en marcha', 'Sedan: 110 hp engine running') },
		{ id: 'o-repr', row: 0, text: l("Libro(titulo='Rayuela', autor='Cortázar', paginas=600, etiquetas=[])", "Book(title='Hopscotch', author='Cortazar', pages=600, tags=[])") },
		{ id: 'o-eq', row: 1, text: 'True False' },
		{ id: 'o-long', row: 2, text: 'True' },
	],
	scene: [
		// Hierarchy
		{ kind: 'track', id: 'up-ana', points: [[520, 500], [520, 236]], tone: 'flow', look: 'wire', arrow: true },
		{ kind: 'track', id: 'up-luis', points: [[760, 500], [760, 372]], tone: 'violet', look: 'wire', arrow: true },
		{ kind: 'track', id: 'extends', points: [[760, 336], [760, 208], [606, 208]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'base', x: 520, y: 200, w: 84, d: 42, h: 30, tone: 'flow', top: l('Empleado', 'Employee'), front: '1', name: l('clase base', 'base class') },
		{ kind: 'box', id: 'sub', x: 760, y: 340, w: 80, d: 40, h: 28, tone: 'violet', top: l('Gerente', 'Manager'), front: '12', name: l('subclase', 'subclass') },
		{ kind: 'chip', id: 'got', x: 596, y: 288, lines: [l('pago_mensual', 'monthly_pay'), l('describir', 'describe')], mono: true, tone: 'flow' },
		{ kind: 'box', id: 'ana', x: 520, y: 520, w: 62, d: 32, tone: 'flow', top: l('ana', 'anna'), label: l('sueldo 1000', 'salary 1000') },
		{ kind: 'box', id: 'luis', x: 760, y: 520, w: 62, d: 32, tone: 'violet', top: l('luis', 'luke'), label: l('sueldo 1500', 'salary 1500') },
		{ kind: 'chip', id: 'bonus', x: 760, y: 606, lines: [l('bono 300', 'bonus 300')], tone: 'violet' },
		{ kind: 'chip', id: 'msg', x: 520, y: 470, travels: true, mono: true, lines: [l('describir()', 'describe()')], tone: 'magenta' },
		{ kind: 'chip', id: 'sum', x: 622, y: 440, lines: ['1500 + 300 = 1800'], mono: true, tone: 'violet' },

		// Duck typing
		{ kind: 'box', id: 'duck', x: 520, y: 360, w: 72, d: 36, h: 28, tone: 'flow', top: l('Pato', 'Duck') },
		{ kind: 'box', id: 'robot', x: 760, y: 360, w: 72, d: 36, h: 28, tone: 'violet', top: 'Robot' },
		{ kind: 'chip', id: 'snd-a', x: 640, y: 210, travels: true, mono: true, lines: [l('sonido()', 'sound()')], tone: 'magenta' },
		{ kind: 'chip', id: 'snd-b', x: 640, y: 210, travels: true, mono: true, lines: [l('sonido()', 'sound()')], tone: 'magenta' },
		{ kind: 'chip', id: 'quack', x: 520, y: 460, lines: [l('"cuac"', '"quack"')], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'beep', x: 760, y: 460, lines: [l('"bip"', '"beep"')], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'no-base', x: 640, y: 546, lines: [l('sin clase base en común', 'no shared base class')], tone: 'ghost' },

		// Composition
		{ kind: 'box', id: 'car', x: 640, y: 260, w: 96, d: 48, h: 36, tone: 'flow', top: l('Auto', 'Car'), name: l('tiene un motor', 'has an engine') },
		{ kind: 'track', id: 'part', points: [[640, 346], [640, 428]], tone: 'violet' },
		{ kind: 'box', id: 'engine', x: 640, y: 470, w: 78, d: 40, h: 28, tone: 'violet', top: l('Motor', 'Engine'), label: l('potencia 110', 'power 110') },
		{ kind: 'chip', id: 'ask', x: 640, y: 160, travels: true, mono: true, lines: [l('arrancar()', 'start()')], tone: 'magenta' },
		{ kind: 'chip', id: 'reply', x: 640, y: 470, travels: true, mono: true, lines: [l('"motor de 110 CV en marcha"', '"110 hp engine running"')], tone: 'violet' },

		// Dataclass
		{ kind: 'chip', id: 'fields', x: 494, y: 342, lines: [l('titulo, autor: str', 'title, author: str'), l('paginas: int = 0', 'pages: int = 0'), l('etiquetas: list', 'tags: list')], mono: true, tone: 'flow' },
		{ kind: 'box', id: 'deco', x: 668, y: 340, w: 66, d: 34, h: 30, tone: 'violet', top: '@dataclass' },
		{ kind: 'box', id: 'g-init', x: 810, y: 232, w: 56, d: 30, tone: 'violet', top: '__init__' },
		{ kind: 'box', id: 'g-repr', x: 810, y: 340, w: 56, d: 30, tone: 'violet', top: '__repr__' },
		{ kind: 'box', id: 'g-eq', x: 810, y: 448, w: 56, d: 30, tone: 'violet', top: '__eq__' },
		{ kind: 'box', id: 'obj-a', x: 500, y: 520, w: 60, d: 30, tone: 'flow', top: 'a', label: l('600 páginas', '600 pages') },
		{ kind: 'box', id: 'obj-b', x: 660, y: 520, w: 60, d: 30, tone: 'flow', top: 'b', label: l('600 páginas', '600 pages') },
	],
	anchors: [
		{ id: 'e-base', x: 422, y: 200 },
		{ id: 'e-sub', x: 666, y: 340 },
		{ id: 'at-ana', x: 520, y: 470 },
		{ id: 'at-base', x: 520, y: 270 },
		{ id: 'at-luis', x: 760, y: 470 },
		{ id: 'at-sub', x: 768, y: 448 },
		{ id: 'on-duck', x: 520, y: 300 },
		{ id: 'on-robot', x: 760, y: 300 },
		{ id: 'on-car', x: 490, y: 262 },
		{ id: 'on-engine', x: 640, y: 414 },
		{ id: 'back-car', x: 640, y: 360 },
	],
	shots: [
		{ id: 'shot-tree', x: 646, y: 392, zoom: 1.26 },
		{ id: 'shot-duck', x: 640, y: 380, zoom: 1.45 },
		{ id: 'shot-car', x: 640, y: 350, zoom: 1.4 },
		{ id: 'shot-data', x: 650, y: 385, zoom: 1.26 },
	],
	start: 'ana',
	answers: [
		{ question: '¿Qué recibe una subclase?', es: 'recibe los métodos de la clase base', en: 'receives the methods of the base class' },
		{ question: '¿Para qué sirve super()?', es: 'reutiliza la versión de la base', en: 'reuses the version of the base' },
		{ question: '¿Qué es el polimorfismo?', es: 'mismo mensaje, cada tipo responde', en: 'same message, each type answers' },
		{ question: '¿Hace falta herencia para el polimorfismo?', es: 'basta con que el objeto tenga el método', en: 'it is enough that the object has the method' },
		{ question: '¿Qué es la composición?', es: 'un auto tiene un motor', en: 'a car has an engine' },
		{ question: '¿Qué genera @dataclass?', es: 'genera `__init__`, `__repr__` y `__eq__`', en: 'generates `__init__`, `__repr__` and `__eq__`' },
	],
	chapters: [
		{ id: 'inherit', label: l('Herencia', 'Inheritance') },
		{ id: 'super', label: l('super()', 'super()') },
		{ id: 'poly', label: l('Polimorfismo', 'Polymorphism') },
		{ id: 'duck', label: l('Sin herencia', 'No inheritance') },
		{ id: 'compose', label: l('Composición', 'Composition') },
		{ id: 'data', label: l('dataclass', 'dataclass') },
	],
	steps: [
		step({
			id: 'inherit',
			chapter: 'inherit',
			title: l('Lo que se hereda', 'What is inherited'),
			captions: [
				say('`Empleado` es la clase base: define el pago mensual y cómo describirse.', '`Employee` is the base class: it defines monthly pay and how to describe itself.'),
				say('`Gerente` es una subclase: recibe los métodos de la clase base.', '`Manager` is a subclass: it receives the methods of the base class.'),
				say('Además puede agregar datos, como el bono, o redefinir un método.', 'It can also add data, like the bonus, or redefine a method.'),
			],
			cues: (at) => [
				shot(0, 'shot-tree', 1400),
				enter(300, 'base'),
				enter(700, 'hl', 'fx'),
				line(700, 1),
				move(1200, 'fx', 'e-base', 600),
				line(2400, 6),
				line(3800, 9),
				line(at(1), 12),
				enter(at(1), 'sub'),
				draw(at(1) + 500, 'extends', 900),
				enter(at(1) + 1400, 'got'),
				move(at(1) + 1400, 'fx', 'e-sub', 900),
				line(at(2), 15),
				pulse(at(2) + 200, 'sub'),
				line(at(2) + 2000, 17),
				pulse(at(2) + 2200, 'sub'),
			],
		}),
		step({
			id: 'super',
			chapter: 'super',
			title: l('Pedir ayuda a la base', 'Asking the base for help'),
			captions: [
				say('`super().__init__` hace que la base prepare `nombre` y `sueldo`.', '`super().__init__` lets the base prepare `name` and `salary`.'),
				say('Después el gerente agrega lo suyo: el atributo `bono`, con 300.', 'Then the manager adds its own part: the `bonus` attribute, with 300.'),
			],
			cues: (at) => [
				exit(0, 'got'),
				enter(200, 'luis'),
				draw(500, 'up-luis', 600),
				line(900, 13),
				move(1000, 'fx', 'a-luis', 800),
				line(2300, 14),
				move(2500, 'fx', 'e-base', 1200),
				pulse(3700, 'base'),
				line(at(1), 15),
				move(at(1) + 100, 'fx', 'a-luis', 900),
				enter(at(1) + 1000, 'bonus'),
				pulse(at(1) + 1800, 'luis'),
			],
		}),
		step({
			id: 'ana',
			chapter: 'poly',
			title: l('El mismo mensaje: Ana', 'The same message: Anna'),
			captions: [
				say('El `for` pide a cada objeto que se describa, con la misma llamada.', 'The `for` asks each object to describe itself, with the same call.'),
				say('`ana` usa el `pago_mensual` de `Empleado`: su sueldo, 1000.', '`anna` uses the `monthly_pay` of `Employee`: her salary, 1000.'),
			],
			cues: (at) => [
				exit(0, 'bonus', 'ed', 'file'),
				enter(200, 'ed-2', 'file-2', 'ana'),
				line(400, 1),
				draw(600, 'up-ana', 700),
				line(1900, 3),
				move(2000, 'fx', 'a-ana', 600),
				line(3000, 4),
				enter(3200, 'msg'),
				pulse(3600, 'ana'),
				move(at(1), 'msg', 'at-base', 1300),
				move(at(1), 'fx', 'e-base', 1300),
				pulse(at(1) + 1300, 'base'),
				exit(at(1) + 2000, 'msg'),
				type(at(1) + 2300, 'o-ana', 500),
			],
		}),
		step({
			id: 'luis',
			chapter: 'poly',
			title: l('El mismo mensaje: Luis', 'The same message: Luke'),
			captions: [
				say('Para `luis`, `describir` llama al `pago_mensual` redefinido en `Gerente`.', 'For `luke`, `describe` calls the `monthly_pay` redefined in `Manager`.'),
				say('`super()` reutiliza la versión de la base y suma el bono: 1800.', '`super()` reuses the version of the base and adds the bonus: 1800.'),
				say('Eso es polimorfismo: mismo mensaje, cada tipo responde a su manera.', 'That is polymorphism: same message, each type answers in its own way.'),
			],
			cues: (at) => [
				line(100, 4),
				move(200, 'msg', 'at-luis', 1),
				enter(300, 'msg'),
				move(300, 'fx', 'a-luis', 800),
				move(1700, 'msg', 'at-sub', 800),
				move(1700, 'fx', 'e-sub', 800),
				pulse(2500, 'sub'),
				line(at(1), 1),
				move(at(1) + 200, 'fx', 'e-base', 900),
				pulse(at(1) + 1100, 'base'),
				enter(at(1) + 1500, 'sum'),
				exit(at(1) + 2000, 'msg'),
				type(at(1) + 2600, 'o-luis', 500),
				line(at(2), 6),
				pulse(at(2) + 500, 'ana'),
				pulse(at(2) + 1300, 'luis'),
				type(at(2) + 2400, 'o-isa', 300),
			],
		}),
		step({
			id: 'duck',
			chapter: 'duck',
			title: l('Basta con tener el método', 'Having the method is enough'),
			captions: [
				say('`Pato` y `Robot` no comparten ninguna clase base propia.', '`Duck` and `Robot` share no base class of their own.'),
				say('Aun así, el mismo `for` funciona: basta con que el objeto tenga el método.', 'Still, the same `for` works: it is enough that the object has the method.'),
			],
			cues: (at) => [
				shot(0, 'shot-duck', 1400),
				exit(0, 'base', 'sub', 'ana', 'luis', 'up-ana', 'up-luis', 'extends', 'sum', 'o-ana', 'o-luis', 'o-isa', 'ed-2', 'file-2', 'fx'),
				enter(400, 'ed-3', 'file-3', 'duck', 'robot'),
				line(700, 1),
				line(2000, 5),
				enter(2600, 'no-base'),
				line(at(1), 9),
				enter(at(1), 'snd-a'),
				move(at(1) + 300, 'snd-a', 'on-duck', 900),
				pulse(at(1) + 1200, 'duck'),
				exit(at(1) + 1600, 'snd-a'),
				enter(at(1) + 1700, 'quack'),
				type(at(1) + 1900, 'o-cuac', 300),
				enter(at(1) + 2500, 'snd-b'),
				move(at(1) + 2700, 'snd-b', 'on-robot', 900),
				pulse(at(1) + 3600, 'robot'),
				exit(at(1) + 4000, 'snd-b'),
				enter(at(1) + 4100, 'beep'),
				type(at(1) + 4300, 'o-bip', 300),
			],
		}),
		step({
			id: 'compose',
			chapter: 'compose',
			title: l('Tiene un, no es un', 'Has a, not is a'),
			captions: [
				say('Un auto tiene un motor, no es un motor: lo guarda como atributo.', 'A car has an engine, it is not an engine: it keeps it as an attribute.'),
				say('Al arrancar, el auto delega: le pasa el pedido a su motor.', 'When starting, the car delegates: it passes the request on to its engine.'),
				say('La respuesta del motor vuelve, y el auto le antepone su modelo.', 'The answer from the engine comes back, and the car puts its model in front.'),
			],
			cues: (at) => [
				shot(0, 'shot-car', 1400),
				exit(0, 'duck', 'robot', 'quack', 'beep', 'no-base', 'o-cuac', 'o-bip', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4', 'car'),
				draw(900, 'part', 800),
				enter(1500, 'engine'),
				line(2000, 11),
				pulse(2400, 'engine'),
				line(at(1), 16),
				enter(at(1), 'ask'),
				move(at(1) + 300, 'ask', 'on-car', 600),
				line(at(1) + 1400, 14),
				move(at(1) + 1600, 'ask', 'on-engine', 1100),
				pulse(at(1) + 2700, 'engine'),
				exit(at(1) + 3000, 'ask'),
				line(at(2), 6),
				enter(at(2) + 200, 'reply'),
				move(at(2) + 700, 'reply', 'back-car', 1100),
				line(at(2) + 2000, 14),
				exit(at(2) + 2600, 'reply'),
				pulse(at(2) + 2600, 'car'),
				type(at(2) + 2900, 'o-car', 600),
			],
		}),
		step({
			id: 'generate',
			chapter: 'data',
			title: l('El código que no escribes', 'The code you do not write'),
			captions: [
				say('En una dataclass cada campo se declara con una anotación.', 'In a dataclass every field is declared with an annotation.'),
				say('`@dataclass` lee los campos y genera `__init__`, `__repr__` y `__eq__`.', '`@dataclass` reads the fields and generates `__init__`, `__repr__` and `__eq__`.'),
			],
			cues: (at) => [
				shot(0, 'shot-data', 1400),
				exit(0, 'car', 'part', 'engine', 'o-car', 'ed-4', 'file-4'),
				enter(400, 'ed-5', 'file-5'),
				line(800, 4),
				enter(1100, 'fields'),
				line(2300, 8),
				pulse(2500, 'fields'),
				line(at(1), 3),
				enter(at(1), 'deco'),
				pulse(at(1) + 600, 'deco'),
				enter(at(1) + 1200, 'g-init'),
				enter(at(1) + 2000, 'g-repr'),
				enter(at(1) + 2800, 'g-eq'),
				flow(at(1) + 3400, 'deco'),
				pulse(at(1) + 4000, 'g-init', 'g-repr', 'g-eq'),
			],
		}),
		step({
			id: 'use',
			chapter: 'data',
			title: l('Crear, mostrar, comparar', 'Create, show, compare'),
			captions: [
				say('El `__init__` generado crea dos libros con los mismos datos.', 'The generated `__init__` creates two books with the same data.'),
				say('`print` usa `__repr__`; `==` compara campos, pero `is` ve dos objetos.', '`print` uses `__repr__`; `==` compares fields, but `is` sees two objects.'),
				say('Los métodos propios, como `es_largo`, se escriben como en cualquier clase.', 'Your own methods, like `is_long`, are written as in any class.'),
			],
			cues: (at) => [
				line(100, 13),
				pulse(200, 'g-init'),
				enter(600, 'obj-a'),
				line(1600, 14),
				enter(1900, 'obj-b'),
				line(at(1), 16),
				pulse(at(1) + 200, 'g-repr'),
				type(at(1) + 600, 'o-repr', 900),
				line(at(1) + 2300, 17),
				pulse(at(1) + 2500, 'g-eq', 'obj-a', 'obj-b'),
				type(at(1) + 3200, 'o-eq', 400),
				line(at(2), 10),
				pulse(at(2) + 500, 'obj-a'),
				line(at(2) + 1800, 18),
				type(at(2) + 2100, 'o-long', 300),
				wide(at(2) + 2800, 2000),
			],
		}),
	],
};
