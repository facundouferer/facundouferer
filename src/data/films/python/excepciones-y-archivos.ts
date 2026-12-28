import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: where the flow goes when something fails. A board with two routes: values that
// work go down the left side, failures jump to `except`, and `finally` is on both ways.
// The same idea then protects files: `with` always closes, a missing file is an except.

/** A value goes into `try` and comes out through one of the two routes. */
const attempt = (at: number, chip: string): Cues[] => [move(at, chip, 'p-top', 1), enter(at + 50, chip), move(at + 250, chip, 'p-try', 600), pulse(at + 850, 'try')];

export const film: Film = {
	slug: 'excepciones-y-archivos-python',
	course: 'python',
	lesson: 'excepciones-y-archivos',
	title: l('La ruta del error: excepciones y archivos', 'The error route: exceptions and files'),
	description: l(
		'Un corto sobre a dónde salta el flujo cuando algo falla: `try`, `except`, `else`, `finally` y `raise`, y cómo `with` cierra un archivo pase lo que pase.',
		'A short film about where the flow jumps when something fails: `try`, `except`, `else`, `finally` and `raise`, and how `with` closes a file no matter what.',
	),
	language: 'python',
	programs: [
		{
			file: l('convertir.py', 'convert.py'),
			source: l(
				`for texto in ["42", "cuarenta"]:
    try:
        numero = int(texto)
        print(f"Doble: {numero * 2}")
    except ValueError:
        print(f"{texto!r} no es un número")

print("El programa continúa")`,
				`for text in ["42", "forty"]:
    try:
        number = int(text)
        print(f"Double: {number * 2}")
    except ValueError:
        print(f"{text!r} is not a number")

print("The program goes on")`,
			),
		},
		{
			file: l('dividir.py', 'divide.py'),
			source: l(
				`def dividir(a, b):
    try:
        resultado = int(a) / int(b)
    except ZeroDivisionError:
        print("No se puede dividir por cero")
    except ValueError as error:
        print(f"Dato inválido: {error}")
    else:
        print(f"Resultado: {resultado}")
    finally:
        print("Operación terminada")

dividir("10", "4")
dividir("10", "0")
dividir("x", "2")`,
				`def divide(a, b):
    try:
        result = int(a) / int(b)
    except ZeroDivisionError:
        print("Cannot divide by zero")
    except ValueError as error:
        print(f"Invalid data: {error}")
    else:
        print(f"Result: {result}")
    finally:
        print("Operation finished")

divide("10", "4")
divide("10", "0")
divide("x", "2")`,
			),
		},
		{
			file: l('retirar.py', 'withdraw.py'),
			source: l(
				`def retirar(saldo, monto):
    if monto <= 0:
        raise ValueError("el monto debe ser positivo")
    if monto > saldo:
        raise ValueError("saldo insuficiente")
    return saldo - monto

try:
    print(retirar(500, 200))
    print(retirar(500, 900))
except ValueError as error:
    print(f"Error: {error}")`,
				`def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("the amount must be positive")
    if amount > balance:
        raise ValueError("insufficient funds")
    return balance - amount

try:
    print(withdraw(500, 200))
    print(withdraw(500, 900))
except ValueError as error:
    print(f"Error: {error}")`,
			),
		},
		{
			file: l('compras.py', 'shopping.py'),
			source: l(
				`from pathlib import Path

ruta = Path("compras.txt")

with open(ruta, "w", encoding="utf-8") as archivo:
    archivo.write("pan\\n")
    archivo.write("café\\n")

with open(ruta, "a", encoding="utf-8") as archivo:
    archivo.write("ñoquis\\n")

with open(ruta, encoding="utf-8") as archivo:
    for numero, linea in enumerate(archivo, start=1):
        print(numero, linea.strip())`,
				`from pathlib import Path

path = Path("shopping.txt")

with open(path, "w", encoding="utf-8") as file:
    file.write("bread\\n")
    file.write("café\\n")

with open(path, "a", encoding="utf-8") as file:
    file.write("jalapeño\\n")

with open(path, encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        print(number, line.strip())`,
			),
		},
		{
			file: l('config.py', 'config.py'),
			source: l(
				`from pathlib import Path

try:
    contenido = Path("config.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    contenido = "tema=claro"
    print("No hay configuración; uso la predeterminada")

print(contenido)`,
				`from pathlib import Path

try:
    content = Path("config.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    content = "theme=light"
    print("No configuration; using the default")

print(content)`,
			),
		},
	],
	console: [
		{ id: 'c-84', row: 0, text: l('Doble: 84', 'Double: 84') },
		{ id: 'c-nan', row: 1, text: l("'cuarenta' no es un número", "'forty' is not a number") },
		{ id: 'c-go', row: 2, text: l('El programa continúa', 'The program goes on') },
		{ id: 'd-res', row: 0, text: l('Resultado: 2.5', 'Result: 2.5') },
		{ id: 'd-end1', row: 1, text: l('Operación terminada', 'Operation finished') },
		{ id: 'd-zero', row: 2, text: l('No se puede dividir por cero', 'Cannot divide by zero') },
		{ id: 'd-end2', row: 3, text: l('Operación terminada', 'Operation finished') },
		{ id: 'd-bad', row: 0, text: l("Dato inválido: invalid literal for int() with base 10: 'x'", "Invalid data: invalid literal for int() with base 10: 'x'") },
		{ id: 'd-end3', row: 1, text: l('Operación terminada', 'Operation finished') },
		{ id: 'r-300', row: 0, text: '300' },
		{ id: 'r-err', row: 1, text: l('Error: saldo insuficiente', 'Error: insufficient funds') },
		{ id: 'f-1', row: 0, text: l('1 pan', '1 bread') },
		{ id: 'f-2', row: 1, text: '2 café' },
		{ id: 'f-3', row: 2, text: l('3 ñoquis', '3 jalapeño') },
		{ id: 'g-no', row: 0, text: l('No hay configuración; uso la predeterminada', 'No configuration; using the default') },
		{ id: 'g-def', row: 1, text: l('tema=claro', 'theme=light') },
	],
	scene: [
		// The board: the normal route on the left, the error route on the right
		{ kind: 'track', id: 'ok', points: [[640, 210], [500, 330], [640, 440], [640, 536]] },
		{ kind: 'track', id: 'bad', points: [[640, 210], [780, 330], [640, 440]], tone: 'magenta' },
		{ kind: 'box', id: 'try', x: 640, y: 208, w: 64, d: 34, h: 22, tone: 'flow', top: 'try', front: '2' },
		{ kind: 'box', id: 'except', x: 780, y: 328, w: 62, d: 32, tone: 'violet', top: 'except', front: '5' },
		{ kind: 'box', id: 'next', x: 640, y: 536, w: 72, d: 34, top: 'print', front: '8', label: l('el programa sigue', 'the program goes on') },
		{ kind: 'box', id: 'else', x: 500, y: 328, w: 62, d: 32, tone: 'flow', top: 'else', front: '8' },
		{ kind: 'box', id: 'finally', x: 640, y: 444, w: 66, d: 34, top: 'finally', front: '10' },
		{ kind: 'chip', id: 't-42', x: 640, y: 130, travels: true, mono: true, lines: ['"42"'], tone: 'flow' },
		{ kind: 'chip', id: 't-word', x: 640, y: 130, travels: true, mono: true, lines: [l('"cuarenta"', '"forty"')], tone: 'flow' },
		{ kind: 'chip', id: 'a1', x: 640, y: 130, travels: true, mono: true, lines: ['"10", "4"'], tone: 'flow' },
		{ kind: 'chip', id: 'a2', x: 640, y: 130, travels: true, mono: true, lines: ['"10", "0"'], tone: 'flow' },
		{ kind: 'chip', id: 'a3', x: 640, y: 130, travels: true, mono: true, lines: ['"x", "2"'], tone: 'flow' },
		{ kind: 'chip', id: 'e-value', x: 640, y: 208, travels: true, mono: true, lines: ['ValueError'], tone: 'magenta' },
		{ kind: 'chip', id: 'e-zero', x: 640, y: 208, travels: true, mono: true, lines: ['ZeroDivisionError'], tone: 'magenta' },
		{ kind: 'chip', id: 'w-ok', x: 640, y: 130, travels: true, mono: true, lines: ['500, 200'], tone: 'flow' },
		{ kind: 'chip', id: 'w-bad', x: 640, y: 130, travels: true, mono: true, lines: ['500, 900'], tone: 'flow' },
		{ kind: 'chip', id: 'raised', x: 640, y: 208, travels: true, mono: true, lines: [l('saldo insuficiente', 'insufficient funds')], tone: 'magenta' },
		{ kind: 'chip', id: 'got-300', x: 500, y: 328, travels: true, mono: true, lines: ['300'], tone: 'flow' },

		// The file
		{
			kind: 'table',
			id: 'file-t',
			x: 500,
			y: 290,
			rowH: 40,
			name: l('compras.txt', 'shopping.txt'),
			cols: [280],
			header: [l('líneas del archivo', 'lines of the file')],
			rows: [[l('pan', 'bread')], ['café'], [l('ñoquis', 'jalapeño')]],
			marks: [
				{ id: 'm0', row: 0, tone: 'flow' },
				{ id: 'm1', row: 1, tone: 'flow' },
				{ id: 'm2', row: 2, tone: 'flow' },
			],
		},
		{ kind: 'chip', id: 'mode-w', x: 640, y: 190, lines: [l('abierto en "w": crea o reemplaza', 'open in "w": create or replace')], tone: 'magenta' },
		{ kind: 'chip', id: 'mode-a', x: 640, y: 190, lines: [l('abierto en "a": agrega al final', 'open in "a": append at the end')], tone: 'flow' },
		{ kind: 'chip', id: 'mode-r', x: 640, y: 190, lines: [l('abierto para leer: modo "r"', 'open for reading: mode "r"')], tone: 'flow' },
		{ kind: 'chip', id: 'closed', x: 640, y: 500, lines: [l('with terminó: archivo cerrado', 'with ended: file closed')], tone: 'violet' },

		// The missing file
		{ kind: 'box', id: 'missing', x: 500, y: 260, w: 84, d: 42, h: 36, tone: 'ghost', name: l('config.txt', 'config.txt'), label: l('no existe', 'does not exist') },
		{ kind: 'box', id: 'rescue', x: 780, y: 340, w: 74, d: 38, h: 30, tone: 'violet', top: 'except', front: '5' },
		{ kind: 'box', id: 'content', x: 640, y: 500, w: 84, d: 40, h: 26, tone: 'violet', name: l('contenido', 'content'), values: [l('tema=claro', 'theme=light')] },
		{ kind: 'chip', id: 'nofile', x: 500, y: 260, travels: true, mono: true, lines: ['FileNotFoundError'], tone: 'magenta' },
		{ kind: 'chip', id: 'def-v', x: 780, y: 340, travels: true, mono: true, lines: [l('"tema=claro"', '"theme=light"')], tone: 'violet' },
	],
	anchors: [
		{ id: 'p-top', x: 640, y: 130 },
		{ id: 'p-try', x: 640, y: 168 },
		{ id: 'p-except', x: 780, y: 286 },
		{ id: 'p-else', x: 500, y: 286 },
		{ id: 'p-finally', x: 640, y: 402 },
		{ id: 'p-next', x: 640, y: 492 },
		{ id: 'fx-try', x: 726, y: 204 },
		{ id: 'fx-except', x: 710, y: 268 },
		{ id: 'fx-else', x: 570, y: 268 },
		{ id: 'fx-finally', x: 730, y: 444 },
		{ id: 'fx-next', x: 732, y: 536 },
		{ id: 'p-rescue', x: 780, y: 290 },
		{ id: 'p-content', x: 640, y: 504 },
	],
	shots: [
		{ id: 'shot-board', x: 640, y: 362, zoom: 1.3 },
		{ id: 'shot-file', x: 640, y: 340, zoom: 1.36 },
	],
	start: 'try',
	answers: [
		{ question: '¿Qué pasa cuando algo falla dentro del try?', es: 'salta al `except`', en: 'jumps to `except`' },
		{ question: '¿Cuándo se ejecuta else?', es: 'solo si no hubo excepción', en: 'only when there was no exception' },
		{ question: '¿Cuándo se ejecuta finally?', es: 'se ejecuta siempre', en: 'always runs' },
		{ question: '¿Qué hace raise?', es: 'la excepción sube', en: 'the exception climbs' },
		{ question: '¿Qué garantiza with?', es: 'cierra el archivo', en: 'closes the file' },
		{ question: '¿Qué pasa si el archivo no existe?', es: 'filenotfounderror', en: 'filenotfounderror' },
	],
	chapters: [
		{ id: 'try', label: l('try y except', 'try and except') },
		{ id: 'else', label: l('else y finally', 'else and finally') },
		{ id: 'raise', label: l('raise', 'raise') },
		{ id: 'write', label: l('with', 'with') },
		{ id: 'read', label: l('Leer', 'Reading') },
		{ id: 'missing', label: l('Si no existe', 'If missing') },
	],
	steps: [
		step({
			id: 'two-routes',
			chapter: 'try',
			title: l('Dos caminos', 'Two routes'),
			captions: [
				say('`int("42")` funciona: el bloque `try` sigue normal y muestra el doble.', '`int("42")` works: the `try` block goes on as normal and prints the double.'),
				say('`int("cuarenta")` lanza un `ValueError`: el flujo salta al `except`.', '`int("forty")` raises a `ValueError`: the flow jumps to `except`.'),
				say('El error quedó manejado, así que el programa continúa hasta el final.', 'The error was handled, so the program carries on to the end.'),
			],
			cues: (at) => [
				shot(0, 'shot-board', 1400),
				draw(200, 'ok', 1000),
				enter(500, 'try', 'except', 'next'),
				draw(900, 'bad', 900),
				enter(1100, 'hl'),
				move(100, 'fx', 'fx-try', 1),
				enter(1100, 'fx'),
				line(1100, 1),
				attempt(1500, 't-42'),
				line(1900, 3),
				move(3200, 't-42', 'p-finally', 900),
				move(3200, 'fx', 'fx-finally', 900),
				line(3300, 4),
				type(3700, 'c-84', 500),
				exit(4600, 't-42'),
				line(at(1) - 200, 1),
				move(at(1) - 200, 'fx', 'fx-try', 500),
				attempt(at(1), 't-word'),
				line(at(1) + 500, 3),
				exit(at(1) + 1900, 't-word'),
				enter(at(1) + 1950, 'e-value'),
				move(at(1) + 2300, 'e-value', 'p-except', 900),
				move(at(1) + 2300, 'fx', 'fx-except', 900),
				line(at(1) + 2600, 5),
				pulse(at(1) + 3200, 'except'),
				line(at(1) + 3900, 6),
				type(at(1) + 4200, 'c-nan', 600),
				exit(at(2), 'e-value'),
				line(at(2) + 300, 8),
				move(at(2) + 300, 'fx', 'fx-next', 900),
				pulse(at(2) + 600, 'next'),
				type(at(2) + 1000, 'c-go', 600),
			],
		}),
		step({
			id: 'else-finally',
			chapter: 'else',
			title: l('Cuando sale bien', 'When it works'),
			captions: [
				say('`else` se ejecuta solo si no hubo excepción: 10 entre 4 da 2.5.', '`else` runs only when there was no exception: 10 over 4 gives 2.5.'),
				say('`finally` se ejecuta siempre, por cualquiera de los dos caminos.', '`finally` always runs, on either of the two routes.'),
			],
			cues: (at) => [
				exit(0, 'c-84', 'c-nan', 'c-go', 'next', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2', 'else', 'finally'),
				move(500, 'fx', 'fx-try', 600),
				line(700, 13),
				attempt(1000, 'a1'),
				line(1800, 3),
				move(2800, 'a1', 'p-else', 800),
				move(2800, 'fx', 'fx-else', 800),
				line(2900, 8),
				pulse(3600, 'else'),
				line(3900, 9),
				type(4200, 'd-res', 500),
				move(at(1), 'a1', 'p-finally', 800),
				move(at(1), 'fx', 'fx-finally', 800),
				line(at(1) + 100, 10),
				pulse(at(1) + 800, 'finally'),
				line(at(1) + 1200, 11),
				type(at(1) + 1500, 'd-end1', 500),
				exit(at(1) + 2600, 'a1'),
			],
		}),
		step({
			id: 'two-errors',
			chapter: 'else',
			title: l('Cada error con su except', 'Each error, its except'),
			captions: [
				say('Dividir por cero salta a su `except`, se saltea `else` y pasa por `finally`.', 'Dividing by zero jumps to its `except`, skips `else` and goes through `finally`.'),
				say('Con `"x"` falla `int`: otro `except` recibe el objeto del error con `as`.', 'With `"x"`, `int` fails: another `except` receives the error object with `as`.'),
			],
			cues: (at) => [
				line(0, 14),
				move(0, 'fx', 'fx-try', 600),
				attempt(100, 'a2'),
				line(900, 3),
				exit(1400, 'a2'),
				enter(1450, 'e-zero'),
				move(1700, 'e-zero', 'p-except', 700),
				move(1700, 'fx', 'fx-except', 700),
				line(1800, 4),
				type(2500, 'd-zero', 400),
				move(3000, 'e-zero', 'p-finally', 700),
				move(3000, 'fx', 'fx-finally', 700),
				line(3200, 11),
				type(3600, 'd-end2', 400),
				exit(at(1) - 600, 'e-zero'),
				exit(at(1), 'd-res', 'd-end1', 'd-zero', 'd-end2'),
				line(at(1) + 100, 15),
				move(at(1) + 100, 'fx', 'fx-try', 600),
				attempt(at(1) + 300, 'a3'),
				exit(at(1) + 1600, 'a3'),
				move(at(1) + 1600, 'e-value', 'p-try', 1),
				enter(at(1) + 1700, 'e-value'),
				move(at(1) + 2000, 'e-value', 'p-except', 800),
				move(at(1) + 2000, 'fx', 'fx-except', 800),
				line(at(1) + 2100, 6),
				line(at(1) + 2900, 7),
				type(at(1) + 3200, 'd-bad', 800),
				move(at(1) + 4200, 'e-value', 'p-finally', 700),
				move(at(1) + 4200, 'fx', 'fx-finally', 700),
				line(at(1) + 4300, 11),
				type(at(1) + 4900, 'd-end3', 400),
			],
		}),
		step({
			id: 'raise',
			chapter: 'raise',
			title: l('Avisar que no se puede', 'Saying it cannot be done'),
			captions: [
				say('Con 500 y 200, `retirar` cumple su trabajo y devuelve 300.', 'With 500 and 200, `withdraw` does its job and returns 300.'),
				say('Con 900 no puede: `raise` lanza un `ValueError` y la función termina.', 'With 900 it cannot: `raise` throws a `ValueError` and the function ends.'),
				say('La excepción sube hasta el `except` que rodea la llamada.', 'The exception climbs up to the `except` around the call.'),
			],
			cues: (at) => [
				exit(0, 'e-value', 'else', 'finally', 'd-bad', 'd-end3', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3'),
				line(600, 9),
				move(600, 'fx', 'fx-try', 600),
				attempt(800, 'w-ok'),
				line(1900, 6),
				exit(2200, 'w-ok'),
				enter(2250, 'got-300'),
				line(2800, 9),
				type(3100, 'r-300', 400),
				exit(at(1) - 300, 'got-300'),
				line(at(1), 10),
				attempt(at(1) + 200, 'w-bad'),
				line(at(1) + 1400, 4),
				line(at(1) + 2400, 5),
				exit(at(1) + 2600, 'w-bad'),
				enter(at(1) + 2700, 'raised'),
				pulse(at(1) + 2900, 'raised'),
				move(at(2), 'raised', 'p-except', 1200),
				move(at(2), 'fx', 'fx-except', 1200),
				line(at(2) + 500, 11),
				pulse(at(2) + 1300, 'except'),
				line(at(2) + 1900, 12),
				type(at(2) + 2200, 'r-err', 600),
			],
		}),
		step({
			id: 'write',
			chapter: 'write',
			title: l('Escribir con with', 'Writing with with'),
			captions: [
				say('En modo `"w"` el archivo se crea o se reemplaza, y `write` guarda líneas.', 'In `"w"` mode the file is created or replaced, and `write` stores lines.'),
				say('Al salir del bloque, `with` cierra el archivo, incluso si hubo un error.', 'On leaving the block, `with` closes the file, even if there was an error.'),
				say('En modo `"a"` lo nuevo se agrega al final, sin borrar lo anterior.', 'In `"a"` mode new content is added at the end, keeping what was there.'),
			],
			cues: (at) => [
				shot(0, 'shot-file', 1400),
				exit(0, 'fx', 'raised', 'try', 'except', 'ok', 'bad', 'r-300', 'r-err', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4'),
				line(700, 3),
				enter(900, 'file-t'),
				line(1800, 5),
				enter(2000, 'mode-w'),
				line(2900, 6),
				enter(3100, 'file-t-r0'),
				line(3900, 7),
				enter(4100, 'file-t-r1'),
				line(at(1), 5),
				exit(at(1) + 300, 'mode-w'),
				enter(at(1) + 500, 'closed'),
				line(at(2), 9),
				exit(at(2), 'closed'),
				enter(at(2) + 200, 'mode-a'),
				line(at(2) + 1200, 10),
				enter(at(2) + 1500, 'file-t-r2'),
				pulse(at(2) + 2200, 'file-t-r2'),
			],
		}),
		step({
			id: 'read',
			chapter: 'read',
			title: l('Línea por línea', 'Line by line'),
			captions: [
				say('Al leer, el `for` toma el archivo línea por línea, sin cargarlo entero.', 'When reading, the `for` takes the file line by line, without loading it whole.'),
				say('Cada línea se muestra con su número; después `with` vuelve a cerrar.', 'Each line is printed with its number; then `with` closes the file again.'),
			],
			cues: (at) => [
				exit(0, 'mode-a'),
				line(200, 12),
				enter(400, 'mode-r'),
				line(1600, 13),
				pulse(2200, 'file-t-r0'),
				enter(3000, 'file-t-m0'),
				line(3600, 14),
				type(3900, 'f-1', 400),
				line(at(1) - 300, 13),
				exit(at(1), 'file-t-m0'),
				enter(at(1) + 100, 'file-t-m1'),
				line(at(1) + 400, 14),
				type(at(1) + 700, 'f-2', 400),
				line(at(1) + 1400, 13),
				exit(at(1) + 1500, 'file-t-m1'),
				enter(at(1) + 1600, 'file-t-m2'),
				line(at(1) + 2000, 14),
				type(at(1) + 2300, 'f-3', 400),
				exit(at(1) + 3300, 'file-t-m2', 'mode-r'),
				enter(at(1) + 3500, 'closed'),
			],
		}),
		step({
			id: 'missing',
			chapter: 'missing',
			title: l('Intentar y capturar', 'Try and catch'),
			captions: [
				say('`config.txt` no existe: intentar leerlo lanza `FileNotFoundError`.', '`config.txt` does not exist: trying to read it raises `FileNotFoundError`.'),
				say('El `except` pone un valor predeterminado y el programa sigue con él.', 'The `except` sets a default value and the program goes on with it.'),
				say('Captura tipos concretos, allí donde puedas hacer algo útil.', 'Catch specific types, at the place where you can do something useful.'),
			],
			cues: (at) => [
				exit(0, 'closed', 'file-t', 'file-t-r0', 'file-t-r1', 'file-t-r2', 'f-1', 'f-2', 'f-3', 'ed-4', 'file-4'),
				enter(400, 'ed-5', 'file-5', 'missing'),
				line(900, 4),
				pulse(1600, 'missing'),
				enter(2400, 'nofile'),
				enter(2800, 'rescue'),
				move(3300, 'nofile', 'p-rescue', 1100),
				line(3600, 5),
				exit(at(1), 'nofile'),
				line(at(1), 6),
				enter(at(1) + 200, 'content', 'def-v'),
				move(at(1) + 600, 'def-v', 'p-content', 1100),
				swap(at(1) + 1800, 'def-v', 'content-v0'),
				line(at(1) + 2400, 7),
				type(at(1) + 2700, 'g-no', 600),
				line(at(1) + 3500, 9),
				type(at(1) + 3800, 'g-def', 400),
				pulse(at(2) + 500, 'rescue'),
				wide(at(2) + 1200, 2000),
			],
		}),
	],
};
