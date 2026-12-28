import { draw, enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: two ways of checking a function. Annotations say what goes in and out, but the
// running program does not look at them (a type checker does, before running). Tests run
// the code and put what came out next to what was expected, case after case.

export const film: Film = {
	slug: 'tipado-y-pruebas-python',
	course: 'python',
	lesson: 'tipado-y-pruebas',
	title: l('Prometer y comprobar: tipos y pruebas', 'Promise and check: types and tests'),
	description: l(
		'Un corto en dos controles: las anotaciones que Python no comprueba al ejecutar, pero mypy sí lee, y las pruebas que comparan el resultado con el esperado.',
		'A short film with two checkpoints: annotations Python does not check while running, but mypy reads, and tests that compare each result with the expected one.',
	),
	language: 'python',
	programs: [
		{
			file: l('precios.py', 'prices.py'),
			source: l(
				`def precio_final(precio: float, impuesto: float = 0.21) -> float:
    return round(precio * (1 + impuesto), 2)

def saludar(nombre: str) -> None:
    print(f"Hola, {nombre}")

saludar("Ana")
print(precio_final(100))`,
				`def final_price(price: float, tax: float = 0.21) -> float:
    return round(price * (1 + tax), 2)

def greet(name: str) -> None:
    print(f"Hello, {name}")

greet("Anna")
print(final_price(100))`,
			),
		},
		{
			file: l('doble.py', 'double.py'),
			source: l(
				`def doble(numero: int) -> int:
    return numero * 2

print(doble("ja"))`,
				`def double(number: int) -> int:
    return number * 2

print(double("ha"))`,
			),
		},
		{
			file: 'terminal',
			source: l(
				`python -m pip install mypy
python -m mypy precios.py`,
				`python -m pip install mypy
python -m mypy prices.py`,
			),
		},
		{
			file: l('notas.py', 'grades.py'),
			source: l(
				`def promedio(notas: list[int]) -> float | None:
    if not notas:
        return None
    return sum(notas) / len(notas)

stock: dict[str, int] = {"pan": 4}
punto: tuple[int, int] = (2, 3)

resultado = promedio([8, 9])
if resultado is not None:
    print(f"{resultado:.1f}")
print(promedio([]), stock, punto)`,
				`def average(grades: list[int]) -> float | None:
    if not grades:
        return None
    return sum(grades) / len(grades)

stock: dict[str, int] = {"bread": 4}
point: tuple[int, int] = (2, 3)

result = average([8, 9])
if result is not None:
    print(f"{result:.1f}")
print(average([]), stock, point)`,
			),
		},
		{
			file: l('descuento.py', 'discount.py'),
			source: l(
				`import unittest

def aplicar_descuento(precio: float, porcentaje: float) -> float:
    if not 0 <= porcentaje <= 100:
        raise ValueError("porcentaje fuera de rango")
    return precio * (100 - porcentaje) / 100

class PruebasDescuento(unittest.TestCase):
    def test_descuento_normal(self):
        self.assertEqual(aplicar_descuento(200, 25), 150)

    def test_limites(self):
        self.assertEqual(aplicar_descuento(200, 0), 200)
        self.assertEqual(aplicar_descuento(200, 100), 0)

    def test_porcentaje_invalido(self):
        with self.assertRaises(ValueError):
            aplicar_descuento(200, 101)

if __name__ == "__main__":
    unittest.main()`,
				`import unittest

def apply_discount(price: float, percent: float) -> float:
    if not 0 <= percent <= 100:
        raise ValueError("percent out of range")
    return price * (100 - percent) / 100

class DiscountTests(unittest.TestCase):
    def test_normal_discount(self):
        self.assertEqual(apply_discount(200, 25), 150)

    def test_limits(self):
        self.assertEqual(apply_discount(200, 0), 200)
        self.assertEqual(apply_discount(200, 100), 0)

    def test_invalid_percent(self):
        with self.assertRaises(ValueError):
            apply_discount(200, 101)

if __name__ == "__main__":
    unittest.main()`,
			),
		},
		{
			file: l('carrito.py', 'cart.py'),
			source: l(
				`class PruebasCarrito(unittest.TestCase):
    def setUp(self):
        self.carrito = Carrito()

    def test_vacio(self):
        self.assertEqual(self.carrito.total(), 0)

    def test_suma(self):
        self.carrito.agregar(10)
        self.carrito.agregar(5)
        self.assertEqual(self.carrito.total(), 15)`,
				`class CartTests(unittest.TestCase):
    def setUp(self):
        self.cart = Cart()

    def test_empty(self):
        self.assertEqual(self.cart.total(), 0)

    def test_sum(self):
        self.cart.add(10)
        self.cart.add(5)
        self.assertEqual(self.cart.total(), 15)`,
			),
		},
	],
	console: [
		{ id: 'o-hi', row: 0, text: l('Hola, Ana', 'Hello, Anna') },
		{ id: 'o-121', row: 1, text: '121.0' },
		{ id: 'o-jaja', row: 0, text: l('jaja', 'haha') },
		{ id: 'o-85', row: 0, text: '8.5' },
		{ id: 'o-none', row: 1, text: l("None {'pan': 4} (2, 3)", "None {'bread': 4} (2, 3)") },
		{ id: 'o-dots', row: 0, text: '...' },
		{ id: 'o-ran', row: 1, text: 'Ran 3 tests in 0.000s' },
		{ id: 'o-ok', row: 2, text: 'OK' },
	],
	scene: [
		// A function with its signature
		{ kind: 'track', id: 'flowline', points: [[444, 360], [836, 360]] },
		{ kind: 'box', id: 'fn', x: 640, y: 352, w: 82, d: 42, h: 34, tone: 'violet', top: 'return', name: l('precio_final', 'final_price') },
		{ kind: 'chip', id: 'sig-in', x: 500, y: 440, lines: [l('precio: float', 'price: float')], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'sig-out', x: 780, y: 440, lines: ['-> float'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'in-100', x: 460, y: 354, travels: true, mono: true, lines: ['100'], tone: 'flow' },
		{ kind: 'chip', id: 'out-121', x: 640, y: 354, travels: true, mono: true, lines: ['121.0'], tone: 'flow' },

		// The running program does not check; mypy reads the code
		{ kind: 'box', id: 'dbl', x: 640, y: 352, w: 82, d: 42, h: 34, tone: 'violet', top: '* 2', name: l('doble', 'double') },
		{ kind: 'chip', id: 'in-ja', x: 460, y: 354, travels: true, mono: true, lines: [l('"ja"', '"ha"')], tone: 'magenta' },
		{ kind: 'chip', id: 'out-jaja', x: 640, y: 354, travels: true, mono: true, lines: [l('"jaja"', '"haha"')], tone: 'magenta' },
		{ kind: 'chip', id: 'unchecked', x: 640, y: 530, lines: [l('al ejecutar, nadie mira int', 'while running, nobody checks int')], tone: 'magenta' },
		{ kind: 'box', id: 'mypy', x: 640, y: 176, w: 62, d: 32, h: 24, tone: 'flow', top: 'mypy' },
		{ kind: 'track', id: 'reads', points: [[640, 234], [640, 272]], tone: 'flow', arrow: true, look: 'wire' },
		{ kind: 'chip', id: 'flag', x: 640, y: 530, lines: [l('"ja" no es un int: error antes de ejecutar', '"ha" is not an int: error before running')], tone: 'violet' },

		// Two possible results
		{ kind: 'box', id: 'avg', x: 640, y: 260, w: 82, d: 42, h: 34, tone: 'violet', top: 'return', name: l('promedio', 'average') },
		{ kind: 'track', id: 'to-float', points: [[640, 300], [520, 440]], tone: 'flow', arrow: true },
		{ kind: 'track', id: 'to-none', points: [[640, 300], [760, 440]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'is-float', x: 520, y: 490, w: 64, d: 32, tone: 'flow', label: 'float', values: ['8.5'] },
		{ kind: 'box', id: 'is-none', x: 760, y: 490, w: 64, d: 32, tone: 'violet', label: 'None', values: ['None'] },
		{ kind: 'chip', id: 'list-a', x: 640, y: 180, travels: true, mono: true, lines: ['[8, 9]'], tone: 'flow' },
		{ kind: 'chip', id: 'list-b', x: 640, y: 180, travels: true, mono: true, lines: ['[]'], tone: 'violet' },
		{ kind: 'chip', id: 'must', x: 640, y: 586, lines: [l('el verificador te obliga a mirar None', 'the checker makes you handle None')], tone: 'violet' },

		// Tests: obtained next to expected
		{ kind: 'box', id: 'code', x: 640, y: 240, w: 100, d: 46, h: 34, tone: 'violet', values: [l('200, 25', '200, 25'), '200, 0', '200, 100', '200, 101'], name: l('aplicar_descuento', 'apply_discount') },
		{ kind: 'box', id: 'got', x: 520, y: 410, w: 74, d: 36, tone: 'flow', name: l('obtenido', 'got'), values: ['150.0', '200.0', '0.0', 'ValueError'] },
		{ kind: 'box', id: 'want', x: 760, y: 410, w: 74, d: 36, name: l('esperado', 'expected'), values: ['150', '200', '0', 'ValueError'] },
		{ kind: 'chip', id: 'same', x: 640, y: 414, lines: ['=='], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'dot-1', x: 560, y: 520, lines: ['. normal'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'dot-2', x: 700, y: 520, lines: [l('. límites', '. limits')], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'dot-3', x: 630, y: 568, lines: [l('. inválido', '. invalid')], mono: true, tone: 'violet' },

		// setUp: a fresh cart for every test
		{ kind: 'box', id: 'setup', x: 640, y: 210, w: 70, d: 36, h: 30, tone: 'violet', top: 'setUp', front: '2' },
		{ kind: 'track', id: 's1', points: [[640, 250], [520, 370]], tone: 'violet', arrow: true },
		{ kind: 'track', id: 's2', points: [[640, 250], [760, 370]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'cart-1', x: 520, y: 420, w: 72, d: 36, h: 26, tone: 'flow', name: l('test_vacio', 'test_empty'), values: ['[]'] },
		{ kind: 'box', id: 'cart-2', x: 760, y: 420, w: 72, d: 36, h: 26, tone: 'flow', name: l('test_suma', 'test_sum'), values: ['[]', '[10]', '[10, 5]'] },
		{ kind: 'chip', id: 'total-1', x: 520, y: 510, lines: ['total() == 0'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'total-2', x: 760, y: 510, lines: ['total() == 15'], mono: true, tone: 'flow' },
		{ kind: 'chip', id: 'apart', x: 640, y: 580, lines: [l('cada prueba, su propio carrito', 'each test, its own cart')], tone: 'violet' },
	],
	anchors: [
		{ id: 'at-fn', x: 640, y: 356 },
		{ id: 'past', x: 816, y: 354 },
		{ id: 'fx-in', x: 540, y: 356 },
		{ id: 'fx-out', x: 744, y: 356 },
		{ id: 'at-avg', x: 640, y: 262 },
	],
	shots: [
		{ id: 'shot-sig', x: 640, y: 372, zoom: 1.45 },
		{ id: 'shot-check', x: 640, y: 362, zoom: 1.38 },
		{ id: 'shot-opt', x: 640, y: 380, zoom: 1.3 },
		{ id: 'shot-test', x: 640, y: 388, zoom: 1.32 },
		{ id: 'shot-setup', x: 640, y: 380, zoom: 1.3 },
	],
	start: 'fn',
	answers: [
		{ question: '¿Qué describe una anotación?', es: 'qué espera y qué devuelve', en: 'what it expects and what it returns' },
		{ question: '¿Python comprueba los tipos al ejecutar?', es: 'python no las comprueba al ejecutar', en: 'python does not check them while running' },
		{ question: '¿Quién señala el error de tipo?', es: 'antes de ejecutar', en: 'before running' },
		{ question: '¿Qué hace una prueba?', es: 'compara el resultado con el esperado', en: 'compares the result with the expected one' },
		{ question: '¿Qué casos conviene probar?', es: 'un caso normal, los límites', en: 'a normal case, the limits' },
		{ question: '¿Para qué sirve setUp?', es: 'antes de cada prueba', en: 'before every test' },
	],
	chapters: [
		{ id: 'hints', label: l('Anotaciones', 'Annotations') },
		{ id: 'checker', label: l('mypy', 'mypy') },
		{ id: 'optional', label: l('Opcionales', 'Optional') },
		{ id: 'test', label: l('unittest', 'unittest') },
		{ id: 'cases', label: l('Casos', 'Cases') },
		{ id: 'setup', label: l('setUp', 'setUp') },
	],
	steps: [
		step({
			id: 'hints',
			chapter: 'hints',
			title: l('Lo que la función promete', 'What the function promises'),
			captions: [
				say('Las anotaciones describen qué espera y qué devuelve cada función.', 'Annotations describe for each function what it expects and what it returns.'),
				say('`precio: float` anota la entrada y `-> float`, lo que sale.', '`price: float` annotates the input and `-> float`, what comes out.'),
				say('Con 100, el resultado es 121.0: el código se ejecuta como siempre.', 'With 100, the result is 121.0: the code runs as usual.'),
			],
			cues: (at) => [
				shot(0, 'shot-sig', 1400),
				draw(200, 'flowline', 900),
				enter(500, 'fn'),
				move(100, 'fx', 'fx-in', 1),
				enter(900, 'hl', 'fx'),
				line(900, 1),
				pulse(1600, 'fn'),
				enter(at(1), 'sig-in'),
				enter(at(1) + 1400, 'sig-out'),
				line(at(1) + 2400, 7),
				type(at(1) + 2700, 'o-hi', 500),
				line(at(2) - 500, 8),
				enter(at(2) - 400, 'in-100'),
				move(at(2), 'in-100', 'at-fn', 1100),
				move(at(2), 'fx', 'fx-in', 1100),
				exit(at(2) + 1100, 'in-100'),
				line(at(2) + 1200, 2),
				pulse(at(2) + 1300, 'fn'),
				enter(at(2) + 1700, 'out-121'),
				move(at(2) + 2000, 'out-121', 'past', 900),
				move(at(2) + 2000, 'fx', 'fx-out', 900),
				type(at(2) + 2800, 'o-121', 400),
			],
		}),
		step({
			id: 'runtime',
			chapter: 'checker',
			title: l('Python no las revisa', 'Python does not check'),
			captions: [
				say('`doble` anota un `int`, pero le pasamos el texto `"ja"`.', '`double` annotates an `int`, but we pass it the text `"ha"`.'),
				say('Python no las comprueba al ejecutar: repite la cadena y devuelve `"jaja"`.', 'Python does not check them while running: it repeats the string, giving `"haha"`.'),
			],
			cues: (at) => [
				shot(0, 'shot-check', 1400),
				exit(0, 'fn', 'sig-in', 'sig-out', 'out-121', 'o-121', 'o-hi', 'ed', 'file', 'fx'),
				enter(400, 'ed-2', 'file-2', 'dbl'),
				line(800, 1),
				pulse(1400, 'dbl'),
				line(at(1) - 700, 4),
				enter(at(1) - 600, 'in-ja'),
				move(at(1) - 200, 'in-ja', 'at-fn', 1100),
				exit(at(1) + 900, 'in-ja'),
				line(at(1) + 1000, 2),
				pulse(at(1) + 1100, 'dbl'),
				enter(at(1) + 1500, 'out-jaja'),
				move(at(1) + 1800, 'out-jaja', 'past', 900),
				type(at(1) + 2700, 'o-jaja', 400),
				enter(at(1) + 3200, 'unchecked'),
			],
		}),
		step({
			id: 'mypy',
			chapter: 'checker',
			title: l('Un lector antes de correr', 'A reader before running'),
			captions: [
				say('Un verificador como `mypy` se instala con `pip` y lee tu código.', 'A checker like `mypy` is installed with `pip` and reads your code.'),
				say('Señala el problema antes de ejecutar, comparando tipos con anotaciones.', 'It points out the problem before running, comparing types to annotations.'),
			],
			cues: (at) => [
				exit(0, 'unchecked', 'out-jaja', 'o-jaja', 'ed-2', 'file-2'),
				enter(300, 'ed-3', 'file-3', 'mypy'),
				line(700, 1),
				pulse(1500, 'mypy'),
				line(at(1) - 800, 2),
				draw(at(1) - 500, 'reads', 700),
				pulse(at(1) + 300, 'dbl'),
				enter(at(1) + 900, 'flag'),
				pulse(at(1) + 1800, 'mypy'),
			],
		}),
		step({
			id: 'optional',
			chapter: 'optional',
			title: l('Puede no haber valor', 'There may be no value'),
			captions: [
				say('`float | None` avisa que `promedio` puede devolver un número o nada.', '`float | None` warns that `average` may return a number or nothing.'),
				say('Con `[8, 9]` devuelve 8.5; con la lista vacía, `None`.', 'With `[8, 9]` it returns 8.5; with the empty list, `None`.'),
				say('Por eso preguntas `is not None` antes de usar el resultado.', 'That is why you ask `is not None` before using the result.'),
			],
			cues: (at) => [
				shot(0, 'shot-opt', 1400),
				exit(0, 'dbl', 'mypy', 'reads', 'flag', 'flowline', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4', 'avg'),
				line(800, 1),
				draw(1400, 'to-float', 600),
				draw(1700, 'to-none', 600),
				enter(2100, 'is-float', 'is-none'),
				line(at(1) - 200, 9),
				enter(at(1) - 100, 'list-a'),
				move(at(1) + 100, 'list-a', 'at-avg', 700),
				exit(at(1) + 900, 'list-a'),
				enter(at(1) + 1100, 'is-float-v0'),
				line(at(1) + 1800, 12),
				enter(at(1) + 1900, 'list-b'),
				move(at(1) + 2100, 'list-b', 'at-avg', 700),
				exit(at(1) + 2900, 'list-b'),
				enter(at(1) + 3100, 'is-none-v0'),
				line(at(2), 10),
				pulse(at(2) + 300, 'is-float'),
				line(at(2) + 1200, 11),
				type(at(2) + 1500, 'o-85', 300),
				line(at(2) + 2100, 12),
				type(at(2) + 2400, 'o-none', 600),
				enter(at(2) + 2600, 'must'),
			],
		}),
		step({
			id: 'first-test',
			chapter: 'test',
			title: l('Comparar lo que salió', 'Comparing what came out'),
			captions: [
				say('Una prueba ejecuta tu código y compara el resultado con el esperado.', 'A test runs your code and compares the result with the expected one.'),
				say('En `unittest`, cada caso es un método cuyo nombre empieza con `test_`.', 'In `unittest`, each case is a method whose name starts with `test_`.'),
				say('200 con 25 % da 150.0: igual a lo esperado, así que pasa.', '200 with 25 % gives 150.0: equal to what was expected, so it passes.'),
			],
			cues: (at) => [
				shot(0, 'shot-test', 1400),
				exit(0, 'avg', 'to-float', 'to-none', 'is-float', 'is-float-v0', 'is-none', 'is-none-v0', 'must', 'o-85', 'o-none', 'ed-4', 'file-4'),
				enter(400, 'ed-5', 'file-5', 'code', 'got', 'want'),
				line(800, 6),
				enter(1500, 'same'),
				line(at(1), 9),
				pulse(at(1) + 300, 'code'),
				line(at(2), 10),
				enter(at(2) + 200, 'code-v0'),
				enter(at(2) + 900, 'got-v0'),
				enter(at(2) + 1600, 'want-v0'),
				pulse(at(2) + 2400, 'same'),
				enter(at(2) + 2900, 'dot-1'),
			],
		}),
		step({
			id: 'limits',
			chapter: 'cases',
			title: l('Los bordes y lo inválido', 'Edges and invalid input'),
			captions: [
				say('Prueba un caso normal, los límites y una entrada que deba rechazarse.', 'Test a normal case, the limits and an input that must be rejected.'),
				say('Con 0 % queda 200 y con 100 % queda 0: los dos bordes cumplen.', 'With 0 % it stays 200 and with 100 % it is 0: both edges hold.'),
				say('101 % debe lanzar `ValueError`, y `assertRaises` comprueba justo eso.', '101 % must raise `ValueError`, and `assertRaises` checks exactly that.'),
			],
			cues: (at) => [
				line(100, 12),
				pulse(800, 'dot-1'),
				line(at(1) - 300, 13),
				swap(at(1) - 200, 'code-v0', 'code-v1'),
				swap(at(1) + 300, 'got-v0', 'got-v1'),
				swap(at(1) + 600, 'want-v0', 'want-v1'),
				line(at(1) + 1900, 14),
				swap(at(1) + 2000, 'code-v1', 'code-v2'),
				swap(at(1) + 2400, 'got-v1', 'got-v2'),
				swap(at(1) + 2700, 'want-v1', 'want-v2'),
				enter(at(1) + 3400, 'dot-2'),
				line(at(2), 18),
				swap(at(2) + 200, 'code-v2', 'code-v3'),
				pulse(at(2) + 800, 'code'),
				swap(at(2) + 1200, 'got-v2', 'got-v3'),
				swap(at(2) + 1600, 'want-v2', 'want-v3'),
				enter(at(2) + 2200, 'dot-3'),
				line(at(2) + 2800, 21),
				type(at(2) + 3100, 'o-dots', 300),
				type(at(2) + 3500, 'o-ran', 400),
				type(at(2) + 4000, 'o-ok', 200),
			],
		}),
		step({
			id: 'setup',
			chapter: 'setup',
			title: l('Cada prueba, desde cero', 'Every test from scratch'),
			captions: [
				say('`setUp` se ejecuta antes de cada prueba y crea un carrito nuevo.', '`setUp` runs before every test and creates a new cart.'),
				say('`test_vacio` recibe el suyo, vacío: su total es 0.', '`test_empty` gets its own, empty: its total is 0.'),
				say('`test_suma` agrega 10 y 5 a otro carrito y el total es 15.', '`test_sum` adds 10 and 5 to another cart and the total is 15.'),
			],
			cues: (at) => [
				shot(0, 'shot-setup', 1400),
				exit(0, 'code', 'code-v3', 'got', 'got-v3', 'want', 'want-v3', 'same', 'dot-1', 'dot-2', 'dot-3', 'o-dots', 'o-ran', 'o-ok', 'ed-5', 'file-5'),
				enter(400, 'ed-6', 'file-6', 'setup'),
				line(800, 2),
				pulse(1500, 'setup'),
				line(at(1) - 300, 3),
				draw(at(1) - 200, 's1', 600),
				enter(at(1) + 300, 'cart-1', 'cart-1-v0'),
				line(at(1) + 1200, 6),
				enter(at(1) + 1700, 'total-1'),
				line(at(2) - 300, 3),
				draw(at(2) - 200, 's2', 600),
				enter(at(2) + 300, 'cart-2', 'cart-2-v0'),
				line(at(2) + 900, 9),
				swap(at(2) + 1200, 'cart-2-v0', 'cart-2-v1'),
				line(at(2) + 1800, 10),
				swap(at(2) + 2100, 'cart-2-v1', 'cart-2-v2'),
				line(at(2) + 2700, 11),
				enter(at(2) + 3000, 'total-2'),
			],
		}),
		step({
			id: 'close',
			chapter: 'setup',
			title: l('Cambiar sin miedo', 'Changing without fear'),
			captions: [
				say('Las pruebas no dependen entre sí, porque no comparten datos.', 'The tests do not depend on each other, because they share no data.'),
				say('Así puedes cambiar el código y saber si algo que funcionaba se rompió.', 'So you can change the code and know whether something that worked broke.'),
			],
			cues: (at) => [
				enter(200, 'apart'),
				pulse(900, 'cart-1'),
				pulse(1700, 'cart-2'),
				line(2400, 2),
				pulse(at(1), 'setup'),
				pulse(at(1) + 900, 'total-1', 'total-2'),
				wide(at(1) + 1600, 2200),
			],
		}),
	],
};
