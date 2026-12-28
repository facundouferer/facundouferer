import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film } from '../types';

// Story: one file, two separate roads. The road up to `tsc` checks the types before
// running and runs nothing. The road down to Node strips the type tags and runs what is
// left. The tag is a physical thing: the checker reads it, Node drops it in a bin.

/** Replaces the program in the editor. */
const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const travel = (id: string, text: ReturnType<typeof l> | string, tone: ChipItem['tone'], y: number): ChipItem => ({
	kind: 'chip',
	id,
	x: 470,
	y,
	lines: [text],
	tone,
	mono: true,
	travels: true,
});

export const film: Film = {
	slug: 'introduccion-y-configuracion-typescript',
	course: 'typescript',
	lesson: 'introduccion-y-configuracion',
	title: l('Revisar antes de ejecutar', 'Check before you run'),
	description: l(
		'Un corto con dos caminos para el mismo archivo: `tsc` revisa los tipos antes de ejecutar y Node los borra y corre los valores que quedan.',
		'A short film with two roads for the same file: `tsc` checks the types before running, and Node strips them and runs the values that are left.',
	),
	language: 'typescript',
	programs: [
		{
			file: 'total.js',
			source: l(
				`function total(precio, cantidad) {
  return precio * cantidad;
}

console.log(total("diez", 3)); // NaN`,
				`function total(price, quantity) {
  return price * quantity;
}

console.log(total("ten", 3)); // NaN`,
			),
		},
		{
			file: 'total.ts',
			source: l(
				`function total(precio: number, cantidad: number): number {
  return precio * cantidad;
}

console.log(total("diez", 3));`,
				`function total(price: number, quantity: number): number {
  return price * quantity;
}

console.log(total("ten", 3));`,
			),
		},
		{
			file: 'tsconfig.json',
			source: l(
				`{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "es2024",
    "module": "nodenext",
    "noEmit": true,`,
				`{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "es2024",
    "module": "nodenext",
    "noEmit": true,`,
			),
		},
		{
			file: 'src/index.ts',
			source: l(
				`function saludar(nombre: string): string {
  return \`Hola, \${nombre}\`;
}

console.log(saludar("Ana"));`,
				`function greet(name: string): string {
  return \`Hello, \${name}\`;
}

console.log(greet("Ana"));`,
			),
		},
		{
			file: l('precio.ts', 'price.ts'),
			source: l(
				`// @ts-expect-error: el texto no es un número
const precio: number = "10";

console.log(precio + 5);
console.log(typeof precio);`,
				`// @ts-expect-error: the text is not a number
const price: number = "10";

console.log(price + 5);
console.log(typeof price);`,
			),
		},
	],
	console: [
		{ id: 'out-nan', row: 0, text: 'NaN' },
		{ id: 'cmd-tsc', row: 0, text: '$ npx tsc --noEmit', look: 'cmd' },
		{ id: 'err-1', row: 1, text: "error TS2345: Argument of type 'string' is not", look: 'err' },
		{ id: 'err-2', row: 2, text: "assignable to parameter of type 'number'.", look: 'err' },
		{ id: 'cmd-node', row: 1, text: '$ node src/index.ts', look: 'cmd' },
		{ id: 'out-hi', row: 2, text: l('Hola, Ana', 'Hello, Ana') },
		{ id: 'out-105', row: 0, text: '105' },
		{ id: 'out-str', row: 1, text: 'string' },
	],
	scene: [
		{ kind: 'track', id: 'road-check', points: [[528, 200], [662, 200]], tone: 'violet', arrow: true },
		{ kind: 'track', id: 'road-node', points: [[470, 264], [470, 392]], arrow: true },
		{ kind: 'track', id: 'road-run', points: [[528, 420], [662, 420]], arrow: true },
		{ kind: 'track', id: 'divide', points: [[406, 305], [874, 305]], look: 'dashed', tone: 'steel' },
		{ kind: 'text', id: 't-before', x: 872, y: 284, text: l('antes de ejecutar', 'before running'), align: 'end', tone: 'violet' },
		{ kind: 'text', id: 't-run', x: 872, y: 326, text: l('al ejecutar', 'at run time'), align: 'end', tone: 'flow' },
		{ kind: 'box', id: 'source', x: 470, y: 200, w: 54, d: 28, top: l('archivo', 'file') },
		{ kind: 'box', id: 'tsc', x: 720, y: 200, w: 54, d: 28, top: 'tsc', tone: 'violet', label: l('revisa tipos', 'checks types') },
		{ kind: 'box', id: 'node', x: 470, y: 420, w: 54, d: 28, top: 'node', label: l('borra tipos', 'strips types') },
		{ kind: 'box', id: 'runtime', x: 720, y: 420, w: 60, d: 30, tone: 'flow', label: l('valores', 'values'), values: ['NaN', l('¡Hola!', 'Hello!'), '"105"'] },
		{ kind: 'box', id: 'bin', x: 596, y: 506, w: 44, d: 22, h: 26, tone: 'ghost', label: l('tipos borrados', 'erased types') },

		{ kind: 'chip', id: 'reject', x: 720, y: 116, lines: [l('string no es number', 'string is not number')], tone: 'magenta' },
		{ kind: 'chip', id: 'silent', x: 720, y: 116, lines: [l('sin mensajes: todo bien', 'no messages: all good')], tone: 'violet' },
		{ kind: 'chip', id: 'strict', x: 720, y: 116, lines: ['strict: true'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'noemit', x: 580, y: 116, lines: ['noEmit: true'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'late', x: 720, y: 362, lines: [l('error sin aviso', 'silent error')], tone: 'magenta' },
		{ kind: 'chip', id: 'concat', x: 720, y: 362, lines: [l('+ concatenó', '+ concatenated')], tone: 'magenta' },
		{ kind: 'chip', id: 'nocheck', x: 470, y: 510, lines: [l('no revisa nada', 'checks nothing')], tone: 'magenta' },

		travel('v-ten', l('"diez"', '"ten"'), 'flow', 154),
		travel('v-bad', l('"diez"', '"ten"'), 'flow', 154),
		travel('t-num', ': number', 'violet', 124),
		travel('v-ana', '"Ana"', 'flow', 154),
		travel('t-str', ': string', 'violet', 124),
		travel('v-10', '"10"', 'flow', 154),
		travel('t-num2', ': number', 'violet', 124),
	],
	anchors: [
		{ id: 'tsc-v', x: 720, y: 140 },
		{ id: 'tsc-t', x: 620, y: 154 },
		{ id: 'node-v', x: 470, y: 374 },
		{ id: 'node-t', x: 470, y: 340 },
		{ id: 'run-v', x: 640, y: 388 },
		{ id: 'bin-1', x: 596, y: 470 },
	],
	shots: [
		{ id: 'shot-all', x: 640, y: 330, zoom: 1.3 },
		{ id: 'shot-check', x: 640, y: 262, zoom: 1.3 },
		{ id: 'shot-run', x: 640, y: 392, zoom: 1.34 },
	],
	start: 'source',
	answers: [
		{ question: '¿Qué problema resuelven los tipos?', es: 'encontrar el error antes de ejecutar', en: 'find the mistake before running' },
		{ question: '¿Qué hace tsc --noEmit?', es: 'revisa los tipos y no genera archivos', en: 'checks the types and writes no files' },
		{ question: '¿Para qué sirve tsconfig.json?', es: '`strict` activa las comprobaciones importantes', en: '`strict` turns on the important checks' },
		{ question: '¿Qué pasa con los tipos al ejecutar?', es: 'los tipos se borran', en: 'types are erased' },
		{ question: '¿Node revisa los tipos?', es: 'node no revisa los tipos', en: 'node does not check types' },
		{ question: '¿Una anotación convierte el valor?', es: 'la anotación no convierte nada', en: 'the annotation converts nothing' },
	],
	chapters: [
		{ id: 'problem', label: l('El problema', 'The problem') },
		{ id: 'check', label: l('El revisor', 'The checker') },
		{ id: 'config', label: l('tsconfig', 'tsconfig') },
		{ id: 'erase', label: l('Se borran', 'Erased') },
		{ id: 'promise', label: l('Una promesa', 'A promise') },
		{ id: 'close', label: l('Dos pasos', 'Two steps') },
	],
	steps: [
		step({
			id: 'silent-error',
			chapter: 'problem',
			title: l('Un error que no avisa', 'A mistake that stays quiet'),
			captions: [
				say('En JavaScript este código es válido: pasa un texto donde esperabas un precio.', 'In JavaScript this code is valid: it passes text where you expected a price.'),
				say('Recién al ejecutarlo aparece `NaN`, sin ningún error que señale la causa.', 'Only when it runs does `NaN` appear, with no error pointing at the cause.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(200, 'source', 'node', 'runtime', 'divide', 't-run'),
				draw(500, 'road-node'),
				draw(900, 'road-run'),
				enter(1500, 'hl', 'fx', 'v-ten'),
				run(1600, 5, 'source'),
				pulse(2200, 'source'),
				move(at(1) - 900, 'v-ten', 'node-v', 1200),
				run(at(1) + 200, 2, 'node'),
				move(at(1) + 700, 'v-ten', 'run-v', 800),
				exit(at(1) + 1700, 'v-ten'),
				enter(at(1) + 1800, 'runtime-v0'),
				type(at(1) + 2100, 'out-nan', 500),
				enter(at(1) + 2500, 'late'),
			],
		}),
		step({
			id: 'checker',
			chapter: 'check',
			title: l('Las anotaciones y el revisor', 'Annotations and the checker'),
			captions: [
				say('Con `: number` escribes qué esperas recibir. El compilador `tsc` lee esa etiqueta.', 'With `: number` you write what you expect. The `tsc` compiler reads that label.'),
				say('Así puede encontrar el error antes de ejecutar: un `string` no entra en un `number`.', 'That way it can find the mistake before running: a `string` does not fit a `number`.'),
			],
			cues: (at) => [
				exit(0, 'late', 'runtime-v0', 'out-nan'),
				program(100, 1, 2),
				shot(100, 'shot-check', 1600),
				run(700, 1, 'source'),
				enter(800, 'tsc', 't-before'),
				draw(1100, 'road-check'),
				enter(1700, 't-num', 'v-bad'),
				pulse(2600, 't-num'),
				run(at(1) - 500, 5, 'tsc'),
				move(at(1), 't-num', 'tsc-t', 900),
				move(at(1) + 200, 'v-bad', 'tsc-v', 900),
				type(at(1) + 900, 'cmd-tsc', 500),
				pulse(at(1) + 1300, 'tsc'),
				enter(at(1) + 1800, 'reject'),
				type(at(1) + 2200, 'err-1', 500),
				type(at(1) + 2700, 'err-2', 500),
			],
		}),
		step({
			id: 'config',
			chapter: 'config',
			title: l('Las reglas del revisor', 'The rules of the checker'),
			captions: [
				say('`tsconfig.json` dice cómo revisar: `strict` activa las comprobaciones importantes.', '`tsconfig.json` says how to check: `strict` turns on the important checks.'),
				say('Con `noEmit`, `tsc` revisa los tipos y no genera archivos: no ejecuta nada.', 'With `noEmit`, `tsc` checks the types and writes no files: it runs nothing.'),
			],
			cues: (at) => [
				exit(0, 'reject', 't-num', 'v-bad', 'cmd-tsc', 'err-1', 'err-2'),
				program(100, 2, 3),
				line(600, 3),
				pulse(900, 'tsc'),
				enter(1300, 'strict'),
				pulse(2600, 'strict'),
				line(at(1), 7),
				enter(at(1) + 500, 'noemit'),
				pulse(at(1) + 1600, 'tsc'),
				pulse(at(1) + 2800, 'runtime'),
			],
		}),
		step({
			id: 'passes',
			chapter: 'erase',
			title: l('Revisado y en silencio', 'Checked, and silent'),
			captions: [
				say('Este archivo está bien: el texto coincide con `: string` y `tsc` no imprime nada.', 'This file is fine: the text matches `: string` and `tsc` prints nothing.'),
				say('Ejecutar es otro paso: Node quita las anotaciones, porque los tipos se borran.', 'Running is another step: Node removes the annotations, because types are erased.'),
				say('Al bloque de abajo solo llega el valor, y se muestra el saludo.', 'Only the value reaches the block below, and the greeting is printed.'),
			],
			cues: (at) => [
				exit(0, 'strict', 'noemit'),
				program(100, 3, 4),
				line(600, 5),
				enter(700, 't-str', 'v-ana'),
				move(1300, 't-str', 'tsc-t', 900),
				move(1500, 'v-ana', 'tsc-v', 900),
				type(2200, 'cmd-tsc', 500),
				enter(3000, 'silent'),
				exit(at(1) - 200, 'silent'),
				shot(at(1), 'shot-all', 1200),
				move(at(1) + 100, 't-str', 'node-t', 1200),
				move(at(1) + 200, 'v-ana', 'node-v', 1200),
				type(at(1) + 1500, 'cmd-node', 500),
				enter(at(1) + 2100, 'bin'),
				move(at(1) + 2600, 't-str', 'bin-1', 1100),
				pulse(at(1) + 3700, 'bin'),
				line(at(2), 2),
				move(at(2) + 200, 'v-ana', 'run-v', 800),
				exit(at(2) + 1100, 'v-ana'),
				enter(at(2) + 1200, 'runtime-v1'),
				type(at(2) + 1600, 'out-hi', 500),
			],
		}),
		step({
			id: 'no-check',
			chapter: 'promise',
			title: l('Node no revisa', 'Node does not check'),
			captions: [
				say('`@ts-expect-error` calla el error esperado. Node no revisa los tipos: ejecuta igual.', '`@ts-expect-error` silences the expected error. Node does not check types: it runs.'),
				say('La etiqueta `: number` cae al borrar, y el valor sigue siendo el texto `"10"`.', 'The `: number` label drops off, and the value is still the text `"10"`.'),
			],
			cues: (at) => [
				exit(0, 'runtime-v1', 'cmd-tsc', 'cmd-node', 'out-hi', 't-str'),
				program(100, 4, 5),
				line(600, 2),
				enter(700, 't-num2', 'v-10'),
				move(1500, 't-num2', 'node-t', 1200),
				move(1700, 'v-10', 'node-v', 1200),
				enter(3100, 'nocheck'),
				pulse(3700, 'node'),
				exit(at(1) - 200, 'nocheck'),
				move(at(1) + 300, 't-num2', 'bin-1', 1100),
				pulse(at(1) + 1400, 'bin'),
				exit(at(1) + 1800, 't-num2'),
				move(at(1) + 2000, 'v-10', 'run-v', 900),
				pulse(at(1) + 3000, 'v-10'),
			],
		}),
		step({
			id: 'concat',
			chapter: 'promise',
			title: l('Un texto más un número', 'Text plus a number'),
			captions: [
				say('`+` con un texto concatena: `precio + 5` da `105`, y `typeof` responde `string`.', '`+` with text concatenates: `price + 5` gives `105`, and `typeof` says `string`.'),
				say('La anotación no convierte nada: es una promesa que solo controla el compilador.', 'The annotation converts nothing: it is a promise that only the compiler checks.'),
				say('Para convertir de verdad hace falta código que se ejecute, no un tipo.', 'To really convert you need code that runs, not a type.'),
			],
			cues: (at) => [
				line(100, 4),
				pulse(400, 'runtime'),
				exit(900, 'v-10'),
				enter(1000, 'runtime-v2'),
				type(1300, 'out-105', 500),
				enter(2100, 'concat'),
				line(3000, 5),
				type(3400, 'out-str', 500),
				line(at(1), 2),
				pulse(at(1) + 500, 'bin'),
				pulse(at(1) + 1800, 'tsc'),
				pulse(at(1) + 3000, 'runtime'),
				pulse(at(2) + 500, 'runtime'),
				pulse(at(2) + 2000, 'bin'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Dos pasos separados', 'Two separate steps'),
			captions: [
				say('Primero `npx tsc --noEmit` revisa; después `node src/index.ts` ejecuta los valores.', 'First `npx tsc --noEmit` checks; then `node src/index.ts` runs the values.'),
				say('Corre `tsc` antes de dar algo por terminado: Node no lo hará por ti.', 'Run `tsc` before you call something done: Node will not do it for you.'),
			],
			cues: (at) => [
				exit(0, 'concat', 'runtime-v2', 'out-105', 'out-str', 'hl'),
				program(100, 5, 4),
				wide(100, 1600),
				shot(1800, 'shot-all', 1400),
				type(600, 'cmd-tsc', 600),
				flow(1300, 'road-check'),
				pulse(1600, 'tsc'),
				type(2800, 'cmd-node', 600),
				flow(3500, 'road-node'),
				flow(4200, 'road-run'),
				pulse(4400, 'runtime'),
				pulse(at(1) + 400, 'tsc'),
				pulse(at(1) + 2200, 'source'),
			],
		}),
	],
};
