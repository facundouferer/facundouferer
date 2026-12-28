import { enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text, Tone } from '../types';

// Story: one row of cells with numbered places. The row is read by position, then changed
// in place; a second name points to that very row, `copy` builds another one, and a tuple
// is a sealed row that can only be unpacked.

/** A cell of a list. */
const cell = (id: string, x: number, y: number, top: Text, tone: Tone = 'flow', w = 52, travels = false): SceneItem => ({
	kind: 'box',
	id,
	x,
	y,
	w,
	d: 26,
	h: 16,
	tone,
	top,
	travels,
});

const tag = (id: string, x: number, y: number, text: Text): SceneItem => ({
	kind: 'group',
	id,
	x,
	y,
	travels: true,
	items: [
		{ kind: 'shape', id: `${id}-string`, x: 0, y: 0, d: 'M0 14 V36', tone: 'violet' },
		{ kind: 'chip', id: `${id}-pill`, x: 0, y: 0, lines: [text], tone: 'violet', mono: true },
	],
});

const small = (id: string, x: number, y: number, text: string, tone: Tone = 'flow'): SceneItem => ({ kind: 'text', id, x, y, text, look: 'value', tone });

const FRUIT_X = [466, 582, 698, 814];
const FRUITS = [l('"manzana"', '"apple"'), l('"pera"', '"pear"'), l('"uva"', '"grape"'), l('"kiwi"', '"kiwi"')];
const SLOT_X = [446, 576, 706, 836];
const NUM_X = [466, 582, 698, 814];

export const film: Film = {
	slug: 'listas-y-tuplas-python',
	course: 'python',
	lesson: 'listas-y-tuplas',
	title: l('Una fila de casilleros', 'A row of slots'),
	description: l(
		'Un corto sobre una fila numerada: se lee por posición, se modifica en el mismo lugar, dos nombres pueden apuntar a ella, `copy` crea otra y una tupla no cambia.',
		'A short film about a numbered row: read by position, changed in place, two names may point to it, `copy` builds another one and a tuple never changes.',
	),
	language: 'python',
	programs: [
		{
			file: l('frutas.py', 'fruits.py'),
			source: l(
				`frutas = ["manzana", "pera", "uva", "kiwi"]

print(frutas)
print(len(frutas))
print(frutas[0])
print(frutas[-1])
print(frutas[1:3])`,
				`fruits = ["apple", "pear", "grape", "kiwi"]

print(fruits)
print(len(fruits))
print(fruits[0])
print(fruits[-1])
print(fruits[1:3])`,
			),
		},
		{
			file: l('tareas.py', 'tasks.py'),
			source: l(
				`tareas = ["comprar", "cocinar"]

tareas.append("limpiar")
tareas.insert(0, "despertar")
tareas[1] = "comprar pan"
tareas.remove("cocinar")
ultima = tareas.pop()

print(tareas)`,
				`tasks = ["shop", "cook"]

tasks.append("clean")
tasks.insert(0, "wake up")
tasks[1] = "buy bread"
tasks.remove("cook")
last = tasks.pop()

print(tasks)`,
			),
		},
		{
			file: l('alias.py', 'alias.py'),
			source: l(
				`original = [1, 2, 3]
alias = original
copia = original.copy()

alias.append(4)

print(original)
print(copia)
print(alias is original, copia is original)`,
				`original = [1, 2, 3]
alias = original
duplicate = original.copy()

alias.append(4)

print(original)
print(duplicate)
print(alias is original, duplicate is original)`,
			),
		},
		{
			file: l('punto.py', 'point.py'),
			source: l(
				`punto = (4, 7)
x, y = punto
print(x, y)

x, y = y, x
print(x, y)`,
				`point = (4, 7)
x, y = point
print(x, y)

x, y = y, x
print(x, y)`,
			),
		},
	],
	console: [
		{ id: 'f-0', row: 0, text: '4' },
		{ id: 'f-1', row: 1, text: l('manzana', 'apple') },
		{ id: 'f-2', row: 2, text: 'kiwi' },
		{ id: 'f-3', row: 3, text: l("['pera', 'uva']", "['pear', 'grape']") },
		{ id: 't-0', row: 0, text: l("['despertar', 'comprar pan']", "['wake up', 'buy bread']") },
		{ id: 'a-0', row: 0, text: '[1, 2, 3, 4]' },
		{ id: 'a-1', row: 1, text: '[1, 2, 3]' },
		{ id: 'a-2', row: 2, text: 'True False' },
		{ id: 'p-0', row: 0, text: '4 7' },
		{ id: 'p-1', row: 1, text: '7 4' },
	],
	scene: [
		// Fruits
		...FRUITS.map((top, i) => cell(`fruit-${i}`, FRUIT_X[i], 280, top)),
		...FRUIT_X.map((x, i) => small(`i-${i}`, x, 340, String(i))),
		...FRUIT_X.map((x, i) => small(`n-${i}`, x, 368, String(i - 4), 'violet')),
		tag('t-fruits', 640, 190, l('frutas', 'fruits')),
		{ kind: 'text', id: 'from-end', x: 640, y: 398, text: l('los negativos cuentan desde el final', 'negatives count from the end'), tone: 'violet' },
		cell('slice-1', 582, 510, l('"pera"', '"pear"'), 'violet'),
		cell('slice-2', 698, 510, l('"uva"', '"grape"'), 'violet'),
		{ kind: 'chip', id: 'new-list', x: 640, y: 580, lines: [l('lista nueva: [1:3] no incluye el 3', 'new list: [1:3] excludes 3')], tone: 'violet' },

		// Tasks
		cell('shop', SLOT_X[0], 280, l('comprar', 'shop'), 'flow', 62, true),
		cell('cook', SLOT_X[1], 280, l('cocinar', 'cook'), 'flow', 62, true),
		cell('clean', SLOT_X[2], 280, l('limpiar', 'clean'), 'flow', 62, true),
		cell('wake', SLOT_X[0], 280, l('despertar', 'wake up'), 'violet', 62, true),
		cell('bread', SLOT_X[1], 280, l('comprar pan', 'buy bread'), 'violet', 62, true),
		tag('t-tasks', 640, 190, l('tareas', 'tasks')),
		{ kind: 'chip', id: 'same-list', x: 640, y: 400, lines: [l('la misma lista cambia', 'the same list changes')], tone: 'flow' },
		{ kind: 'text', id: 'last-name', x: 836, y: 520, text: l('ultima', 'last'), tone: 'violet' },

		// Alias and copy
		...[1, 2, 3, 4].map((n) => cell(`o-${n}`, NUM_X[n - 1], 260, String(n), n === 4 ? 'violet' : 'flow', 40)),
		...[1, 2, 3].map((n) => cell(`c-${n}`, NUM_X[n - 1], 500, String(n), 'steel', 40)),
		tag('t-original', 520, 180, 'original'),
		tag('t-alias', 644, 180, 'alias'),
		tag('t-copy', 582, 420, l('copia', 'duplicate')),
		{ kind: 'chip', id: 'one-list', x: 640, y: 330, lines: [l('dos nombres, una sola lista', 'two names, one single list')], tone: 'magenta' },
		{ kind: 'chip', id: 'another', x: 640, y: 580, lines: [l('copy crea otra lista', 'copy builds another list')], tone: 'flow' },
		{ kind: 'chip', id: 'shallow', x: 640, y: 640, lines: [l('superficial: las listas internas se comparten', 'shallow: inner lists stay shared')], tone: 'magenta' },

		// The same tuple, below the list, for the summing up
		{ kind: 'shape', id: 'seal-2', x: 500, y: 430, d: 'M0 0 H280 V120 H0 Z', tone: 'violet' },
		cell('four-2', 570, 480, '4', 'violet', 40),
		cell('seven-2', 710, 480, '7', 'violet', 40),
		{ kind: 'text', id: 'point-2', x: 640, y: 406, text: l('punto: una tupla', 'point: a tuple'), tone: 'violet' },

		// Tuple
		{ kind: 'shape', id: 'seal', x: 500, y: 190, d: 'M0 0 H280 V120 H0 Z', tone: 'violet' },
		cell('four', 570, 240, '4', 'violet', 40),
		cell('seven', 710, 240, '7', 'violet', 40),
		{ kind: 'text', id: 'point-name', x: 640, y: 166, text: l('punto: una tupla', 'point: a tuple'), tone: 'violet' },
		cell('x', 540, 480, 'x', 'steel', 40),
		cell('y', 740, 480, 'y', 'steel', 40),
		cell('vx', 570, 350, '4', 'flow', 30, true),
		cell('vy', 710, 350, '7', 'flow', 30, true),
		{ kind: 'chip', id: 'no-change', x: 640, y: 596, lines: [l('punto[0] = 1 da TypeError', 'point[0] = 1 raises TypeError')], tone: 'magenta', mono: true },
		{ kind: 'chip', id: 'unpack', x: 640, y: 548, lines: [l('desempaquetado: cada nombre recibe uno', 'unpacking: each name gets one')], tone: 'flow' },
	],
	anchors: [
		...SLOT_X.map((x, i) => ({ id: `slot-${i}`, x, y: 280 })),
		{ id: 'popped', x: 836, y: 470 },
		{ id: 'gone', x: 576, y: 400 },
		{ id: 'below-x', x: 540, y: 405 },
		{ id: 'below-y', x: 740, y: 405 },
	],
	shots: [
		{ id: 'shot-fruit', x: 640, y: 380, zoom: 1.2 },
		{ id: 'shot-tasks', x: 640, y: 340, zoom: 1.2 },
		{ id: 'shot-alias', x: 640, y: 390, zoom: 1.14 },
		{ id: 'shot-tuple', x: 640, y: 350, zoom: 1.2 },
	],
	start: 'fruit-0',
	answers: [
		{ question: '¿En qué índice está el primer elemento?', es: 'los índices empiezan en 0', en: 'indexes start at 0' },
		{ question: '¿Una rebanada incluye el final?', es: 'no incluye el final', en: 'excludes the end' },
		{ question: '¿Qué hacen append y pop?', es: 'y `pop` quita el último y lo devuelve', en: 'and `pop` removes the last one and returns it' },
		{ question: '¿b = a copia la lista?', es: 'asignar no copia', en: 'assigning does not copy' },
		{ question: '¿Qué hace copy?', es: 'crea otra lista', en: 'builds another list' },
		{ question: '¿Se puede modificar una tupla?', es: 'una tupla no se puede modificar', en: 'a tuple cannot be modified' },
	],
	chapters: [
		{ id: 'index', label: l('Índices', 'Indexes') },
		{ id: 'slice', label: l('Rebanadas', 'Slices') },
		{ id: 'change', label: l('Modificar', 'Modify') },
		{ id: 'alias', label: l('Alias y copia', 'Alias and copy') },
		{ id: 'tuple', label: l('Tuplas', 'Tuples') },
		{ id: 'close', label: l('En resumen', 'Summing up') },
	],
	steps: [
		// ─── Scene 1. Positions ─────────────────────────────────────────────
		step({
			id: 'index',
			chapter: 'index',
			title: l('Cada elemento tiene su lugar', 'Each element has its place'),
			captions: [
				say('Una lista guarda muchos valores, en orden, bajo un solo nombre.', 'A list keeps many values, in order, under a single name.'),
				say('Los índices empiezan en 0: `frutas[0]` es la primera fruta.', 'Indexes start at 0: `fruits[0]` is the first fruit.'),
				say('Los negativos cuentan desde el final: `-1` es el último.', 'Negative ones count from the end: `-1` is the last one.'),
			],
			cues: (at) => [
				shot(0, 'shot-fruit', 1500),
				enter(300, 'hl', 'fx', 't-fruits'),
				line(400, 1),
				enter(700, 'fruit-0', 'fruit-1', 'fruit-2', 'fruit-3'),
				move(700, 'fx', 'a-fruit-0', 400),
				line(2200, 4),
				type(2400, 'f-0', 200),
				pulse(2500, 'fruit-0', 'fruit-1', 'fruit-2', 'fruit-3'),
				enter(at(1), 'i-0', 'i-1', 'i-2', 'i-3'),
				line(at(1) + 400, 5),
				move(at(1) + 400, 'fx', 'a-fruit-0', 400),
				pulse(at(1) + 900, 'fruit-0'),
				type(at(1) + 1300, 'f-1', 300),
				enter(at(2), 'n-0', 'n-1', 'n-2', 'n-3', 'from-end'),
				line(at(2) + 500, 6),
				move(at(2) + 500, 'fx', 'a-fruit-3', 600),
				pulse(at(2) + 1100, 'fruit-3'),
				type(at(2) + 1500, 'f-2', 300),
			],
		}),

		// ─── Scene 2. A slice ───────────────────────────────────────────────
		step({
			id: 'slice',
			chapter: 'slice',
			title: l('Una rebanada', 'A slice'),
			captions: [
				say('`[1:3]` toma desde la posición 1 hasta antes de la 3: no incluye el final.', '`[1:3]` takes from position 1 up to before 3: it excludes the end.'),
				say('El resultado es una lista nueva, con `"pera"` y `"uva"`.', 'The result is a new list, with `"pear"` and `"grape"`.'),
				say('Pedir un índice que no existe produce `IndexError`.', 'Asking for an index that does not exist raises `IndexError`.'),
			],
			cues: (at) => [
				line(200, 7),
				pulse(700, 'i-1'),
				pulse(1300, 'i-3'),
				pulse(2000, 'fruit-1', 'fruit-2'),
				enter(at(1), 'slice-1', 'slice-2', 'new-list'),
				move(at(1), 'fx', 'a-slice-1', 700),
				type(at(1) + 900, 'f-3', 500),
				pulse(at(1) + 2200, 'slice-1', 'slice-2'),
				pulse(at(2) + 400, 'n-0'),
				pulse(at(2) + 1400, 'fruit-3'),
				pulse(at(2) + 2400, 'i-3'),
			],
		}),

		// ─── Scene 3. Changing the list ─────────────────────────────────────
		step({
			id: 'add',
			chapter: 'change',
			title: l('Se modifica en el lugar', 'It changes in place'),
			captions: [
				say('Las listas son mutables: `append` agrega al final de la misma lista.', 'Lists are mutable: `append` adds to the end of the same list.'),
				say('`insert(0, ...)` abre lugar al principio y corre a los demás.', '`insert(0, ...)` opens a spot at the start and shifts the rest.'),
				say('Con `tareas[1] = ...` reemplazas el elemento de la posición 1.', 'With `tasks[1] = ...` you replace the element in position 1.'),
			],
			cues: (at) => [
				exit(0, 'fruit-0', 'fruit-1', 'fruit-2', 'fruit-3', 'i-0', 'i-1', 'i-2', 'i-3', 'n-0', 'n-1', 'n-2', 'n-3', 'from-end', 'slice-1', 'slice-2', 'new-list', 't-fruits', 'f-0', 'f-1', 'f-2', 'f-3', 'ed', 'file', 'fx', 'hl'),
				shot(0, 'shot-tasks', 1500),
				enter(300, 'ed-2', 'file-2', 't-tasks'),
				enter(600, 'hl'),
				line(600, 1),
				enter(800, 'shop', 'cook', 'same-list'),
				line(at(0) + 2500, 3),
				enter(at(0) + 2900, 'clean'),
				line(at(1), 4),
				move(at(1) + 400, 'shop', 'slot-1', 700),
				move(at(1) + 400, 'cook', 'slot-2', 700),
				move(at(1) + 400, 'clean', 'slot-3', 700),
				enter(at(1) + 1200, 'wake'),
				line(at(2), 5),
				swap(at(2) + 900, 'shop', 'bread'),
				pulse(at(2) + 2200, 'bread'),
			],
		}),
		step({
			id: 'remove',
			chapter: 'change',
			title: l('Quitar elementos', 'Taking elements out'),
			captions: [
				say('`remove` borra la primera aparición de un valor: aquí, `"cocinar"`.', '`remove` deletes the first occurrence of a value: here, `"cook"`.'),
				say('`append` agrega al final, y `pop` quita el último y lo devuelve.', '`append` adds at the end, and `pop` removes the last one and returns it.'),
				say('Cuidado: `sort` devuelve `None`, así que no escribas `lista = lista.sort()`.', 'Careful: `sort` returns `None`, so never write `list = list.sort()`.'),
			],
			cues: (at) => [
				line(100, 6),
				exit(900, 'cook'),
				move(1400, 'clean', 'slot-2', 700),
				line(at(1), 7),
				move(at(1) + 700, 'clean', 'popped', 1000),
				enter(at(1) + 1400, 'last-name'),
				line(at(1) + 3000, 9),
				type(at(1) + 3200, 't-0', 700),
				pulse(at(2) + 500, 'wake', 'bread'),
				pulse(at(2) + 2200, 't-tasks'),
			],
		}),

		// ─── Scene 4. Alias and copy ────────────────────────────────────────
		step({
			id: 'alias',
			chapter: 'alias',
			title: l('Dos nombres, una lista', 'Two names, one list'),
			captions: [
				say('Aquí asignar no copia: `alias = original` pone otra etiqueta en la misma lista.', 'Here assigning does not copy: `alias = original` hangs another tag on the same list.'),
				say('`original.copy()`, en cambio, crea otra lista con los mismos valores.', '`original.copy()`, instead, builds another list with the same values.'),
			],
			cues: (at) => [
				exit(0, 'wake', 'bread', 'clean', 'same-list', 'last-name', 't-tasks', 't-0', 'ed-2', 'file-2', 'hl'),
				shot(0, 'shot-alias', 1500),
				enter(300, 'ed-3', 'file-3'),
				enter(600, 'hl'),
				line(600, 1),
				enter(800, 'o-1', 'o-2', 'o-3', 't-original'),
				line(2500, 2),
				enter(3000, 't-alias', 'one-list'),
				line(at(1), 3),
				enter(at(1) + 500, 'c-1', 'c-2', 'c-3', 't-copy', 'another'),
				pulse(at(1) + 1900, 'c-1', 'c-2', 'c-3'),
			],
		}),
		step({
			id: 'append',
			chapter: 'alias',
			title: l('El cambio se ve en ambos', 'Both see the change'),
			captions: [
				say('`alias.append(4)` cambia la única lista: `original` también ve el 4.', '`alias.append(4)` changes the only list: `original` sees the 4 too.'),
				say('La copia sigue con tres elementos, porque es otra lista.', 'The copy still has three elements, because it is another list.'),
				say('La copia es superficial: las listas que hay dentro se siguen compartiendo.', 'The copy is shallow: lists inside it are still shared.'),
			],
			cues: (at) => [
				line(100, 5),
				enter(700, 'o-4'),
				pulse(1600, 't-alias'),
				line(2500, 7),
				pulse(2900, 't-original'),
				type(3200, 'a-0', 500),
				line(at(1), 8),
				pulse(at(1) + 500, 'c-3'),
				type(at(1) + 900, 'a-1', 500),
				line(at(1) + 2200, 9),
				type(at(1) + 2600, 'a-2', 500),
				enter(at(2) + 300, 'shallow'),
				pulse(at(2) + 1700, 'shallow'),
			],
		}),

		// ─── Scene 5. Tuples ────────────────────────────────────────────────
		step({
			id: 'tuple',
			chapter: 'tuple',
			title: l('Una fila sellada', 'A sealed row'),
			captions: [
				say('Entre paréntesis: una tupla no se puede modificar, así que `punto[0] = 1` falla.', 'In parentheses: a tuple cannot be modified, so `point[0] = 1` fails.'),
				say('`x, y = punto` la desempaqueta: cada nombre recibe un valor.', '`x, y = point` unpacks it: each name gets one value.'),
				say('`x, y = y, x` intercambia los valores en una línea.', '`x, y = y, x` swaps the values in one line.'),
			],
			cues: (at) => [
				exit(0, 'o-1', 'o-2', 'o-3', 'o-4', 'c-1', 'c-2', 'c-3', 't-original', 't-alias', 't-copy', 'one-list', 'another', 'shallow', 'a-0', 'a-1', 'a-2', 'ed-3', 'file-3', 'hl'),
				shot(0, 'shot-tuple', 1500),
				enter(300, 'ed-4', 'file-4'),
				enter(600, 'hl'),
				line(600, 1),
				enter(800, 'seal', 'four', 'seven', 'point-name'),
				enter(2400, 'no-change'),
				pulse(3800, 'four', 'seven'),
				line(at(1), 2),
				enter(at(1) + 200, 'x', 'y', 'vx', 'vy', 'unpack'),
				move(at(1) + 600, 'vx', 'below-x', 900),
				move(at(1) + 600, 'vy', 'below-y', 900),
				line(at(1) + 2200, 3),
				type(at(1) + 2400, 'p-0', 300),
				line(at(2), 5),
				move(at(2) + 500, 'vx', 'below-y', 1100),
				move(at(2) + 500, 'vy', 'below-x', 1100),
				line(at(2) + 2000, 6),
				type(at(2) + 2200, 'p-1', 300),
			],
		}),

		// ─── Scene 6. Summing up ────────────────────────────────────────────
		step({
			id: 'close',
			chapter: 'close',
			title: l('Lista o tupla', 'List or tuple'),
			captions: [
				say('Usa una lista cuando los datos cambian: se accede y modifica por posición.', 'Use a list when data changes: you read and modify it by position.'),
				say('Usa una tupla cuando los datos van juntos y no deben cambiar.', 'Use a tuple when data belongs together and must not change.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'x', 'y', 'vx', 'vy', 'unpack', 'no-change', 'p-0', 'p-1', 'ed-4', 'file-4', 'hl', 'seal', 'four', 'seven', 'point-name'),
				enter(400, 'ed-3', 'file-3', 'o-1', 'o-2', 'o-3', 'o-4', 't-original', 't-alias'),
				pulse(1200, 'o-1', 'o-2', 'o-3', 'o-4'),
				pulse(2400, 't-original'),
				pulse(3200, 't-alias'),
				enter(at(1), 'seal-2', 'four-2', 'seven-2', 'point-2'),
				pulse(at(1) + 900, 'four-2', 'seven-2'),
				pulse(at(1) + 2200, 'point-2'),
			],
		}),
	],
};
