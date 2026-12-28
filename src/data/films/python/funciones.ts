import { draw, enter, exit, l, move, pulse, say, shot, step, swap, type, wide, line, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: what a call does. The function is a machine that waits until it is called; each
// argument travels into a parameter slot, `return` sends a value back to whoever asked,
// and two things stay inside: local names (they vanish) and default values (they stay).

/** Runs a line: the bar slides to it and the particle stops beside the box that owns it. */
const go = (at: number, n: number, item: string): Cues[] => [line(at, n), move(at, 'fx', `e-${item}`, 500), pulse(at + 500, item)];

export const film: Film = {
	slug: 'funciones-python',
	course: 'python',
	lesson: 'funciones',
	title: l('El viaje de una llamada: funciones', 'The journey of a call: functions'),
	description: l(
		'Un corto que sigue una llamada: el argumento entra en su parámetro, `return` devuelve el valor, las variables locales desaparecen y un valor por defecto queda guardado.',
		'A short film that follows a call: the argument enters its parameter, `return` hands the value back, local variables vanish and a default value stays behind.',
	),
	language: 'python',
	programs: [
		{
			file: l('saludo.py', 'greeting.py'),
			source: l(
				`def saludar(nombre):
    """Devuelve un saludo para la persona indicada."""
    return f"Hola, {nombre}"

mensaje = saludar("Ana")
print(mensaje)
print(saludar("Luis"))`,
				`def greet(name):
    """Return a greeting for the given person."""
    return f"Hello, {name}"

message = greet("Anna")
print(message)
print(greet("Luke"))`,
			),
		},
		{
			file: l('retorno.py', 'returns.py'),
			source: l(
				`def mostrar_doble(n):
    print(n * 2)

def dividir(a, b):
    if b == 0:
        return None
    return a // b, a % b

resultado = mostrar_doble(4)
print(resultado)

cociente, resto = dividir(17, 5)
print(cociente, resto)
print(dividir(1, 0))`,
				`def show_double(n):
    print(n * 2)

def divide(a, b):
    if b == 0:
        return None
    return a // b, a % b

result = show_double(4)
print(result)

quotient, remainder = divide(17, 5)
print(quotient, remainder)
print(divide(1, 0))`,
			),
		},
		{
			file: l('precio.py', 'price.py'),
			source: l(
				`def precio_final(precio, impuesto=0.21, descuento=0):
    con_descuento = precio * (1 - descuento)
    return round(con_descuento * (1 + impuesto), 2)

print(precio_final(1000))
print(precio_final(1000, 0.105))
print(precio_final(1000, descuento=0.10))`,
				`def final_price(price, tax=0.21, discount=0):
    discounted = price * (1 - discount)
    return round(discounted * (1 + tax), 2)

print(final_price(1000))
print(final_price(1000, 0.105))
print(final_price(1000, discount=0.10))`,
			),
		},
		{
			file: l('alcance.py', 'scope.py'),
			source: l(
				`total = 100

def calcular():
    total = 5
    return total

print(calcular())
print(total)`,
				`total = 100

def compute():
    total = 5
    return total

print(compute())
print(total)`,
			),
		},
		{
			file: l('listas.py', 'lists.py'),
			source: l(
				`def agregar_mal(elemento, lista=[]):
    lista.append(elemento)
    return lista

def agregar_bien(elemento, lista=None):
    if lista is None:
        lista = []
    lista.append(elemento)
    return lista

print(agregar_mal("a"))
print(agregar_mal("b"))
print(agregar_bien("a"))
print(agregar_bien("b"))`,
				`def add_wrong(item, items=[]):
    items.append(item)
    return items

def add_right(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_wrong("a"))
print(add_wrong("b"))
print(add_right("a"))
print(add_right("b"))`,
			),
		},
	],
	console: [
		{ id: 'o-ana', row: 0, text: l('Hola, Ana', 'Hello, Anna') },
		{ id: 'o-luis', row: 1, text: l('Hola, Luis', 'Hello, Luke') },
		{ id: 'o-8', row: 0, text: '8' },
		{ id: 'o-none', row: 1, text: 'None' },
		{ id: 'o-32', row: 2, text: '3 2' },
		{ id: 'o-none2', row: 3, text: 'None' },
		{ id: 'o-p1', row: 0, text: '1210.0' },
		{ id: 'o-p2', row: 1, text: '1105.0' },
		{ id: 'o-p3', row: 2, text: '1089.0' },
		{ id: 'o-5', row: 0, text: '5' },
		{ id: 'o-100', row: 1, text: '100' },
		{ id: 'o-a', row: 0, text: "['a']" },
		{ id: 'o-ab', row: 1, text: "['a', 'b']" },
		{ id: 'o-a2', row: 2, text: "['a']" },
		{ id: 'o-b2', row: 3, text: "['b']" },
	],
	scene: [
		// Scene 1 and 2: one machine, one parameter, one variable
		{ kind: 'track', id: 'in', points: [[520, 500], [520, 390], [640, 320]], tone: 'flow' },
		{ kind: 'track', id: 'back', points: [[640, 320], [770, 390], [770, 490]], tone: 'violet', arrow: true },
		{ kind: 'text', id: 'calls', x: 520, y: 548, text: l('la llamada', 'the call'), look: 'small', tone: 'flow' },
		{ kind: 'box', id: 'greet', x: 640, y: 270, w: 80, d: 42, h: 46, top: 'def', front: '1', name: l('saludar', 'greet') },
		{ kind: 'chip', id: 'waiting', x: 640, y: 378, lines: [l('definida, pero sin ejecutar', 'defined, but not running')], tone: 'ghost' },
		{ kind: 'box', id: 'param', x: 488, y: 338, w: 58, d: 28, tone: 'flow', name: l('nombre', 'name'), values: [l('"Ana"', '"Anna"'), l('"Luis"', '"Luke"')] },
		{ kind: 'box', id: 'msg', x: 770, y: 518, w: 66, d: 30, tone: 'violet', name: l('mensaje', 'message'), values: [l('Hola, Ana', 'Hello, Anna')] },
		{ kind: 'chip', id: 'arg-ana', x: 520, y: 520, travels: true, mono: true, lines: [l('"Ana"', '"Anna"')], tone: 'flow' },
		{ kind: 'chip', id: 'arg-luis', x: 520, y: 520, travels: true, mono: true, lines: [l('"Luis"', '"Luke"')], tone: 'flow' },
		{ kind: 'chip', id: 'ret-ana', x: 640, y: 340, travels: true, mono: true, lines: [l('"Hola, Ana"', '"Hello, Anna"')], tone: 'violet' },
		{ kind: 'chip', id: 'ret-luis', x: 640, y: 340, travels: true, mono: true, lines: [l('"Hola, Luis"', '"Hello, Luke"')], tone: 'violet' },

		// Scene 3: showing is not returning
		{ kind: 'box', id: 'show', x: 530, y: 240, w: 76, d: 40, h: 40, top: 'print', front: '1', name: l('mostrar_doble', 'show_double') },
		{ kind: 'box', id: 'screen', x: 750, y: 190, w: 62, d: 30, tone: 'flow', name: l('pantalla', 'screen'), values: ['8'] },
		{ kind: 'box', id: 'result', x: 750, y: 410, w: 62, d: 30, tone: 'violet', name: l('resultado', 'result'), values: ['None'] },
		{ kind: 'box', id: 'no-return', x: 530, y: 390, w: 62, d: 30, tone: 'ghost', label: l('sin return', 'no return') },
		{ kind: 'chip', id: 'eight', x: 530, y: 246, travels: true, mono: true, lines: ['8'], tone: 'flow' },
		{ kind: 'chip', id: 'none', x: 530, y: 390, travels: true, mono: true, lines: ['None'], tone: 'magenta' },

		{ kind: 'box', id: 'divide', x: 640, y: 240, w: 80, d: 42, h: 40, top: 'return', front: '4', name: l('dividir', 'divide') },
		{ kind: 'box', id: 'quot', x: 520, y: 440, w: 58, d: 28, tone: 'violet', name: l('cociente', 'quotient'), values: ['3'] },
		{ kind: 'box', id: 'rem', x: 760, y: 440, w: 58, d: 28, tone: 'violet', name: l('resto', 'remainder'), values: ['2'] },
		{ kind: 'chip', id: 'tuple', x: 640, y: 320, travels: true, mono: true, lines: ['(3, 2)'], tone: 'violet' },
		{ kind: 'chip', id: 'div-zero', x: 640, y: 340, lines: [l('b == 0: return None', 'b == 0: return None')], tone: 'magenta', mono: true },

		// Scene 4: default values
		{ kind: 'box', id: 'price', x: 640, y: 196, w: 92, d: 46, h: 36, top: 'return', front: '1', name: l('precio_final', 'final_price') },
		{ kind: 'box', id: 'p-price', x: 490, y: 370, w: 54, d: 28, tone: 'flow', name: l('precio', 'price'), values: ['1000'] },
		{ kind: 'box', id: 'p-tax', x: 640, y: 370, w: 54, d: 28, name: l('impuesto', 'tax'), values: ['0.21', '0.105', '0.21'] },
		{ kind: 'box', id: 'p-disc', x: 790, y: 370, w: 54, d: 28, name: l('descuento', 'discount'), values: ['0', '0.10'] },
		{ kind: 'chip', id: 'by-default', x: 715, y: 448, lines: [l('valores por defecto, ya puestos', 'default values, already there')], tone: 'violet' },
		{ kind: 'chip', id: 'by-order', x: 640, y: 448, lines: [l('por orden: 0.105 cae en impuesto', 'by order: 0.105 lands in tax')], tone: 'flow' },
		{ kind: 'chip', id: 'by-name', x: 700, y: 448, lines: [l('por nombre: descuento=0.10', 'by name: discount=0.10')], tone: 'violet' },
		{ kind: 'box', id: 'total-out', x: 640, y: 550, w: 66, d: 30, tone: 'violet', label: l('lo que devuelve', 'what it returns'), values: ['1210.0', '1105.0', '1089.0'] },

		// Scene 5: scope
		{ kind: 'shape', id: 'outer', x: 640, y: 360, d: 'M0 -210 L236 -30 L0 200 L-236 -30 Z', tone: 'steel', dashed: true },
		{ kind: 'shape', id: 'inner', x: 640, y: 292, d: 'M0 -100 L130 -5 L0 100 L-130 -5 Z', tone: 'flow', fill: true },
		{ kind: 'text', id: 'inner-name', x: 640, y: 172, text: l('calcular()', 'compute()'), look: 'mono', tone: 'flow' },
		{ kind: 'box', id: 'local', x: 640, y: 290, w: 52, d: 28, tone: 'flow', name: l('total (local)', 'total (local)'), values: ['5'] },
		{ kind: 'box', id: 'global', x: 640, y: 470, w: 56, d: 28, tone: 'violet', name: l('total (global)', 'total (global)'), values: ['100'] },
		{ kind: 'chip', id: 'gone', x: 640, y: 296, lines: [l('terminó la llamada: la local ya no existe', 'the call ended: the local is gone')], tone: 'magenta' },
		{ kind: 'chip', id: 'five', x: 640, y: 284, travels: true, mono: true, lines: ['5'], tone: 'flow' },

		// Scene 6: the mutable default
		{ kind: 'box', id: 'wrong', x: 510, y: 230, w: 74, d: 38, h: 36, top: 'def', front: '1', tone: 'magenta', name: l('agregar_mal', 'add_wrong') },
		{ kind: 'track', id: 'chain', points: [[580, 250], [720, 250]], tone: 'magenta', look: 'wire' },
		{ kind: 'box', id: 'shared', x: 780, y: 242, w: 68, d: 32, h: 24, tone: 'magenta', name: l('lista=[]', 'items=[]'), values: ['[]', "['a']", "['a', 'b']"] },
		{ kind: 'chip', id: 'once', x: 640, y: 326, lines: [l('[] se crea una sola vez, en el def', '[] is created only once, at def')], tone: 'magenta' },
		{ kind: 'box', id: 'right', x: 510, y: 430, w: 74, d: 38, h: 36, top: 'def', front: '5', tone: 'violet', name: l('agregar_bien', 'add_right') },
		{ kind: 'chip', id: 'mark', x: 510, y: 530, lines: [l('lista=None: solo una marca', 'items=None: just a marker')], tone: 'violet' },
		{ kind: 'box', id: 'new-a', x: 780, y: 420, w: 68, d: 32, tone: 'violet', name: l('lista nueva', 'new list'), values: ["['a']"] },
		{ kind: 'box', id: 'new-b', x: 780, y: 540, w: 68, d: 32, tone: 'violet', values: ["['b']"], label: l('otra lista nueva', 'another new list') },
	],
	anchors: [
		{ id: 'e-greet', x: 546, y: 270 },
		{ id: 'e-price', x: 534, y: 196 },
		{ id: 'e-divide', x: 546, y: 240 },
		{ id: 'e-global', x: 570, y: 470 },
		{ id: 'e-wrong', x: 422, y: 230 },
		{ id: 'e-right', x: 422, y: 430 },
		{ id: 'call', x: 520, y: 520 },
		{ id: 'slot', x: 488, y: 342 },
		{ id: 'core', x: 640, y: 340 },
		{ id: 'to-msg', x: 770, y: 522 },
		{ id: 'to-print', x: 640, y: 560 },
		{ id: 'to-screen', x: 750, y: 196 },
		{ id: 'from-show', x: 530, y: 390 },
		{ id: 'to-result', x: 750, y: 414 },
		{ id: 'from-divide', x: 640, y: 320 },
		{ id: 'to-quot', x: 520, y: 444 },
		{ id: 'to-pair', x: 640, y: 400 },
		{ id: 'from-local', x: 640, y: 296 },
		{ id: 'to-out', x: 640, y: 590 },
	],
	shots: [
		{ id: 'shot-def', x: 640, y: 340, zoom: 1.45 },
		{ id: 'shot-call', x: 640, y: 390, zoom: 1.3 },
		{ id: 'shot-ret', x: 640, y: 330, zoom: 1.35 },
		{ id: 'shot-price', x: 640, y: 370, zoom: 1.3 },
		{ id: 'shot-scope', x: 640, y: 352, zoom: 1.3 },
		{ id: 'shot-trap', x: 645, y: 385, zoom: 1.28 },
	],
	start: 'greet',
	answers: [
		{ question: '¿Definir una función la ejecuta?', es: 'definir no ejecuta nada', en: 'defining runs nothing' },
		{ question: '¿Cómo llega un argumento?', es: 'entra en el parámetro', en: 'enters the parameter' },
		{ question: '¿Qué devuelve una función sin return?', es: 'sin return, el resultado es none', en: 'without return, the result is none' },
		{ question: '¿Cómo se usan los valores por defecto?', es: 'valor por defecto', en: 'default value' },
		{ question: '¿Una variable local cambia la global?', es: 'no toca la de afuera', en: 'does not touch the outer one' },
		{ question: '¿Cuándo se evalúa un valor por defecto?', es: 'una sola vez, al definir', en: 'only once, when the function is defined' },
	],
	chapters: [
		{ id: 'def', label: l('def', 'def') },
		{ id: 'call', label: l('La llamada', 'The call') },
		{ id: 'return', label: l('return', 'return') },
		{ id: 'defaults', label: l('Por defecto', 'Defaults') },
		{ id: 'scope', label: l('Alcance', 'Scope') },
		{ id: 'trap', label: l('La trampa', 'The trap') },
	],
	steps: [
		step({
			id: 'define',
			chapter: 'def',
			title: l('Un bloque con nombre', 'A block with a name'),
			captions: [
				say('`def` pone nombre a un bloque y declara qué dato espera: `nombre`.', '`def` gives a block a name and declares what data it expects: `name`.'),
				say('Definir no ejecuta nada: la función queda lista, esperando una llamada.', 'Defining runs nothing: the function stays ready, waiting for a call.'),
			],
			cues: (at) => [
				shot(0, 'shot-def', 1500),
				enter(400, 'greet'),
				move(100, 'fx', 'e-greet', 1),
				enter(900, 'hl', 'fx'),
				line(900, 1),
				enter(1500, 'param'),
				pulse(2200, 'param'),
				line(3200, 3),
				enter(at(1), 'waiting'),
				line(at(1), 5),
				pulse(at(1) + 1200, 'greet'),
				enter(at(1) + 2200, 'msg'),
			],
		}),
		step({
			id: 'call',
			chapter: 'call',
			title: l('Ida y vuelta', 'There and back'),
			captions: [
				say('Al llamar con paréntesis, el argumento `"Ana"` viaja y entra en el parámetro.', 'Calling with parentheses, the argument `"Anna"` travels and enters the parameter.'),
				say('`return` termina la función y entrega el valor a quien la llamó: `mensaje`.', '`return` ends the function and hands the value to whoever called it: `message`.'),
				say('Otra llamada, otro argumento: el mismo código responde `Hola, Luis`.', 'Another call, another argument: the same code answers `Hello, Luke`.'),
			],
			cues: (at) => [
				shot(0, 'shot-call', 1400),
				exit(0, 'waiting'),
				draw(200, 'in', 900),
				enter(600, 'calls'),
				go(400, 5, 'greet'),
				enter(900, 'arg-ana'),
				move(1700, 'arg-ana', 'slot', 1500),
				swap(3200, 'arg-ana', 'param-v0'),
				draw(at(1) - 300, 'back', 800),
				go(at(1), 3, 'greet'),
				enter(at(1) + 500, 'ret-ana'),
				move(at(1) + 1200, 'ret-ana', 'to-msg', 1600),
				swap(at(1) + 2900, 'ret-ana', 'msg-v0'),
				line(at(1) + 3800, 6),
				type(at(1) + 4200, 'o-ana', 500),
				go(at(2), 7, 'greet'),
				enter(at(2) + 200, 'arg-luis'),
				exit(at(2) + 200, 'param-v0'),
				move(at(2) + 600, 'arg-luis', 'slot', 1100),
				swap(at(2) + 1700, 'arg-luis', 'param-v1'),
				enter(at(2) + 2300, 'ret-luis'),
				move(at(2) + 2600, 'ret-luis', 'to-print', 1100),
				exit(at(2) + 3800, 'ret-luis'),
				type(at(2) + 3900, 'o-luis', 500),
			],
		}),
		step({
			id: 'show',
			chapter: 'return',
			title: l('Mostrar no es devolver', 'Showing is not returning'),
			captions: [
				say('`mostrar_doble` imprime 8 en la pantalla, pero no tiene ningún `return`.', '`show_double` prints 8 on the screen, but it has no `return` at all.'),
				say('Sin `return`, el resultado es `None`: eso es lo que guarda `resultado`.', 'Without `return`, the result is `None`: that is what `result` stores.'),
			],
			cues: (at) => [
				shot(0, 'shot-ret', 1400),
				exit(0, 'greet', 'param', 'param-v1', 'msg', 'msg-v0', 'calls', 'in', 'back', 'o-ana', 'o-luis', 'ed', 'file', 'hl', 'fx'),
				enter(400, 'ed-2', 'file-2', 'show', 'screen', 'result', 'no-return'),
				line(900, 9),
				enter(1000, 'hl'),
				line(2000, 2),
				pulse(2300, 'show'),
				enter(2500, 'eight'),
				move(2900, 'eight', 'to-screen', 1200),
				swap(4100, 'eight', 'screen-v0'),
				type(4200, 'o-8', 300),
				pulse(at(1), 'no-return'),
				enter(at(1) + 500, 'none'),
				move(at(1) + 1100, 'none', 'to-result', 1400),
				swap(at(1) + 2600, 'none', 'result-v0'),
				line(at(1) + 3300, 10),
				type(at(1) + 3700, 'o-none', 400),
			],
		}),
		step({
			id: 'divide',
			chapter: 'return',
			title: l('Varios valores a la vuelta', 'Several values come back'),
			captions: [
				say('`return a // b, a % b` devuelve una tupla: `(3, 2)` para 17 y 5.', '`return a // b, a % b` hands back a tuple: `(3, 2)` for 17 and 5.'),
				say('Al desempaquetar, cada valor va a su variable: `cociente` y `resto`.', 'Unpacking sends each value to its own variable: `quotient` and `remainder`.'),
				say('Con `b == 0`, el primer `return` sale antes y devuelve `None`.', 'With `b == 0`, the first `return` leaves early and hands back `None`.'),
			],
			cues: (at) => [
				exit(0, 'show', 'screen', 'screen-v0', 'result', 'result-v0', 'no-return'),
				enter(400, 'divide', 'quot', 'rem'),
				move(100, 'fx', 'e-divide', 1),
				enter(500, 'fx'),
				go(700, 12, 'divide'),
				line(2000, 7),
				enter(2400, 'tuple'),
				move(2900, 'tuple', 'to-pair', 900),
				pulse(3900, 'tuple'),
				exit(at(1) + 500, 'tuple'),
				line(at(1), 12),
				enter(at(1) + 700, 'quot-v0', 'rem-v0'),
				line(at(1) + 2300, 13),
				type(at(1) + 2700, 'o-32', 400),
				line(at(2), 14),
				go(at(2) + 900, 6, 'divide'),
				enter(at(2) + 1400, 'div-zero'),
				type(at(2) + 2600, 'o-none2', 400),
			],
		}),
		step({
			id: 'defaults',
			chapter: 'defaults',
			title: l('Huecos ya rellenos', 'Slots already filled'),
			captions: [
				say('Un valor por defecto ya está puesto: basta con pasar `precio`.', 'A default value is already in place: passing `price` is enough.'),
				say('El segundo argumento, por orden, reemplaza a `impuesto`: 1105.0.', 'The second argument, by order, replaces `tax`: 1105.0.'),
				say('Con nombre, `descuento=0.10` llega a su parámetro sin tocar `impuesto`.', 'Named, `discount=0.10` reaches its parameter without touching `tax`.'),
			],
			cues: (at) => [
				shot(0, 'shot-price', 1400),
				exit(0, 'divide', 'quot', 'quot-v0', 'rem', 'rem-v0', 'div-zero', 'o-8', 'o-none', 'o-32', 'o-none2', 'ed-2', 'file-2', 'fx'),
				enter(400, 'ed-3', 'file-3', 'price', 'p-price', 'p-tax', 'p-disc', 'total-out', 'p-tax-v0', 'p-disc-v0'),
				line(700, 1),
				enter(1200, 'by-default'),
				move(100, 'fx', 'e-price', 1),
				enter(1900, 'fx'),
				go(2200, 5, 'price'),
				enter(2800, 'p-price-v0'),
				enter(3600, 'total-out-v0'),
				type(3900, 'o-p1', 400),
				exit(at(1), 'by-default'),
				enter(at(1), 'by-order'),
				line(at(1), 6),
				swap(at(1) + 700, 'p-tax-v0', 'p-tax-v1'),
				pulse(at(1) + 1200, 'p-tax'),
				swap(at(1) + 2000, 'total-out-v0', 'total-out-v1'),
				type(at(1) + 2300, 'o-p2', 400),
				exit(at(2), 'by-order'),
				enter(at(2), 'by-name'),
				line(at(2), 7),
				swap(at(2) + 400, 'p-tax-v1', 'p-tax-v2'),
				swap(at(2) + 1000, 'p-disc-v0', 'p-disc-v1'),
				pulse(at(2) + 1500, 'p-disc'),
				swap(at(2) + 2400, 'total-out-v1', 'total-out-v2'),
				type(at(2) + 2800, 'o-p3', 400),
			],
		}),
		step({
			id: 'scope',
			chapter: 'scope',
			title: l('Lo que pasa adentro', 'What happens inside'),
			captions: [
				say('Asignar dentro crea una variable local: este `total = 5` vive en la llamada.', 'Assigning inside creates a local variable: this `total = 5` lives in the call.'),
				say('La función devuelve 5 y, al terminar, su variable local desaparece.', 'The function returns 5 and, when it ends, its local variable disappears.'),
				say('Fuera, `total` sigue valiendo 100: la local no toca la de afuera.', 'Outside, `total` is still 100: the local does not touch the outer one.'),
			],
			cues: (at) => [
				shot(0, 'shot-scope', 1400),
				exit(0, 'price', 'p-price', 'p-price-v0', 'p-tax', 'p-tax-v2', 'p-disc', 'p-disc-v1', 'total-out', 'total-out-v2', 'by-name', 'o-p1', 'o-p2', 'o-p3', 'ed-3', 'file-3'),
				enter(300, 'ed-4', 'file-4', 'outer'),
				line(600, 1),
				enter(900, 'global', 'global-v0'),
				move(100, 'fx', 'e-global', 1),
				enter(1600, 'fx'),
				go(1900, 7, 'global'),
				enter(2800, 'inner', 'inner-name'),
				line(3300, 4),
				enter(3600, 'local', 'local-v0'),
				line(at(1), 5),
				pulse(at(1), 'local'),
				enter(at(1) + 600, 'five'),
				move(at(1) + 1000, 'five', 'to-out', 1300),
				exit(at(1) + 2500, 'five'),
				type(at(1) + 2600, 'o-5', 300),
				exit(at(1) + 3200, 'local', 'local-v0', 'inner', 'inner-name'),
				enter(at(1) + 3600, 'gone'),
				go(at(2), 8, 'global'),
				pulse(at(2) + 1100, 'global'),
				type(at(2) + 1500, 'o-100', 400),
			],
		}),
		step({
			id: 'trap',
			chapter: 'trap',
			title: l('La lista que se comparte', 'The list that is shared'),
			captions: [
				say('El valor por defecto se evalúa una sola vez, al definir: hay una sola lista.', 'A default value is evaluated only once, when the function is defined: one list.'),
				say('La primera llamada agrega `"a"` a esa lista y la devuelve.', 'The first call appends `"a"` to that list and returns it.'),
				say('La segunda encuentra la misma lista: ahora contiene `"a"` y `"b"`.', 'The second one finds the same list: now it holds `"a"` and `"b"`.'),
			],
			cues: (at) => [
				shot(0, 'shot-trap', 1400),
				exit(0, 'outer', 'global', 'global-v0', 'gone', 'o-5', 'o-100', 'ed-4', 'file-4', 'fx'),
				move(400, 'fx', 'e-wrong', 1),
				enter(1700, 'fx'),
				enter(300, 'ed-5', 'file-5', 'wrong'),
				line(700, 1),
				draw(1200, 'chain', 600),
				enter(1600, 'shared', 'shared-v0'),
				enter(2600, 'once'),
				go(at(1), 11, 'wrong'),
				line(at(1) + 1000, 2),
				swap(at(1) + 1500, 'shared-v0', 'shared-v1'),
				pulse(at(1) + 1900, 'shared'),
				type(at(1) + 2600, 'o-a', 400),
				go(at(2), 12, 'wrong'),
				line(at(2) + 1000, 2),
				swap(at(2) + 1500, 'shared-v1', 'shared-v2'),
				pulse(at(2) + 1900, 'shared'),
				type(at(2) + 2600, 'o-ab', 500),
			],
		}),
		step({
			id: 'fix',
			chapter: 'trap',
			title: l('Una lista por llamada', 'One list per call'),
			captions: [
				say('La solución: usa `None` como marca y crea la lista dentro de la función.', 'The fix: use `None` as a marker and create the list inside the function.'),
				say('Ahora cada llamada arma su propia lista: `[\'a\']` y luego `[\'b\']`.', 'Now each call builds its own list: `[\'a\']` and then `[\'b\']`.'),
			],
			cues: (at) => [
				exit(0, 'once'),
				enter(400, 'right'),
				line(500, 5),
				enter(1200, 'mark'),
				go(2600, 6, 'right'),
				line(3600, 7),
				go(at(1), 13, 'right'),
				enter(at(1) + 700, 'new-a', 'new-a-v0'),
				type(at(1) + 1300, 'o-a2', 400),
				go(at(1) + 2200, 14, 'right'),
				enter(at(1) + 2900, 'new-b', 'new-b-v0'),
				type(at(1) + 3500, 'o-b2', 400),
				pulse(at(1) + 4300, 'new-a', 'new-b'),
				wide(at(1) + 4600, 1800),
			],
		}),
	],
};
