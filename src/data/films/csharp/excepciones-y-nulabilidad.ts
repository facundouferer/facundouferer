import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: three texts ride the same `try`. The good one goes straight through; the bad
// ones turn magenta, leave the track where they break and are picked up by the `catch`
// of their type. Every ride ends at `finally`.

/** The two console lines of one ride replace the lines of the previous one. */
const clear = (at: number, ...els: string[]): Cues => exit(at, ...els);

export const film: Film = {
	slug: 'excepciones-y-nulabilidad-csharp',
	course: 'csharp',
	lesson: 'excepciones-y-nulabilidad',
	title: l('Tres intentos: try, catch y finally', 'Three attempts: try, catch and finally'),
	description: l(
		'Un corto que sigue a tres textos por un mismo `try`: el que pasa, los dos que fallan y se desvían al `catch` de su tipo, y el `finally` por el que todos salen.',
		'A short film following three texts through one `try`: the one that passes, the two that fail and turn to the `catch` of their type, and the `finally` all take.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'Program.cs',
			source: l(
				`string[] entradas = ["12", "doce", "0"];

foreach (string texto in entradas)
{
    try
    {
        int divisor = int.Parse(texto);
        Console.WriteLine(120 / divisor);
    }
    catch (FormatException)
    {
        Console.WriteLine($"No es un número: {texto}");
    }
    catch (DivideByZeroException)
    {
        Console.WriteLine("No se puede dividir entre cero");
    }
    finally
    {
        Console.WriteLine("Intento terminado");
    }
}`,
				`string[] inputs = ["12", "twelve", "0"];

foreach (string text in inputs)
{
    try
    {
        int divisor = int.Parse(text);
        Console.WriteLine(120 / divisor);
    }
    catch (FormatException)
    {
        Console.WriteLine($"Not a number: {text}");
    }
    catch (DivideByZeroException)
    {
        Console.WriteLine("Cannot divide by zero");
    }
    finally
    {
        Console.WriteLine("Attempt finished");
    }
}`,
			),
		},
	],
	console: [
		{ id: 'ten', row: 0, text: '10' },
		{ id: 'done-1', row: 1, text: l('Intento terminado', 'Attempt finished') },
		{ id: 'nan', row: 0, text: l('No es un número: doce', 'Not a number: twelve'), look: 'err' },
		{ id: 'done-2', row: 1, text: l('Intento terminado', 'Attempt finished') },
		{ id: 'zero', row: 0, text: l('No se puede dividir entre cero', 'Cannot divide by zero'), look: 'err' },
		{ id: 'done-3', row: 1, text: l('Intento terminado', 'Attempt finished') },
	],
	scene: [
		{ kind: 'track', id: 'main', points: [[570, 186], [570, 490], [640, 490], [640, 570]] },
		{ kind: 'track', id: 'to-format', points: [[570, 260], [728, 260]], tone: 'magenta' },
		{ kind: 'track', id: 'to-zero', points: [[570, 370], [728, 370]], tone: 'magenta' },
		{ kind: 'track', id: 'back-format', points: [[852, 260], [900, 260], [900, 490], [700, 490]], tone: 'violet' },
		{ kind: 'track', id: 'back-zero', points: [[790, 404], [790, 490], [700, 490]], tone: 'violet' },
		{ kind: 'shape', id: 'try', x: 0, y: 0, d: 'M496 204 H644 V424 H496 Z', tone: 'flow', dashed: true },
		{ kind: 'text', id: 'try-tag', x: 508, y: 219, text: 'try', look: 'mono', tone: 'flow', align: 'start' },
		{ kind: 'text', id: 'inputs', x: 640, y: 92, text: l('entradas', 'inputs'), look: 'mono' },
		{ kind: 'box', id: 'parse', x: 570, y: 262, w: 50, d: 26, top: 'Parse', front: '7' },
		{ kind: 'box', id: 'div', x: 570, y: 372, w: 50, d: 26, top: '120 / x', front: '8' },
		{ kind: 'box', id: 'cf', x: 790, y: 262, w: 62, d: 26, tone: 'violet', top: 'catch', front: '10', name: 'FormatException' },
		{ kind: 'box', id: 'cz', x: 790, y: 372, w: 62, d: 26, tone: 'violet', top: 'catch', front: '14', name: 'DivideByZeroException' },
		{ kind: 'box', id: 'fin', x: 640, y: 492, w: 60, d: 26, tone: 'violet', top: 'finally', front: '18' },
		{ kind: 'orb', id: 'v12', x: 510, y: 140, r: 24, text: '12', travels: true },
		{ kind: 'orb', id: 'vbad', x: 640, y: 140, r: 27, text: l('doce', 'twelve'), travels: true },
		{ kind: 'orb', id: 'vzero', x: 770, y: 140, r: 24, text: '0', travels: true },
		{ kind: 'orb', id: 'ebad', x: 570, y: 214, r: 27, text: l('doce', 'twelve'), tone: 'magenta', travels: true },
		{ kind: 'orb', id: 'ezero', x: 570, y: 326, r: 22, text: '0', tone: 'magenta', travels: true },
		{ kind: 'orb', id: 'other', x: 700, y: 140, r: 22, text: '?', tone: 'magenta', travels: true },
		{ kind: 'chip', id: 'skip', x: 570, y: 318, lines: [l('se salta', 'skipped')], tone: 'magenta' },
		{ kind: 'chip', id: 'twelve', x: 648, y: 290, lines: ['divisor: 12'], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'dies', x: 796, y: 580, lines: [l('sin catch: el programa termina', 'no catch: the program ends')], tone: 'magenta' },
		{ kind: 'chip', id: 'recap', x: 640, y: 620, lines: [l('try protege · catch resuelve · finally cierra', 'try guards · catch handles · finally closes')], tone: 'violet' },
	],
	anchors: [
		{ id: 'a-at-parse', x: 570, y: 214 },
		{ id: 'a-at-div', x: 570, y: 326 },
		{ id: 'a-at-cf', x: 700, y: 262 },
		{ id: 'a-at-cz', x: 700, y: 372 },
		{ id: 'a-at-fin', x: 640, y: 444 },
		{ id: 'a-out', x: 640, y: 570 },
		{ id: 'a-fall', x: 826, y: 540 },
	],
	shots: [{ id: 'shot-flow', x: 672, y: 340, zoom: 1.26 }],
	start: 'parse',
	answers: [
		{ question: '¿Dónde va el código riesgoso?', es: 'el código riesgoso va en try', en: 'the risky code goes in try' },
		{ question: '¿Qué pasa con el resto del try tras el fallo?', es: 'el resto del try se salta', en: 'the rest of the try is skipped' },
		{ question: '¿Qué catch atiende el fallo?', es: 'ese tipo concreto', en: 'that exact type' },
		{ question: '¿Se detiene el programa al capturar?', es: 'el programa no se detuvo', en: 'the program did not stop' },
		{ question: '¿Cuándo se ejecuta finally?', es: 'haya o no fallo', en: 'whether or not something fails' },
		{ question: '¿Qué pasa si nadie captura?', es: 'el programa termina', en: 'the program ends' },
	],
	chapters: [
		{ id: 'try', label: l('try', 'try') },
		{ id: 'ok', label: l('Sin fallo', 'No failure') },
		{ id: 'format', label: l('Formato', 'Format') },
		{ id: 'zero', label: l('Entre cero', 'By zero') },
		{ id: 'finally', label: l('finally', 'finally') },
		{ id: 'uncaught', label: l('Criterio', 'Judgement') },
	],
	steps: [
		step({
			id: 'try',
			chapter: 'try',
			title: l('Una vía protegida', 'A guarded track'),
			captions: [
				say('El código riesgoso va en `try`, y cada texto del arreglo lo recorre de arriba abajo.', 'The risky code goes in `try`, and each text of the array runs through it from the top.'),
				say('Los `catch` son los desvíos para los fallos y `finally` es el paso por el que todos salen.', 'The `catch` blocks are detours for failures and `finally` is the step all of them leave by.'),
			],
			cues: (at) => [
				shot(0, 'shot-flow', 1600),
				enter(300, 'hl'),
				line(300, 1),
				enter(600, 'inputs', 'v12', 'vbad', 'vzero'),
				draw(1500, 'main', 900),
				line(2200, 5),
				enter(2400, 'try', 'try-tag', 'parse', 'div'),
				enter(2600, 'fx'),
				move(2700, 'fx', 'a-at-div', 900),
				pulse(3800, 'parse', 'div'),
				line(at(1), 10),
				draw(at(1), 'to-format', 500),
				draw(at(1) + 400, 'to-zero', 500),
				enter(at(1) + 700, 'cf', 'cz'),
				line(at(1) + 2300, 18),
				draw(at(1) + 2400, 'back-format', 700),
				draw(at(1) + 2600, 'back-zero', 700),
				enter(at(1) + 3000, 'fin'),
				move(at(1), 'fx', 'a-at-cf', 700),
				move(at(1) + 2300, 'fx', 'a-at-fin', 900),
				pulse(at(1) + 4400, 'fin'),
				exit(at(1) + 4400, 'fx'),
			],
		}),
		step({
			id: 'good',
			chapter: 'ok',
			title: l('El camino recto', 'The straight way'),
			captions: [
				say('"12" se convierte en el número 12, y `120 / divisor` muestra `10` sin ningún fallo.', '"12" becomes the number 12, and `120 / divisor` shows `10` without any failure.'),
				say('Sin excepción los dos `catch` se ignoran, pero `finally` se ejecuta igual.', 'With no exception both `catch` blocks are ignored, but `finally` runs anyway.'),
			],
			cues: (at) => [
				line(100, 3),
				move(300, 'v12', 'a-at-parse', 800),
				line(1100, 7),
				pulse(1300, 'parse'),
				enter(2100, 'twelve'),
				move(2600, 'v12', 'a-at-div', 700),
				line(3300, 8),
				pulse(3400, 'div'),
				type(3900, 'ten', 500),
				pulse(at(1), 'cf', 'cz'),
				exit(at(1) + 600, 'twelve'),
				move(at(1) + 1400, 'v12', 'a-at-fin', 900),
				line(at(1) + 1900, 20),
				pulse(at(1) + 2400, 'fin'),
				type(at(1) + 2600, 'done-1', 600),
				move(at(1) + 3800, 'v12', 'a-out', 600),
				exit(at(1) + 4400, 'v12'),
			],
		}),
		step({
			id: 'format',
			chapter: 'format',
			title: l('El texto que no es número', 'The text that is not a number'),
			captions: [
				say('Con "doce", `int.Parse` no puede convertir y lanza una excepción `FormatException`.', 'With "twelve", `int.Parse` cannot convert and throws a `FormatException`.'),
				say('El resto del `try` se salta: la línea que divide no llega a ejecutarse.', 'The rest of the `try` is skipped: the line that divides never runs.'),
			],
			cues: (at) => [
				clear(0, 'ten', 'done-1'),
				line(100, 3),
				move(300, 'vbad', 'a-at-parse', 900),
				line(1300, 7),
				pulse(1500, 'parse'),
				exit(2700, 'vbad'),
				enter(2800, 'ebad'),
				pulse(4200, 'parse'),
				enter(at(1) + 300, 'skip'),
				pulse(at(1) + 900, 'div'),
				pulse(at(1) + 2200, 'skip'),
				pulse(at(1) + 3400, 'ebad'),
			],
		}),
		step({
			id: 'catch-format',
			chapter: 'format',
			title: l('El desvío que corresponde', 'The matching detour'),
			captions: [
				say('El flujo busca el `catch` de ese tipo concreto y lo atiende el de `FormatException`.', 'The flow looks for the `catch` of that exact type, and `FormatException` takes it.'),
				say('Después pasa por `finally` y el bucle sigue con otro texto: el programa no se detuvo.', 'Then it goes through `finally` and the loop takes another text: the program did not stop.'),
			],
			cues: (at) => [
				exit(0, 'skip'),
				line(300, 10),
				move(400, 'ebad', 'a-at-cf', 900),
				pulse(1400, 'cf'),
				line(2400, 12),
				type(2700, 'nan', 800),
				pulse(4200, 'cf'),
				move(at(1), 'ebad', 'a-at-fin', 1100),
				line(at(1) + 900, 20),
				pulse(at(1) + 1400, 'fin'),
				type(at(1) + 1600, 'done-2', 600),
				move(at(1) + 3000, 'ebad', 'a-out', 600),
				exit(at(1) + 3600, 'ebad'),
				line(at(1) + 4200, 3),
			],
		}),
		step({
			id: 'zero',
			chapter: 'zero',
			title: l('Falla más abajo', 'It fails further down'),
			captions: [
				say('"0" sí se convierte, así que llega a la división, que lanza `DivideByZeroException`.', '"0" does convert, so it reaches the division, which throws `DivideByZeroException`.'),
				say('El primer `catch` no coincide con ese tipo; el segundo sí, y muestra su mensaje.', 'The first `catch` does not match that type; the second one does and shows its message.'),
			],
			cues: (at) => [
				clear(0, 'nan', 'done-2'),
				exit(4200, 'inputs'),
				move(200, 'vzero', 'a-at-parse', 900),
				line(1200, 7),
				pulse(1300, 'parse'),
				move(2300, 'vzero', 'a-at-div', 700),
				line(3000, 8),
				pulse(3200, 'div'),
				exit(4200, 'vzero'),
				enter(4300, 'ezero'),
				line(at(1), 10),
				pulse(at(1) + 100, 'cf'),
				line(at(1) + 1500, 14),
				move(at(1) + 1600, 'ezero', 'a-at-cz', 800),
				pulse(at(1) + 2500, 'cz'),
				line(at(1) + 3100, 16),
				type(at(1) + 3400, 'zero', 900),
			],
		}),
		step({
			id: 'finally',
			chapter: 'finally',
			title: l('Siempre se pasa por aquí', 'Everyone passes here'),
			captions: [
				say('`finally` se ejecuta haya o no fallo: tres intentos, tres veces `Intento terminado`.', '`finally` runs whether or not something fails: three attempts, three `Attempt finished`.'),
				say('Por eso sirve para lo que tiene que ocurrir siempre al terminar un intento.', 'That is why it is for whatever must always happen when an attempt ends.'),
			],
			cues: (at) => [
				move(100, 'ezero', 'a-at-fin', 1000),
				line(900, 18),
				line(1800, 20),
				pulse(1900, 'fin'),
				type(2200, 'done-3', 600),
				move(3500, 'ezero', 'a-out', 600),
				exit(4200, 'ezero'),
				pulse(at(1), 'fin'),
				pulse(at(1) + 1200, 'main'),
				pulse(at(1) + 2400, 'fin'),
				pulse(at(1) + 3600, 'back-format', 'back-zero'),
			],
		}),
		step({
			id: 'uncaught',
			chapter: 'uncaught',
			title: l('Si nadie la captura', 'If nobody catches it'),
			captions: [
				say('Si ningún `catch` coincide y nadie más captura la excepción, el programa termina.', 'If no `catch` matches and nobody else catches the exception, the program ends.'),
				say('Captura tipos concretos, y solo donde puedas hacer algo útil con ese error.', 'Catch specific types, and only where you can do something useful with that error.'),
			],
			cues: (at) => [
				exit(0, 'hl', 'zero', 'done-3'),
				enter(200, 'other'),
				move(400, 'other', 'a-at-cf', 1000),
				pulse(1500, 'cf'),
				move(2100, 'other', 'a-at-cz', 700),
				pulse(2900, 'cz'),
				move(3500, 'other', 'a-fall', 900),
				enter(4400, 'dies'),
				pulse(at(1), 'cf'),
				pulse(at(1) + 1200, 'cz'),
				pulse(at(1) + 2600, 'dies'),
				exit(at(1) + 3600, 'other'),
			],
		}),
		step({
			id: 'close',
			chapter: 'uncaught',
			title: l('Un fallo previsto', 'A failure you planned for'),
			captions: [
				say('`try` protege, `catch` resuelve según el tipo y `finally` cierra cada intento.', '`try` guards, `catch` handles by type and `finally` closes every attempt.'),
				say('Para errores esperables, como un texto mal escrito, `TryParse` sigue siendo mejor.', 'For expected errors, such as badly written text, `TryParse` is still the better choice.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'dies'),
				enter(1200, 'recap'),
				pulse(2000, 'try'),
				pulse(3000, 'cf', 'cz'),
				pulse(4000, 'fin'),
				pulse(at(1), 'parse'),
				pulse(at(1) + 1500, 'parse'),
				pulse(at(1) + 3000, 'recap'),
			],
		}),
	],
};
