import { draw, enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: a class is a mold and every call to it builds a new object with its own fields.
// A method exists once, in the class, and `self` says which object it is working on.
// The same objects then show what is shared, how they are shown, compared and protected.

export const film: Film = {
	slug: 'clases-y-objetos-python',
	course: 'python',
	lesson: 'clases-y-objetos',
	title: l('Un molde, muchos objetos: clases', 'One mold, many objects: classes'),
	description: l(
		'Un corto sobre un molde y sus objetos: cada uno guarda sus atributos, `self` indica cuál está trabajando y `@property` vigila lo que entra en un atributo.',
		'A short film about a mold and its objects: each one keeps its attributes, `self` says which one is at work and `@property` guards what goes into an attribute.',
	),
	language: 'python',
	programs: [
		{
			file: l('cuenta.py', 'account.py'),
			source: l(
				`class Cuenta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("el monto debe ser positivo")
        self.saldo += monto

ana = Cuenta("Ana", 100)
luis = Cuenta("Luis")

ana.depositar(50)
print(ana.titular, ana.saldo)
print(luis.titular, luis.saldo)`,
				`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("the amount must be positive")
        self.balance += amount

anna = Account("Anna", 100)
luke = Account("Luke")

anna.deposit(50)
print(anna.owner, anna.balance)
print(luke.owner, luke.balance)`,
			),
		},
		{
			file: l('usuarios.py', 'users.py'),
			source: l(
				`class Usuario:
    total = 0

    def __init__(self, nombre):
        self.nombre = nombre
        self.roles = []
        Usuario.total += 1

a = Usuario("a")
b = Usuario("b")
a.roles.append("admin")

print(Usuario.total)
print(a.roles, b.roles)`,
				`class User:
    total = 0

    def __init__(self, name):
        self.name = name
        self.roles = []
        User.total += 1

a = User("a")
b = User("b")
a.roles.append("admin")

print(User.total)
print(a.roles, b.roles)`,
			),
		},
		{
			file: l('punto.py', 'point.py'),
			source: l(
				`class Punto:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __repr__(self):
        return f"Punto(x={self.x}, y={self.y})"

    def __eq__(self, otro):
        if not isinstance(otro, Punto):
            return NotImplemented
        return (self.x, self.y) == (otro.x, otro.y)

p = Punto(1, 2)
print(p)
print(repr(p))
print([p])
print(p == Punto(1, 2), p is Punto(1, 2))`,
				`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __repr__(self):
        return f"Point(x={self.x}, y={self.y})"

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

p = Point(1, 2)
print(p)
print(repr(p))
print([p])
print(p == Point(1, 2), p is Point(1, 2))`,
			),
		},
		{
			file: l('producto.py', 'product.py'),
			source: l(
				`class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

    @property
    def precio(self):
        return self._precio

    @precio.setter
    def precio(self, valor):
        if valor < 0:
            raise ValueError("precio negativo")
        self._precio = valor

    @property
    def precio_con_iva(self):
        return round(self._precio * 1.21, 2)

libro = Producto("Libro", 100)
libro.precio = 200
print(libro.precio, libro.precio_con_iva)`,
				`class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("negative price")
        self._price = value

    @property
    def price_with_tax(self):
        return round(self._price * 1.21, 2)

book = Product("Book", 100)
book.price = 200
print(book.price, book.price_with_tax)`,
			),
		},
		{
			file: l('producto.py', 'product.py'),
			source: l(
				`try:
    libro.precio = -1
except ValueError as error:
    print(error)`,
				`try:
    book.price = -1
except ValueError as error:
    print(error)`,
			),
		},
	],
	console: [
		{ id: 'o-ana', row: 0, text: l('Ana 150', 'Anna 150') },
		{ id: 'o-luis', row: 1, text: l('Luis 0', 'Luke 0') },
		{ id: 'o-total', row: 0, text: '2' },
		{ id: 'o-roles', row: 1, text: "['admin'] []" },
		{ id: 'o-str', row: 0, text: '(1, 2)' },
		{ id: 'o-repr', row: 1, text: l('Punto(x=1, y=2)', 'Point(x=1, y=2)') },
		{ id: 'o-list', row: 2, text: l('[Punto(x=1, y=2)]', '[Point(x=1, y=2)]') },
		{ id: 'o-eq', row: 3, text: 'True False' },
		{ id: 'o-price', row: 0, text: '200 242.0' },
		{ id: 'o-neg', row: 1, text: l('precio negativo', 'negative price') },
	],
	scene: [
		// The mold
		{ kind: 'box', id: 'mold', x: 640, y: 178, w: 82, d: 40, h: 28, tone: 'violet', values: [l('Cuenta', 'Account'), l('Usuario', 'User'), l('Punto', 'Point'), l('Producto', 'Product')], label: l('clase: el molde', 'class: the mold') },

		// Two objects, each with its own fields
		{ kind: 'shape', id: 'obj-l', x: 520, y: 412, d: 'M-98 -130 H98 V134 H-98 Z', tone: 'flow', dashed: true },
		{ kind: 'shape', id: 'obj-r', x: 760, y: 412, d: 'M-98 -130 H98 V134 H-98 Z', tone: 'flow', dashed: true },
		{ kind: 'text', id: 'name-ana', x: 520, y: 568, text: l('ana', 'anna'), look: 'mono', tone: 'flow' },
		{ kind: 'text', id: 'name-luis', x: 760, y: 568, text: l('luis', 'luke'), look: 'mono', tone: 'flow' },
		{ kind: 'box', id: 'owner-l', x: 520, y: 348, w: 62, d: 30, tone: 'flow', name: l('titular', 'owner'), values: [l('"Ana"', '"Anna"')] },
		{ kind: 'box', id: 'bal-l', x: 520, y: 462, w: 62, d: 30, tone: 'flow', name: l('saldo', 'balance'), values: ['100', '150'] },
		{ kind: 'box', id: 'owner-r', x: 760, y: 348, w: 62, d: 30, tone: 'flow', name: l('titular', 'owner'), values: [l('"Luis"', '"Luke"')] },
		{ kind: 'box', id: 'bal-r', x: 760, y: 462, w: 62, d: 30, tone: 'flow', name: l('saldo', 'balance'), values: ['0'] },
		{ kind: 'chip', id: 'call', x: 640, y: 236, travels: true, mono: true, lines: [l('depositar(50)', 'deposit(50)')], tone: 'violet' },
		{ kind: 'chip', id: 'self', x: 640, y: 398, lines: [l('self = ana', 'self = anna')], mono: true, tone: 'magenta' },

		// Class attribute and instance attributes
		{ kind: 'box', id: 'total', x: 802, y: 196, w: 46, d: 26, tone: 'magenta', name: 'total', values: ['0', '1', '2'] },
		{ kind: 'text', id: 'name-a', x: 520, y: 568, text: 'a', look: 'mono', tone: 'flow' },
		{ kind: 'text', id: 'name-b', x: 760, y: 568, text: 'b', look: 'mono', tone: 'flow' },
		{ kind: 'box', id: 'nom-a', x: 520, y: 348, w: 62, d: 30, tone: 'flow', name: l('nombre', 'name'), values: ['"a"'] },
		{ kind: 'box', id: 'nom-b', x: 760, y: 348, w: 62, d: 30, tone: 'flow', name: l('nombre', 'name'), values: ['"b"'] },
		{ kind: 'box', id: 'rol-a', x: 520, y: 462, w: 72, d: 32, tone: 'flow', name: 'roles', values: ['[]', "['admin']"] },
		{ kind: 'box', id: 'rol-b', x: 760, y: 462, w: 72, d: 32, tone: 'flow', name: 'roles', values: ['[]'] },

		// Points
		{ kind: 'text', id: 'name-p', x: 520, y: 568, text: 'p', look: 'mono', tone: 'flow' },
		{ kind: 'text', id: 'name-q', x: 760, y: 568, text: l('Punto(1, 2)', 'Point(1, 2)'), look: 'mono', tone: 'violet' },
		{ kind: 'box', id: 'px', x: 520, y: 348, w: 50, d: 28, tone: 'flow', name: 'x', values: ['1'] },
		{ kind: 'box', id: 'py', x: 520, y: 462, w: 50, d: 28, tone: 'flow', name: 'y', values: ['2'] },
		{ kind: 'box', id: 'qx', x: 760, y: 348, w: 50, d: 28, tone: 'violet', name: 'x', values: ['1'] },
		{ kind: 'box', id: 'qy', x: 760, y: 462, w: 50, d: 28, tone: 'violet', name: 'y', values: ['2'] },
		{ kind: 'chip', id: 'eq', x: 640, y: 366, lines: ['== : True', l('mismos valores', 'same values')], tone: 'flow' },
		{ kind: 'chip', id: 'is', x: 640, y: 450, lines: ['is : False', l('dos objetos', 'two objects')], tone: 'magenta' },

		// The guarded attribute
		{ kind: 'box', id: 'pname', x: 500, y: 400, w: 68, d: 32, tone: 'flow', name: l('nombre', 'name'), values: [l('"Libro"', '"Book"')] },
		{ kind: 'gate', id: 'guard', x: 682, y: 434, tone: 'violet', height: 80 },
		{ kind: 'text', id: 'guard-t', x: 682, y: 456, text: l('setter: < 0 ?', 'setter: < 0 ?'), look: 'mono', tone: 'violet' },
		{ kind: 'box', id: 'price', x: 790, y: 400, w: 54, d: 30, tone: 'flow', name: l('_precio', '_price'), values: ['100', '200'] },
		{ kind: 'chip', id: 'v200', x: 640, y: 300, travels: true, mono: true, lines: ['200'], tone: 'flow' },
		{ kind: 'chip', id: 'vneg', x: 640, y: 300, travels: true, mono: true, lines: ['-1'], tone: 'magenta' },
		{ kind: 'chip', id: 'no', x: 650, y: 528, lines: [l('rechazado: _precio sigue en 200', 'rejected: _price stays at 200')], tone: 'magenta' },
		{ kind: 'box', id: 'vat', x: 790, y: 566, w: 62, d: 30, tone: 'violet', values: ['242.0'], label: l('precio_con_iva (solo lectura)', 'price_with_tax (read only)') },
	],
	anchors: [
		{ id: 'e-owner-l', x: 444, y: 348 },
		{ id: 'e-bal-l', x: 444, y: 462 },
		{ id: 'e-owner-r', x: 684, y: 348 },
		{ id: 'at-mold', x: 640, y: 250 },
		{ id: 'at-ana', x: 520, y: 252 },
		{ id: 'entry', x: 600, y: 405 },
		{ id: 'inside', x: 790, y: 404 },
		{ id: 'stopped', x: 630, y: 385 },
	],
	shots: [
		{ id: 'shot-mold', x: 640, y: 372, zoom: 1.26 },
		{ id: 'shot-shared', x: 646, y: 370, zoom: 1.26 },
		{ id: 'shot-prop', x: 650, y: 392, zoom: 1.3 },
	],
	start: 'mold',
	answers: [
		{ question: '¿Qué diferencia hay entre clase y objeto?', es: 'cada objeto tiene sus propios atributos', en: 'each object has its own attributes' },
		{ question: '¿Qué es self?', es: '`self` es el objeto', en: '`self` is the object' },
		{ question: '¿Qué comparte un atributo de clase?', es: 'lo comparten todas las instancias', en: 'shared by all instances' },
		{ question: '¿Para qué sirven __str__ y __repr__?', es: 'para personas', en: 'for people' },
		{ question: '¿En qué se diferencian == e is?', es: '`is` pregunta si es el mismo objeto', en: '`is` asks whether it is the same object' },
		{ question: '¿Qué hace una propiedad con setter?', es: 'valida cada asignación', en: 'validates every assignment' },
	],
	chapters: [
		{ id: 'mold', label: l('Molde y objeto', 'Mold and object') },
		{ id: 'self', label: l('self', 'self') },
		{ id: 'shared', label: l('Compartido', 'Shared') },
		{ id: 'show', label: l('Mostrar', 'Showing') },
		{ id: 'equal', label: l('Comparar', 'Comparing') },
		{ id: 'property', label: l('property', 'property') },
	],
	steps: [
		step({
			id: 'build',
			chapter: 'mold',
			title: l('Del molde al objeto', 'From mold to object'),
			captions: [
				say('Una clase es un molde; al llamarlo se crea un objeto con ese molde.', 'A class is a mold; calling it creates an object shaped by it.'),
				say('`__init__` prepara los atributos de `ana`: su titular y un saldo de 100.', '`__init__` prepares the attributes of `anna`: the owner and a balance of 100.'),
				say('`luis` no indica saldo: toma 0. Cada objeto tiene sus propios atributos.', '`luke` gives no balance: it takes 0. Each object has its own attributes.'),
			],
			cues: (at) => [
				shot(0, 'shot-mold', 1400),
				enter(300, 'mold', 'mold-v0'),
				enter(700, 'hl', 'fx'),
				line(700, 1),
				line(at(1), 11),
				pulse(at(1), 'mold'),
				enter(at(1) + 400, 'obj-l', 'name-ana'),
				move(at(1) + 500, 'fx', 'e-owner-l', 700),
				line(at(1) + 1400, 3),
				enter(at(1) + 1600, 'owner-l', 'owner-l-v0'),
				line(at(1) + 2700, 4),
				move(at(1) + 2700, 'fx', 'e-bal-l', 500),
				enter(at(1) + 2900, 'bal-l', 'bal-l-v0'),
				line(at(2), 12),
				pulse(at(2), 'mold'),
				enter(at(2) + 500, 'obj-r', 'name-luis'),
				move(at(2) + 600, 'fx', 'e-owner-r', 700),
				enter(at(2) + 1400, 'owner-r', 'owner-r-v0'),
				enter(at(2) + 2000, 'bal-r', 'bal-r-v0'),
				pulse(at(2) + 3200, 'bal-r'),
			],
		}),
		step({
			id: 'self',
			chapter: 'self',
			title: l('¿Sobre quién trabaja?', 'Which one is it?'),
			captions: [
				say('El método `depositar` se escribe una vez, en la clase.', 'The `deposit` method is written once, in the class.'),
				say('En `ana.depositar(50)`, `self` es el objeto `ana`: Python lo pasa solo.', 'In `anna.deposit(50)`, `self` is the object `anna`: Python passes it itself.'),
				say('El saldo de `ana` sube a 150; el de `luis` sigue en 0.', 'The balance of `anna` rises to 150; the one of `luke` stays at 0.'),
			],
			cues: (at) => [
				line(100, 6),
				move(200, 'fx', 'a-mold', 700),
				pulse(900, 'mold'),
				line(at(1), 14),
				enter(at(1) + 200, 'call'),
				move(at(1) + 600, 'call', 'at-ana', 1200),
				move(at(1) + 600, 'fx', 'e-owner-l', 1200),
				enter(at(1) + 2000, 'self'),
				line(at(1) + 3200, 7),
				line(at(2) - 300, 9),
				move(at(2) - 200, 'fx', 'e-bal-l', 500),
				swap(at(2) + 300, 'bal-l-v0', 'bal-l-v1'),
				pulse(at(2) + 800, 'bal-l'),
				exit(at(2) + 1100, 'call'),
				line(at(2) + 1500, 15),
				type(at(2) + 1800, 'o-ana', 400),
				line(at(2) + 2500, 16),
				type(at(2) + 2800, 'o-luis', 400),
			],
		}),
		step({
			id: 'shared',
			chapter: 'shared',
			title: l('Lo que es de todos', 'What belongs to all'),
			captions: [
				say('`total` vive en la clase: lo comparten todas las instancias.', '`total` lives in the class: it is shared by all instances.'),
				say('Cada `__init__` suma 1 a `total` y crea para su objeto una lista nueva.', 'Each `__init__` adds 1 to `total` and builds a new list for its object.'),
				say('Agregar un rol a `a` no cambia a `b`: sus listas son distintas.', 'Adding a role to `a` does not change `b`: their lists are different.'),
			],
			cues: (at) => [
				shot(0, 'shot-shared', 1400),
				exit(0, 'self', 'owner-l', 'owner-l-v0', 'bal-l', 'bal-l-v1', 'owner-r', 'owner-r-v0', 'bal-r', 'bal-r-v0', 'name-ana', 'name-luis', 'obj-l', 'obj-r', 'mold-v0', 'o-ana', 'o-luis', 'ed', 'file', 'fx'),
				enter(400, 'ed-2', 'file-2', 'mold-v1'),
				line(800, 2),
				enter(1000, 'total', 'total-v0'),
				line(at(1), 9),
				enter(at(1) + 200, 'obj-l', 'name-a', 'nom-a', 'nom-a-v0', 'rol-a', 'rol-a-v0'),
				swap(at(1) + 1100, 'total-v0', 'total-v1'),
				line(at(1) + 2200, 10),
				enter(at(1) + 2400, 'obj-r', 'name-b', 'nom-b', 'nom-b-v0', 'rol-b', 'rol-b-v0'),
				swap(at(1) + 3300, 'total-v1', 'total-v2'),
				line(at(2), 11),
				swap(at(2) + 500, 'rol-a-v0', 'rol-a-v1'),
				pulse(at(2) + 1000, 'rol-a'),
				line(at(2) + 2000, 13),
				type(at(2) + 2300, 'o-total', 300),
				line(at(2) + 2900, 14),
				type(at(2) + 3200, 'o-roles', 500),
			],
		}),
		step({
			id: 'show',
			chapter: 'show',
			title: l('Dos textos', 'Two texts'),
			captions: [
				say('`__str__` da el texto para personas: `print(p)` muestra `(1, 2)`.', '`__str__` gives the text for people: `print(p)` shows `(1, 2)`.'),
				say('`__repr__` es el texto para quien programa; las listas usan ese.', '`__repr__` is the text for programmers; lists use that one.'),
			],
			cues: (at) => [
				exit(0, 'total', 'total-v2', 'nom-a', 'nom-a-v0', 'rol-a', 'rol-a-v1', 'nom-b', 'nom-b-v0', 'rol-b', 'rol-b-v0', 'name-a', 'name-b', 'obj-r', 'mold-v1', 'o-total', 'o-roles', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3', 'mold-v2', 'name-p'),
				line(700, 17),
				enter(900, 'px', 'px-v0', 'py', 'py-v0'),
				line(2000, 18),
				pulse(2200, 'px', 'py'),
				type(2700, 'o-str', 400),
				line(at(1), 19),
				pulse(at(1) + 200, 'mold'),
				type(at(1) + 700, 'o-repr', 500),
				line(at(1) + 2000, 20),
				pulse(at(1) + 2200, 'px', 'py'),
				type(at(1) + 2600, 'o-list', 500),
			],
		}),
		step({
			id: 'equal',
			chapter: 'equal',
			title: l('Iguales, pero dos', 'Equal, yet two'),
			captions: [
				say('Con `__eq__`, `==` compara los valores: coinciden, así que es `True`.', 'With `__eq__`, `==` compares the values: they match, so it is `True`.'),
				say('`is` pregunta si es el mismo objeto, y son dos distintos: `False`.', '`is` asks whether it is the same object, and they are two: `False`.'),
			],
			cues: (at) => [
				line(100, 21),
				enter(400, 'obj-r', 'name-q'),
				enter(800, 'qx', 'qx-v0', 'qy', 'qy-v0'),
				line(2000, 15),
				pulse(2200, 'px', 'qx'),
				pulse(3000, 'py', 'qy'),
				enter(3700, 'eq'),
				enter(at(1), 'is'),
				pulse(at(1) + 600, 'obj-l'),
				pulse(at(1) + 1400, 'obj-r'),
				line(at(1) + 2200, 21),
				type(at(1) + 2500, 'o-eq', 500),
			],
		}),
		step({
			id: 'guard',
			chapter: 'property',
			title: l('Un atributo vigilado', 'A guarded attribute'),
			captions: [
				say('Con `@property`, asignar `precio` pasa por un método que valida.', 'With `@property`, assigning `price` goes through a method that validates.'),
				say('200 no es negativo: el setter lo guarda en `_precio`, de uso interno.', '200 is not negative: the setter stores it in `_price`, for internal use.'),
				say('`precio_con_iva` se calcula al leerlo y no tiene setter: solo lectura.', '`price_with_tax` is computed when read and has no setter: read only.'),
			],
			cues: (at) => [
				shot(0, 'shot-prop', 1400),
				exit(0, 'eq', 'is', 'px', 'px-v0', 'py', 'py-v0', 'qx', 'qx-v0', 'qy', 'qy-v0', 'name-p', 'name-q', 'obj-l', 'obj-r', 'mold-v2', 'o-str', 'o-repr', 'o-list', 'o-eq', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4', 'mold-v3', 'pname', 'pname-v0', 'price', 'price-v0', 'guard', 'guard-t'),
				line(900, 10),
				pulse(1600, 'guard'),
				line(at(1), 21),
				enter(at(1) + 200, 'v200'),
				move(at(1) + 500, 'v200', 'entry', 700),
				line(at(1) + 1200, 12),
				pulse(at(1) + 1300, 'guard'),
				move(at(1) + 2000, 'v200', 'inside', 800),
				line(at(1) + 2100, 14),
				exit(at(1) + 2900, 'v200'),
				swap(at(1) + 3000, 'price-v0', 'price-v1'),
				line(at(2), 18),
				enter(at(2) + 500, 'vat'),
				enter(at(2) + 1000, 'vat-v0'),
				line(at(2) + 2000, 22),
				type(at(2) + 2300, 'o-price', 500),
			],
		}),
		step({
			id: 'reject',
			chapter: 'property',
			title: l('Lo que no entra', 'What gets rejected'),
			captions: [
				say('El setter valida cada asignación: con -1 lanza `ValueError`.', 'The setter validates every assignment: with -1 it raises `ValueError`.'),
				say('El precio no cambia, y el `except` muestra el mensaje del error.', 'The price does not change, and the `except` prints the error message.'),
			],
			cues: (at) => [
				exit(0, 'o-price'),
				swap(100, 'ed-4', 'ed-5'),
				swap(100, 'file-4', 'file-5'),
				line(500, 2),
				enter(900, 'vneg'),
				move(1400, 'vneg', 'stopped', 900),
				pulse(2400, 'guard'),
				pulse(3200, 'vneg'),
				enter(at(1), 'no'),
				exit(at(1), 'vneg'),
				line(at(1) + 400, 3),
				line(at(1) + 1400, 4),
				type(at(1) + 1700, 'o-neg', 500),
				pulse(at(1) + 2500, 'price'),
				wide(at(1) + 2900, 2000),
			],
		}),
	],
};
