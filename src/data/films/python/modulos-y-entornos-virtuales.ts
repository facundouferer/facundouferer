import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: code that travels from where it lives to where it is used. `import` brings a
// name into your program, your own file can be imported too (and knows whether it was
// run or imported), and a virtual environment keeps each project's packages apart.

export const film: Film = {
	slug: 'modulos-y-entornos-virtuales-python',
	course: 'python',
	lesson: 'modulos-y-entornos-virtuales',
	title: l('De dónde viene cada nombre: módulos', 'Where each name comes from: modules'),
	description: l(
		'Un corto que sigue los nombres que trae `import`, el papel de `__name__` cuando importas tu propio archivo y cómo un entorno virtual separa los paquetes.',
		'A short film that follows the names `import` brings in, the role of `__name__` when you import your own file and how a virtual environment keeps packages apart.',
	),
	language: 'python',
	programs: [
		{
			file: l('importar.py', 'importing.py'),
			source: l(
				`import math
import statistics as stats
from datetime import date, timedelta

print(math.sqrt(81))
print(math.ceil(4.2), math.floor(4.8))
print(stats.mean([7, 9, 10, 6]))

entrega = date(2026, 12, 27) + timedelta(days=10)
print(entrega)`,
				`import math
import statistics as stats
from datetime import date, timedelta

print(math.sqrt(81))
print(math.ceil(4.2), math.floor(4.8))
print(stats.mean([7, 9, 10, 6]))

delivery = date(2026, 12, 27) + timedelta(days=10)
print(delivery)`,
			),
		},
		{
			file: l('precios.py', 'prices.py'),
			source: l(
				`IVA = 0.21

def con_iva(precio):
    return round(precio * (1 + IVA), 2)`,
				`TAX = 0.21

def with_tax(price):
    return round(price * (1 + TAX), 2)`,
			),
		},
		{
			file: 'main.py',
			source: l(
				`import precios

print(precios.con_iva(1000))`,
				`import prices

print(prices.with_tax(1000))`,
			),
		},
		{
			file: l('programa.py', 'program.py'),
			source: l(
				`def con_iva(precio):
    return round(precio * 1.21, 2)

def main():
    print(con_iva(1000))
    print(__name__)

if __name__ == "__main__":
    main()`,
				`def with_tax(price):
    return round(price * 1.21, 2)

def main():
    print(with_tax(1000))
    print(__name__)

if __name__ == "__main__":
    main()`,
			),
		},
		{
			file: 'terminal',
			source: l(
				`python3 -m venv .venv
source .venv/bin/activate        # macOS y Linux
.venv\\Scripts\\Activate.ps1       # Windows PowerShell`,
				`python3 -m venv .venv
source .venv/bin/activate        # macOS and Linux
.venv\\Scripts\\Activate.ps1       # Windows PowerShell`,
			),
		},
		{
			file: 'terminal',
			source: l(
				`python -m pip install requests
python -m pip list
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt`,
				`python -m pip install requests
python -m pip list
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt`,
			),
		},
	],
	console: [
		{ id: 'o-sqrt', row: 0, text: '9.0' },
		{ id: 'o-ceil', row: 1, text: '5 4' },
		{ id: 'o-mean', row: 2, text: '8' },
		{ id: 'o-date', row: 3, text: '2027-01-06' },
		{ id: 'o-own', row: 0, text: '1210.0' },
		{ id: 'o-run', row: 0, text: '1210.0' },
		{ id: 'o-name', row: 1, text: '__main__' },
		{ id: 'o-venv', row: 0, text: '(.venv) $', look: 'cmd' },
	],
	scene: [
		// The standard library and your program
		{ kind: 'box', id: 'math', x: 512, y: 208, w: 54, d: 30, h: 26, top: 'math', front: '1' },
		{ kind: 'box', id: 'stats', x: 640, y: 208, w: 60, d: 30, h: 26, top: 'statistics', front: '2' },
		{ kind: 'box', id: 'datetime', x: 768, y: 208, w: 58, d: 30, h: 26, top: 'datetime', front: '3' },
		{ kind: 'text', id: 'lib', x: 640, y: 150, text: l('biblioteca estándar: ya viene con Python', 'standard library: ships with Python'), look: 'small', tone: 'steel' },
		{ kind: 'shape', id: 'mine', x: 640, y: 440, d: 'M0 -110 L215 0 L0 110 L-215 0 Z', tone: 'flow', dashed: true },
		{ kind: 'text', id: 'mine-name', x: 640, y: 572, text: l('tu programa', 'your program'), look: 'mono', tone: 'flow' },
		{ kind: 'chip', id: 'n-math', x: 512, y: 208, travels: true, mono: true, lines: ['math'], tone: 'flow' },
		{ kind: 'chip', id: 'n-stats', x: 640, y: 208, travels: true, mono: true, lines: ['stats'], tone: 'violet' },
		{ kind: 'chip', id: 'n-date', x: 768, y: 208, travels: true, mono: true, lines: ['date'], tone: 'violet' },
		{ kind: 'chip', id: 'n-delta', x: 768, y: 208, travels: true, mono: true, lines: ['timedelta'], tone: 'violet' },

		// Your own module
		{ kind: 'track', id: 'link', points: [[540, 300], [740, 440]], tone: 'violet' },
		{ kind: 'box', id: 'mod', x: 520, y: 270, w: 86, d: 44, h: 34, tone: 'violet', name: l('precios.py', 'prices.py'), top: l('con_iva', 'with_tax') },
		{ kind: 'text', id: 'mod-iva', x: 520, y: 376, text: l('IVA = 0.21', 'TAX = 0.21'), look: 'small', tone: 'violet' },
		{ kind: 'box', id: 'main', x: 752, y: 462, w: 80, d: 42, h: 30, tone: 'flow', name: 'main.py', top: 'print' },
		{ kind: 'chip', id: 'thousand', x: 752, y: 462, travels: true, mono: true, lines: ['1000'], tone: 'flow' },
		{ kind: 'chip', id: 'with-tax', x: 520, y: 270, travels: true, mono: true, lines: ['1210.0'], tone: 'violet' },

		// The main block
		{ kind: 'box', id: 'prog', x: 640, y: 192, w: 80, d: 40, h: 30, top: 'def', front: '1', name: l('programa.py', 'program.py') },
		{ kind: 'box', id: 'who', x: 640, y: 354, w: 106, d: 36, tone: 'flow', name: '__name__', values: ['"__main__"', l('nombre del módulo', 'module name')] },
		{ kind: 'gate', id: 'gate', x: 640, y: 458, tone: 'violet', height: 46 },
		{ kind: 'text', id: 'gate-t', x: 640, y: 480, text: '== "__main__" ?', look: 'mono', tone: 'violet' },
		{ kind: 'box', id: 'run-main', x: 640, y: 552, w: 74, d: 36, h: 24, tone: 'flow', top: 'main()', front: '9' },
		{ kind: 'chip', id: 'skip', x: 640, y: 550, lines: [l('main() no se ejecuta', 'main() does not run')], tone: 'magenta' },
		{ kind: 'chip', id: 'direct', x: 500, y: 290, lines: [l('python programa.py', 'python program.py')], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'imported', x: 780, y: 290, lines: [l('import programa', 'import program')], tone: 'violet', mono: true },

		// Two projects, two environments
		{ kind: 'shape', id: 'env-a', x: 520, y: 380, d: 'M0 -150 L112 -90 V110 L0 170 L-112 110 V-90 Z', tone: 'flow', dashed: true },
		{ kind: 'shape', id: 'env-b', x: 760, y: 380, d: 'M0 -150 L112 -90 V110 L0 170 L-112 110 V-90 Z', tone: 'violet', dashed: true },
		{ kind: 'text', id: 'proj-a', x: 520, y: 210, text: l('proyecto A: .venv', 'project A: .venv'), look: 'mono', tone: 'flow' },
		{ kind: 'text', id: 'proj-b', x: 760, y: 210, text: l('proyecto B: .venv', 'project B: .venv'), look: 'mono', tone: 'violet' },
		{ kind: 'box', id: 'py-a', x: 520, y: 320, w: 70, d: 34, top: 'python', tone: 'flow' },
		{ kind: 'box', id: 'py-b', x: 760, y: 320, w: 70, d: 34, top: 'python', tone: 'violet' },
		{ kind: 'box', id: 'lib-a', x: 520, y: 430, w: 82, d: 38, h: 24, tone: 'flow', top: l('versión 1', 'version 1'), label: l('una librería', 'a library') },
		{ kind: 'box', id: 'lib-b', x: 760, y: 430, w: 82, d: 38, h: 24, tone: 'violet', top: l('versión 2', 'version 2'), label: l('la misma librería', 'the same library') },

		// pip
		{ kind: 'box', id: 'pypi', x: 640, y: 134, w: 62, d: 32, h: 26, top: 'PyPI' },
		{ kind: 'box', id: 'req-a', x: 520, y: 430, w: 82, d: 38, h: 24, tone: 'flow', top: 'requests' },
		{ kind: 'box', id: 'req-b', x: 760, y: 430, w: 82, d: 38, h: 24, tone: 'violet', top: 'requests' },
		{ kind: 'chip', id: 'pkg', x: 640, y: 140, travels: true, mono: true, lines: ['requests'], tone: 'flow' },
		{ kind: 'chip', id: 'reqs', x: 520, y: 430, travels: true, mono: true, lines: ['requirements.txt'], tone: 'violet' },
	],
	anchors: [
		{ id: 'in-math', x: 500, y: 430 },
		{ id: 'in-stats', x: 640, y: 390 },
		{ id: 'in-date', x: 660, y: 480 },
		{ id: 'in-delta', x: 765, y: 440 },
		{ id: 'at-mod', x: 520, y: 270 },
		{ id: 'at-main', x: 752, y: 462 },
		{ id: 'at-a', x: 520, y: 434 },
		{ id: 'mid', x: 640, y: 540 },
		{ id: 'fx-math', x: 462, y: 430 },
		{ id: 'fx-stats', x: 596, y: 390 },
		{ id: 'fx-date', x: 622, y: 480 },
		{ id: 'at-b', x: 760, y: 434 },
		{ id: 'at-pypi', x: 640, y: 140 },
	],
	shots: [
		{ id: 'shot-lib', x: 640, y: 362, zoom: 1.34 },
		{ id: 'shot-own', x: 640, y: 362, zoom: 1.4 },
		{ id: 'shot-main', x: 640, y: 374, zoom: 1.28 },
		{ id: 'shot-env', x: 640, y: 362, zoom: 1.24 },
	],
	start: 'math',
	answers: [
		{ question: '¿Qué es un módulo?', es: 'un módulo es un archivo', en: 'a module is a file' },
		{ question: '¿Qué hacen las formas de import?', es: 'trae nombres concretos', en: 'brings in specific names' },
		{ question: '¿Cómo usas tu propio archivo?', es: 'importas por su nombre', en: 'import by its name' },
		{ question: '¿Cuánto vale __name__?', es: 'cuando el archivo se ejecuta directamente', en: 'when the file is run directly' },
		{ question: '¿Para qué sirve un entorno virtual?', es: 'sus propios paquetes', en: 'its own packages' },
		{ question: '¿Qué permite requirements.txt?', es: 'reproducir el entorno', en: 'reproduce the environment' },
	],
	chapters: [
		{ id: 'import', label: l('import', 'import') },
		{ id: 'forms', label: l('Las formas', 'The forms') },
		{ id: 'own', label: l('Tu módulo', 'Your module') },
		{ id: 'main', label: l('__name__', '__name__') },
		{ id: 'venv', label: l('venv', 'venv') },
		{ id: 'pip', label: l('pip', 'pip') },
	],
	steps: [
		step({
			id: 'import',
			chapter: 'import',
			title: l('Traer un módulo', 'Bringing a module in'),
			captions: [
				say('Un módulo es un archivo de Python con funciones y datos para reutilizar.', 'A module is a file of Python with functions and data you can reuse.'),
				say('`import math` deja el módulo disponible en tu programa con su nombre.', '`import math` makes the module available in your program under its name.'),
				say('Con ese nombre por delante usas `sqrt`, `ceil` y `floor`.', 'With that name in front you use `sqrt`, `ceil` and `floor`.'),
			],
			cues: (at) => [
				shot(0, 'shot-lib', 1400),
				enter(300, 'lib', 'math', 'stats', 'datetime', 'mine', 'mine-name'),
				enter(900, 'hl', 'fx'),
				pulse(1800, 'math'),
				line(at(1), 1),
				enter(at(1) + 300, 'n-math'),
				move(at(1) + 600, 'n-math', 'in-math', 1400),
				move(at(1) + 600, 'fx', 'fx-math', 1400),
				line(at(2), 5),
				pulse(at(2) + 300, 'n-math'),
				type(at(2) + 800, 'o-sqrt', 400),
				line(at(2) + 2000, 6),
				pulse(at(2) + 2200, 'n-math'),
				type(at(2) + 2600, 'o-ceil', 400),
			],
		}),
		step({
			id: 'forms',
			chapter: 'forms',
			title: l('Otras dos formas', 'Two more forms'),
			captions: [
				say('`as` le pone un alias: `statistics` entra en tu programa como `stats`.', '`as` gives it an alias: `statistics` enters your program as `stats`.'),
				say('`from datetime import` trae nombres concretos: `date` y `timedelta`.', '`from datetime import` brings in specific names: `date` and `timedelta`.'),
				say('Se usan sin prefijo: sumar 10 días al 27 de diciembre de 2026.', 'They are used with no prefix: adding 10 days to December 27, 2026.'),
			],
			cues: (at) => [
				line(100, 2),
				pulse(300, 'stats'),
				enter(600, 'n-stats'),
				move(900, 'n-stats', 'in-stats', 1300),
				move(900, 'fx', 'fx-stats', 1300),
				line(2600, 7),
				type(2900, 'o-mean', 400),
				line(at(1), 3),
				pulse(at(1) + 200, 'datetime'),
				enter(at(1) + 500, 'n-date', 'n-delta'),
				move(at(1) + 800, 'n-date', 'in-date', 1400),
				move(at(1) + 1100, 'n-delta', 'in-delta', 1400),
				move(at(1) + 800, 'fx', 'fx-date', 1400),
				line(at(2), 9),
				pulse(at(2) + 500, 'n-date'),
				pulse(at(2) + 1300, 'n-delta'),
				line(at(2) + 2400, 10),
				type(at(2) + 2700, 'o-date', 500),
			],
		}),
		step({
			id: 'own',
			chapter: 'own',
			title: l('Tu propio módulo', 'Your own module'),
			captions: [
				say('Tus archivos también son módulos: `precios.py` define `con_iva`.', 'Your files are modules too: `prices.py` defines `with_tax`.'),
				say('En `main.py`, en la misma carpeta, lo importas por su nombre, sin `.py`.', 'In `main.py`, in the same folder, you import by its name, without `.py`.'),
				say('La llamada va hasta `precios` y vuelve con el resultado: 1210.0.', 'The call goes over to `prices` and comes back with the result: 1210.0.'),
			],
			cues: (at) => [
				shot(0, 'shot-own', 1400),
				exit(0, 'lib', 'math', 'stats', 'datetime', 'mine', 'mine-name', 'n-math', 'n-stats', 'n-date', 'n-delta', 'o-sqrt', 'o-ceil', 'o-mean', 'o-date', 'ed', 'file', 'fx'),
				enter(400, 'ed-2', 'file-2', 'mod', 'mod-iva'),
				line(900, 3),
				pulse(1800, 'mod'),
				swap(at(1), 'ed-2', 'ed-3'),
				swap(at(1), 'file-2', 'file-3'),
				line(at(1) + 400, 1),
				enter(at(1) + 500, 'main'),
				draw(at(1) + 900, 'link', 900),
				line(at(2), 3),
				enter(at(2) + 200, 'thousand'),
				move(at(2) + 500, 'thousand', 'at-mod', 1100),
				exit(at(2) + 1700, 'thousand'),
				pulse(at(2) + 1700, 'mod'),
				enter(at(2) + 2300, 'with-tax'),
				move(at(2) + 2600, 'with-tax', 'at-main', 1100),
				exit(at(2) + 3900, 'with-tax'),
				type(at(2) + 4000, 'o-own', 500),
			],
		}),
		step({
			id: 'direct',
			chapter: 'main',
			title: l('Ejecutado directamente', 'Run directly'),
			captions: [
				say('Python guarda en `__name__` cómo se está usando el archivo.', 'Python stores in `__name__` how the file is being used.'),
				say('Vale `"__main__"` cuando el archivo se ejecuta directamente.', 'It is `"__main__"` when the file is run directly.'),
				say('La condición se cumple, así que `main()` imprime 1210.0 y `__main__`.', 'The condition holds, so `main()` prints 1210.0 and `__main__`.'),
			],
			cues: (at) => [
				shot(0, 'shot-main', 1400),
				exit(0, 'mod', 'mod-iva', 'main', 'link', 'o-own', 'ed-3', 'file-3'),
				enter(400, 'ed-4', 'file-4', 'prog', 'gate', 'gate-t', 'run-main'),
				line(1200, 1),
				enter(1400, 'direct'),
				enter(at(1) - 400, 'who'),
				enter(at(1), 'who-v0'),
				pulse(at(1) + 700, 'who'),
				line(at(2), 8),
				pulse(at(2) + 300, 'gate'),
				line(at(2) + 1200, 9),
				pulse(at(2) + 1500, 'run-main'),
				line(at(2) + 2200, 5),
				type(at(2) + 2500, 'o-run', 400),
				line(at(2) + 3200, 6),
				type(at(2) + 3500, 'o-name', 400),
			],
		}),
		step({
			id: 'imported',
			chapter: 'main',
			title: l('Importado, en cambio', 'Imported instead'),
			captions: [
				say('Si otro archivo lo importa, `__name__` vale el nombre del módulo.', 'If another file imports it, `__name__` holds the name of the module.'),
				say('La condición falla y no se imprime nada: solo quedan las funciones.', 'The condition fails and nothing is printed: only the functions remain.'),
			],
			cues: (at) => [
				exit(0, 'direct', 'o-run', 'o-name'),
				enter(300, 'imported'),
				line(700, 1),
				pulse(1200, 'prog'),
				swap(2200, 'who-v0', 'who-v1'),
				pulse(2900, 'who'),
				line(at(1), 8),
				pulse(at(1) + 300, 'gate'),
				exit(at(1) + 1000, 'run-main'),
				enter(at(1) + 1200, 'skip'),
				line(at(1) + 2600, 1),
				pulse(at(1) + 2900, 'prog'),
			],
		}),
		step({
			id: 'venv',
			chapter: 'venv',
			title: l('Un entorno por proyecto', 'One environment per project'),
			captions: [
				say('Dos proyectos pueden necesitar versiones distintas de la misma librería.', 'Two projects may need different versions of the same library.'),
				say('Cada entorno virtual tiene su propio intérprete y sus propios paquetes.', 'Each virtual environment has its own interpreter and its own packages.'),
				say('Actívalo y la terminal muestra `(.venv)`: `python` apunta a ese entorno.', 'Activate it and the terminal shows `(.venv)`: `python` points to that environment.'),
			],
			cues: (at) => [
				shot(0, 'shot-env', 1400),
				exit(0, 'prog', 'who', 'who-v1', 'gate', 'gate-t', 'imported', 'skip', 'ed-4', 'file-4'),
				enter(400, 'ed-5', 'file-5', 'proj-a', 'proj-b'),
				enter(900, 'lib-a'),
				enter(1800, 'lib-b'),
				line(at(1), 1),
				enter(at(1) + 300, 'env-a', 'env-b'),
				enter(at(1) + 1200, 'py-a', 'py-b'),
				line(at(2), 2),
				type(at(2) + 700, 'o-venv', 500),
				pulse(at(2) + 1500, 'py-a'),
				line(at(2) + 2500, 3),
			],
		}),
		step({
			id: 'pip',
			chapter: 'pip',
			title: l('Instalar y reproducir', 'Install and reproduce'),
			captions: [
				say('`pip` trae un paquete de PyPI y lo instala en el entorno activo.', '`pip` fetches a package from PyPI and installs it in the active environment.'),
				say('`freeze` anota las versiones instaladas en `requirements.txt`.', '`freeze` writes the installed versions into `requirements.txt`.'),
				say('Con `-r`, otra persona puede reproducir el entorno a partir de esa lista.', 'With `-r`, another person can reproduce the environment from that list.'),
			],
			cues: (at) => [
				exit(0, 'lib-a', 'lib-b', 'o-venv', 'ed-5', 'file-5'),
				enter(400, 'ed-6', 'file-6', 'pypi'),
				line(800, 1),
				enter(1300, 'pkg'),
				move(1600, 'pkg', 'at-a', 1400),
				swap(3100, 'pkg', 'req-a'),
				line(at(1), 3),
				enter(at(1) + 400, 'reqs'),
				move(at(1) + 900, 'reqs', 'mid', 1400),
				line(at(2), 4),
				pulse(at(2) + 200, 'reqs'),
				move(at(2) + 600, 'reqs', 'at-b', 1100),
				swap(at(2) + 1800, 'reqs', 'req-b'),
				pulse(at(2) + 2600, 'req-a', 'req-b'),
				flow(at(2) + 3000, 'req-b'),
				wide(at(2) + 3200, 2000),
			],
		}),
	],
};
