import { draw, enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text, Tone } from '../types';

// Story: a name is a tag hung on a value. The tag `precio` moves from one value to another,
// every value carries its own type, a conversion builds a new value and an f-string reads
// the values behind the names to fill a text.

const value = (id: string, x: number, y: number, top: Text, label?: Text, tone: Tone = 'flow', w = 56): SceneItem => ({
	kind: 'box',
	id,
	x,
	y,
	w,
	d: 26,
	h: 16,
	tone,
	top,
	label,
});

/** A name: a pill with a short string that hangs over its value. */
const tag = (id: string, x: number, y: number, text: Text): SceneItem => ({
	kind: 'group',
	id,
	x,
	y,
	travels: true,
	items: [
		{ kind: 'shape', id: `${id}-string`, x: 0, y: 0, d: 'M0 14 V34', tone: 'violet' },
		{ kind: 'chip', id: `${id}-pill`, x: 0, y: 0, lines: [text], tone: 'violet', mono: true },
	],
});

/** A copy of a value that travels into a hole of the f-string. */
const copy = (id: string, x: number, y: number, top: Text, w: number): SceneItem => ({
	kind: 'box',
	id,
	x,
	y,
	w,
	d: 20,
	h: 10,
	tone: 'violet',
	top,
	travels: true,
});

const assign = (at: number, n: number, item: string): Cues[] => [line(at, n), move(at, 'fx', `a-${item}`, 500), enter(at + 300, item), pulse(at + 700, item)];

export const film: Film = {
	slug: 'variables-y-tipos-de-datos-python',
	course: 'python',
	lesson: 'variables-y-tipos-de-datos',
	title: l('Etiquetas sobre valores', 'Tags on values'),
	description: l(
		'Un corto donde los nombres son etiquetas: `precio` se muda de un valor a otro, cada valor muestra su tipo, `int` crea uno nuevo y una f-string completa sus huecos.',
		'A short film where names are tags: `price` moves from one value to another, every value shows its type, `int` builds a new one and an f-string fills its holes.',
	),
	language: 'python',
	programs: [
		{
			file: l('etiquetas.py', 'tags.py'),
			source: l(
				`producto = "Teclado"
precio = 25000
print(producto)
print(precio)

precio = 27500
print(precio)`,
				`product = "Keyboard"
price = 25000
print(product)
print(price)

price = 27500
print(price)`,
			),
		},
		{
			file: l('tipos.py', 'types.py'),
			source: l(
				`unidades = 3
peso = 1.75
nombre = "Monitor"
disponible = True
descuento = None`,
				`units = 3
weight = 1.75
name = "Monitor"
available = True
discount = None`,
			),
		},
		{
			file: l('convertir.py', 'convert.py'),
			source: l(
				`texto_edad = "31"
edad = int(texto_edad)
altura = float("1.68")
codigo = str(450)

print(type(edad), type(altura), type(codigo))
print(int(9.99))
print(float(7))
print(round(9.99))`,
				`age_text = "31"
age = int(age_text)
height = float("1.68")
code = str(450)

print(type(age), type(height), type(code))
print(int(9.99))
print(float(7))
print(round(9.99))`,
			),
		},
		{
			file: l('fstring.py', 'fstring.py'),
			source: l(
				`producto = "Mouse"
precio = 8499.5
unidades = 4

print(f"Producto: {producto}")
print(f"Quedan {unidades} unidades de {producto}")
print(f"Precio: \${precio:.2f}")`,
				`product = "Mouse"
price = 8499.5
units = 4

print(f"Product: {product}")
print(f"There are {units} units of {product} left")
print(f"Price: \${price:.2f}")`,
			),
		},
	],
	console: [
		{ id: 'p-0', row: 0, text: l('Teclado', 'Keyboard') },
		{ id: 'p-1', row: 1, text: '25000' },
		{ id: 'p-2', row: 2, text: '27500' },
		{ id: 'c-0', row: 0, text: "<class 'int'> <class 'float'> <class 'str'>" },
		{ id: 'c-1', row: 1, text: '9' },
		{ id: 'c-2', row: 2, text: '7.0' },
		{ id: 'c-3', row: 3, text: '10' },
		{ id: 'f-0', row: 0, text: l('Producto: Mouse', 'Product: Mouse') },
		{ id: 'f-1', row: 1, text: l('Quedan 4 unidades de Mouse', 'There are 4 units of Mouse left') },
		{ id: 'f-2', row: 2, text: l('Precio: $8499.50', 'Price: $8499.50') },
	],
	scene: [
		// Tags and values
		value('v-product', 510, 236, l('"Teclado"', '"Keyboard"'), 'str'),
		value('v-25', 740, 236, '25000', 'int'),
		value('v-27', 740, 400, '27500', 'int'),
		tag('t-product', 510, 166, l('producto', 'product')),
		tag('t-price', 740, 166, l('precio', 'price')),
		{ kind: 'chip', id: 'equals', x: 510, y: 344, lines: ['=', l('asigna un nombre', 'gives a name')], tone: 'violet' },
		{ kind: 'chip', id: 'moved', x: 565, y: 420, lines: [l('la etiqueta', 'the tag'), l('se mudó', 'moved')], tone: 'flow' },

		// Types
		value('k-int', 460, 170, '3', "<class 'int'>"),
		value('k-float', 640, 170, '1.75', "<class 'float'>", 'violet'),
		value('k-str', 820, 170, '"Monitor"', "<class 'str'>"),
		value('k-bool', 550, 320, 'True', "<class 'bool'>", 'violet'),
		value('k-none', 730, 320, 'None', "<class 'NoneType'>", 'ghost'),
		{ kind: 'chip', id: 'absent', x: 730, y: 402, lines: [l('None: todavía no hay dato', 'None: no data yet')], tone: 'violet' },

		// Conversion
		{ kind: 'track', id: 'in', points: [[488, 510], [580, 510]], arrow: true },
		{ kind: 'track', id: 'out', points: [[702, 510], [790, 510]], arrow: true },
		value('source', 430, 510, '"31"', 'str', 'steel', 50),
		value('int', 640, 510, 'int()', undefined, 'violet', 56),
		value('result', 850, 510, '31', 'int', 'flow', 50),
		value('source2', 430, 510, '9.99', 'float', 'steel', 50),
		value('result2', 850, 510, '9', 'int', 'magenta', 50),
		value('round', 640, 620, 'round()', undefined, 'violet', 56),
		value('result3', 850, 620, '10', 'int', 'flow', 50),
		{ kind: 'track', id: 'to-round', points: [[430, 578], [430, 620], [580, 620]], arrow: true },
		{ kind: 'track', id: 'from-round', points: [[702, 620], [790, 620]], arrow: true },
		{ kind: 'chip', id: 'kept', x: 480, y: 434, lines: [l('el texto sigue igual', 'the text stays as is')], tone: 'flow' },
		{ kind: 'chip', id: 'cut', x: 750, y: 434, lines: [l('descarta .99: no redondea', 'drops .99: no rounding')], tone: 'magenta' },

		// f-string
		value('h-units', 500, 520, '4', l('unidades', 'units'), 'flow', 44),
		value('h-product', 780, 520, '"Mouse"', l('producto', 'product')),
		value('h-price', 640, 620, '8499.5', l('precio', 'price')),
		{ kind: 'text', id: 's-1', x: 384, y: 250, text: l('Quedan', 'There are'), look: 'value', align: 'start', tone: 'steel' },
		{ kind: 'text', id: 'hole-1', x: 508, y: 250, text: l('{unidades}', '{units}'), look: 'value', tone: 'violet' },
		{ kind: 'text', id: 's-2', x: 572, y: 250, text: l('unidades de', 'units of'), look: 'value', align: 'start', tone: 'steel' },
		{ kind: 'text', id: 'hole-2', x: 736, y: 250, text: l('{producto}', '{product}'), look: 'value', tone: 'violet' },
		{ kind: 'text', id: 's-3', x: 808, y: 250, text: l(' ', 'left'), look: 'value', align: 'start', tone: 'steel' },
		{ kind: 'chip', id: 'filled', x: 640, y: 340, lines: [l('Quedan 4 unidades de Mouse', 'There are 4 units of Mouse left')], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'decimals', x: 640, y: 392, lines: [l('{precio:.2f} muestra $8499.50', '{price:.2f} shows $8499.50')], tone: 'violet', mono: true },
		copy('in-units', 500, 440, '4', 30),
		copy('in-product', 780, 440, '"Mouse"', 56),
	],
	anchors: [
		{ id: 'tag-27', x: 740, y: 330 },
		{ id: 'on-int', x: 640, y: 510 },
		{ id: 'on-round', x: 640, y: 620 },
		{ id: 'hole-units', x: 508, y: 250 },
		{ id: 'hole-product', x: 736, y: 250 },
	],
	shots: [
		{ id: 'shot-tags', x: 630, y: 270, zoom: 1.45 },
		{ id: 'shot-types', x: 640, y: 278, zoom: 1.22 },
		{ id: 'shot-convert', x: 640, y: 525, zoom: 1.15 },
		{ id: 'shot-text', x: 640, y: 440, zoom: 1.15 },
	],
	start: 'v-product',
	answers: [
		{ question: '¿Qué hace el signo =?', es: 'pasa a referirse al valor', en: 'starts referring to the value' },
		{ question: '¿Qué pasa al reasignar?', es: 'la etiqueta se mueve a otro valor', en: 'the tag moves to another value' },
		{ question: '¿Dónde está el tipo?', es: 'cada valor tiene un tipo', en: 'every value has a type' },
		{ question: '¿Qué hace int con un texto?', es: 'crea un valor nuevo', en: 'builds a new value' },
		{ question: '¿int redondea?', es: 'no redondea', en: 'does not round' },
		{ question: '¿Qué hace una f-string con las llaves?', es: 'se reemplaza por su valor', en: 'is replaced by its value' },
	],
	chapters: [
		{ id: 'assign', label: l('Asignar', 'Assign') },
		{ id: 'reassign', label: l('Reasignar', 'Reassign') },
		{ id: 'types', label: l('Tipos', 'Types') },
		{ id: 'convert', label: l('Convertir', 'Convert') },
		{ id: 'fstring', label: l('f-strings', 'f-strings') },
		{ id: 'close', label: l('En resumen', 'Summing up') },
	],
	steps: [
		// ─── Scene 1. A name for a value ────────────────────────────────────
		step({
			id: 'assign',
			chapter: 'assign',
			title: l('Un nombre para un valor', 'A name for a value'),
			captions: [
				say('Con `=`, el nombre de la izquierda pasa a referirse al valor de la derecha.', 'With `=`, the name on the left starts referring to the value on the right.'),
				say('No declaras nada: la variable se crea en la primera asignación.', 'You declare nothing: the variable is created on its first assignment.'),
			],
			cues: (at) => [
				shot(0, 'shot-tags', 1500),
				enter(300, 'hl', 'fx'),
				assign(600, 1, 'v-product'),
				enter(1800, 't-product', 'equals'),
				assign(at(1), 2, 'v-25'),
				enter(at(1) + 1300, 't-price'),
				pulse(at(1) + 2200, 't-price'),
			],
		}),
		step({
			id: 'print',
			chapter: 'assign',
			title: l('print sigue la etiqueta', 'print follows the tag'),
			captions: [
				say('`print(producto)` busca el valor que tiene esa etiqueta y lo muestra.', '`print(product)` looks up the value holding that tag and shows it.'),
				say('Con `print(precio)` pasa igual: aparece 25000, no la palabra.', 'Same with `print(price)`: you see 25000, not the word.'),
			],
			cues: (at) => [
				exit(0, 'equals'),
				line(200, 3),
				pulse(600, 't-product'),
				pulse(1400, 'v-product'),
				type(2000, 'p-0', 500),
				line(at(1), 4),
				pulse(at(1) + 500, 't-price'),
				pulse(at(1) + 1300, 'v-25'),
				type(at(1) + 1900, 'p-1', 500),
			],
		}),

		// ─── Scene 2. Reassigning ───────────────────────────────────────────
		step({
			id: 'reassign',
			chapter: 'reassign',
			title: l('La etiqueta se mueve', 'The tag moves'),
			captions: [
				say('Al reasignar `precio`, la etiqueta se mueve a otro valor: 27500.', 'When you reassign `price`, the tag moves to another value: 27500.'),
				say('El 25000 ya no tiene esa etiqueta. Piensa en una etiqueta, no en una caja.', '25000 no longer has that tag. Think of a tag, not of a box.'),
				say('Ahora `print(precio)` muestra el valor nuevo.', 'Now `print(price)` shows the new value.'),
			],
			cues: (at) => [
				line(100, 6),
				enter(600, 'v-27'),
				move(900, 'fx', 'a-v-27', 600),
				move(1400, 't-price', 'tag-27', 1400),
				enter(3000, 'moved'),
				pulse(at(1) + 500, 'v-25'),
				pulse(at(1) + 1800, 't-price'),
				line(at(2), 7),
				pulse(at(2) + 500, 'v-27'),
				type(at(2) + 1100, 'p-2', 500),
			],
		}),

		// ─── Scene 3. Types ─────────────────────────────────────────────────
		step({
			id: 'types',
			chapter: 'types',
			title: l('Cada valor tiene un tipo', 'Every value has a type'),
			captions: [
				say('Cada valor tiene un tipo, y `type` te lo muestra.', 'Every value has a type, and `type` shows it to you.'),
				say('`int` es un entero, `float` lleva punto decimal y `str` es texto.', '`int` is a whole number, `float` has a decimal point and `str` is text.'),
				say('`bool` es `True` o `False`, y `None` representa que todavía no hay dato.', '`bool` is `True` or `False`, and `None` means there is no data yet.'),
			],
			cues: (at) => [
				exit(0, 'moved', 'v-product', 'v-25', 'v-27', 't-product', 't-price', 'p-0', 'p-1', 'p-2', 'ed', 'file', 'hl'),
				shot(0, 'shot-types', 1500),
				enter(300, 'ed-2', 'file-2'),
				enter(700, 'hl'),
				assign(800, 1, 'k-int'),
				assign(at(1), 2, 'k-float'),
				assign(at(1) + 1300, 3, 'k-str'),
				assign(at(2), 4, 'k-bool'),
				assign(at(2) + 1400, 5, 'k-none'),
				enter(at(2) + 2600, 'absent'),
			],
		}),

		// ─── Scene 4. Conversion ────────────────────────────────────────────
		step({
			id: 'convert',
			chapter: 'convert',
			title: l('int crea otro valor', 'int builds another value'),
			captions: [
				say('`"31"` es texto. `int` crea un valor nuevo, el número 31.', '`"31"` is text. `int` builds a new value, the number 31.'),
				say('El texto original no cambia: ahora hay dos valores de tipos distintos.', 'The original text does not change: now there are two values of different types.'),
				say('No todo se puede convertir: `int("doce")` detiene el programa con `ValueError`.', 'Not everything converts: `int("twelve")` stops the program with `ValueError`.'),
			],
			cues: (at) => [
				exit(0, 'k-int', 'k-float', 'k-str', 'k-bool', 'k-none', 'absent', 'ed-2', 'file-2', 'hl'),
				shot(0, 'shot-convert', 1500),
				enter(300, 'ed-3', 'file-3'),
				enter(700, 'hl'),
				assign(800, 1, 'source'),
				enter(1800, 'int'),
				draw(2100, 'in', 500),
				line(2300, 2),
				pulse(2900, 'int'),
				draw(3100, 'out', 500),
				enter(3600, 'result'),
				enter(at(1), 'kept'),
				pulse(at(1) + 900, 'source'),
				pulse(at(1) + 1900, 'result'),
				pulse(at(2) + 500, 'int'),
				pulse(at(2) + 1600, 'int'),
			],
		}),
		step({
			id: 'no-rounding',
			chapter: 'convert',
			title: l('int no redondea', 'int does not round'),
			captions: [
				say('Con `int(9.99)` no redondea: descarta la parte decimal y queda 9.', '`int(9.99)` does not round: it drops the decimals and leaves 9.'),
				say('Para redondear está `round`, que devuelve 10.', 'To round there is `round`, which gives back 10.'),
			],
			cues: (at) => [
				exit(0, 'kept', 'source', 'result'),
				enter(300, 'source2'),
				line(500, 6),
				type(600, 'c-0', 600),
				line(1500, 7),
				pulse(2000, 'int'),
				enter(2400, 'result2', 'cut'),
				type(2800, 'c-1', 250),
				line(3500, 8),
				type(4000, 'c-2', 250),
				line(at(1), 9),
				draw(at(1) + 100, 'to-round', 600),
				enter(at(1) + 500, 'round'),
				draw(at(1) + 900, 'from-round', 400),
				enter(at(1) + 1400, 'result3'),
				type(at(1) + 1800, 'c-3', 300),
			],
		}),

		// ─── Scene 5. f-strings ─────────────────────────────────────────────
		step({
			id: 'fstring',
			chapter: 'fstring',
			title: l('Huecos que se llenan', 'Holes that get filled'),
			captions: [
				say('Con una `f` delante de las comillas, lo que va entre llaves se reemplaza por su valor.', 'With an `f` before the quotes, what is between braces is replaced by its value.'),
				say('Python toma el valor de `unidades` y el de `producto` y los coloca en el texto.', 'Python takes the value of `units` and of `product` and places them in the text.'),
				say('Después de `:` indicas el formato: `.2f` muestra dos decimales.', 'After `:` you set the format: `.2f` shows two decimals.'),
			],
			cues: (at) => [
				exit(0, 'cut', 'source2', 'int', 'result2', 'round', 'result3', 'in', 'out', 'to-round', 'from-round', 'c-0', 'c-1', 'c-2', 'c-3', 'ed-3', 'file-3', 'hl'),
				shot(0, 'shot-text', 1500),
				enter(300, 'ed-4', 'file-4'),
				enter(700, 'hl'),
				assign(800, 1, 'h-product'),
				assign(1500, 2, 'h-price'),
				assign(2200, 3, 'h-units'),
				line(3300, 5),
				type(3700, 'f-0', 400),
				line(at(1), 6),
				enter(at(1), 's-1', 'hole-1', 's-2', 'hole-2', 's-3'),
				enter(at(1) + 500, 'in-units', 'in-product'),
				move(at(1) + 900, 'in-units', 'hole-units', 1100),
				exit(at(1) + 1200, 'hole-1'),
				move(at(1) + 2200, 'in-product', 'hole-product', 1100),
				exit(at(1) + 2500, 'hole-2'),
				enter(at(1) + 3800, 'filled'),
				type(at(1) + 3800, 'f-1', 700),
				line(at(2), 7),
				pulse(at(2) + 500, 'h-price'),
				enter(at(2) + 1200, 'decimals'),
				type(at(2) + 1800, 'f-2', 600),
			],
		}),

		// ─── Scene 6. Summing up ────────────────────────────────────────────
		step({
			id: 'close',
			chapter: 'close',
			title: l('Nombres, valores y tipos', 'Names, values and types'),
			captions: [
				say('El nombre apunta a un valor, y el valor es quien tiene el tipo.', 'The name points at a value, and the value is what has the type.'),
				say('Convertir crea otro valor, y la f-string muestra los que ya tienes.', 'Converting builds another value, and the f-string shows the ones you have.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'fx', 'in-units', 'in-product', 's-1', 's-2', 's-3', 'filled', 'decimals', 'h-units', 'h-product', 'h-price', 'f-0', 'f-1', 'f-2', 'ed-4', 'file-4', 'hl'),
				enter(400, 'ed', 'file', 'v-product', 'v-27', 't-product', 't-price'),
				move(400, 't-price', 'tag-27', 10),
				pulse(1800, 't-product'),
				pulse(2600, 't-price'),
				pulse(at(1) + 200, 'v-product'),
				enter(at(1) + 500, 'source', 'int', 'result'),
				draw(at(1) + 900, 'in', 400),
				draw(at(1) + 1300, 'out', 400),
				pulse(at(1) + 2200, 'result'),
			],
		}),
	],
};
