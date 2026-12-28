import { draw, enter, exit, flow, l, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film, SceneItem, Text } from '../types';

// Story: every variable is a slot with a type stamped under it. Values travel to their
// slot through a checkpoint: the checker lets a matching value in and stops the others.
// The stamp is written by you (annotation) or read from the first value (inference).

const LANES = [170, 310, 450];

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const slot = (id: string, lane: number, name: Text, values?: Text[], tone: 'flow' | 'ghost' | 'steel' = 'steel'): SceneItem => ({
	kind: 'box',
	id,
	x: 760,
	y: LANES[lane],
	w: 62,
	d: 30,
	tone,
	top: values ? undefined : name,
	front: values ? name : undefined,
	values,
});
const stamp = (id: string, lane: number, text: string, tone: ChipItem['tone'] = 'violet'): ChipItem => ({
	kind: 'chip',
	id,
	x: 760,
	y: LANES[lane] + 77,
	lines: [text],
	tone,
	mono: true,
});
const value = (id: string, lane: number, text: Text, tone: ChipItem['tone'] = 'flow'): ChipItem => ({
	kind: 'chip',
	id,
	x: 470,
	y: LANES[lane],
	lines: [text],
	tone,
	mono: true,
	travels: true,
});

/** A value crosses the checkpoint and lands in its slot. */
const deliver = (at: number, id: string, box: string, n: number): Cues[] => [
	enter(at, id),
	move(at + 300, id, `in-${n}`, 700),
	exit(at + 1100, id),
	enter(at + 1200, `${box}-v0`),
	pulse(at + 1300, box),
];

export const film: Film = {
	slug: 'tipos-basicos-e-inferencia-typescript',
	course: 'typescript',
	lesson: 'tipos-basicos-e-inferencia',
	title: l('Cada variable, su tipo', 'Every variable, its type'),
	description: l(
		'Un corto donde cada variable recibe un sello de tipo, escrito por ti o deducido del valor, y un control deja entrar solo lo que coincide.',
		'A short film where each variable gets a type stamp, written by you or inferred from the value, and a checkpoint lets in only what matches.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('primitivos.ts', 'primitives.ts'),
			source: l(
				`const nombre: string = "Ana";
const edad: number = 31;
const activo: boolean = true;`,
				`const name: string = "Ana";
const age: number = 31;
const active: boolean = true;`,
			),
		},
		{
			file: l('contador.ts', 'counter.ts'),
			source: l(
				`let contador = 0;
contador = "uno";`,
				`let counter = 0;
counter = "one";`,
			),
		},
		{
			file: l('promedio.ts', 'average.ts'),
			source: l(
				`function promedio(a: number, b: number): number {
  return (a + b) / 2;
}`,
				`function average(a: number, b: number): number {
  return (a + b) / 2;
}`,
			),
		},
		{
			file: l('duplicar.ts', 'double.ts'),
			source: l(
				`function duplicar(valor) {
  return valor * 2;
}`,
				`function double(value) {
  return value * 2;
}`,
			),
		},
		{
			file: l('arreglos.ts', 'arrays.ts'),
			source: l(
				`const colores: string[] = [];
colores.push("azul", "verde");

const precios = [120, 80, 45];`,
				`const colors: string[] = [];
colors.push("blue", "green");

const prices = [120, 80, 45];`,
			),
		},
		{ file: l('titulo.ts', 'title.ts'), source: l('const titulo: string = null;', 'const title: string = null;') },
		{
			file: l('dato.ts', 'data.ts'),
			source: l(
				`const dato: any = 42;

console.log(dato.length);
console.log(dato.no?.existe);`,
				`const data: any = 42;

console.log(data.length);
console.log(data.does?.notExist);`,
			),
		},
	],
	console: [
		{ id: 'err-num', row: 0, text: "error TS2322: Type 'string' is not assignable", look: 'err' },
		{ id: 'err-num2', row: 1, text: "to type 'number'.", look: 'err' },
		{ id: 'out-avg', row: 0, text: '8.5' },
		{ id: 'err-any', row: 0, text: l("error TS7006: Parameter 'valor' implicitly", "error TS7006: Parameter 'value' implicitly"), look: 'err' },
		{ id: 'err-any2', row: 1, text: "has an 'any' type.", look: 'err' },
		{ id: 'err-null', row: 0, text: "error TS2322: Type 'null' is not assignable", look: 'err' },
		{ id: 'err-null2', row: 1, text: "to type 'string'.", look: 'err' },
		{ id: 'out-u1', row: 0, text: 'undefined' },
		{ id: 'out-u2', row: 1, text: 'undefined' },
	],
	scene: [
		{ kind: 'track', id: 'lane-0', points: [[520, 170], [692, 170]], arrow: true },
		{ kind: 'track', id: 'lane-1', points: [[520, 310], [692, 310]], arrow: true },
		{ kind: 'track', id: 'lane-2', points: [[520, 450], [692, 450]], arrow: true },
		{ kind: 'gate', id: 'gate-0', x: 610, y: 196, height: 56 },
		{ kind: 'gate', id: 'gate-1', x: 610, y: 336, height: 56 },
		{ kind: 'gate', id: 'gate-2', x: 610, y: 476, height: 56 },
		{ kind: 'text', id: 't-check', x: 610, y: 96, text: l('control de tipos', 'type check'), tone: 'violet' },

		slot('nombre', 0, l('nombre', 'name'), ['"Ana"']),
		slot('edad', 1, l('edad', 'age'), ['31']),
		slot('activo', 2, l('activo', 'active'), ['true']),
		stamp('s-nombre', 0, 'string'),
		stamp('s-edad', 1, 'number'),
		stamp('s-activo', 2, 'boolean'),
		value('in-nombre', 0, '"Ana"'),
		value('in-edad', 1, '31'),
		value('in-activo', 2, 'true'),

		slot('contador', 1, l('contador', 'counter'), ['0']),
		stamp('s-contador', 1, 'number'),
		value('in-zero', 1, '0'),
		value('in-uno', 1, l('"uno"', '"one"'), 'magenta'),
		{ kind: 'chip', id: 'inferred', x: 760, y: 240, lines: [l('deducido del 0', 'inferred from 0')], tone: 'violet' },

		slot('pa', 0, 'a', ['8']),
		slot('pb', 1, 'b', ['9']),
		stamp('s-a', 0, 'number'),
		stamp('s-b', 1, 'number'),
		value('in-8', 0, '8'),
		value('in-9', 1, '9'),
		slot('valor', 2, l('valor', 'value'), undefined, 'ghost'),
		stamp('s-valor', 2, '?', 'magenta'),

		slot('colores', 0, l('colores', 'colors'), ['[ ]', l('2 textos', '2 texts')]),
		slot('precios', 2, l('precios', 'prices'), ['[3]']),
		stamp('s-colores', 0, 'string[]'),
		stamp('s-precios', 2, 'number[]'),
		value('in-empty', 0, '[ ]'),
		value('in-texts', 0, l('"azul", "verde"', '"blue", "green"')),
		value('in-nums', 2, '[120, 80, 45]'),

		slot('titulo', 1, l('titulo', 'title'), undefined),
		stamp('s-titulo', 1, 'string'),
		value('in-null', 1, 'null', 'magenta'),

		slot('dato', 1, l('dato', 'data'), ['42']),
		stamp('s-dato', 1, 'any', 'magenta'),
		value('in-42', 1, '42'),
		{ kind: 'chip', id: 'off', x: 610, y: 242, lines: [l('control apagado', 'check switched off')], tone: 'magenta' },
		{ kind: 'chip', id: 'no-error', x: 650, y: 420, lines: [l('sin error... y sin ayuda', 'no error... and no help')], tone: 'magenta' },
		{ kind: 'chip', id: 'rule', x: 640, y: 424, lines: [l('anota parámetros y vacíos', 'annotate params and empties'), l('deja inferir lo obvio', 'let the obvious be inferred')], tone: 'violet' },
	],
	anchors: [
		{ id: 'in-0', x: 760, y: 126 },
		{ id: 'in-1', x: 760, y: 266 },
		{ id: 'in-2', x: 760, y: 406 },
		{ id: 'stop-1', x: 556, y: 310 },
	],
	shots: [
		{ id: 'shot-all', x: 640, y: 320, zoom: 1.34 },
		{ id: 'shot-slot', x: 640, y: 310, zoom: 1.5 },
		{ id: 'shot-pair', x: 650, y: 260, zoom: 1.4 },
	],
	start: 'gate-0',
	answers: [
		{ question: '¿Qué es una anotación?', es: 'una anotación declara el tipo', en: 'an annotation declares the type' },
		{ question: '¿Cuándo infiere TypeScript?', es: 'lo deduce del valor inicial', en: 'infers it from the initial value' },
		{ question: '¿Por qué anotar parámetros?', es: 'no hay valor del cual deducirlos', en: 'there is no value to infer them from' },
		{ question: '¿Cuándo anotar un arreglo?', es: 'un arreglo vacío necesita anotación', en: 'an empty array needs an annotation' },
		{ question: '¿Qué pasa con null en modo estricto?', es: 'no entra donde se espera un `string`', en: 'does not fit where a `string` is expected' },
		{ question: '¿Por qué evitar any?', es: '`any` apaga el control', en: '`any` switches the check off' },
	],
	chapters: [
		{ id: 'annotate', label: l('Anotar', 'Annotate') },
		{ id: 'infer', label: l('Inferir', 'Infer') },
		{ id: 'params', label: l('Parámetros', 'Parameters') },
		{ id: 'arrays', label: l('Arreglos', 'Arrays') },
		{ id: 'null', label: l('null', 'null') },
		{ id: 'any', label: l('any', 'any') },
	],
	steps: [
		step({
			id: 'annotations',
			chapter: 'annotate',
			title: l('Un tipo escrito a mano', 'A type written by hand'),
			captions: [
				say('Una anotación declara el tipo de la variable: `: string`, `: number`, `: boolean`.', 'An annotation declares the type of the variable: `: string`, `: number`, `: boolean`.'),
				say('Cada valor llega al control, y como coincide con el sello, entra en su lugar.', 'Each value reaches the checkpoint and, since it matches the stamp, it goes in.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(200, 'nombre', 'edad', 'activo', 'hl', 'fx'),
				draw(500, 'lane-0'),
				draw(700, 'lane-1'),
				draw(900, 'lane-2'),
				enter(1300, 'gate-0', 'gate-1', 'gate-2', 't-check'),
				run(2000, 1, 'gate-0'),
				enter(2100, 's-nombre'),
				run(3200, 2, 'gate-1'),
				enter(3300, 's-edad'),
				run(4400, 3, 'gate-2'),
				enter(4500, 's-activo'),
				run(at(1), 1, 'nombre'),
				deliver(at(1), 'in-nombre', 'nombre', 0),
				run(at(1) + 1600, 2, 'edad'),
				deliver(at(1) + 1600, 'in-edad', 'edad', 1),
				run(at(1) + 3200, 3, 'activo'),
				deliver(at(1) + 3200, 'in-activo', 'activo', 2),
			],
		}),
		step({
			id: 'inference',
			chapter: 'infer',
			title: l('El tipo se deduce', 'The type is inferred'),
			captions: [
				say('Aquí no escribes el tipo: TypeScript lo deduce del valor inicial, `0` es `number`.', 'Here you write no type: TypeScript infers it from the initial value, `0` is `number`.'),
				say('El sello queda puesto. Un texto no puede entrar después y el control lo detiene.', 'The stamp stays. A text cannot go in later, and the checkpoint stops it.'),
			],
			cues: (at) => [
				exit(0, 'nombre', 'nombre-v0', 'edad', 'edad-v0', 'activo', 'activo-v0', 's-nombre', 's-edad', 's-activo', 'gate-0', 'gate-2', 'lane-0', 'lane-2'),
				program(100, 1, 2),
				shot(100, 'shot-slot', 1600),
				enter(600, 'contador'),
				run(900, 1, 'contador'),
				deliver(1500, 'in-zero', 'contador', 1),
				enter(3200, 's-contador', 'inferred'),
				pulse(3900, 's-contador'),
				exit(at(1) - 200, 'inferred'),
				run(at(1), 2, 'gate-1'),
				enter(at(1) + 200, 'in-uno'),
				move(at(1) + 700, 'in-uno', 'stop-1', 700),
				pulse(at(1) + 1500, 'gate-1'),
				type(at(1) + 1700, 'err-num', 600),
				type(at(1) + 2400, 'err-num2', 400),
				move(at(1) + 2800, 'in-uno', 'a-in-uno', 600),
				pulse(at(1) + 3600, 's-contador'),
			],
		}),
		step({
			id: 'parameters',
			chapter: 'params',
			title: l('Los parámetros se anotan', 'Parameters are annotated'),
			captions: [
				say('En los parámetros no hay valor del cual deducirlos: los anotas tú.', 'With parameters there is no value to infer them from: you annotate them.'),
				say('Al llamar con 8 y 9, ambos pasan el control y el promedio resulta `8.5`.', 'Called with 8 and 9, both pass the checkpoint and the average is `8.5`.'),
			],
			cues: (at) => [
				exit(0, 'contador', 'contador-v0', 's-contador', 'in-uno', 'err-num', 'err-num2'),
				program(100, 2, 3),
				shot(100, 'shot-pair', 1600),
				enter(500, 'pa', 'pb', 'gate-0'),
				draw(600, 'lane-0'),
				run(1000, 1, 'pa'),
				enter(1600, 's-a'),
				enter(2100, 's-b'),
				pulse(2900, 's-a', 's-b'),
				run(at(1), 1, 'gate-0'),
				deliver(at(1), 'in-8', 'pa', 0),
				deliver(at(1) + 600, 'in-9', 'pb', 1),
				run(at(1) + 2200, 2, 'pb'),
				type(at(1) + 2900, 'out-avg', 400),
			],
		}),
		step({
			id: 'implicit-any',
			chapter: 'params',
			title: l('Sin tipo, sin permiso', 'No type, no pass'),
			captions: [
				say('Sin anotación, `valor` quedaría como `any`, y `strict` lo marca como error.', 'Without an annotation, `value` would be `any`, and `strict` reports it as an error.'),
				say('La solución no es escribir `any`, sino el tipo real: `valor: number`.', 'The fix is not to write `any` but the real type: `value: number`.'),
			],
			cues: (at) => [
				exit(0, 'pa', 'pa-v0', 'pb', 'pb-v0', 's-a', 's-b', 'out-avg', 'gate-0', 'gate-1', 'lane-0', 'lane-1'),
				program(100, 3, 4),
				shot(100, 'shot-all', 1400),
				draw(400, 'lane-2'),
				enter(600, 'valor', 'gate-2'),
				run(1000, 1, 'valor'),
				enter(1700, 's-valor'),
				type(2400, 'err-any', 600),
				type(3100, 'err-any2', 400),
				pulse(at(1), 'valor'),
				exit(at(1) + 1400, 's-valor'),
				pulse(at(1) + 1900, 'gate-2'),
				run(at(1) + 2600, 2, 'valor'),
			],
		}),
		step({
			id: 'arrays',
			chapter: 'arrays',
			title: l('Arreglos vacíos y llenos', 'Empty and full arrays'),
			captions: [
				say('Un arreglo vacío necesita anotación: `string[]` dice que solo guardará textos.', 'An empty array needs an annotation: `string[]` says it will only hold texts.'),
				say('`precios` ya trae números, así que se infiere `number[]` sin escribir nada.', '`prices` already holds numbers, so `number[]` is inferred with nothing written.'),
			],
			cues: (at) => [
				exit(0, 'valor', 'err-any', 'err-any2'),
				enter(300, 'gate-0', 'lane-0'),
				program(100, 4, 5),
				enter(500, 'colores'),
				run(800, 1, 'colores'),
				enter(1200, 's-colores'),
				deliver(1400, 'in-empty', 'colores', 0),
				run(3100, 2, 'gate-0'),
				enter(3200, 'in-texts'),
				move(3500, 'in-texts', 'in-0', 800),
				exit(4400, 'in-texts', 'colores-v0'),
				enter(4550, 'colores-v1'),
				enter(at(1), 'precios'),
				run(at(1) + 200, 4, 'precios'),
				deliver(at(1) + 500, 'in-nums', 'precios', 2),
				enter(at(1) + 2300, 's-precios'),
				pulse(at(1) + 3000, 's-precios'),
			],
		}),
		step({
			id: 'strict-null',
			chapter: 'null',
			title: l('null no es un texto', 'null is not a text'),
			captions: [
				say('En modo estricto, `null` no entra donde se espera un `string`.', 'In strict mode, `null` does not fit where a `string` is expected.'),
				say('Así el compilador evita leer propiedades de algo que no existe.', 'That way the compiler keeps you from reading properties of nothing.'),
			],
			cues: (at) => [
				exit(0, 'colores', 'colores-v1', 'precios', 'precios-v0', 's-colores', 's-precios', 'gate-0', 'gate-2', 'lane-0', 'lane-2'),
				enter(300, 'gate-1', 'lane-1'),
				program(100, 5, 6),
				shot(100, 'shot-slot', 1400),
				enter(500, 'titulo', 's-titulo'),
				run(900, 1, 'titulo'),
				enter(1500, 'in-null'),
				move(2000, 'in-null', 'stop-1', 800),
				pulse(2900, 'gate-1'),
				type(3100, 'err-null', 500),
				type(3700, 'err-null2', 400),
				move(at(1), 'in-null', 'a-in-null', 700),
				pulse(at(1) + 900, 'titulo'),
				pulse(at(1) + 2200, 's-titulo'),
			],
		}),
		step({
			id: 'any',
			chapter: 'any',
			title: l('any apaga el control', 'any switches the check off'),
			captions: [
				say('`any` apaga el control: cualquier operación sobre `dato` se acepta.', '`any` switches the check off: any operation on `data` is accepted.'),
				say('Un número no tiene `length`, pero nadie avisa: la salida es `undefined`.', 'A number has no `length`, but nobody warns you: the output is `undefined`.'),
				say('Si no conoces el tipo usa `unknown`, que obliga a comprobar antes de usar.', 'If you do not know the type, use `unknown`: it makes you check before using it.'),
			],
			cues: (at) => [
				exit(0, 'titulo', 's-titulo', 'in-null', 'err-null', 'err-null2'),
				program(100, 6, 7),
				enter(400, 'dato'),
				run(700, 1, 'dato'),
				enter(1100, 's-dato'),
				exit(1500, 'gate-1'),
				enter(1700, 'off'),
				deliver(2200, 'in-42', 'dato', 1),
				run(at(1), 3, 'dato'),
				type(at(1) + 700, 'out-u1', 400),
				run(at(1) + 1400, 4, 'dato'),
				type(at(1) + 2000, 'out-u2', 400),
				enter(at(1) + 2700, 'no-error'),
				pulse(at(2) + 400, 's-dato'),
				pulse(at(2) + 2400, 'off'),
			],
		}),
		step({
			id: 'close',
			chapter: 'any',
			title: l('La regla práctica', 'The practical rule'),
			captions: [
				say('Deja inferir lo obvio y anota parámetros y arreglos vacíos.', 'Let the obvious be inferred, and annotate parameters and empty arrays.'),
				say('Cuando el control frene un valor, corrige el tipo real en vez de apagarlo.', 'When the checkpoint stops a value, fix the real type instead of switching it off.'),
			],
			cues: (at) => [
				exit(0, 'off', 'no-error', 'dato', 'dato-v0', 's-dato', 'out-u1', 'out-u2', 'hl'),
				program(100, 7, 2),
				wide(0),
				shot(2000, 'shot-all', 1400),
				enter(300, 'contador', 's-contador', 'contador-v0', 'gate-1'),
				enter(900, 'rule'),
				flow(1600, 'lane-1'),
				pulse(2800, 's-contador'),
				pulse(at(1) + 300, 'gate-1'),
				flow(at(1) + 1200, 'lane-1'),
				pulse(at(1) + 2600, 'contador'),
			],
		}),
	],
};
