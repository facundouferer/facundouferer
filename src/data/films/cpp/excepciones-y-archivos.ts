import { enter, exit, l, line, move, pulse, say, shot, step, type } from '../kit.ts';
import type { Film } from '../types';

// Story: an error falls down the call stack. Each function is a floor; `throw` leaves the
// floor at once, destroying what lived there, until a `catch` stops it. Files are one
// more object that cleans up after itself.

export const film: Film = {
	slug: 'excepciones-y-archivos-cpp',
	course: 'cpp',
	lesson: 'excepciones-y-archivos',
	title: l('El error baja por la pila', 'The error falls down the stack'),
	description: l(
		'Un corto sobre errores y archivos: un `throw` que abandona funciones, destructores que limpian por el camino, un `catch` que lo atrapa y flujos que se cierran solos.',
		'A short film on errors and files: a `throw` that leaves functions, destructors cleaning up on the way, a `catch` that stops it and streams that close themselves.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('promedio.cpp', 'average.cpp'),
			source: l(
				`double promedio(const std::vector<int>& v) {
    if (v.empty()) {
        throw std::invalid_argument{"no hay datos"};
    }
    double suma{0};
    for (const int x : v) {
        suma += x;
    }
    return suma / static_cast<double>(v.size());
}

int main() {
    try {
        std::cout << promedio({4, 6}) << '\\n';
        std::cout << promedio({}) << '\\n';
    } catch (const std::invalid_argument& error) {
        std::cout << "Error: " << error.what() << '\\n';
    }
    return 0;
}`,
				`double average(const std::vector<int>& v) {
    if (v.empty()) {
        throw std::invalid_argument{"there is no data"};
    }
    double sum{0};
    for (const int x : v) {
        sum += x;
    }
    return sum / static_cast<double>(v.size());
}

int main() {
    try {
        std::cout << average({4, 6}) << '\\n';
        std::cout << average({}) << '\\n';
    } catch (const std::invalid_argument& error) {
        std::cout << "Error: " << error.what() << '\\n';
    }
    return 0;
}`,
			),
		},
		{
			file: l('pagar.cpp', 'pay.cpp'),
			source: l(
				`struct Registro {
    ~Registro() { std::cout << "operación cerrada\\n"; }
};

void pagar(int saldo, int costo) {
    const Registro registro{};
    if (costo > saldo) {
        throw SaldoInsuficiente{costo - saldo};
    }
    std::cout << "pagado\\n";
}

int main() {
    try {
        pagar(50, 80);
    } catch (const SaldoInsuficiente& error) {
        std::cout << error.what() << '\\n';
    } catch (const std::exception& error) {
        std::cout << "otro error: " << error.what() << '\\n';
    }
    return 0;
}`,
				`struct Record {
    ~Record() { std::cout << "operation closed\\n"; }
};

void pay(int balance, int cost) {
    const Record record{};
    if (cost > balance) {
        throw InsufficientFunds{cost - balance};
    }
    std::cout << "paid\\n";
}

int main() {
    try {
        pay(50, 80);
    } catch (const InsufficientFunds& error) {
        std::cout << error.what() << '\\n';
    } catch (const std::exception& error) {
        std::cout << "another error: " << error.what() << '\\n';
    }
    return 0;
}`,
			),
		},
		{
			file: l('tareas.cpp', 'tasks.cpp'),
			source: l(
				`int main() {
    try {
        guardar("tareas.txt", {"estudiar C++", "descansar"});
        for (const auto& tarea : cargar("tareas.txt")) {
            std::cout << "- " << tarea << '\\n';
        }
        cargar("no-existe.txt");
    } catch (const std::runtime_error& error) {
        std::cout << error.what() << '\\n';
    }
    return 0;
}`,
				`int main() {
    try {
        save("tasks.txt", {"study C++", "rest"});
        for (const auto& task : load("tasks.txt")) {
            std::cout << "- " << task << '\\n';
        }
        load("missing.txt");
    } catch (const std::runtime_error& error) {
        std::cout << error.what() << '\\n';
    }
    return 0;
}`,
			),
		},
	],
	console: [
		{ id: 'five', row: 0, text: '5' },
		{ id: 'no-data', row: 1, text: l('Error: no hay datos', 'Error: there is no data') },
		{ id: 'closed', row: 0, text: l('operación cerrada', 'operation closed') },
		{ id: 'missing-30', row: 1, text: l('faltan 30', 'missing 30') },
		{ id: 't1', row: 0, text: l('- estudiar C++', '- study C++') },
		{ id: 't2', row: 1, text: l('- descansar', '- rest') },
		{ id: 'no-open', row: 2, text: l('no se pudo abrir no-existe.txt', 'could not open missing.txt') },
	],
	scene: [
		// The call stack
		{ kind: 'box', id: 'main', x: 530, y: 510, w: 92, d: 34, h: 24, tone: 'steel', top: 'main' },
		{ kind: 'box', id: 'average', x: 530, y: 410, w: 92, d: 34, h: 24, tone: 'flow', top: l('promedio', 'average') },
		{ kind: 'box', id: 'pay', x: 530, y: 410, w: 92, d: 34, h: 24, tone: 'flow', top: l('pagar', 'pay') },
		{ kind: 'box', id: 'record', x: 530, y: 326, w: 54, d: 22, h: 16, tone: 'violet', top: l('registro', 'record') },
		{ kind: 'chip', id: 'no-sum', x: 530, y: 326, lines: [l('v está vacío', 'v is empty')], tone: 'magenta' },
		{ kind: 'box', id: 'catch', x: 766, y: 510, w: 66, d: 30, h: 22, tone: 'violet', top: 'catch' },
		{ kind: 'box', id: 'general', x: 766, y: 380, w: 72, d: 32, h: 22, tone: 'steel', top: 'catch', label: 'std::exception' },
		{ kind: 'chip', id: 'specific', x: 750, y: 582, lines: [l('el específico va primero', 'the specific one goes first')], tone: 'violet' },
		{ kind: 'chip', id: 'unwind', x: 640, y: 582, lines: [l('desenrollado: corren los destructores', 'unwinding: destructors run')], tone: 'violet' },
		{ kind: 'chip', id: 'nobody', x: 640, y: 236, lines: [l('sin ningún catch, el programa termina', 'with no catch at all, the program ends')], tone: 'magenta' },
		{ kind: 'orb', id: 'result', x: 530, y: 372, r: 17, text: '5', tone: 'flow', travels: true },
		{ kind: 'orb', id: 'error', x: 530, y: 371, r: 16, text: '!', tone: 'magenta', travels: true },

		// Files
		{ kind: 'box', id: 'out', x: 500, y: 380, w: 80, d: 32, h: 24, tone: 'flow', top: 'ofstream' },
		{ kind: 'box', id: 'in', x: 500, y: 380, w: 80, d: 32, h: 24, tone: 'flow', top: 'ifstream' },
		{ kind: 'box', id: 'disk', x: 780, y: 380, w: 72, d: 34, h: 34, tone: 'steel', name: l('tareas.txt', 'tasks.txt') },
		{ kind: 'box', id: 'absent', x: 780, y: 380, w: 72, d: 34, h: 34, tone: 'ghost', name: l('no-existe.txt', 'missing.txt') },
		{ kind: 'chip', id: 'line-1', x: 500, y: 468, lines: [l('estudiar C++', 'study C++')], mono: true, tone: 'flow', travels: true },
		{ kind: 'chip', id: 'line-2', x: 500, y: 504, lines: [l('descansar', 'rest')], mono: true, tone: 'flow', travels: true },
		{ kind: 'chip', id: 'read-1', x: 780, y: 468, lines: [l('estudiar C++', 'study C++')], mono: true, tone: 'violet', travels: true },
		{ kind: 'chip', id: 'read-2', x: 780, y: 504, lines: [l('descansar', 'rest')], mono: true, tone: 'violet', travels: true },
		{ kind: 'chip', id: 'auto-close', x: 528, y: 300, lines: [l('su destructor cierra el archivo', 'its destructor closes the file')], tone: 'violet' },
		{ kind: 'chip', id: 'check', x: 528, y: 300, lines: [l('comprueba que se abrió', 'check that it opened')], tone: 'magenta' },
		{ kind: 'box', id: 'catch-file', x: 640, y: 550, w: 66, d: 28, h: 22, tone: 'violet', top: 'catch' },
		{ kind: 'orb', id: 'fail', x: 500, y: 343, r: 16, text: '!', tone: 'magenta', travels: true },

		// Summary
		{ kind: 'box', id: 's-throw', x: 516, y: 300, w: 66, d: 30, h: 22, tone: 'magenta', top: 'throw', label: l('sale del flujo', 'leaves the flow') },
		{ kind: 'box', id: 's-catch', x: 764, y: 300, w: 66, d: 30, h: 22, tone: 'violet', top: 'catch', label: l('lo atrapa', 'stops it') },
		{ kind: 'box', id: 's-raii', x: 640, y: 440, w: 72, d: 32, h: 22, tone: 'flow', top: 'RAII', label: l('limpia en cualquier camino', 'cleans up on any path') },
		{ kind: 'track', id: 's-path', points: [[592, 300], [692, 300]], arrow: true, tone: 'magenta' },
	],
	anchors: [
		{ id: 'at-main', x: 530, y: 471 },
		{ id: 'slot-1', x: 780, y: 468 },
		{ id: 'slot-2', x: 780, y: 504 },
		{ id: 'back-1', x: 500, y: 468 },
		{ id: 'back-2', x: 500, y: 504 },
	],
	shots: [{ id: 'shot-main', x: 640, y: 414, zoom: 1.34 }],
	start: 'main',
	answers: [
		{ question: '¿Qué hace throw?', es: 'abandona el flujo normal', en: 'leaves the normal flow' },
		{ question: '¿Adónde salta la ejecución?', es: 'al primer `catch` compatible', en: 'to the first matching `catch`' },
		{ question: '¿Qué es el desenrollado de la pila?', es: 'desenrollado de la pila', en: 'stack unwinding' },
		{ question: '¿En qué orden van los catch?', es: 'del más específico al más general', en: 'from the most specific to the most general' },
		{ question: '¿Quién cierra el archivo?', es: 'su destructor cierra el archivo', en: 'its destructor closes the file' },
		{ question: '¿Qué hay que comprobar al abrir?', es: 'comprueba siempre que se haya abierto', en: 'always check that it opened' },
	],
	chapters: [
		{ id: 'throw', label: l('throw', 'throw') },
		{ id: 'unwind', label: l('Desenrollar', 'Unwinding') },
		{ id: 'catch', label: l('catch', 'catch') },
		{ id: 'write', label: l('Escribir', 'Writing') },
		{ id: 'read', label: l('Leer', 'Reading') },
		{ id: 'close', label: l('Resumen', 'Summary') },
	],
	steps: [
		step({
			id: 'normal',
			chapter: 'throw',
			title: l('Cuando todo va bien', 'When all goes well'),
			captions: [
				say('Cada llamada apila una función sobre `main`. Con 4 y 6, `promedio` hace su trabajo.', 'Each call stacks a function on `main`. With 4 and 6, `average` does its job.'),
				say('Devuelve 5, la función termina y el programa sigue en la línea siguiente.', 'It returns 5, the function ends and the program goes on with the next line.'),
			],
			cues: (at) => [
				shot(0, 'shot-main', 1600),
				enter(300, 'main', 'catch'),
				enter(1200, 'hl'),
				line(1200, 14),
				enter(2000, 'average'),
				enter(2000, 'fx'),
				move(2100, 'fx', 'a-average', 500),
				line(2900, 6),
				pulse(3300, 'average'),
				line(at(1), 9),
				enter(at(1), 'result'),
				move(at(1) + 500, 'result', 'at-main', 700),
				type(at(1) + 1300, 'five', 300),
				exit(at(1) + 1900, 'average', 'result'),
				move(at(1) + 1900, 'fx', 'a-main', 500),
				exit(at(1) + 3200, 'fx'),
				line(at(1) + 2600, 15),
			],
		}),
		step({
			id: 'throw',
			chapter: 'throw',
			title: l('throw abandona', 'throw walks out'),
			captions: [
				say('Con la lista vacía no hay promedio: `throw` abandona el flujo normal.', 'With an empty list there is no average: `throw` leaves the normal flow.'),
				say('El resto de la función no se ejecuta: el error salta al primer `catch` compatible.', 'The rest of the function never runs: the error jumps to the first matching `catch`.'),
			],
			cues: (at) => [
				exit(0, 'five'),
				type(0, 'five', 100),
				line(200, 15),
				enter(700, 'average'),
				line(1600, 2),
				enter(1900, 'no-sum'),
				line(3000, 3),
				enter(3300, 'error'),
				pulse(3700, 'error'),
				exit(at(1), 'no-sum'),
				move(at(1) + 300, 'error', 'a-catch', 900),
				exit(at(1) + 700, 'average'),
				line(at(1) + 1300, 16),
				pulse(at(1) + 1600, 'catch'),
				line(at(1) + 2300, 17),
				type(at(1) + 2700, 'no-data', 500),
				exit(at(1) + 3400, 'error'),
			],
		}),
		step({
			id: 'unwind',
			chapter: 'unwind',
			title: l('Limpiar al salir', 'Cleaning on the way out'),
			captions: [
				say('`pagar` crea `registro` y el costo 80 supera el saldo 50: se lanza `SaldoInsuficiente`.', '`pay` creates `record` and the cost 80 exceeds the balance 50: `InsufficientFunds` is thrown.'),
				say('Es el desenrollado de la pila: al abandonar el bloque, se destruyen sus objetos.', 'This is stack unwinding: as the block is left, its local objects are destroyed.'),
			],
			cues: (at) => [
				exit(0, 'five', 'no-data', 'hl', 'ed', 'file'),
				enter(400, 'ed-2', 'file-2'),
				enter(600, 'hl'),
				line(600, 15),
				enter(900, 'pay'),
				line(1700, 6),
				enter(2000, 'record'),
				line(2900, 7),
				line(3800, 8),
				enter(4100, 'error'),
				move(4100, 'error', 'a-pay', 100),
				line(at(1), 2),
				pulse(at(1) + 200, 'record'),
				type(at(1) + 500, 'closed', 500),
				exit(at(1) + 1300, 'record'),
				enter(at(1) + 1400, 'unwind'),
				exit(at(1) + 2200, 'pay'),
			],
		}),
		step({
			id: 'catch',
			chapter: 'catch',
			title: l('El catch que lo atrapa', 'The catch that stops it'),
			captions: [
				say('El error llega a `main` y lo toma el `catch` de su tipo: faltan 30.', 'The error reaches `main` and the `catch` of its type takes it: 30 missing.'),
				say('Ordena los `catch` del más específico al más general y captura por `const&`.', 'Order the `catch` blocks from the most specific to the most general, and catch by `const&`.'),
				say('Si nadie captura una excepción, el programa termina.', 'If nobody catches an exception, the program ends.'),
			],
			cues: (at) => [
				exit(0, 'unwind'),
				enter(200, 'general'),
				move(600, 'error', 'a-catch', 900),
				line(1300, 16),
				pulse(1600, 'catch'),
				line(2300, 17),
				type(2600, 'missing-30', 400),
				exit(3400, 'error'),
				enter(at(1), 'specific'),
				line(at(1) + 1400, 18),
				pulse(at(1) + 1600, 'general'),
				enter(at(2), 'nobody'),
				pulse(at(2) + 1200, 'main'),
			],
		}),
		step({
			id: 'write',
			chapter: 'write',
			title: l('Escribir un archivo', 'Writing a file'),
			captions: [
				say('`guardar` abre un `ofstream` y escribe las dos líneas en `tareas.txt`.', '`save` opens an `ofstream` and writes the two lines into `tasks.txt`.'),
				say('Al terminar la función, su destructor cierra el archivo. Es RAII otra vez.', 'When the function ends, its destructor closes the file. It is RAII again.'),
			],
			cues: (at) => [
				exit(0, 'main', 'catch', 'general', 'specific', 'nobody', 'closed', 'missing-30', 'hl', 'ed-2', 'file-2'),
				enter(400, 'ed-3', 'file-3'),
				enter(600, 'hl'),
				line(600, 3),
				enter(900, 'out', 'disk'),
				enter(1600, 'line-1', 'line-2'),
				move(2600, 'line-1', 'slot-1', 900),
				move(3200, 'line-2', 'slot-2', 900),
				pulse(4200, 'disk'),
				enter(at(1) + 200, 'auto-close'),
				exit(at(1) + 1300, 'out'),
				pulse(at(1) + 2500, 'disk'),
				pulse(at(1) + 3300, 'auto-close'),
			],
		}),
		step({
			id: 'read',
			chapter: 'read',
			title: l('Leer línea por línea', 'Reading line by line'),
			captions: [
				say('`cargar` abre un `ifstream`. Al abrir, comprueba siempre que se haya abierto.', '`load` opens an `ifstream`. When opening, always check that it opened.'),
				say('Lee línea por línea con `getline` y el bucle muestra cada tarea.', 'It reads line by line with `getline`, and the loop shows each task.'),
			],
			cues: (at) => [
				exit(0, 'auto-close'),
				line(200, 4),
				enter(500, 'in'),
				enter(1400, 'check'),
				pulse(2600, 'in'),
				exit(at(1) - 100, 'check'),
				enter(at(1) - 100, 'read-1'),
				move(at(1), 'read-1', 'back-1', 800),
				line(at(1) + 900, 5),
				type(at(1) + 1100, 't1', 400),
				enter(at(1) + 1600, 'read-2'),
				move(at(1) + 1700, 'read-2', 'back-2', 800),
				type(at(1) + 2700, 't2', 400),
				exit(at(1) + 3600, 'in', 'read-1', 'read-2'),
			],
		}),
		step({
			id: 'missing',
			chapter: 'read',
			title: l('Un archivo que no está', 'A file that is not there'),
			captions: [
				say('`no-existe.txt` no se puede abrir: `cargar` lanza un `std::runtime_error`.', '`missing.txt` cannot be opened: `load` throws a `std::runtime_error`.'),
				say('El mismo mecanismo: el error sale de `cargar` y el `catch` de `main` lo muestra.', 'The same mechanism: the error leaves `load` and the `catch` in `main` shows it.'),
			],
			cues: (at) => [
				line(100, 7),
				exit(200, 'disk', 'line-1', 'line-2'),
				enter(500, 'absent', 'in', 'catch-file'),
				enter(2000, 'check'),
				enter(3000, 'fail'),
				pulse(3400, 'fail'),
				exit(at(1), 'check'),
				move(at(1) + 200, 'fail', 'a-catch-file', 900),
				exit(at(1) + 700, 'in'),
				line(at(1) + 1300, 8),
				pulse(at(1) + 1500, 'catch-file'),
				line(at(1) + 2200, 9),
				type(at(1) + 2500, 'no-open', 700),
			],
		}),
		step({
			id: 'summary',
			chapter: 'close',
			title: l('Errores que no ensucian', 'Errors that leave no mess'),
			captions: [
				say('Usa excepciones cuando no puedes cumplir la tarea, no para el control habitual.', 'Use exceptions when you cannot do the job, not for everyday control flow.'),
				say('`throw` separa el error, `catch` lo atiende y RAII limpia por cualquier camino.', '`throw` sets the error apart, `catch` handles it and RAII cleans up on any path.'),
			],
			cues: (at) => [
				exit(0, 'absent', 'catch-file', 'fail', 't1', 't2', 'no-open', 'hl'),
				enter(500, 's-throw'),
				enter(1500, 's-path'),
				enter(2400, 's-catch'),
				pulse(3400, 's-throw'),
				pulse(at(1), 's-catch'),
				enter(at(1) + 900, 's-raii'),
				pulse(at(1) + 2400, 's-raii'),
			],
		}),
	],
};
