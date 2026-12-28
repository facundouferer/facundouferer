import { enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text, Tone } from '../types';

// Story: you ask by name, not by position. A key travels to its drawer of a dictionary;
// entries are added, replaced and removed, a missing key has an answer with `get`, the
// same drawers count letters, and a set keeps each element only once.

const chip = (id: string, x: number, y: number, text: Text, tone: Tone = 'flow', travels = false): SceneItem => ({
	kind: 'chip',
	id,
	x,
	y,
	lines: [text],
	tone,
	mono: true,
	travels,
});

/** A value written inside a table cell, so it can be replaced. */
const cellText = (id: string, x: number, y: number, text: string): SceneItem => ({ kind: 'text', id, x, y, text, look: 'mono', tone: 'flow', align: 'start' });

/** Middle of row `i` of the 44 px tables that start at `top`. */
const rowY = (top: number, i: number) => top + 44 * (i + 1.5);

/** A key leaves its waiting spot, reaches a row and the row lights up. */
const look = (at: number, key: string, anchor: string, mark: string): Cues[] => [move(at, key, anchor, 800), enter(at + 800, mark)];

const letters = ['b', 'a', 'n', 'a', 'n', 'a'];
/** Row of the frequency table each letter belongs to. */
const ROW = { b: 0, a: 1, n: 2 } as const;

/** One turn of the counting loop: the letter goes to its row and the count changes. */
const count = (at: number, i: number, from: string | null, to: string): Cues[] => {
	const row = ROW[letters[i] as keyof typeof ROW];
	return [
		line(at, 4),
		pulse(at + 100, `letter-${i}`),
		line(at + 350, 5),
		move(at + 350, `letter-${i}`, `freq-row-${row}`, 500),
		from ? swap(at + 850, from, to) : [enter(at + 850, `freq-r${row}`, to)],
		exit(at + 1000, `letter-${i}`),
	];
};

/** Venn and set positions. */
const SPOT = {
	ana: { x: 540, y: 330 },
	luis: { x: 640, y: 400 },
	sol: { x: 540, y: 440 },
	pablo: { x: 780, y: 380 },
};

export const film: Film = {
	slug: 'diccionarios-y-conjuntos-python',
	course: 'python',
	lesson: 'diccionarios-y-conjuntos',
	title: l('Preguntar por el nombre', 'Asking by name'),
	description: l(
		'Un corto donde una clave abre su cajón: se agregan y reemplazan entradas, `get` responde a una clave ausente, se cuentan letras y un conjunto rechaza repetidos.',
		'A short film where a key opens its drawer: entries are added and replaced, `get` answers for a missing key, letters are counted and a set turns down repeats.',
	),
	language: 'python',
	programs: [
		{
			file: l('contacto.py', 'contact.py'),
			source: l(
				`contacto = {"nombre": "Marta", "telefono": "351-555", "edad": 41}

print(contacto["nombre"])
contacto["ciudad"] = "Salta"
contacto["edad"] = 42
del contacto["telefono"]
print(contacto)
print(len(contacto))`,
				`contact = {"name": "Martha", "phone": "351-555", "age": 41}

print(contact["name"])
contact["city"] = "Salta"
contact["age"] = 42
del contact["phone"]
print(contact)
print(len(contact))`,
			),
		},
		{
			file: l('precios.py', 'prices.py'),
			source: l(
				`precios = {"pan": 900, "leche": 1200}

if "queso" in precios:
    print(precios["queso"])
else:
    print("No hay queso")

print(precios.get("queso"))
print(precios.get("queso", 0))`,
				`prices = {"bread": 900, "milk": 1200}

if "cheese" in prices:
    print(prices["cheese"])
else:
    print("No cheese")

print(prices.get("cheese"))
print(prices.get("cheese", 0))`,
			),
		},
		{
			file: l('frecuencia.py', 'frequency.py'),
			source: l(
				`palabra = "banana"
frecuencia = {}

for letra in palabra:
    frecuencia[letra] = frecuencia.get(letra, 0) + 1

print(frecuencia)`,
				`word = "banana"
frequency = {}

for letter in word:
    frequency[letter] = frequency.get(letter, 0) + 1

print(frequency)`,
			),
		},
		{
			file: l('inscriptos.py', 'enrolled.py'),
			source: l(
				`inscriptos = ["ana", "luis", "ana", "sol"]
unicos = set(inscriptos)

print(len(inscriptos), len(unicos))
print("sol" in unicos)

unicos.add("pablo")
unicos.discard("luis")
print(sorted(unicos))`,
				`enrolled = ["anna", "luke", "anna", "sol"]
unique = set(enrolled)

print(len(enrolled), len(unique))
print("sol" in unique)

unique.add("paul")
unique.discard("luke")
print(sorted(unique))`,
			),
		},
		{
			file: l('equipos.py', 'teams.py'),
			source: l(
				`frontend = {"ana", "luis", "sol"}
backend = {"luis", "pablo"}

print(sorted(frontend | backend))
print(sorted(frontend & backend))
print(sorted(frontend - backend))`,
				`frontend = {"anna", "luke", "sol"}
backend = {"luke", "paul"}

print(sorted(frontend | backend))
print(sorted(frontend & backend))
print(sorted(frontend - backend))`,
			),
		},
	],
	console: [
		{ id: 'c-0', row: 0, text: l('Marta', 'Martha') },
		{ id: 'c-1', row: 1, text: l("{'nombre': 'Marta', 'edad': 42, 'ciudad': 'Salta'}", "{'name': 'Martha', 'age': 42, 'city': 'Salta'}") },
		{ id: 'c-2', row: 2, text: '3' },
		{ id: 'p-0', row: 0, text: l('No hay queso', 'No cheese') },
		{ id: 'p-1', row: 1, text: 'None' },
		{ id: 'p-2', row: 2, text: '0' },
		{ id: 'f-0', row: 0, text: "{'b': 1, 'a': 3, 'n': 2}" },
		{ id: 's-0', row: 0, text: '4 3' },
		{ id: 's-1', row: 1, text: 'True' },
		{ id: 's-2', row: 2, text: l("['ana', 'pablo', 'sol']", "['anna', 'paul', 'sol']") },
		{ id: 'o-0', row: 0, text: l("['ana', 'luis', 'pablo', 'sol']", "['anna', 'luke', 'paul', 'sol']") },
		{ id: 'o-1', row: 1, text: l("['luis']", "['luke']") },
		{ id: 'o-2', row: 2, text: l("['ana', 'sol']", "['anna', 'sol']") },
	],
	scene: [
		// Contact dictionary
		{
			kind: 'table',
			id: 'contact',
			x: 540,
			y: 200,
			name: l('contacto', 'contact'),
			cols: [130, 140],
			rowH: 44,
			header: [l('clave', 'key'), l('valor', 'value')],
			rows: [
				[l('"nombre"', '"name"'), l('"Marta"', '"Martha"')],
				[l('"telefono"', '"phone"'), '"351-555"'],
				[l('"edad"', '"age"'), ''],
				[l('"ciudad"', '"city"'), '"Salta"'],
			],
			marks: [
				{ id: 'm0', row: 0, tone: 'flow' },
				{ id: 'm2', row: 2, tone: 'violet' },
				{ id: 'm3', row: 3, tone: 'violet' },
			],
		},
		cellText('age-41', 680, rowY(200, 2), '41'),
		cellText('age-42', 680, rowY(200, 2), '42'),
		chip('key-name', 420, 190, l('"nombre"', '"name"'), 'flow', true),

		// Prices dictionary
		{
			kind: 'table',
			id: 'prices',
			x: 560,
			y: 280,
			name: l('precios', 'prices'),
			cols: [120, 120],
			rowH: 44,
			header: [l('clave', 'key'), l('valor', 'value')],
			rows: [
				[l('"pan"', '"bread"'), '900'],
				[l('"leche"', '"milk"'), '1200'],
			],
		},
		chip('key-cheese', 440, 210, l('"queso"', '"cheese"'), 'magenta', true),
		{ kind: 'chip', id: 'not-there', x: 640, y: 464, lines: [l('ninguna fila tiene esa clave', 'no row has that key')], tone: 'magenta' },
		{ kind: 'chip', id: 'keyerror', x: 640, y: 530, lines: [l('precios["queso"] daría KeyError', 'prices["cheese"] would raise KeyError')], tone: 'magenta', mono: true },
		{ kind: 'chip', id: 'unchanged', x: 640, y: 596, lines: [l('get no modifica el diccionario', 'get leaves the dictionary as it is')], tone: 'violet' },

		// Counting letters
		...letters.map((letter, i): SceneItem => ({ kind: 'orb', id: `letter-${i}`, x: 490 + i * 60, y: 160, r: 18, text: letter, tone: 'flow', travels: true })),
		{ kind: 'text', id: 'word-name', x: 640, y: 118, text: l('palabra', 'word'), tone: 'flow' },
		{
			kind: 'table',
			id: 'freq',
			x: 550,
			y: 260,
			name: l('frecuencia', 'frequency'),
			cols: [90, 110],
			rowH: 44,
			header: [l('letra', 'letter'), l('veces', 'count')],
			rows: [
				["'b'", ''],
				["'a'", ''],
				["'n'", ''],
			],
		},
		cellText('b-1', 650, rowY(260, 0), '1'),
		cellText('a-1', 650, rowY(260, 1), '1'),
		cellText('a-2', 650, rowY(260, 1), '2'),
		cellText('a-3', 650, rowY(260, 1), '3'),
		cellText('n-1', 650, rowY(260, 2), '1'),
		cellText('n-2', 650, rowY(260, 2), '2'),
		{ kind: 'chip', id: 'zero', x: 640, y: 500, lines: [l('get(letra, 0): si no está, parte de 0', 'get(letter, 0): if absent, starts at 0')], tone: 'violet', mono: true },

		// Sets
		{ kind: 'shape', id: 'bag', x: 640, y: 385, d: 'M-200 0 a200 120 0 1 0 400 0 a200 120 0 1 0 -400 0', tone: 'violet' },
		{ kind: 'text', id: 'bag-name', x: 640, y: 245, text: l('unicos: un conjunto', 'unique: a set'), tone: 'violet' },
		{ kind: 'shape', id: 'front', x: 580, y: 385, d: 'M-150 0 a150 130 0 1 0 300 0 a150 130 0 1 0 -300 0', tone: 'flow' },
		{ kind: 'shape', id: 'back', x: 710, y: 385, d: 'M-130 0 a130 120 0 1 0 260 0 a130 120 0 1 0 -260 0', tone: 'violet' },
		{ kind: 'text', id: 'front-name', x: 480, y: 236, text: 'frontend', tone: 'flow' },
		{ kind: 'text', id: 'back-name', x: 790, y: 236, text: 'backend', tone: 'violet' },
		chip('s-ana', 500, 140, l('"ana"', '"anna"'), 'flow', true),
		chip('s-luis', 590, 140, l('"luis"', '"luke"'), 'flow', true),
		chip('s-ana2', 690, 140, l('"ana"', '"anna"'), 'magenta', true),
		chip('s-sol', 780, 140, '"sol"', 'flow', true),
		chip('s-pablo', 860, 290, l('"pablo"', '"paul"'), 'violet', true),
		{ kind: 'chip', id: 'repeated', x: 640, y: 582, lines: [l('repetido: no entra otra vez', 'repeated: not added twice')], tone: 'magenta' },
		{ kind: 'chip', id: 'no-order', x: 640, y: 590, lines: [l('sin posiciones: sorted para mostrar', 'no positions: sorted to show')], tone: 'flow' },
		chip('v-ana', SPOT.ana.x, SPOT.ana.y, l('"ana"', '"anna"')),
		chip('v-sol', SPOT.sol.x, SPOT.sol.y, '"sol"'),
		chip('v-luis', SPOT.luis.x, SPOT.luis.y, l('"luis"', '"luke"'), 'violet'),
		chip('v-pablo', SPOT.pablo.x, SPOT.pablo.y, l('"pablo"', '"paul"')),
		{ kind: 'chip', id: 'union', x: 640, y: 560, lines: [l('| unión: todos', '| union: everyone')], tone: 'flow' },
		{ kind: 'chip', id: 'inter', x: 640, y: 560, lines: [l('& intersección: en ambos', '& intersection: in both')], tone: 'violet' },
		{ kind: 'chip', id: 'diff', x: 640, y: 560, lines: [l('- diferencia: solo en frontend', '- difference: only in frontend')], tone: 'magenta' },
	],
	anchors: [
		{ id: 'row-name', x: 458, y: rowY(200, 0) },
		{ id: 'by-prices', x: 484, y: rowY(280, 0) },
		{ id: 'by-milk', x: 484, y: rowY(280, 1) },
		{ id: 'below-prices', x: 484, y: 464 },
		{ id: 'freq-row-0', x: 520, y: rowY(260, 0) },
		{ id: 'freq-row-1', x: 520, y: rowY(260, 1) },
		{ id: 'freq-row-2', x: 520, y: rowY(260, 2) },
		{ id: 'in-ana', x: 570, y: 340 },
		{ id: 'in-luis', x: 710, y: 340 },
		{ id: 'in-sol', x: 570, y: 430 },
		{ id: 'in-pablo', x: 710, y: 430 },
		{ id: 'bounce', x: 640, y: 536 },
		{ id: 'out-luis', x: 870, y: 500 },
	],
	shots: [
		{ id: 'shot-contact', x: 620, y: 320, zoom: 1.3 },
		{ id: 'shot-prices', x: 620, y: 410, zoom: 1.25 },
		{ id: 'shot-count', x: 640, y: 320, zoom: 1.3 },
		{ id: 'shot-set', x: 650, y: 360, zoom: 1.15 },
	],
	start: 'contact-r0',
	answers: [
		{ question: '¿Cómo se lee un valor de un diccionario?', es: 'por su clave', en: 'by its key' },
		{ question: '¿Qué hace asignar a una clave?', es: 'si la clave es nueva, la agrega', en: 'if the key is new, it adds it' },
		{ question: '¿Qué pasa al leer una clave ausente?', es: 'produce `KeyError`', en: 'raises `KeyError`' },
		{ question: '¿Qué devuelve get si no está?', es: 'devuelve `None`', en: 'returns `None`' },
		{ question: '¿Cómo se cuenta con un diccionario?', es: 'suma 1 a lo que había', en: 'adds 1 to what was there' },
		{ question: '¿Qué hace un conjunto con los repetidos?', es: 'sin duplicados', en: 'without duplicates' },
	],
	chapters: [
		{ id: 'key', label: l('Por la clave', 'By key') },
		{ id: 'change', label: l('Cambiar', 'Change') },
		{ id: 'missing', label: l('Clave ausente', 'Missing key') },
		{ id: 'count', label: l('Contar', 'Counting') },
		{ id: 'sets', label: l('Conjuntos', 'Sets') },
		{ id: 'close', label: l('En resumen', 'Summing up') },
	],
	steps: [
		// ─── Scene 1. By key ────────────────────────────────────────────────
		step({
			id: 'lookup',
			chapter: 'key',
			title: l('Preguntas por el nombre', 'You ask by name'),
			captions: [
				say('Un diccionario guarda pares clave y valor entre llaves.', 'A dictionary keeps key and value pairs between braces.'),
				say('Ya no recuerdas posiciones: pides el dato por su clave.', 'No more remembering positions: you ask for the data by its key.'),
			],
			cues: (at) => [
				shot(0, 'shot-contact', 1500),
				enter(300, 'hl', 'contact'),
				line(400, 1),
				enter(900, 'contact-r0'),
				enter(1400, 'contact-r1'),
				enter(1900, 'contact-r2', 'age-41'),
				line(at(1), 3),
				enter(at(1) + 300, 'key-name', 'fx'),
				move(at(1) + 300, 'fx', 'a-contact-r0', 400),
				look(at(1) + 900, 'key-name', 'row-name', 'contact-m0'),
				type(at(1) + 2200, 'c-0', 500),
				pulse(at(1) + 3000, 'contact-r0'),
			],
		}),

		// ─── Scene 2. Changing entries ──────────────────────────────────────
		step({
			id: 'change',
			chapter: 'change',
			title: l('Agregar, reemplazar, borrar', 'Add, replace, delete'),
			captions: [
				say('Al asignar, si la clave es nueva, la agrega: aparece `"ciudad"`.', 'On assignment, if the key is new, it adds it: `"city"` appears.'),
				say('Si ya existe, reemplaza el valor: la edad pasa de 41 a 42.', 'If it exists, it replaces the value: the age goes from 41 to 42.'),
				say('Con `del` quitas una entrada. Quedan tres, en el orden de inserción.', 'With `del` you remove an entry. Three remain, in insertion order.'),
			],
			cues: (at) => [
				exit(0, 'key-name', 'contact-m0', 'fx', 'c-0'),
				line(200, 4),
				enter(900, 'contact-r3', 'contact-m3'),
				pulse(2000, 'contact-r3'),
				line(at(1), 5),
				exit(at(1) + 300, 'contact-m3'),
				enter(at(1) + 400, 'contact-m2'),
				swap(at(1) + 1200, 'age-41', 'age-42'),
				line(at(2), 6),
				exit(at(2) + 300, 'contact-m2'),
				exit(at(2) + 900, 'contact-r1'),
				line(at(2) + 2200, 7),
				type(at(2) + 2400, 'c-1', 900),
				line(at(2) + 3600, 8),
				type(at(2) + 3700, 'c-2', 200),
			],
		}),

		// ─── Scene 3. A missing key ─────────────────────────────────────────
		step({
			id: 'missing',
			chapter: 'missing',
			title: l('Una clave que no está', 'A key that is not there'),
			captions: [
				say('`in` busca entre las claves: `"queso"` no está, así que va por `else`.', '`in` searches the keys: `"cheese"` is not there, so it goes to `else`.'),
				say('Con corchetes, leer una clave ausente produce `KeyError`.', 'With brackets, reading a missing key raises `KeyError`.'),
				say('`get` devuelve `None`, o el valor por defecto que le des: aquí, 0.', '`get` returns `None`, or the default you give it: here, 0.'),
			],
			cues: (at) => [
				exit(0, 'contact', 'contact-r0', 'contact-r2', 'contact-r3', 'age-42', 'c-1', 'c-2', 'ed', 'file', 'hl'),
				shot(0, 'shot-prices', 1500),
				enter(300, 'ed-2', 'file-2', 'prices', 'prices-r0', 'prices-r1'),
				enter(700, 'hl'),
				line(800, 1),
				line(1600, 3),
				enter(1700, 'key-cheese'),
				move(2100, 'key-cheese', 'by-prices', 600),
				pulse(2700, 'prices-r0'),
				move(2900, 'key-cheese', 'by-milk', 500),
				pulse(3400, 'prices-r1'),
				move(3600, 'key-cheese', 'below-prices', 500),
				enter(4100, 'not-there'),
				line(4400, 6),
				type(4500, 'p-0', 500),
				enter(at(1) + 200, 'keyerror'),
				pulse(at(1) + 1400, 'keyerror'),
				line(at(2), 8),
				type(at(2) + 500, 'p-1', 300),
				line(at(2) + 1800, 9),
				type(at(2) + 2300, 'p-2', 300),
				enter(at(2) + 3000, 'unchanged'),
			],
		}),

		// ─── Scene 4. Counting ──────────────────────────────────────────────
		step({
			id: 'count',
			chapter: 'count',
			title: l('Contar letras', 'Counting letters'),
			captions: [
				say('Para contar, cada letra es una clave y su valor, las veces vistas.', 'To count, each letter is a key and its value, the times seen.'),
				say('Con `get(letra, 0)`, una letra nueva parte de 0 y queda en 1.', 'With `get(letter, 0)`, a new letter starts at 0 and ends at 1.'),
			],
			cues: (at) => [
				exit(0, 'prices', 'prices-r0', 'prices-r1', 'key-cheese', 'not-there', 'keyerror', 'unchanged', 'p-0', 'p-1', 'p-2', 'ed-2', 'file-2', 'hl'),
				shot(0, 'shot-count', 1500),
				enter(300, 'ed-3', 'file-3', 'freq', 'word-name'),
				enter(600, ...letters.map((_, i) => `letter-${i}`)),
				enter(700, 'hl'),
				line(800, 2),
				count(at(1), 0, null, 'b-1'),
				enter(at(1) + 500, 'zero'),
				count(at(1) + 1700, 1, null, 'a-1'),
				count(at(1) + 3400, 2, null, 'n-1'),
			],
		}),
		step({
			id: 'repeats',
			chapter: 'count',
			title: l('La letra ya está', 'The letter is there'),
			captions: [
				say('Si la letra ya está, suma 1 a lo que había en su fila.', 'If the letter is already there, it adds 1 to what was there in its row.'),
				say('Al terminar, `"banana"` tiene una `b`, tres `a` y dos `n`.', 'At the end, `"banana"` has one `b`, three `a` and two `n`.'),
			],
			cues: (at) => [
				exit(0, 'zero'),
				exit(5200, 'word-name'),
				count(200, 3, 'a-1', 'a-2'),
				count(1900, 4, 'n-1', 'n-2'),
				count(3600, 5, 'a-2', 'a-3'),
				line(at(1), 7),
				type(at(1) + 400, 'f-0', 700),
				pulse(at(1) + 1300, 'freq-r0'),
				pulse(at(1) + 1900, 'freq-r1'),
				pulse(at(1) + 2500, 'freq-r2'),
			],
		}),

		// ─── Scene 5. Sets ──────────────────────────────────────────────────
		step({
			id: 'set',
			chapter: 'sets',
			title: l('Sin repetidos', 'No repeats'),
			captions: [
				say('Un conjunto es una colección sin duplicados y sin posiciones.', 'A set is a collection without duplicates and without positions.'),
				say('El segundo `"ana"` ya está dentro: de 4 nombres quedan 3.', 'The second `"anna"` is already inside: 4 names become 3.'),
				say('`add` agrega y `discard` quita. `sorted` lo muestra ordenado.', '`add` adds and `discard` removes. `sorted` shows it in order.'),
			],
			cues: (at) => [
				exit(0, 'freq', 'freq-r0', 'freq-r1', 'freq-r2', 'b-1', 'a-3', 'n-2', 'f-0', 'ed-3', 'file-3', 'hl'),
				shot(0, 'shot-set', 1500),
				enter(300, 'ed-4', 'file-4', 'bag', 'bag-name', 's-ana', 's-luis', 's-ana2', 's-sol'),
				enter(700, 'hl'),
				line(800, 2),
				move(1200, 's-ana', 'in-ana', 800),
				move(2000, 's-luis', 'in-luis', 800),
				move(at(1), 's-ana2', 'in-ana', 800),
				move(at(1) + 1000, 's-ana2', 'bounce', 800),
				enter(at(1) + 1600, 'repeated'),
				move(at(1) + 2000, 's-sol', 'in-sol', 800),
				line(at(1) + 3000, 4),
				type(at(1) + 3100, 's-0', 300),
				line(at(1) + 3800, 5),
				type(at(1) + 3900, 's-1', 300),
				exit(at(2), 'repeated', 's-ana2'),
				line(at(2), 7),
				enter(at(2) + 200, 's-pablo'),
				move(at(2) + 500, 's-pablo', 'in-pablo', 700),
				line(at(2) + 1600, 8),
				move(at(2) + 1800, 's-luis', 'out-luis', 800),
				exit(at(2) + 2600, 's-luis'),
				line(at(2) + 2900, 9),
				type(at(2) + 3000, 's-2', 500),
				enter(at(2) + 3300, 'no-order'),
			],
		}),
		step({
			id: 'operations',
			chapter: 'sets',
			title: l('Comparar dos grupos', 'Comparing two groups'),
			captions: [
				say('`|` une los dos grupos, sin repetir a quien está en ambos.', '`|` joins both groups, without repeating who is in both.'),
				say('`&` deja solo a quien está en los dos: `"luis"`.', '`&` keeps only who is in both: `"luke"`.'),
				say('`-` quita de `frontend` a los que están en `backend`.', '`-` takes away from `frontend` those who are in `backend`.'),
			],
			cues: (at) => [
				exit(0, 'bag', 'bag-name', 's-ana', 's-sol', 's-pablo', 'no-order', 's-0', 's-1', 's-2', 'ed-4', 'file-4', 'hl'),
				enter(300, 'ed-5', 'file-5', 'front', 'back', 'front-name', 'back-name'),
				enter(700, 'v-ana', 'v-sol', 'v-luis', 'v-pablo', 'hl'),
				line(900, 4),
				enter(1100, 'union'),
				pulse(1300, 'v-ana', 'v-sol', 'v-luis', 'v-pablo'),
				type(1900, 'o-0', 600),
				line(at(1), 5),
				swap(at(1) + 200, 'union', 'inter'),
				pulse(at(1) + 700, 'v-luis'),
				pulse(at(1) + 1700, 'v-luis'),
				type(at(1) + 2000, 'o-1', 300),
				line(at(2), 6),
				swap(at(2) + 200, 'inter', 'diff'),
				pulse(at(2) + 700, 'v-ana', 'v-sol'),
				pulse(at(2) + 1800, 'v-ana', 'v-sol'),
				type(at(2) + 2100, 'o-2', 500),
			],
		}),

		// ─── Scene 6. Summing up ────────────────────────────────────────────
		step({
			id: 'close',
			chapter: 'close',
			title: l('Clave o pertenencia', 'Key or membership'),
			captions: [
				say('Usa un diccionario cuando buscas un dato por su nombre.', 'Use a dictionary when you look something up by its name.'),
				say('Usa un conjunto cuando solo importa qué elementos hay, sin repetirlos.', 'Use a set when only which elements exist matters, with no repeats.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'diff', 'o-0', 'o-1', 'o-2', 'front', 'back', 'front-name', 'back-name', 'v-ana', 'v-sol', 'v-luis', 'v-pablo', 'ed-5', 'file-5', 'hl'),
				enter(400, 'ed', 'file', 'contact', 'contact-r0', 'contact-r2', 'contact-r3', 'age-42'),
				enter(1000, 'contact-m0'),
				pulse(1800, 'contact-r0'),
				pulse(2600, 'contact-r3'),
				enter(at(1), 'bag', 'bag-name'),
				exit(at(1), 'contact', 'contact-r0', 'contact-r2', 'contact-r3', 'age-42', 'contact-m0', 'ed', 'file'),
				enter(at(1) + 300, 'ed-4', 'file-4', 's-ana', 's-sol', 's-pablo'),
				pulse(at(1) + 1400, 's-ana', 's-sol', 's-pablo'),
				pulse(at(1) + 2600, 'bag'),
			],
		}),
	],
};
