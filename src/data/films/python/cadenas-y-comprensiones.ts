import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: data goes through a pipeline and something new comes out; what went in stays as
// it was. A string is never edited, `split` and `join` cut and glue it, a comprehension
// filters and transforms a row of values, and a generator hands them out only once.

const NUMBERS = [1, 2, 3, 4, 5, 6];
const colX = (i: number) => 440 + i * 80;

export const film: Film = {
	slug: 'cadenas-y-comprensiones-python',
	course: 'python',
	lesson: 'cadenas-y-comprensiones',
	title: l('Entra un dato, sale uno nuevo: cadenas', 'Data in, new data out: strings'),
	description: l(
		'Un corto sobre una línea de montaje: las cadenas no se modifican, `split` y `join` cortan y unen, una comprensión filtra y transforma y un generador se agota.',
		'A short film on an assembly line: strings are never modified, `split` and `join` cut and glue, a comprehension filters and transforms and a generator runs out.',
	),
	language: 'python',
	programs: [
		{
			file: l('limpiar.py', 'clean.py'),
			source: l(
				`palabra = "Python"
print(palabra[0], palabra[-1], palabra[1:4])

entrada = "  Hola Mundo  "
limpia = entrada.strip()
print(f"[{limpia}]")
print(limpia.lower())
print(limpia.upper())
print(limpia.replace("Mundo", "equipo"))
print(limpia.startswith("Hola"), limpia.endswith("!"))
print(limpia.find("Mundo"), limpia.count("o"))
print(f"[{entrada}]")`,
				`word = "Python"
print(word[0], word[-1], word[1:4])

raw = "  Hello World  "
clean = raw.strip()
print(f"[{clean}]")
print(clean.lower())
print(clean.upper())
print(clean.replace("World", "team"))
print(clean.startswith("Hello"), clean.endswith("!"))
print(clean.find("World"), clean.count("o"))
print(f"[{raw}]")`,
			),
		},
		{
			file: l('campos.py', 'fields.py'),
			source: l(
				`linea = "ana;30;Mendoza"
campos = linea.split(";")
print(campos)

frase = "  uno   dos tres "
print(frase.split())

print(" - ".join(campos))`,
				`line = "anna;30;Mendoza"
fields = line.split(";")
print(fields)

phrase = "  one   two three "
print(phrase.split())

print(" - ".join(fields))`,
			),
		},
		{
			file: l('numeros.py', 'numbers.py'),
			source: l(
				`numeros = [1, 2, 3, 4, 5, 6]

cuadrados = [n ** 2 for n in numeros]
pares = [n for n in numeros if n % 2 == 0]`,
				`numbers = [1, 2, 3, 4, 5, 6]

squares = [n ** 2 for n in numbers]
evens = [n for n in numbers if n % 2 == 0]`,
			),
		},
		{
			file: l('nombres.py', 'names.py'),
			source: l(
				`crudos = [" ana ", "", "LUIS", "  "]
nombres = [n.strip().title() for n in crudos if n.strip()]
print(nombres)`,
				`raw_names = [" anna ", "", "LUKE", "  "]
names = [n.strip().title() for n in raw_names if n.strip()]
print(names)`,
			),
		},
		{
			file: l('precios.py', 'prices.py'),
			source: l(
				`precios = [1200, 300, 4500]

print(sum(p for p in precios if p > 1000))
print(any(p > 4000 for p in precios))
print(all(p > 500 for p in precios))

generador = (p * 2 for p in precios)
print(list(generador))
print(list(generador))`,
				`prices = [1200, 300, 4500]

print(sum(p for p in prices if p > 1000))
print(any(p > 4000 for p in prices))
print(all(p > 500 for p in prices))

generator = (p * 2 for p in prices)
print(list(generator))
print(list(generator))`,
			),
		},
	],
	console: [
		{ id: 'o-clean', row: 0, text: l('[Hola Mundo]', '[Hello World]') },
		{ id: 'o-lower', row: 1, text: l('hola mundo', 'hello world') },
		{ id: 'o-repl', row: 2, text: l('Hola equipo', 'Hello team') },
		{ id: 'o-raw', row: 3, text: l('[  Hola Mundo  ]', '[  Hello World  ]') },
		{ id: 'o-fields', row: 0, text: l("['ana', '30', 'Mendoza']", "['anna', '30', 'Mendoza']") },
		{ id: 'o-join', row: 1, text: l('ana - 30 - Mendoza', 'anna - 30 - Mendoza') },
		{ id: 'o-names', row: 0, text: l("['Ana', 'Luis']", "['Anna', 'Luke']") },
		{ id: 'o-sum', row: 0, text: '5700' },
		{ id: 'o-list', row: 1, text: '[2400, 600, 9000]' },
		{ id: 'o-empty', row: 2, text: '[]' },
	],
	scene: [
		// Scene 1: the original is never touched
		{ kind: 'track', id: 'l1', points: [[640, 240], [640, 350]], arrow: true },
		{ kind: 'box', id: 'raw', x: 640, y: 204, w: 100, d: 36, h: 22, name: l('entrada', 'raw'), values: [l('··Hola Mundo··', '··Hello World··')] },
		{ kind: 'text', id: 'dots', x: 640, y: 270, text: l('· es un espacio', '· is a space'), look: 'small', tone: 'ghost' },
		{ kind: 'box', id: 'clean', x: 640, y: 392, w: 92, d: 34, h: 20, tone: 'flow', name: l('limpia', 'clean'), values: [l('Hola Mundo', 'Hello World')] },
		{ kind: 'chip', id: 'm-strip', x: 726, y: 298, lines: ['strip()'], tone: 'violet', mono: true },
		{ kind: 'track', id: 'l2', points: [[590, 420], [520, 500]], arrow: true, tone: 'violet' },
		{ kind: 'track', id: 'l3', points: [[690, 420], [760, 500]], arrow: true, tone: 'violet' },
		{ kind: 'box', id: 'lower', x: 514, y: 544, w: 82, d: 32, tone: 'violet', label: l('lower()', 'lower()'), values: [l('hola mundo', 'hello world')] },
		{ kind: 'box', id: 'repl', x: 766, y: 544, w: 84, d: 32, tone: 'violet', label: l('replace()', 'replace()'), values: [l('Hola equipo', 'Hello team')] },

		// Scene 2: cut and glue
		{ kind: 'box', id: 'text', x: 640, y: 190, w: 106, d: 36, h: 22, name: l('linea', 'line'), values: [l('ana;30;Mendoza', 'anna;30;Mendoza')] },
		{ kind: 'chip', id: 'cut', x: 640, y: 272, lines: [l('split(";"): corta en cada ;', 'split(";"): cuts at every ;')], tone: 'violet' },
		{ kind: 'box', id: 'slot-0', x: 510, y: 372, w: 50, d: 28, tone: 'ghost', label: l('[0]', '[0]') },
		{ kind: 'box', id: 'slot-1', x: 640, y: 372, w: 50, d: 28, tone: 'ghost', label: l('[1]', '[1]') },
		{ kind: 'box', id: 'slot-2', x: 770, y: 372, w: 50, d: 28, tone: 'ghost', label: l('[2]', '[2]') },
		{ kind: 'chip', id: 'f0', x: 640, y: 190, travels: true, mono: true, lines: [l("'ana'", "'anna'")], tone: 'flow' },
		{ kind: 'chip', id: 'f1', x: 640, y: 190, travels: true, mono: true, lines: ["'30'"], tone: 'flow' },
		{ kind: 'chip', id: 'f2', x: 640, y: 190, travels: true, mono: true, lines: ["'Mendoza'"], tone: 'flow' },
		{ kind: 'chip', id: 'glue', x: 640, y: 450, lines: [l('" - ".join: une con ese separador', '" - ".join: glues with that separator')], tone: 'violet' },
		{ kind: 'box', id: 'joined', x: 640, y: 540, w: 122, d: 38, h: 22, tone: 'violet', values: [l('ana - 30 - Mendoza', 'anna - 30 - Mendoza')] },

		// Scene 3: a comprehension, one value at a time
		{ kind: 'text', id: 'in-name', x: 640, y: 156, text: l('numeros', 'numbers'), look: 'mono' },
		{ kind: 'box', id: 'op', x: 640, y: 340, w: 76, d: 40, h: 34, tone: 'violet', values: ['n ** 2', 'n % 2 == 0'] },
		{ kind: 'text', id: 'out-sq', x: 640, y: 556, text: l('cuadrados', 'squares'), look: 'mono', tone: 'violet' },
		{ kind: 'text', id: 'out-ev', x: 640, y: 556, text: l('pares', 'evens'), look: 'mono', tone: 'violet' },
		...NUMBERS.map((n, i) => ({ kind: 'chip' as const, id: `n-${n}`, x: colX(i), y: 190, travels: true, mono: true, lines: [String(n)], tone: 'flow' as const })),
		...NUMBERS.map((n, i) => ({ kind: 'chip' as const, id: `sq-${n}`, x: colX(i), y: 510, mono: true, lines: [String(n * n)], tone: 'violet' as const })),
		...[1, 3, 5].map((n) => ({ kind: 'chip' as const, id: `no-${n}`, x: colX(n - 1), y: 430, mono: true, lines: [`${n} ✕`], tone: 'magenta' as const })),

		// Scene 4: filter first, then transform
		{ kind: 'gate', id: 'gate', x: 640, y: 350, tone: 'violet', height: 70 },
		{ kind: 'text', id: 'gate-text', x: 640, y: 376, text: 'if n.strip()', look: 'mono', tone: 'violet' },
		{ kind: 'chip', id: 'w0', x: 460, y: 190, travels: true, mono: true, lines: [l("' ana '", "' anna '")], tone: 'flow' },
		{ kind: 'chip', id: 'w1', x: 580, y: 190, travels: true, mono: true, lines: ["''"], tone: 'flow' },
		{ kind: 'chip', id: 'w2', x: 700, y: 190, travels: true, mono: true, lines: [l("'LUIS'", "'LUKE'")], tone: 'flow' },
		{ kind: 'chip', id: 'w3', x: 820, y: 190, travels: true, mono: true, lines: ["'··'"], tone: 'flow' },
		{ kind: 'chip', id: 'x1', x: 580, y: 290, mono: true, lines: ["'' ✕"], tone: 'magenta' },
		{ kind: 'chip', id: 'x3', x: 820, y: 290, mono: true, lines: ["'··' ✕"], tone: 'magenta' },
		{ kind: 'chip', id: 'title', x: 640, y: 420, lines: ['strip().title()'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'r0', x: 560, y: 510, mono: true, lines: [l("'Ana'", "'Anna'")], tone: 'violet' },
		{ kind: 'chip', id: 'r2', x: 720, y: 510, mono: true, lines: [l("'Luis'", "'Luke'")], tone: 'violet' },

		// Scene 5: a generator hands each value out once
		{ kind: 'box', id: 'p0', x: 520, y: 200, w: 48, d: 28, values: ['1200'] },
		{ kind: 'box', id: 'p1', x: 640, y: 200, w: 48, d: 28, values: ['300'] },
		{ kind: 'box', id: 'p2', x: 760, y: 200, w: 48, d: 28, values: ['4500'] },
		{ kind: 'box', id: 'gen', x: 640, y: 344, w: 86, d: 42, h: 36, tone: 'violet', top: 'p * 2', name: l('generador', 'generator') },
		{ kind: 'box', id: 'gen-done', x: 640, y: 344, w: 86, d: 42, h: 36, tone: 'ghost', name: l('agotado', 'used up') },
		{ kind: 'chip', id: 'g0', x: 640, y: 350, travels: true, mono: true, lines: ['2400'], tone: 'flow' },
		{ kind: 'chip', id: 'g1', x: 640, y: 350, travels: true, mono: true, lines: ['600'], tone: 'flow' },
		{ kind: 'chip', id: 'g2', x: 640, y: 350, travels: true, mono: true, lines: ['9000'], tone: 'flow' },
		{ kind: 'box', id: 'list', x: 640, y: 530, w: 120, d: 38, h: 22, tone: 'flow', label: l('list(generador)', 'list(generator)'), values: ['[2400, 600, 9000]', '[]'] },
	],
	anchors: [
		{ id: 's0', x: 510, y: 372 },
		{ id: 's1', x: 640, y: 372 },
		{ id: 's2', x: 770, y: 372 },
		{ id: 'op0', x: 640, y: 278 },
		...NUMBERS.map((n, i) => ({ id: `top-${n}`, x: colX(i), y: 190 })),
		...NUMBERS.map((n, i) => ({ id: `low-${n}`, x: colX(i), y: 510 })),
		{ id: 'gate-0', x: 460, y: 290 },
		{ id: 'gate-1', x: 580, y: 290 },
		{ id: 'gate-2', x: 700, y: 290 },
		{ id: 'gate-3', x: 820, y: 290 },
		{ id: 'mid-0', x: 560, y: 420 },
		{ id: 'mid-2', x: 720, y: 420 },
		{ id: 'end-0', x: 560, y: 510 },
		{ id: 'end-2', x: 720, y: 510 },
		{ id: 'bin-0', x: 540, y: 532 },
		{ id: 'bin-1', x: 640, y: 532 },
		{ id: 'bin-2', x: 740, y: 532 },
		{ id: 'gen-in', x: 640, y: 350 },
	],
	shots: [
		{ id: 'shot-clean', x: 640, y: 372, zoom: 1.32 },
		{ id: 'shot-split', x: 640, y: 372, zoom: 1.3 },
		{ id: 'shot-comp', x: 640, y: 352, zoom: 1.28 },
		{ id: 'shot-gen', x: 640, y: 370, zoom: 1.36 },
	],
	start: 'clean',
	answers: [
		{ question: '¿Un método modifica la cadena?', es: 'devuelve una cadena nueva', en: 'returns a new string' },
		{ question: '¿Qué hacen split y join?', es: 'corta el texto en una lista', en: 'cuts the text into a list' },
		{ question: '¿Qué describe una comprensión?', es: 'qué contiene la lista', en: 'what the list contains' },
		{ question: '¿Qué hace el if del final?', es: 'el `if` del final filtra', en: 'the trailing `if` filters' },
		{ question: '¿Cómo produce valores un generador?', es: 'de a uno', en: 'one at a time' },
		{ question: '¿Se puede recorrer dos veces?', es: 'se agotó', en: 'used up' },
	],
	chapters: [
		{ id: 'immutable', label: l('Inmutables', 'Immutable') },
		{ id: 'split', label: l('split y join', 'split and join') },
		{ id: 'comp', label: l('Comprensión', 'Comprehension') },
		{ id: 'filter', label: l('Filtrar', 'Filtering') },
		{ id: 'clean', label: l('Limpiar', 'Cleaning') },
		{ id: 'gen', label: l('Generador', 'Generator') },
	],
	steps: [
		step({
			id: 'strip',
			chapter: 'immutable',
			title: l('El original no se toca', 'The original stays'),
			captions: [
				say('Esta cadena llega con espacios en los extremos.', 'This string arrives with spaces at both ends.'),
				say('`strip()` devuelve una cadena nueva sin ellos, que guardamos en `limpia`.', '`strip()` returns a new string without them, which we store in `clean`.'),
				say('`entrada` sigue igual: las cadenas no se pueden modificar.', '`raw` is still the same: strings cannot be modified.'),
			],
			cues: (at) => [
				shot(0, 'shot-clean', 1400),
				enter(300, 'raw', 'raw-v0', 'dots'),
				enter(700, 'hl'),
				line(700, 4),
				pulse(1500, 'raw'),
				draw(at(1), 'l1', 700),
				line(at(1), 5),
				enter(at(1) + 500, 'm-strip'),
				enter(at(1) + 1100, 'clean', 'fx'),
				enter(at(1) + 1600, 'clean-v0'),
				line(at(1) + 2600, 6),
				type(at(1) + 2900, 'o-clean', 500),
				line(at(2), 12),
				pulse(at(2) + 300, 'raw'),
				type(at(2) + 900, 'o-raw', 700),
			],
		}),
		step({
			id: 'methods',
			chapter: 'immutable',
			title: l('Cada método, una copia', 'Each method, a copy'),
			captions: [
				say('Con `lower()` pasa lo mismo: el método devuelve una cadena nueva.', 'The same happens with `lower()`: the method returns a new string.'),
				say('`replace` cambia una palabra en la copia; `limpia` conserva la suya.', '`replace` changes a word in the copy; `clean` keeps its own.'),
			],
			cues: (at) => [
				draw(0, 'l2', 600),
				run(200, 7, 'clean'),
				enter(1200, 'lower'),
				enter(1800, 'lower-v0'),
				type(2400, 'o-lower', 500),
				draw(at(1), 'l3', 600),
				run(at(1) + 200, 9, 'clean'),
				enter(at(1) + 1200, 'repl'),
				enter(at(1) + 1800, 'repl-v0'),
				type(at(1) + 2400, 'o-repl', 500),
				pulse(at(1) + 3600, 'clean'),
			],
		}),
		step({
			id: 'split',
			chapter: 'split',
			title: l('Cortar y volver a unir', 'Cut and glue back'),
			captions: [
				say('`split` corta el texto en una lista: un trozo entre cada `;`.', '`split` cuts the text into a list: one piece between each `;`.'),
				say('`join` hace lo inverso: se llama sobre el separador y une las cadenas.', '`join` does the reverse: it is called on the separator and glues the strings.'),
			],
			cues: (at) => [
				shot(0, 'shot-split', 1400),
				exit(0, 'raw', 'raw-v0', 'dots', 'l1', 'm-strip', 'clean', 'clean-v0', 'l2', 'l3', 'lower', 'lower-v0', 'repl', 'repl-v0', 'o-clean', 'o-lower', 'o-repl', 'o-raw', 'ed', 'file', 'fx', 'hl'),
				enter(400, 'ed-2', 'file-2', 'text', 'text-v0'),
				line(800, 1),
				enter(900, 'hl'),
				line(1600, 2),
				enter(1700, 'cut', 'slot-0', 'slot-1', 'slot-2'),
				enter(2400, 'f0', 'f1', 'f2'),
				move(2600, 'f0', 's0', 1000),
				move(3000, 'f1', 's1', 1000),
				move(3400, 'f2', 's2', 1000),
				line(4400, 3),
				type(4700, 'o-fields', 600),
				line(at(1), 8),
				enter(at(1) + 400, 'glue', 'joined'),
				move(at(1) + 1200, 'f0', 'bin-0', 1100),
				move(at(1) + 1500, 'f1', 'bin-1', 1100),
				move(at(1) + 1800, 'f2', 'bin-2', 1100),
				exit(at(1) + 3100, 'f0', 'f1', 'f2'),
				enter(at(1) + 3300, 'joined-v0'),
				type(at(1) + 3800, 'o-join', 600),
			],
		}),
		step({
			id: 'squares',
			chapter: 'comp',
			title: l('Una lista descrita', 'A list described'),
			captions: [
				say('Una comprensión describe qué contiene la lista: `n ** 2` para cada `n`.', 'A comprehension describes what the list contains: `n ** 2` for every `n`.'),
				say('Cada número pasa por la expresión y su resultado cae en `cuadrados`.', 'Each number goes through the expression and its result lands in `squares`.'),
			],
			cues: (at) => [
				shot(0, 'shot-comp', 1400),
				exit(0, 'text', 'text-v0', 'cut', 'slot-0', 'slot-1', 'slot-2', 'glue', 'joined', 'joined-v0', 'o-fields', 'o-join', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3', 'in-name'),
				line(700, 1),
				enter(800, ...NUMBERS.map((n) => `n-${n}`)),
				line(2400, 3),
				enter(2600, 'op', 'op-v0', 'out-sq'),
				NUMBERS.map((n, i): Cues => {
					const t = at(1) + i * 850;
					return [move(t, `n-${n}`, 'op0', 450), pulse(t + 450, 'op'), exit(t + 500, `n-${n}`), enter(t + 650, `sq-${n}`)];
				}),
				pulse(at(1) + 5300, ...NUMBERS.map((n) => `sq-${n}`)),
			],
		}),
		step({
			id: 'filter',
			chapter: 'filter',
			title: l('El if que filtra', 'The if that filters'),
			captions: [
				say('El `if` del final filtra: solo entran en `pares` los que cumplen la condición.', 'The trailing `if` filters: only those that meet the condition enter `evens`.'),
				say('1, 3 y 5 quedan afuera; 2, 4 y 6 pasan sin cambios.', '1, 3 and 5 stay out; 2, 4 and 6 go through unchanged.'),
			],
			cues: (at) => [
				exit(0, ...NUMBERS.map((n) => `sq-${n}`), 'out-sq'),
				line(200, 4),
				swap(400, 'op-v0', 'op-v1'),
				enter(600, 'out-ev'),
				NUMBERS.map((n) => [move(1000, `n-${n}`, `top-${n}`, 1), enter(1100 + n * 90, `n-${n}`)]),
				pulse(2600, 'op'),
				NUMBERS.map((n, i): Cues => {
					const t = at(1) - 1200 + i * 800;
					return n % 2
						? [move(t, `n-${n}`, 'op0', 450), exit(t + 500, `n-${n}`), enter(t + 550, `no-${n}`)]
						: [move(t, `n-${n}`, 'op0', 350), move(t + 380, `n-${n}`, `low-${n}`, 400)];
				}),
				pulse(at(1) + 3900, 'n-2', 'n-4', 'n-6'),
			],
		}),
		step({
			id: 'names',
			chapter: 'clean',
			title: l('Filtrar y transformar', 'Filter and transform'),
			captions: [
				say('Las dos partes juntas: primero el `if` descarta las cadenas vacías.', 'Both parts together: first the `if` throws away the empty strings.'),
				say('Luego `strip().title()` deja presentables las que pasaron.', 'Then `strip().title()` tidies up the ones that got through.'),
			],
			cues: (at) => [
				exit(0, 'in-name', 'op', 'op-v1', 'out-ev', 'no-1', 'no-3', 'no-5', 'n-2', 'n-4', 'n-6', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4', 'w0', 'w1', 'w2', 'w3'),
				line(700, 1),
				enter(1200, 'gate', 'gate-text'),
				line(2000, 2),
				move(2200, 'w0', 'gate-0', 900),
				move(2600, 'w1', 'gate-1', 900),
				move(3000, 'w2', 'gate-2', 900),
				move(3400, 'w3', 'gate-3', 900),
				exit(4400, 'w1', 'w3'),
				enter(4500, 'x1', 'x3'),
				enter(at(1), 'title'),
				move(at(1) + 200, 'w0', 'mid-0', 800),
				move(at(1) + 400, 'w2', 'mid-2', 800),
				pulse(at(1) + 1200, 'title'),
				exit(at(1) + 1600, 'w0', 'w2'),
				enter(at(1) + 1800, 'r0', 'r2'),
				line(at(1) + 2500, 3),
				type(at(1) + 2800, 'o-names', 600),
			],
		}),
		step({
			id: 'lazy',
			chapter: 'gen',
			title: l('Bajo pedido', 'On demand'),
			captions: [
				say('Entre paréntesis nace un generador: todavía no calculó ningún valor.', 'In parentheses a generator is born: it has not computed any value yet.'),
				say('`list` le pide los valores y él los produce de a uno.', '`list` asks for the values and it produces them one at a time.'),
			],
			cues: (at) => [
				shot(0, 'shot-gen', 1400),
				exit(0, 'gate', 'gate-text', 'x1', 'x3', 'title', 'r0', 'r2', 'o-names', 'ed-4', 'file-4'),
				enter(400, 'ed-5', 'file-5', 'p0', 'p1', 'p2', 'p0-v0', 'p1-v0', 'p2-v0'),
				line(700, 1),
				line(1400, 3),
				type(1700, 'o-sum', 400),
				line(2500, 7),
				enter(2700, 'gen'),
				pulse(3000, 'gen'),
				enter(at(1) - 400, 'list'),
				line(at(1), 8),
				[0, 1, 2].map((i): Cues => {
					const t = at(1) + 300 + i * 1200;
					return [
						pulse(t, `p${i}`),
						move(t + 100, `g${i}`, 'gen-in', 1),
						enter(t + 200, `g${i}`),
						pulse(t + 200, 'gen'),
						move(t + 400, `g${i}`, `bin-${i}`, 700),
					];
				}),
				exit(at(1) + 4200, 'g0', 'g1', 'g2'),
				enter(at(1) + 4400, 'list-v0'),
				type(at(1) + 4700, 'o-list', 600),
			],
		}),
		step({
			id: 'spent',
			chapter: 'gen',
			title: l('Solo una vuelta', 'Only one pass'),
			captions: [
				say('El segundo `list` no recibe nada: el generador ya se agotó.', 'The second `list` gets nothing: the generator is already used up.'),
				say('Por eso imprime una lista vacía. Para recorrer dos veces, guarda una lista.', 'So it prints an empty list. To walk through twice, keep a list.'),
			],
			cues: (at) => [
				line(100, 9),
				exit(600, 'gen'),
				enter(700, 'gen-done'),
				pulse(1500, 'gen-done'),
				swap(2600, 'list-v0', 'list-v1'),
				type(at(1), 'o-empty', 400),
				pulse(at(1) + 700, 'list'),
				wide(at(1) + 2200, 2000),
			],
		}),
	],
};
