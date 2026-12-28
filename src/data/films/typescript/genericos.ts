import { draw, enter, exit, flow, l, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film, Text } from '../types';

// Story: a machine with a blank type label `T`. Each call fills the label with the type
// of what came in, and the same label reappears on the way out. The label is the link
// between input and output; without it (any, union) the link is lost.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const car = (id: string, text: Text, tone: ChipItem['tone'] = 'flow'): ChipItem => ({ kind: 'chip', id, x: 450, y: 300, lines: [text], tone, mono: true, travels: true });
const out = (id: string, text: Text, tone: ChipItem['tone'] = 'flow'): ChipItem => ({ kind: 'chip', id, x: 660, y: 300, lines: [text], tone, mono: true, travels: true });
const tag = (id: string, text: string, tone: ChipItem['tone'] = 'violet'): ChipItem => ({ kind: 'chip', id, x: 660, y: 214, lines: [text], tone, mono: true });
const note = (id: string, y: number, es: string, en: string, tone: ChipItem['tone'] = 'violet'): ChipItem => ({ kind: 'chip', id, x: 660, y, lines: [l(es, en)], tone });

/** A value goes in and its result comes out. */
const call = (at: number, input: string, result: string): Cues[] => [
	enter(at, input),
	move(at + 300, input, 'mouth', 700),
	pulse(at + 1000, 'machine'),
	enter(at + 1200, result),
	move(at + 1400, result, 'tray', 700),
	pulse(at + 2100, 'ret'),
];

export const film: Film = {
	slug: 'genericos-typescript',
	course: 'typescript',
	lesson: 'genericos',
	title: l('La etiqueta T: genéricos', 'The T label: generics'),
	description: l(
		'Un corto sobre una máquina con una etiqueta `T` en blanco que cada llamada completa y conserva hasta la salida, con restricciones y valores por defecto.',
		'A short film about a machine with a blank `T` label that each call fills and keeps up to the output, with constraints and default values.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('ultimo.ts', 'last.ts'),
			source: l(
				`function ultimo<T>(lista: T[]): T | undefined {
  return lista[lista.length - 1];
}

const nombre = ultimo(["ana", "beto"]);
const numero = ultimo([1, 2, 3]);

console.log(nombre?.toUpperCase());
console.log(numero?.toFixed(1));`,
				`function last<T>(list: T[]): T | undefined {
  return list[list.length - 1];
}

const name = last(["ana", "beto"]);
const amount = last([1, 2, 3]);

console.log(name?.toUpperCase());
console.log(amount?.toFixed(1));`,
			),
		},
		{
			file: l('transformar.ts', 'transform.ts'),
			source: l(
				`  return lista.map(cambio);
}

const largos = transformar(["sol", "luna"], (s) => s.length);`,
				`  return list.map(change);
}

const lengths = transform(["sun", "moon"], (s) => s.length);`,
			),
		},
		{
			file: l('mas-largo.ts', 'longest.ts'),
			source: l(
				`function masLargo<T extends ConLargo>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(masLargo("sol", "planeta"));
console.log(masLargo([1, 2, 3], [4]));`,
				`function longest<T extends WithLength>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(longest("sun", "planet"));
console.log(longest([1, 2, 3], [4]));`,
			),
		},
		{
			file: l('pila.ts', 'stack.ts'),
			source: l(
				`const textos = new Pila();
textos.apilar("a");

const ids = new Pila<number>();
ids.apilar(7);
ids.apilar(9);

console.log(textos.desapilar(), ids.desapilar());`,
				`const texts = new Stack();
texts.push("a");

const ids = new Stack<number>();
ids.push(7);
ids.push(9);

console.log(texts.pop(), ids.pop());`,
			),
		},
		{
			file: l('elegir.ts', 'pick.ts'),
			source: l(
				`const uno = elegirUnion("mate");
const dos = elegirGenerico("mate");

console.log(typeof uno, dos.toUpperCase());`,
				`const one = pickUnion("mate");
const two = pickGeneric("mate");

console.log(typeof one, two.toUpperCase());`,
			),
		},
	],
	console: [
		{ id: 'out-beto', row: 0, text: 'BETO' },
		{ id: 'out-30', row: 1, text: '3.0' },
		{ id: 'out-planet', row: 0, text: l('planeta', 'planet') },
		{ id: 'out-arr', row: 1, text: '[ 1, 2, 3 ]' },
		{ id: 'err-num', row: 2, text: "error TS2345: Argument of type 'number' is not", look: 'err' },
		{ id: 'err-num2', row: 3, text: l("assignable to parameter of type 'ConLargo'.", "assignable to parameter of type 'WithLength'."), look: 'err' },
		{ id: 'out-pop', row: 0, text: 'a 9' },
		{ id: 'out-mate', row: 0, text: 'string MATE' },
	],
	scene: [
		{ kind: 'track', id: 'feed', points: [[470, 300], [588, 300]], arrow: true },
		{ kind: 'track', id: 'drop', points: [[732, 300], [806, 300]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'machine', x: 660, y: 310, w: 72, d: 38, h: 40, tone: 'violet', values: [l('ultimo', 'last'), l('transformar', 'transform'), l('masLargo', 'longest'), l('Pila', 'Stack'), l('elegir', 'pick')] },
		{ kind: 'box', id: 'ret', x: 836, y: 300, w: 46, d: 26, h: 22, label: l('salida', 'output') },
		tag('t-blank', 'T = ?', 'ghost'),
		tag('t-str', 'T = string'),
		tag('t-num', 'T = number'),
		{ kind: 'chip', id: 't-es', x: 660, y: 214, lines: [l('E = string, S = number', 'I = string, O = number')], tone: 'violet', mono: true },
		tag('t-len', 'T extends { length }'),
		tag('t-def', 'T = string'),
		tag('t-def2', 'T = number'),

		car('a-names', l('["ana","beto"]', '["ana","beto"]')),
		out('r-beto', '"beto"'),
		car('a-nums', '[1, 2, 3]'),
		out('r-3', '3'),
		car('a-words', l('["sol","luna"]', '["sun","moon"]')),
		car('a-fn', 's => s.length'),
		out('r-len', '[3, 4]'),
		car('a-sol', l('"sol", "planeta"', '"sun", "planet"')),
		out('r-planet', l('"planeta"', '"planet"')),
		car('a-arr', '[1,2,3], [4]'),
		out('r-arr', '[1, 2, 3]'),
		car('a-ten', '10, 20', 'magenta'),
		car('a-a', '"a"'),
		car('a-79', '7, 9'),
		out('r-a', '"a"'),
		out('r-9', '9'),
		car('a-mate', '"mate"'),
		out('r-union', 'string | number', 'magenta'),
		out('r-gen', 'string', 'flow'),

		{ kind: 'gate', id: 'limit', x: 582, y: 336, height: 76, tone: 'violet' },
		note('infer', 430, 'T se infiere de lo que entra', 'T is inferred from the input'),
		note('any', 430, 'con any: sale sin tipo', 'with any: it leaves untyped', 'magenta'),
		note('link', 430, 'E entra, S sale', 'I goes in, O comes out'),
		note('minimum', 430, 'mínimo exigido: length', 'required minimum: length'),
		note('nolength', 430, '10 no tiene length', '10 has no length', 'magenta'),
		note('default', 430, 'sin argumento: string', 'no argument: string'),
		note('rule', 430, 'genérico si el tipo relaciona partes', 'generic when the type links parts'),
		{ kind: 'chip', id: 'stack-kept', x: 660, y: 494, lines: [l('cada pila guarda su T', 'each stack keeps its T')], tone: 'violet' },
	],
	anchors: [
		{ id: 'mouth', x: 505, y: 300 },
		{ id: 'tray', x: 812, y: 246 },
		{ id: 'blocked', x: 500, y: 300 },
	],
	shots: [
		{ id: 'shot-all', x: 646, y: 330, zoom: 1.34 },
		{ id: 'shot-near', x: 660, y: 316, zoom: 1.4 },
	],
	start: 'machine',
	answers: [
		{ question: '¿Qué es un genérico?', es: 'un parámetro de tipo', en: 'a type parameter' },
		{ question: '¿De dónde sale T?', es: 'se infiere de lo que entra', en: 'is inferred from what goes in' },
		{ question: '¿Qué pasa con any?', es: 'con `any` se pierde el tipo', en: 'with `any` the type is lost' },
		{ question: '¿Qué hace extends?', es: 'exige un mínimo', en: 'requires a minimum' },
		{ question: '¿Qué es un valor por defecto de tipo?', es: 'sin argumento, usa `string`', en: 'with no argument it uses `string`' },
		{ question: '¿Cuándo usar genérico y no unión?', es: 'cuando el tipo debe relacionar partes', en: 'when the type must link parts' },
	],
	chapters: [
		{ id: 'label', label: l('La etiqueta', 'The label') },
		{ id: 'any', label: l('Sin T', 'Without T') },
		{ id: 'two', label: l('Dos tipos', 'Two types') },
		{ id: 'extends', label: l('extends', 'extends') },
		{ id: 'classes', label: l('Clases', 'Classes') },
		{ id: 'choose', label: l('Cuándo usar', 'When to use') },
	],
	steps: [
		step({
			id: 'label',
			chapter: 'label',
			title: l('Una etiqueta en blanco', 'A blank label'),
			captions: [
				say('`T` es un parámetro de tipo: un espacio en blanco que cada llamada completa.', '`T` is a type parameter: a blank that each call fills in.'),
				say('Entra una lista de textos: `T` se infiere de lo que entra, sin escribirlo.', 'A list of texts goes in: `T` is inferred from what goes in, unwritten.'),
				say('La misma etiqueta vale para la salida, así que `beto` es un `string`.', 'The same label applies to the output, so `beto` is a `string`.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 'hl', 'fx', 'machine', 'machine-v0', 'ret'),
				draw(600, 'feed'),
				draw(800, 'drop'),
				run(1200, 1, 'machine'),
				enter(1900, 't-blank'),
				pulse(3000, 't-blank'),
				run(at(1), 5, 'machine'),
				enter(at(1) + 300, 'a-names'),
				move(at(1) + 700, 'a-names', 'mouth', 800),
				swap(at(1) + 1800, 't-blank', 't-str'),
				enter(at(1) + 2500, 'infer'),
				run(at(2), 2, 'machine'),
				enter(at(2) + 300, 'r-beto'),
				move(at(2) + 600, 'r-beto', 'tray', 800),
				run(at(2) + 1700, 8, 'ret'),
				type(at(2) + 2300, 'out-beto', 500),
			],
		}),
		step({
			id: 'numbers',
			chapter: 'label',
			title: l('La etiqueta cambia', 'The label changes'),
			captions: [
				say('En la segunda llamada entran números y `T` se completa con `number`.', 'On the second call numbers go in and `T` is filled with `number`.'),
				say('Por eso puedes llamar `toFixed` sobre el resultado: la salida es `3.0`.', 'That is why you can call `toFixed` on the result: it prints `3.0`.'),
			],
			cues: (at) => [
				exit(0, 'a-names', 'r-beto', 'infer'),
				run(200, 6, 'machine'),
				swap(600, 't-str', 't-num'),
				call(900, 'a-nums', 'r-3'),
				run(at(1), 9, 'ret'),
				type(at(1) + 700, 'out-30', 500),
				pulse(at(1) + 1800, 't-num'),
				pulse(at(1) + 3000, 'r-3'),
			],
		}),
		step({
			id: 'any',
			chapter: 'any',
			title: l('Con any se pierde', 'With any it is lost'),
			captions: [
				say('Con `any` se pierde el tipo: la máquina aceptaría y devolvería cualquier cosa.', 'With `any` the type is lost: the machine would take and return anything.'),
				say('`toUpperCase` sobre un número no daría error hasta ejecutar.', '`toUpperCase` on a number would report no error until run time.'),
			],
			cues: (at) => [
				exit(0, 'a-nums', 'r-3', 'out-beto', 'out-30'),
				run(300, 1, 'machine'),
				swap(700, 't-num', 't-blank'),
				enter(1200, 'any'),
				pulse(2000, 'machine'),
				pulse(3200, 'any'),
				run(at(1), 8, 'ret'),
				pulse(at(1) + 1000, 'ret'),
				exit(at(1) + 2600, 'any'),
			],
		}),
		step({
			id: 'two',
			chapter: 'two',
			title: l('Dos tipos relacionados', 'Two related types'),
			captions: [
				say('Puedes declarar varios: entra una lista y la función que la cambia.', 'You can declare several: a list goes in with the function that changes it.'),
				say('Del texto sale un número, así que el resultado es una lista de números.', 'From a text comes a number, so the result is a list of numbers.'),
			],
			cues: (at) => [
				exit(0, 'ret'),
				program(100, 1, 2),
				swap(400, 'machine-v0', 'machine-v1'),
				swap(600, 't-blank', 't-es'),
				enter(700, 'ret'),
				run(1000, 1, 'machine'),
				run(1800, 4, 'machine'),
				enter(2200, 'a-words'),
				move(2500, 'a-words', 'mouth', 800),
				enter(3600, 'a-fn'),
				move(3900, 'a-fn', 'mouth', 700),
				exit(3300, 'a-words'),
				pulse(at(1), 'machine'),
				enter(at(1) + 300, 'r-len'),
				move(at(1) + 600, 'r-len', 'tray', 800),
				enter(at(1) + 1500, 'link'),
				pulse(at(1) + 2500, 'ret'),
			],
		}),
		step({
			id: 'extends',
			chapter: 'extends',
			title: l('Un mínimo exigido', 'A required minimum'),
			captions: [
				say('Sin restricciones `T` casi no se puede usar; `extends` exige un mínimo.', 'Unconstrained, `T` is barely usable; `extends` requires a minimum.'),
				say('Textos y arreglos tienen `length`, pasan el control y gana el más largo.', 'Texts and arrays have `length`, pass the gate and the longest wins.'),
				say('Un número no tiene `length`: `masLargo(10, 20)` no compila.', 'A number has no `length`: `longest(10, 20)` does not compile.'),
			],
			cues: (at) => [
				exit(0, 'a-fn', 'r-len', 'link'),
				program(100, 2, 3),
				swap(400, 'machine-v1', 'machine-v2'),
				swap(600, 't-es', 't-len'),
				run(900, 1, 'machine'),
				enter(1500, 'limit', 'minimum'),
				pulse(2800, 'limit'),
				run(at(1), 5, 'machine'),
				call(at(1), 'a-sol', 'r-planet'),
				type(at(1) + 2500, 'out-planet', 400),
				exit(at(1) + 2900, 'a-sol', 'r-planet'),
				run(at(1) + 3000, 6, 'machine'),
				call(at(1) + 3000, 'a-arr', 'r-arr'),
				type(at(1) + 5300, 'out-arr', 400),
				exit(at(2), 'a-arr', 'r-arr', 'minimum'),
				enter(at(2) + 200, 'a-ten'),
				move(at(2) + 500, 'a-ten', 'blocked', 600),
				pulse(at(2) + 1200, 'limit'),
				enter(at(2) + 1400, 'nolength'),
				type(at(2) + 1800, 'err-num', 500),
				type(at(2) + 2400, 'err-num2', 500),
			],
		}),
		step({
			id: 'stack',
			chapter: 'classes',
			title: l('Una pila por tipo', 'A stack per type'),
			captions: [
				say('Las clases también: `Pila` sin argumento, usa `string`, el valor por defecto.', 'Classes too: with no argument it uses `string`, the default of `Stack`.'),
				say('`Pila<number>` es otra pila: cada una recuerda su `T` y lo devuelve.', '`Stack<number>` is another stack: each recalls its `T` and returns it.'),
			],
			cues: (at) => [
				exit(0, 'a-ten', 'nolength', 'limit', 'out-planet', 'out-arr', 'err-num', 'err-num2'),
				program(100, 3, 4),
				swap(400, 'machine-v2', 'machine-v3'),
				swap(600, 't-len', 't-def'),
				run(900, 1, 'machine'),
				enter(1400, 'default'),
				run(2400, 2, 'machine'),
				call(2400, 'a-a', 'r-a'),
				exit(at(1), 'default', 'a-a', 'r-a'),
				swap(at(1), 't-def', 't-def2'),
				run(at(1) + 300, 5, 'machine'),
				call(at(1) + 500, 'a-79', 'r-9'),
				run(at(1) + 3000, 8, 'ret'),
				type(at(1) + 3500, 'out-pop', 400),
				enter(at(1) + 3900, 'stack-kept'),
			],
		}),
		step({
			id: 'union',
			chapter: 'choose',
			title: l('Unión o genérico', 'Union or generic'),
			captions: [
				say('Con una unión, entra un texto y sale `string | number`: habría que estrechar.', 'With a union, text goes in and `string | number` comes out: you must narrow.'),
				say('Con el genérico, `dos` sigue siendo texto y `toUpperCase` funciona.', 'With the generic, `two` is still a text and `toUpperCase` works.'),
			],
			cues: (at) => [
				exit(0, 'a-79', 'r-9', 'stack-kept', 'out-pop', 't-def2'),
				program(100, 4, 5),
				swap(400, 'machine-v3', 'machine-v4'),
				run(900, 1, 'machine'),
				call(900, 'a-mate', 'r-union'),
				exit(at(1), 'a-mate', 'r-union'),
				enter(at(1), 't-str'),
				run(at(1) + 200, 2, 'machine'),
				call(at(1) + 300, 'a-mate', 'r-gen'),
				run(at(1) + 2700, 4, 'ret'),
				type(at(1) + 3200, 'out-mate', 500),
			],
		}),
		step({
			id: 'close',
			chapter: 'choose',
			title: l('Relacionar las partes', 'Linking the parts'),
			captions: [
				say('Usa un genérico cuando el tipo debe relacionar partes de la firma.', 'Use a generic when the type must link parts of the signature.'),
				say('Si no necesitas devolver ni relacionar el tipo, `unknown` alcanza.', 'If you neither return nor link the type, `unknown` is enough.'),
			],
			cues: (at) => [
				wide(0),
				shot(1600, 'shot-all', 1400),
				exit(0, 'a-mate', 'r-gen', 'hl', 'fx'),
				enter(700, 'rule'),
				flow(1500, 'feed'),
				flow(2300, 'drop'),
				pulse(3000, 't-str'),
				pulse(at(1) + 400, 'machine'),
				pulse(at(1) + 1800, 'rule'),
			],
		}),
	],
};
