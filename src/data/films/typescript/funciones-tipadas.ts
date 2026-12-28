import { draw, enter, exit, flow, l, move, pulse, run, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { ChipItem, Film, Text } from '../types';

// Story: a function is a machine with a contract. Arguments ride into numbered slots,
// the machine works and the result leaves by one exit. The signature says which slots
// may stay empty, what fits in them and what can come out.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const arg = (id: string, y: number, text: Text, tone: ChipItem['tone'] = 'flow'): ChipItem => ({ kind: 'chip', id, x: 438, y, lines: [text], tone, mono: true, travels: true });
const result = (id: string, text: Text, tone: ChipItem['tone'] = 'flow'): ChipItem => ({ kind: 'chip', id, x: 640, y: 300, lines: [text], tone, mono: true, travels: true });
const note = (id: string, x: number, y: number, es: string, en: string, tone: ChipItem['tone'] = 'violet'): ChipItem => ({ kind: 'chip', id, x, y, lines: [l(es, en)], tone });

/** An argument goes into its slot. */
const feed = (at: number, id: string, slot: number): Cues[] => [enter(at, id), move(at + 250, id, `slot-${slot}`, 700), pulse(at + 950, `p${slot}`)];
/** The machine gives a result, which leaves by the exit. */
const give = (at: number, id: string): Cues[] => [pulse(at, 'machine'), enter(at + 200, id), move(at + 400, id, 'exit', 700), pulse(at + 1100, 'ret')];

export const film: Film = {
	slug: 'funciones-tipadas-typescript',
	course: 'typescript',
	lesson: 'funciones-tipadas',
	title: l('El contrato de una función', 'The contract of a function'),
	description: l(
		'Un corto donde cada función es una máquina con entradas y una salida: opcionales, rest, callbacks, `void`, `never` y sobrecargas.',
		'A short film where each function is a machine with inputs and one exit: optional, rest, callbacks, `void`, `never` and overloads.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('saludos.ts', 'greetings.ts'),
			source: l(
				`function saludar(nombre: string, titulo?: string): string {`,
				`function greet(name: string, title?: string): string {`,
			),
		},
		{
			file: l('redondear.ts', 'round.ts'),
			source: l(
				`function redondear(valor: number, decimales = 2): string {
  return valor.toFixed(decimales);
}`,
				`function round(value: number, decimals = 2): string {
  return value.toFixed(decimals);
}`,
			),
		},
		{
			file: l('sumar.ts', 'sum.ts'),
			source: l(
				`function sumar(...numeros: number[]): number {
  return numeros.reduce((total, n) => total + n, 0);
}

console.log(sumar());
console.log(sumar(1, 2, 3, 4));`,
				`function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum());
console.log(sum(1, 2, 3, 4));`,
			),
		},
		{
			file: l('operaciones.ts', 'operations.ts'),
			source: l(
				`type Operacion = (a: number, b: number) => number;

const restar: Operacion = (a, b) => a - b;
const multiplicar: Operacion = (a, b) => a * b;

function aplicar(op: Operacion, x: number, y: number): number {
  return op(x, y);
}

console.log(aplicar(restar, 10, 4));
console.log(aplicar(multiplicar, 10, 4));`,
				`type Operation = (a: number, b: number) => number;

const subtract: Operation = (a, b) => a - b;
const multiply: Operation = (a, b) => a * b;

function apply(op: Operation, x: number, y: number): number {
  return op(x, y);
}

console.log(apply(subtract, 10, 4));
console.log(apply(multiply, 10, 4));`,
			),
		},
		{
			file: l('repetir.ts', 'repeat.ts'),
			source: l(
				`const vistos: number[] = [];
repetir(3, (i) => vistos.push(i));

console.log(vistos);`,
				`const seen: number[] = [];
repeat(3, (i) => seen.push(i));

console.log(seen);`,
			),
		},
		{
			file: l('simbolo.ts', 'symbol.ts'),
			source: l(
				`function simbolo(moneda: Moneda): string {
  switch (moneda) {
    case "ARS":
      return "$";
    case "USD":
      return "US$";
    default:
      return imposible(moneda);
  }
}`,
				`function symbol(currency: Currency): string {
  switch (currency) {
    case "ARS":
      return "$";
    case "USD":
      return "US$";
    default:
      return impossible(currency);
  }
}`,
			),
		},
		{
			file: l('invertir.ts', 'reverse.ts'),
			source: l(
				`function invertir(valor: string): string;
function invertir(valor: number[]): number[];
function invertir(valor: string | number[]): string | number[] {
  return typeof valor === "string"
    ? [...valor].reverse().join("")
    : [...valor].reverse();
}`,
				`function reverse(value: string): string;
function reverse(value: number[]): number[];
function reverse(value: string | number[]): string | number[] {
  return typeof value === "string"
    ? [...value].reverse().join("")
    : [...value].reverse();
}`,
			),
		},
		{
			file: l('precios.ts', 'prices.ts'),
			source: l(
				`function buscarPrecio(codigo: string): number {
  if (codigo === "A1") {
    return 100;
  }
  return "sin precio";
}`,
				`function findPrice(code: string): number {
  if (code === "A1") {
    return 100;
  }
  return "no price";
}`,
			),
		},
	],
	console: [
		{ id: 'err-args', row: 0, text: 'error TS2554: Expected 1-2 arguments, but got 0.', look: 'err' },
		{ id: 'out-0', row: 0, text: '0' },
		{ id: 'out-10', row: 1, text: '10' },
		{ id: 'out-6', row: 0, text: '6' },
		{ id: 'out-40', row: 1, text: '40' },
		{ id: 'out-vistos', row: 0, text: '[ 1, 2, 3 ]' },
		{ id: 'err-never', row: 0, text: "error TS2345: Argument of type '\"EUR\"' is not", look: 'err' },
		{ id: 'err-never2', row: 1, text: "assignable to parameter of type 'never'.", look: 'err' },
		{ id: 'err-ret', row: 0, text: "error TS2322: Type 'string' is not assignable", look: 'err' },
		{ id: 'err-ret2', row: 1, text: "to type 'number'.", look: 'err' },
	],
	scene: [
		{ kind: 'track', id: 'in-a', points: [[478, 250], [590, 250]], arrow: true },
		{ kind: 'track', id: 'in-b', points: [[478, 340], [590, 340]], arrow: true },
		{ kind: 'track', id: 'out', points: [[690, 300], [780, 300]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'machine', x: 646, y: 296, w: 68, d: 36, h: 36, tone: 'violet', values: [l('saludar', 'greet'), l('redondear', 'round'), l('sumar', 'sum'), l('aplicar', 'apply'), l('repetir', 'repeat'), l('simbolo', 'symbol'), l('invertir', 'reverse'), l('buscar', 'find')] },
		{ kind: 'box', id: 'p1', x: 535, y: 214, w: 40, d: 21, h: 10, values: [l('nombre', 'name'), l('valor', 'value'), l('…nums', '…nums'), 'op', l('veces', 'times'), l('moneda', 'curr.'), l('valor', 'value'), l('codigo', 'code')] },
		{ kind: 'box', id: 'p2', x: 535, y: 376, w: 44, d: 21, h: 10, values: [l('titulo?', 'title?'), '= 2', 'x, y', l('accion', 'action')] },
		{ kind: 'box', id: 'ret', x: 820, y: 296, w: 46, d: 26, h: 20, values: ['string', 'number', 'void', 'never', 'number[]'] },

		note('optional', 535, 438, '? puede quedar vacío', '? may stay empty', 'ghost'),
		note('default', 535, 438, 'si falta, vale 2', 'if missing, it is 2'),
		note('gather', 712, 196, 'los junta en un arreglo', 'gathers them in an array'),
		note('context', 712, 196, 'a y b se infieren', 'a and b are inferred'),
		note('ignored', 820, 390, 'se ignora', 'ignored', 'ghost'),
		note('exhaust', 720, 196, 'ya no queda ningún caso', 'no case is left'),
		note('two-doors', 712, 196, 'dos firmas visibles', 'two visible signatures'),
		note('inside', 712, 196, 'el error salta adentro', 'the error shows inside', 'magenta'),

		arg('a-ana', 250, '"Ana"'),
		arg('a-dra', 340, l('"Dra."', '"Dr."')),
		arg('a-pi', 250, '3.14159'),
		arg('a-1234', 250, '1, 2, 3, 4'),
		arg('a-op', 250, l('restar', 'subtract')),
		arg('a-mul', 250, l('multiplicar', 'multiply')),
		arg('a-xy', 340, '10, 4'),
		arg('a-3', 250, '3'),
		arg('a-push', 340, 'i => push'),
		arg('a-ars', 250, '"ARS"'),
		arg('a-eur', 250, '"EUR"', 'magenta'),
		arg('a-roma', 250, l('"roma"', '"live"')),
		arg('a-arr', 250, '[1, 2, 3]'),
		arg('a-z9', 250, '"Z9"'),

		result('r-hola', l('"Hola, Ana"', '"Hello, Ana"')),
		result('r-dra', l('"Hola, Dra. Ana"', '"Hello, Dr. Ana"')),
		result('r-314', '"3.14"'),
		result('r-10', '10'),
		result('r-6', '6'),
		result('r-40', '40'),
		result('r-amor', l('"amor"', '"evil"')),
		result('r-321', '[3, 2, 1]'),
		result('r-bad', l('"sin precio"', '"no price"'), 'magenta'),
	],
	anchors: [
		{ id: 'slot-1', x: 535, y: 172 },
		{ id: 'slot-2', x: 535, y: 334 },
		{ id: 'exit', x: 820, y: 246 },
	],
	shots: [
		{ id: 'shot-all', x: 646, y: 304, zoom: 1.34 },
		{ id: 'shot-in', x: 620, y: 304, zoom: 1.45 },
	],
	start: 'machine',
	answers: [
		{ question: '¿Cuándo es opcional un parámetro?', es: 'con `?` o un valor por defecto', en: 'with `?` or a default value' },
		{ question: '¿Qué hace un parámetro rest?', es: 'reúne los argumentos restantes en un arreglo', en: 'gathers the remaining arguments into an array' },
		{ question: '¿Qué es el tipado contextual?', es: 'infiere sus parámetros', en: 'infers its parameters' },
		{ question: '¿En qué difieren void y never?', es: '`never` es para lo que no puede ocurrir', en: '`never` is for what cannot happen' },
		{ question: '¿Para qué sirven las sobrecargas?', es: 'el retorno depende de la entrada', en: 'the return depends on the input' },
		{ question: '¿Por qué anotar el retorno?', es: 'el error salta dentro de la función', en: 'the error shows up inside the function' },
	],
	chapters: [
		{ id: 'optional', label: l('Opcionales', 'Optional') },
		{ id: 'rest', label: l('rest', 'rest') },
		{ id: 'types', label: l('Callbacks', 'Callbacks') },
		{ id: 'voidnever', label: l('void y never', 'void, never') },
		{ id: 'overload', label: l('Sobrecargas', 'Overloads') },
		{ id: 'return', label: l('Retorno', 'Return') },
	],
	steps: [
		step({
			id: 'optional',
			chapter: 'optional',
			title: l('Una entrada opcional', 'An optional input'),
			captions: [
				say('Todo parámetro es obligatorio salvo con `?` o un valor por defecto.', 'Every parameter is required except with `?` or a default value.'),
				say('`titulo?` puede quedar vacío: sin él sale un saludo, con él sale otro.', '`title?` may stay empty: without it you get one greeting, with it another.'),
				say('Llamar sin `nombre` no compila: falta un argumento obligatorio.', 'Calling without `name` does not compile: a required argument is missing.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 'hl', 'fx', 'machine', 'machine-v0', 'p1', 'p1-v0', 'p2', 'p2-v0', 'ret', 'ret-v0'),
				draw(500, 'in-a'),
				draw(700, 'in-b'),
				draw(900, 'out'),
				run(1400, 1, 'machine'),
				enter(2400, 'optional'),
				feed(at(1), 'a-ana', 1),
				run(at(1) + 1000, 1, 'machine'),
				give(at(1) + 1400, 'r-hola'),
				feed(at(1) + 2700, 'a-dra', 2),
				exit(at(1) + 2700, 'r-hola'),
				give(at(1) + 3900, 'r-dra'),
				exit(at(2), 'a-ana', 'a-dra', 'r-dra'),
				run(at(2) + 200, 1, 'p1'),
				type(at(2) + 900, 'err-args', 700),
				pulse(at(2) + 2200, 'p1'),
			],
		}),
		step({
			id: 'default',
			chapter: 'optional',
			title: l('Un valor por defecto', 'A default value'),
			captions: [
				say('`decimales = 2` se infiere como `number`: si no lo pasas, vale 2.', '`decimals = 2` is inferred as `number`: if you skip it, it is 2.'),
				say('La entrada vacía no falla: la máquina la completa y entrega `"3.14"`.', 'The empty input does not fail: the machine fills it and returns `"3.14"`.'),
			],
			cues: (at) => [
				exit(0, 'err-args', 'optional'),
				program(100, 1, 2),
				swap(300, 'machine-v0', 'machine-v1'),
				swap(450, 'p1-v0', 'p1-v1'),
				swap(600, 'p2-v0', 'p2-v1'),
				run(900, 1, 'p2'),
				enter(1600, 'default'),
				feed(at(1), 'a-pi', 1),
				run(at(1) + 1100, 2, 'machine'),
				give(at(1) + 1700, 'r-314'),
				pulse(at(1) + 3200, 'p2'),
			],
		}),
		step({
			id: 'rest',
			chapter: 'rest',
			title: l('Todos los que sobran', 'All the rest'),
			captions: [
				say('`...numeros` reúne los argumentos restantes en un arreglo de números.', '`...numbers` gathers the remaining arguments into an array of numbers.'),
				say('Sin argumentos la suma es `0`; con 1, 2, 3 y 4 es `10`.', 'With no arguments the sum is `0`; with 1, 2, 3 and 4 it is `10`.'),
			],
			cues: (at) => [
				exit(0, 'a-pi', 'r-314', 'default', 'p2', 'p2-v1'),
				program(100, 2, 3),
				swap(300, 'machine-v1', 'machine-v2'),
				swap(450, 'p1-v1', 'p1-v2'),
				swap(600, 'ret-v0', 'ret-v1'),
				run(1000, 1, 'p1'),
				enter(1600, 'gather'),
				run(at(1), 5, 'machine'),
				pulse(at(1) + 500, 'machine'),
				type(at(1) + 700, 'out-0', 300),
				run(at(1) + 1400, 6, 'machine'),
				feed(at(1) + 1500, 'a-1234', 1),
				give(at(1) + 2700, 'r-10'),
				type(at(1) + 3900, 'out-10', 300),
			],
		}),
		step({
			id: 'callback',
			chapter: 'types',
			title: l('Una función como entrada', 'A function as input'),
			captions: [
				say('`Operacion` es un tipo de función: dos números entran y uno sale.', '`Operation` is a function type: two numbers in, one out.'),
				say('Como ya se espera ese tipo, TypeScript infiere sus parámetros `a` y `b`.', 'Since that type is already expected, TypeScript infers its parameters `a` and `b`.'),
				say('`aplicar` recibe la operación y los números: resta da 6 y producto da 40.', '`apply` takes the operation and numbers: subtracting gives 6, multiplying 40.'),
			],
			cues: (at) => [
				exit(0, 'a-1234', 'r-10', 'gather', 'out-0', 'out-10'),
				program(100, 3, 4),
				swap(300, 'machine-v2', 'machine-v3'),
				swap(450, 'p1-v2', 'p1-v3'),
				enter(600, 'p2', 'p2-v2'),
				run(900, 1, 'machine'),
				pulse(2000, 'ret'),
				run(at(1), 3, 'p1'),
				enter(at(1) + 600, 'context'),
				pulse(at(1) + 1800, 'context'),
				exit(at(2) - 200, 'context'),
				run(at(2), 10, 'machine'),
				feed(at(2), 'a-op', 1),
				feed(at(2) + 400, 'a-xy', 2),
				give(at(2) + 1600, 'r-6'),
				type(at(2) + 2800, 'out-6', 300),
				exit(at(2) + 3100, 'a-op', 'r-6'),
				run(at(2) + 3100, 11, 'machine'),
				feed(at(2) + 3200, 'a-mul', 1),
				give(at(2) + 4300, 'r-40'),
				type(at(2) + 5400, 'out-40', 300),
			],
		}),
		step({
			id: 'void',
			chapter: 'voidnever',
			title: l('void: no importa', 'void: it does not matter'),
			captions: [
				say('`void` indica que nadie usará el valor devuelto, aunque `push` devuelva uno.', '`void` says nobody will use the returned value, even if `push` returns one.'),
				say('El callback se ejecuta tres veces y `vistos` queda con 1, 2 y 3.', 'The callback runs three times and `seen` ends with 1, 2 and 3.'),
			],
			cues: (at) => [
				exit(0, 'a-mul', 'a-xy', 'r-40', 'out-6', 'out-40'),
				program(100, 4, 5),
				swap(300, 'machine-v3', 'machine-v4'),
				swap(450, 'p1-v3', 'p1-v4'),
				swap(600, 'p2-v2', 'p2-v3'),
				swap(750, 'ret-v1', 'ret-v2'),
				run(1100, 2, 'ret'),
				enter(1900, 'ignored'),
				run(at(1), 2, 'machine'),
				feed(at(1), 'a-3', 1),
				feed(at(1) + 400, 'a-push', 2),
				run(at(1) + 1600, 2, 'p2'),
				pulse(at(1) + 2100, 'a-push'),
				pulse(at(1) + 2800, 'a-push'),
				pulse(at(1) + 3500, 'a-push'),
				run(at(1) + 3600, 4, 'machine'),
				type(at(1) + 4200, 'out-vistos', 500),
			],
		}),
		step({
			id: 'never',
			chapter: 'voidnever',
			title: l('never: no puede pasar', 'never: cannot happen'),
			captions: [
				say('`never` es para lo que no puede ocurrir: en el `default` ya no quedan monedas.', '`never` is for what cannot happen: in `default` there are no currencies left.'),
				say('Si agregas `"EUR"` a `Moneda`, `moneda` ya no es `never` y no compila.', 'If you add `"EUR"` to `Currency`, `currency` is no longer `never`: no build.'),
			],
			cues: (at) => [
				exit(0, 'a-3', 'a-push', 'ignored', 'p2', 'p2-v3', 'out-vistos'),
				program(100, 5, 6),
				swap(300, 'machine-v4', 'machine-v5'),
				swap(450, 'p1-v4', 'p1-v5'),
				swap(600, 'ret-v2', 'ret-v3'),
				feed(900, 'a-ars', 1),
				run(1900, 3, 'machine'),
				run(2500, 7, 'machine'),
				enter(3100, 'exhaust'),
				exit(at(1) - 200, 'a-ars', 'exhaust'),
				feed(at(1), 'a-eur', 1),
				run(at(1) + 1200, 8, 'machine'),
				type(at(1) + 1800, 'err-never', 500),
				type(at(1) + 2400, 'err-never2', 500),
				pulse(at(1) + 3200, 'ret'),
			],
		}),
		step({
			id: 'overloads',
			chapter: 'overload',
			title: l('Dos firmas, una función', 'Two signatures, one function'),
			captions: [
				say('Con sobrecargas, el retorno depende de la entrada: texto da texto.', 'With overloads, the return depends on the input: text gives text.'),
				say('Un arreglo de números sale como arreglo de números, no como una unión.', 'An array of numbers comes out as an array of numbers, not as a union.'),
			],
			cues: (at) => [
				exit(0, 'a-eur', 'err-never', 'err-never2', 'ret', 'ret-v3'),
				program(100, 6, 7),
				swap(300, 'machine-v5', 'machine-v6'),
				swap(450, 'p1-v5', 'p1-v6'),
				enter(700, 'two-doors'),
				run(900, 1, 'machine'),
				run(1700, 2, 'machine'),
				enter(1900, 'ret', 'ret-v0'),
				feed(2200, 'a-roma', 1),
				give(3300, 'r-amor'),
				exit(at(1), 'a-roma', 'r-amor'),
				swap(at(1), 'ret-v0', 'ret-v4'),
				feed(at(1) + 400, 'a-arr', 1),
				run(at(1) + 900, 2, 'machine'),
				give(at(1) + 1700, 'r-321'),
				pulse(at(1) + 3200, 'two-doors'),
			],
		}),
		step({
			id: 'return',
			chapter: 'return',
			title: l('El retorno anotado', 'The annotated return'),
			captions: [
				say('Si anotas `: number`, devolver `"sin precio"` no compila.', 'If you annotate `: number`, returning `"no price"` does not compile.'),
				say('Así el error salta dentro de la función, no lejos, donde se usa el resultado.', 'So the error shows up inside the function, not far away where the result is used.'),
			],
			cues: (at) => [
				exit(0, 'a-arr', 'r-321', 'two-doors'),
				program(100, 7, 8),
				swap(300, 'machine-v6', 'machine-v7'),
				swap(450, 'p1-v6', 'p1-v7'),
				swap(600, 'ret-v4', 'ret-v1'),
				run(800, 1, 'ret'),
				feed(1100, 'a-z9', 1),
				run(2300, 5, 'machine'),
				enter(2800, 'r-bad'),
				move(2900, 'r-bad', 'exit', 700),
				type(3200, 'err-ret', 500),
				type(3800, 'err-ret2', 300),
				pulse(at(1) + 300, 'machine'),
				enter(at(1) + 800, 'inside'),
				shot(at(1) + 1400, 'shot-all', 1400),
				flow(at(1) + 2800, 'out'),
			],
		}),
	],
};
