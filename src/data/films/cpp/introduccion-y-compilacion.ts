import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: one text on its way to becoming a program. The source card goes down a pipe,
// the compiler machine swallows it whole and hands out an executable, which is what
// really runs. A missing `;` stops the machine: nothing new comes out of it.

export const film: Film = {
	slug: 'introduccion-y-compilacion-cpp',
	course: 'cpp',
	lesson: 'introduccion-y-compilacion',
	title: l('Del texto al programa: compilar en C++', 'From text to program: compiling C++'),
	description: l(
		'Un corto que sigue a `hola.cpp` por el compilador: qué revisa, qué hacen sus opciones, cómo nace el ejecutable y qué pasa cuando falta un `;`.',
		'A short film that follows `hello.cpp` through the compiler: what it checks, what its options do, how the executable is born and what a missing `;` causes.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('hola.cpp', 'hello.cpp'),
			source: l(
				`#include <iostream>

int main() {
    std::cout << "Hola, C++" << '\\n';
    return 0;
}`,
				`#include <iostream>

int main() {
    std::cout << "Hello, C++" << '\\n';
    return 0;
}`,
			),
		},
		{
			file: l('hola.cpp', 'hello.cpp'),
			source: l(
				`#include <iostream>

int main() {
    std::cout << "Sin punto y coma" << '\\n'
    return 0;
}`,
				`#include <iostream>

int main() {
    std::cout << "No semicolon" << '\\n'
    return 0;
}`,
			),
		},
	],
	console: [
		{ id: 'build', row: 0, look: 'cmd', text: l('$ g++ -std=c++20 -Wall -Wextra -Wpedantic hola.cpp -o hola', '$ g++ -std=c++20 -Wall -Wextra -Wpedantic hello.cpp -o hello') },
		{ id: 'launch', row: 1, look: 'cmd', text: l('$ ./hola', '$ ./hello') },
		{ id: 'hello', row: 2, text: l('Hola, C++', 'Hello, C++') },
		{ id: 'build-2', row: 0, look: 'cmd', text: l('$ g++ -std=c++20 -Wall -Wextra -Wpedantic hola.cpp -o hola', '$ g++ -std=c++20 -Wall -Wextra -Wpedantic hello.cpp -o hello') },
		{ id: 'launch-2', row: 1, look: 'cmd', text: l('$ ./hola', '$ ./hello') },
		{ id: 'hello-2', row: 2, text: l('Hola, C++', 'Hello, C++') },
		{ id: 'launch-3', row: 1, look: 'cmd', text: l('$ ./hola', '$ ./hello') },
		{ id: 'hello-3', row: 2, text: l('Hola, C++', 'Hello, C++') },
		{ id: 'error-2', row: 1, look: 'err', text: l("hola.cpp:4:44: error: expected ';' before 'return'", "hello.cpp:4:40: error: expected ';' before 'return'") },
		{ id: 'error', row: 1, look: 'err', text: l("hola.cpp:4:44: error: expected ';' before 'return'", "hello.cpp:4:40: error: expected ';' before 'return'") },
	],
	scene: [
		{ kind: 'track', id: 'in', points: [[640, 162], [640, 226]], arrow: true },
		{ kind: 'track', id: 'tools', points: [[452, 152], [552, 108]], look: 'dashed', tone: 'violet', arrow: true },
		{ kind: 'track', id: 'out', points: [[640, 372], [640, 418]], arrow: true },
		{ kind: 'track', id: 'to-screen', points: [[640, 522], [640, 560]], arrow: true },
		{
			kind: 'group',
			id: 'src',
			x: 640,
			y: 108,
			travels: true,
			items: [
				{ kind: 'shape', id: 'sheet', x: 0, y: 0, d: 'M-82 -48 H62 L82 -28 V48 H-82 Z M62 -48 V-28 H82', fill: true },
				{ kind: 'text', id: 'src-a', x: -66, y: -26, look: 'mono', align: 'start', text: 'int main() {' },
				{ kind: 'text', id: 'src-b', x: -52, y: -4, look: 'mono', align: 'start', text: 'std::cout …' },
				{ kind: 'text', id: 'src-c', x: -52, y: 16, look: 'mono', align: 'start', text: 'return 0;' },
				{ kind: 'text', id: 'src-d', x: -66, y: 36, look: 'mono', align: 'start', text: '}' },
			],
		},
		{ kind: 'chip', id: 'parcel', x: 640, y: 112, lines: [l('tu texto', 'your text')], tone: 'flow', travels: true },
		{ kind: 'box', id: 'std', x: 464, y: 172, w: 46, d: 24, tone: 'violet', top: 'cout <<', name: 'iostream' },
		{ kind: 'chip', id: 'entry', x: 794, y: 82, lines: [l('aquí empieza', 'it starts here')], tone: 'flow' },
		{ kind: 'box', id: 'gpp', x: 640, y: 300, w: 68, d: 34, h: 30, top: 'g++', name: l('compilador', 'compiler') },
		{ kind: 'box', id: 'gpp-bad', x: 640, y: 300, w: 68, d: 34, h: 30, tone: 'magenta', top: 'g++', name: l('compilador', 'compiler') },
		{ kind: 'chip', id: 'check', x: 812, y: 286, lines: [l('tipos coherentes', 'consistent types')], tone: 'violet' },
		{ kind: 'chip', id: 'flag-std', x: 476, y: 290, lines: ['-std=c++20'], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'flag-warn', x: 508, y: 394, lines: ['-Wall -Wextra -Wpedantic'], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'flag-out', x: 778, y: 370, lines: [l('-o hola', '-o hello')], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'missing', x: 812, y: 286, lines: [l('falta un ;', 'a ; is missing')], tone: 'magenta' },
		{ kind: 'chip', id: 'first', x: 796, y: 232, lines: [l('corrige el primero', 'fix the first one')], tone: 'violet' },
		{ kind: 'box', id: 'exe', x: 640, y: 456, w: 56, d: 30, h: 22, tone: 'flow', top: l('hola', 'hello'), label: l('ejecutable', 'executable') },
		{ kind: 'text', id: 'bits', x: 712, y: 456, look: 'mono', align: 'start', tone: 'flow', text: '0101 1101' },
		{ kind: 'chip', id: 'old', x: 808, y: 456, lines: [l('el anterior', 'the old one'), l('sigue ahí', 'is still there')], tone: 'magenta' },
		{ kind: 'shape', id: 'screen', x: 640, y: 596, d: 'M-100 -32 H100 V32 H-100 Z M-26 46 H26 M0 32 V46', fill: true, tone: 'steel' },
		{ kind: 'text', id: 'shown', x: 640, y: 596, look: 'value', tone: 'flow', text: l('Hola, C++', 'Hello, C++') },
	],
	anchors: [
		{ id: 'p-gpp', x: 640, y: 292 },
		{ id: 'p-card', x: 700, y: 108 },
		{ id: 'p-home', x: 640, y: 108 },
		{ id: 'p-exe', x: 576, y: 456 },
		{ id: 'p-screen', x: 710, y: 596 },
		{ id: 'p-src', x: 556, y: 108 },
		{ id: 'p-std', x: 450, y: 147 },
	],
	shots: [
		{ id: 'shot-top', x: 632, y: 236, zoom: 1.4 },
		{ id: 'shot-build', x: 640, y: 298, zoom: 1.28 },
		{ id: 'shot-run', x: 650, y: 462, zoom: 1.4 },
	],
	start: 'src',
	answers: [
		{ question: '¿Qué hace un compilador?', es: 'lo traduce entero a instrucciones de máquina', en: 'translates all of it into machine instructions' },
		{ question: '¿Dónde empieza la ejecución?', es: 'la ejecución empieza en `main`', en: 'execution starts in `main`' },
		{ question: '¿Para qué sirven -Wall y -Wextra?', es: 'activan advertencias', en: 'enable warnings' },
		{ question: '¿Qué se ejecuta al escribir ./hola?', es: 'no corre tu texto, sino el ejecutable', en: 'what runs is not your text but the executable' },
		{ question: '¿Qué pasa si la compilación falla?', es: 'no se genera un ejecutable nuevo', en: 'no new executable is produced' },
		{ question: '¿Qué error se corrige primero?', es: 'corrige el primero', en: 'fix the first one' },
	],
	chapters: [
		{ id: 'text', label: l('El texto', 'The text') },
		{ id: 'parts', label: l('Las partes', 'The parts') },
		{ id: 'compile', label: l('Compilar', 'Compile') },
		{ id: 'run', label: l('Ejecutar', 'Run') },
		{ id: 'error', label: l('El error', 'The error') },
		{ id: 'close', label: l('El ciclo', 'The cycle') },
	],
	steps: [
		step({
			id: 'text',
			chapter: 'text',
			title: l('Solo es texto', 'It is only text'),
			captions: [
				say('`hola.cpp` es un texto: tu computadora todavía no puede ejecutarlo.', '`hello.cpp` is just text: your computer cannot run it yet.'),
				say('C++ es un lenguaje compilado: primero otro programa, el compilador, debe traducirlo.', 'C++ is a compiled language: first another program, the compiler, has to translate it.'),
			],
			cues: (at) => [
				shot(0, 'shot-top', 1600),
				enter(300, 'src'),
				enter(1200, 'hl', 'fx'),
				line(1600, 3), move(1600, 'fx', 'p-card', 500),
				line(3000, 4), move(3000, 'fx', 'p-card', 500),
				draw(at(1), 'in', 700),
				enter(at(1) + 600, 'gpp'),
				pulse(at(1) + 2000, 'gpp'),
				pulse(at(1) + 3600, 'src'),
			],
		}),
		step({
			id: 'parts',
			chapter: 'parts',
			title: l('Las partes del programa', 'The parts of the program'),
			captions: [
				say('`#include <iostream>` trae las herramientas de salida, como `std::cout` y `<<`.', '`#include <iostream>` brings in the output tools, such as `std::cout` and `<<`.'),
				say('La ejecución empieza en `main`; sus llaves encierran lo que hace.', 'Execution starts in `main`; its braces enclose what it does.'),
				say('Y `return 0;` avisa al sistema que todo terminó bien.', 'And `return 0;` tells the system that everything ended well.'),
			],
			cues: (at) => [
				run(100, 1, 'std'),
				enter(400, 'std'),
				draw(1200, 'tools', 700),
				pulse(2200, 'std'),
				line(3600, 4), move(3600, 'fx', 'p-card', 500),
				line(at(1), 3), move(at(1), 'fx', 'p-card', 500),
				enter(at(1) + 600, 'entry'),
				pulse(at(1) + 2000, 'src'),
				pulse(at(1) + 3400, 'src'),
				line(at(2), 5), move(at(2), 'fx', 'p-card', 500),
				pulse(at(2) + 700, 'src'),
				pulse(at(2) + 2200, 'src'),
			],
		}),
		step({
			id: 'translate',
			chapter: 'compile',
			title: l('El compilador lo traduce', 'The compiler translates it'),
			captions: [
				say('El compilador revisa que los tipos de datos sean coherentes en todo el archivo.', 'The compiler checks that the data types are consistent across the whole file.'),
				say('Antes de ejecutar nada, lo traduce entero a instrucciones de máquina.', 'Before anything runs, it translates all of it into machine instructions.'),
			],
			cues: (at) => [
				exit(0, 'entry', 'tools', 'std', 'hl'),
				type(200, 'build', 1400),
				shot(200, 'shot-build', 1800),
				move(1800, 'fx', 'p-gpp', 900),
				enter(1500, 'parcel'),
				move(1900, 'parcel', 'p-gpp', 1400),
				exit(3200, 'parcel'),
				pulse(3400, 'gpp'),
				enter(3900, 'check'),
				pulse(5200, 'gpp'),
				draw(at(1), 'out', 600),
				enter(at(1) + 700, 'exe'),
				enter(at(1) + 1600, 'bits'),
				move(at(1) + 2000, 'fx', 'p-exe', 800),
				pulse(at(1) + 3200, 'exe'),
			],
		}),
		step({
			id: 'flags',
			chapter: 'compile',
			title: l('Las opciones del comando', 'The options of the command'),
			captions: [
				say('`-std=c++20` elige el estándar y `-o hola` da nombre al ejecutable.', '`-std=c++20` picks the standard and `-o hello` names the executable.'),
				say('`-Wall -Wextra -Wpedantic` activan advertencias sobre código sospechoso.', '`-Wall -Wextra -Wpedantic` enable warnings about suspicious code.'),
				say('Una advertencia no impide compilar, pero casi siempre señala un problema real.', 'A warning does not stop the build, but it almost always points at a real problem.'),
			],
			cues: (at) => [
				exit(0, 'check', 'bits'),
				enter(400, 'flag-std'),
				pulse(1200, 'gpp'),
				enter(2400, 'flag-out'),
				pulse(3200, 'exe'),
				enter(at(1), 'flag-warn'),
				pulse(at(1) + 900, 'gpp'),
				pulse(at(1) + 2400, 'flag-warn'),
				pulse(at(2) + 200, 'flag-warn'),
				pulse(at(2) + 2000, 'gpp'),
				pulse(at(2) + 3600, 'exe'),
			],
		}),
		step({
			id: 'run',
			chapter: 'run',
			title: l('Ahora sí se ejecuta', 'Now it runs'),
			captions: [
				say('Con `./hola` no corre tu texto, sino el ejecutable que generó el compilador.', 'With `./hello` what runs is not your text but the executable the compiler built.'),
				say('`std::cout` envía el texto a la pantalla y `\'\\n\'` salta de línea.', '`std::cout` sends the text to the screen and `\'\\n\'` breaks the line.'),
			],
			cues: (at) => [
				exit(0, 'flag-std', 'flag-warn', 'flag-out'),
				shot(0, 'shot-run', 1800),
				type(500, 'launch', 700),
				move(1100, 'fx', 'p-exe', 500),
				pulse(1700, 'exe'),
				draw(2200, 'to-screen', 500),
				enter(2600, 'screen'),
				pulse(3800, 'exe'),
				enter(at(1) - 100, 'hl'),
				line(at(1), 4),
				move(at(1) + 400, 'fx', 'p-screen', 900),
				enter(at(1) + 1300, 'shown'),
				type(at(1) + 1300, 'hello', 600),
				pulse(at(1) + 2600, 'shown'),
				line(at(1) + 3400, 5),
				pulse(at(1) + 3900, 'exe'),
			],
		}),
		step({
			id: 'error',
			chapter: 'error',
			title: l('Falta un punto y coma', 'A semicolon is missing'),
			captions: [
				say('Ahora borra el `;` al final del `std::cout` y compila de nuevo.', 'Now delete the `;` at the end of the `std::cout` line and build again.'),
				say('El compilador lee `return` donde esperaba `;`: mira también la línea anterior.', 'The compiler reads `return` where it expected `;`: check the line above too.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'launch', 'hello', 'build', 'hl', 'shown', 'screen', 'to-screen', 'fx'),
				enter(300, 'ed-2', 'file-2'),
				shot(0, 'shot-build', 1800),
				move(300, 'parcel', 'p-home', 200),
				pulse(800, 'src'),
				enter(1300, 'hl'),
				line(1400, 4),
				type(2200, 'build-2', 1200),
				enter(3300, 'parcel'),
				move(3600, 'parcel', 'p-gpp', 1400),
				exit(4900, 'parcel'),
				swap(at(1), 'gpp', 'gpp-bad'),
				line(at(1) + 300, 5),
				type(at(1) + 700, 'error', 900),
				enter(at(1) + 1400, 'missing'),
				line(at(1) + 2800, 4),
				pulse(at(1) + 3400, 'gpp-bad'),
			],
		}),
		step({
			id: 'old',
			chapter: 'error',
			title: l('No sale nada nuevo', 'Nothing new comes out'),
			captions: [
				say('Si la compilación falla, no se genera un ejecutable nuevo.', 'If the build fails, no new executable is produced.'),
				say('Si ejecutas ahora, corre el programa viejo y parece que tu cambio no existe.', 'If you run now, the old program runs and your change seems not to exist.'),
				say('Con varios errores, corrige el primero y vuelve a compilar.', 'With several errors, fix the first one and compile again.'),
			],
			cues: (at) => [
				pulse(200, 'out'),
				pulse(900, 'exe'),
				enter(1800, 'old'),
				pulse(3000, 'old'),
				type(at(1), 'launch-2', 600),
				exit(at(1), 'error'),
				pulse(at(1) + 900, 'exe'),
				type(at(1) + 1500, 'hello-2', 600),
				pulse(at(1) + 3000, 'old'),
				enter(at(2), 'first'),
				exit(at(2), 'launch-2', 'hello-2'),
				type(at(2) + 200, 'error-2', 700),
				line(at(2) + 1200, 4),
				pulse(at(2) + 2400, 'first'),
			],
		}),
		step({
			id: 'cycle',
			chapter: 'close',
			title: l('Escribir, compilar, ejecutar', 'Write, compile, run'),
			captions: [
				say('Pon el `;`, compila otra vez y esta vez sale un ejecutable nuevo.', 'Add the `;`, compile again and this time a new executable comes out.'),
				say('Ese es el ciclo de C++: escribes, compilas y luego ejecutas.', 'That is the C++ cycle: you write, you compile and then you run.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'error-2', 'missing', 'first', 'old', 'ed-2', 'file-2', 'hl'),
				enter(300, 'ed', 'file'),
				swap(400, 'gpp-bad', 'gpp'),
				move(500, 'parcel', 'p-home', 200),
				pulse(1000, 'src'),
				flow(1500, 'in'),
				pulse(2200, 'gpp'),
				flow(2600, 'out'),
				pulse(3200, 'exe'),
				enter(at(1), 'screen', 'to-screen'),
				enter(at(1) + 700, 'shown'),
				type(at(1), 'launch-3', 500),
				type(at(1) + 900, 'hello-3', 500),
				pulse(at(1) + 2000, 'src'),
				pulse(at(1) + 2700, 'exe'),
			],
		}),
	],
};
