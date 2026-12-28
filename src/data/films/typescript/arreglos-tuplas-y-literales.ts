import { draw, enter, exit, l, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { BoxItem, ChipItem, Film, Text, Tone } from '../types';

// Story: the same row of cells, described more and more precisely. First only "numbers",
// then closed to changes, then a fixed number of positions, then exact values. Each
// step of precision removes something that could go wrong.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const COLS = [492, 588, 684, 780];
const cell = (id: string, col: number, y: number, text: Text, tone: Tone = 'steel', front?: Text): BoxItem => ({ kind: 'box', id, x: COLS[col], y, w: 46, d: 24, top: text, tone, front });
const chip = (id: string, x: number, y: number, es: string, en: string, tone: ChipItem['tone'] = 'violet', mono = false): ChipItem => ({ kind: 'chip', id, x, y, lines: [l(es, en)], tone, mono });

export const film: Film = {
	slug: 'arreglos-tuplas-y-literales-typescript',
	course: 'typescript',
	lesson: 'arreglos-tuplas-y-literales',
	title: l('Celdas cada vez más precisas', 'Cells, more and more precise'),
	description: l(
		'Un corto donde una fila de celdas se describe cada vez mejor: listas, solo lectura, tuplas, literales, `as const` y por qué no usar `enum`.',
		'A short film where a row of cells is described ever better: lists, read-only, tuples, literals, `as const` and why not `enum`.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('notas.ts', 'grades.ts'),
			source: l(
				`const notas = [8, 5, 9];

const aprobadas = notas.filter((n) => n >= 6);
const textos = notas.map((n) => \`nota \${n}\`);
const primeraBaja = notas.find((n) => n < 6);`,
				`const grades = [8, 5, 9];

const passing = grades.filter((n) => n >= 6);
const labels = grades.map((n) => \`grade \${n}\`);
const firstLow = grades.find((n) => n < 6);`,
			),
		},
		{
			file: l('dias.ts', 'days.ts'),
			source: l(
				`function registrar(dias: readonly string[]) {
  dias.push("domingo");
}`,
				`function register(days: readonly string[]) {
  days.push("sunday");
}`,
			),
		},
		{
			file: l('ordenar.ts', 'sort.ts'),
			source: l(
				`function ordenados(nombres: readonly string[]): string[] {
  return nombres.toSorted();
}

const original = ["beto", "ana"];
console.log(ordenados(original), original);`,
				`function sorted(names: readonly string[]): string[] {
  return names.toSorted();
}

const original = ["beto", "ana"];
console.log(sorted(original), original);`,
			),
		},
		{
			file: l('dividir.ts', 'divide.ts'),
			source: l(
				`const origen: Punto = [0, 0];
const [cociente, resto] = dividir(17, 5);

console.log(origen[1]);
console.log(cociente, resto);`,
				`const origin: Point = [0, 0];
const [quotient, remainder] = divide(17, 5);

console.log(origin[1]);
console.log(quotient, remainder);`,
			),
		},
		{
			file: l('literales.ts', 'literals.ts'),
			source: l(
				`const fija = "ARS";
let variable = "ARS";
const config = { moneda: "ARS" };

config.moneda = "USD";
variable = "USD";

console.log(fija, variable, config.moneda);`,
				`const fixed = "ARS";
let variable = "ARS";
const config = { currency: "ARS" };

config.currency = "USD";
variable = "USD";

console.log(fixed, variable, config.currency);`,
			),
		},
		{
			file: 'roles.ts',
			source: l(
				`const ROLES = ["admin", "editor", "lector"] as const;

type Rol = (typeof ROLES)[number];`,
				`const ROLES = ["admin", "editor", "reader"] as const;

type Role = (typeof ROLES)[number];`,
			),
		},
		{
			file: 'color.ts',
			source: l(
				`enum Color {
  Rojo,
  Verde,
}`,
				`enum Color {
  Red,
  Green,
}`,
			),
		},
		{
			file: l('estado.ts', 'status.ts'),
			source: l(
				`const Estado = {
  Pendiente: "pendiente",
  Enviado: "enviado",
} as const;

type Estado = typeof Estado.Pendiente | typeof Estado.Enviado;`,
				`const Status = {
  Pending: "pending",
  Shipped: "shipped",
} as const;

type Status = typeof Status.Pending | typeof Status.Shipped;`,
			),
		},
	],
	console: [
		{ id: 'err-push', row: 0, text: "error TS2339: Property 'push' does not exist on", look: 'err' },
		{ id: 'err-push2', row: 1, text: "type 'readonly string[]'.", look: 'err' },
		{ id: 'out-sorted', row: 0, text: "[ 'ana', 'beto' ] [ 'beto', 'ana' ]" },
		{ id: 'out-0', row: 0, text: '0' },
		{ id: 'out-32', row: 1, text: '3 2' },
		{ id: 'out-ars', row: 0, text: 'ARS USD USD' },
		{ id: 'err-enum', row: 0, text: 'error TS1294: This syntax is not allowed when', look: 'err' },
		{ id: 'err-enum2', row: 1, text: "'erasableSyntaxOnly' is enabled.", look: 'err' },
	],
	scene: [
		{ kind: 'text', id: 't-top', x: 636, y: 112, text: l('el tipo de la colección', 'the type of the collection'), tone: 'steel' },

		cell('n8', 0, 220, '8', 'flow'),
		cell('n5', 1, 220, '5', 'flow'),
		cell('n9', 2, 220, '9', 'flow'),
		cell('f8', 0, 360, '8', 'violet'),
		cell('f9', 1, 360, '9', 'violet'),
		cell('find', 3, 360, '5', 'magenta'),
		chip('t-nums', 588, 150, 'number[]', 'number[]', 'violet', true),
		chip('t-filter', 540, 426, 'aprobadas: number[]', 'passing: number[]', 'violet'),
		chip('t-find', 780, 426, 'number | undefined', 'number | undefined', 'magenta', true),
		chip('t-map', 636, 480, 'textos: string[] ("nota 8", …)', 'labels: string[] ("grade 8", …)', 'violet'),

		cell('beto', 0, 220, '"beto"', 'flow'),
		cell('ana', 1, 220, '"ana"', 'flow'),
		cell('s-ana', 0, 360, '"ana"', 'violet'),
		cell('s-beto', 1, 360, '"beto"', 'violet'),
		chip('t-ro', 540, 150, 'readonly string[]', 'readonly string[]', 'violet', true),
		{ kind: 'chip', id: 'push', x: 756, y: 220, lines: ['push'], tone: 'magenta', mono: true, travels: true },
		chip('copy', 750, 360, 'copia nueva', 'new copy', 'violet'),
		chip('intact', 750, 220, 'sigue igual', 'unchanged', 'flow'),

		cell('q', 0, 360, '3', 'violet', l('cociente', 'quotient')),
		cell('r', 1, 360, '2', 'violet', l('resto', 'remainder')),
		cell('o0', 0, 220, '0', 'flow', 'x'),
		cell('o1', 1, 220, '0', 'flow', 'y'),
		{ kind: 'box', id: 'o2', x: COLS[2], y: 220, w: 44, d: 24, tone: 'ghost' },
		chip('t-tup', 540, 150, '[x: number, y: number]', '[x: number, y: number]', 'violet', true),
		chip('no-third', 684, 280, 'no hay posición 2', 'no position 2', 'magenta'),

		cell('fija', 0, 220, '"ARS"', 'violet', l('fija', 'fixed')),
		cell('vari', 1, 220, '"ARS"', 'flow', 'variable'),
		cell('mon', 2, 220, '"ARS"', 'flow', l('moneda', 'currency')),
		cell('vari2', 1, 220, '"USD"', 'flow', 'variable'),
		cell('mon2', 2, 220, '"USD"', 'flow', l('moneda', 'currency')),
		chip('t-lit', 492, 150, '"ARS"', '"ARS"', 'violet', true),
		chip('t-str', 684, 150, 'string', 'string', 'steel', true),

		cell('admin', 0, 220, '"admin"', 'violet'),
		cell('editor', 1, 220, '"editor"', 'violet'),
		cell('reader', 2, 220, l('"lector"', '"reader"'), 'violet'),
		chip('t-const', 588, 150, 'readonly ["admin","editor",…]', 'readonly ["admin","editor",…]', 'violet', true),
		chip('t-union', 636, 340, '"admin" | "editor" | "lector"', '"admin" | "editor" | "reader"', 'flow', true),
		chip('once', 636, 400, 'la lista se escribe una sola vez', 'the list is written only once', 'violet'),

		cell('e0', 0, 220, l('Rojo', 'Red'), 'magenta'),
		cell('e1', 1, 220, l('Verde', 'Green'), 'magenta'),
		chip('code', 588, 290, 'enum genera código al ejecutar', 'enum generates runtime code', 'magenta'),
		cell('p', 0, 220, '"pend…"', 'violet', l('Pendiente', 'Pending')),
		cell('s', 2, 220, l('"env…"', '"ship…"'), 'violet', l('Enviado', 'Shipped')),
		chip('t-obj', 588, 150, 'objeto as const', 'as const object', 'violet'),
		chip('erase', 636, 340, 'los tipos se borran: queda un objeto', 'types are erased: an object remains', 'flow'),
	],
	shots: [
		{ id: 'shot-all', x: 636, y: 300, zoom: 1.34 },
		{ id: 'shot-row', x: 636, y: 254, zoom: 1.45 },
	],
	start: 'n8',
	answers: [
		{ question: '¿Qué devuelve find?', es: 'puede no haber coincidencia', en: 'there may be no match' },
		{ question: '¿Qué impide readonly?', es: 'no se puede modificar', en: 'cannot be modified' },
		{ question: '¿Qué es una tupla?', es: 'largo fijo y un tipo por posición', en: 'fixed length and a type per position' },
		{ question: '¿Cuándo se amplía un literal?', es: 'se amplían a `string`', en: 'widen to `string`' },
		{ question: '¿Qué pide as const?', es: 'el tipo más estrecho y de solo lectura', en: 'the narrowest, read-only type' },
		{ question: '¿Por qué no enum?', es: '`enum` genera código y no se puede borrar', en: '`enum` generates code and cannot be erased' },
	],
	chapters: [
		{ id: 'list', label: l('Listas', 'Lists') },
		{ id: 'readonly', label: l('readonly', 'readonly') },
		{ id: 'tuple', label: l('Tuplas', 'Tuples') },
		{ id: 'literal', label: l('Literales', 'Literals') },
		{ id: 'const', label: l('as const', 'as const') },
		{ id: 'enum', label: l('Sin enum', 'No enum') },
	],
	steps: [
		step({
			id: 'methods',
			chapter: 'list',
			title: l('Los métodos conservan el tipo', 'Methods keep the type'),
			captions: [
				say('`notas` es `number[]`: `filter` devuelve otro arreglo de números.', '`grades` is `number[]`: `filter` returns another array of numbers.'),
				say('`find` da un número o `undefined`, porque puede no haber coincidencia.', '`find` gives a number or `undefined`, because there may be no match.'),
				say('Y `map` puede cambiar el tipo: de números sale un arreglo de textos.', 'And `map` can change the type: from numbers comes an array of texts.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 't-top', 'hl', 'fx'),
				enter(500, 'n8', 'n5', 'n9'),
				run(1000, 1, 'n8'),
				enter(1400, 't-nums'),
				run(2400, 3, 'n8'),
				enter(3000, 'f8'),
				enter(3600, 'f9'),
				enter(4200, 't-filter'),
				run(at(1), 5, 'n5'),
				pulse(at(1) + 700, 'n5'),
				enter(at(1) + 1100, 'find'),
				enter(at(1) + 1800, 't-find'),
				run(at(2), 4, 'n9'),
				pulse(at(2) + 700, 'n8', 'n5', 'n9'),
				enter(at(2) + 1400, 't-map'),
			],
		}),
		step({
			id: 'readonly',
			chapter: 'readonly',
			title: l('Solo lectura', 'Read-only'),
			captions: [
				say('Con `readonly string[]` el arreglo no se puede modificar desde esa referencia.', 'With `readonly string[]` the array cannot be modified through that reference.'),
				say('`push` ni siquiera existe en ese tipo, así que el compilador rechaza la línea.', '`push` does not even exist on that type, so the compiler rejects the line.'),
			],
			cues: (at) => [
				exit(0, 'n8', 'n5', 'n9', 'f8', 'f9', 'find', 't-nums', 't-filter', 't-find', 't-map'),
				program(100, 1, 2),
				enter(500, 'beto', 'ana'),
				run(900, 1, 'beto'),
				enter(1400, 't-ro'),
				run(at(1), 2, 'ana'),
				enter(at(1) + 300, 'push'),
				move(at(1) + 900, 'push', 'door', 800),
				pulse(at(1) + 1700, 't-ro'),
				type(at(1) + 2000, 'err-push', 500),
				type(at(1) + 2600, 'err-push2', 300),
				move(at(1) + 3200, 'push', 'a-push', 600),
			],
		}),
		step({
			id: 'copy',
			chapter: 'readonly',
			title: l('Una copia ordenada', 'A sorted copy'),
			captions: [
				say('Si solo lees, promete no alterar: `toSorted` devuelve una copia ordenada.', 'If you only read, promise not to change it: `toSorted` returns a sorted copy.'),
				say('La salida muestra la copia en orden y el arreglo original intacto.', 'The output shows the sorted copy and the original array untouched.'),
			],
			cues: (at) => [
				exit(0, 'push', 'err-push', 'err-push2'),
				program(100, 2, 3),
				run(600, 1, 'beto'),
				pulse(1500, 'beto', 'ana'),
				run(2300, 2, 'ana'),
				enter(2900, 's-ana'),
				enter(3500, 's-beto'),
				enter(4100, 'copy'),
				run(at(1), 6, 's-ana'),
				type(at(1) + 700, 'out-sorted', 800),
				enter(at(1) + 1600, 'intact'),
				pulse(at(1) + 2600, 'beto', 'ana'),
			],
		}),
		step({
			id: 'tuple',
			chapter: 'tuple',
			title: l('Posiciones fijas', 'Fixed positions'),
			captions: [
				say('Una tupla tiene largo fijo y un tipo por posición: aquí `x` e `y`.', 'A tuple has fixed length and a type per position: here `x` and `y`.'),
				say('`dividir(17, 5)` devuelve dos números que se reparten: cociente 3 y resto 2.', '`divide(17, 5)` returns two numbers that are split: quotient 3, remainder 2.'),
				say('Pedir `origen[2]` es un error: esa posición no existe en el tipo.', 'Asking for `origin[2]` is an error: that position is not in the type.'),
			],
			cues: (at) => [
				exit(0, 'beto', 'ana', 's-ana', 's-beto', 't-ro', 'copy', 'intact', 'out-sorted'),
				program(100, 3, 4),
				enter(500, 'o0', 'o1'),
				run(900, 1, 'o0'),
				enter(1400, 't-tup'),
				run(2400, 4, 'o1'),
				type(2900, 'out-0', 300),
				run(at(1), 2, 'o1'),
				enter(at(1) + 700, 'q'),
				enter(at(1) + 1300, 'r'),
				run(at(1) + 2500, 5, 'r'),
				type(at(1) + 3000, 'out-32', 400),
				enter(at(2), 'o2', 'no-third'),
				pulse(at(2) + 1200, 't-tup'),
			],
		}),
		step({
			id: 'literals',
			chapter: 'literal',
			title: l('Exacto o ancho', 'Exact or wide'),
			captions: [
				say('`const fija` guarda el tipo literal `"ARS"`: ese valor y ningún otro.', '`const fixed` keeps the literal type `"ARS"`: that value and no other.'),
				say('`let` y las propiedades se amplían a `string`, porque podrían cambiar.', '`let` and properties widen to `string`, because they could change.'),
				say('Y cambian: la salida es `ARS USD USD`, solo la constante sigue igual.', 'And they do: the output is `ARS USD USD`, only the constant stays.'),
			],
			cues: (at) => [
				exit(0, 'o0', 'o1', 'o2', 'q', 'r', 't-tup', 'no-third', 'out-0', 'out-32'),
				program(100, 4, 5),
				enter(500, 'fija'),
				run(900, 1, 'fija'),
				enter(1500, 't-lit'),
				run(at(1), 2, 'vari'),
				enter(at(1), 'vari'),
				enter(at(1) + 700, 'mon'),
				run(at(1) + 700, 3, 'mon'),
				enter(at(1) + 1500, 't-str'),
				run(at(2), 5, 'mon'),
				swap(at(2) + 800, 'mon', 'mon2'),
				run(at(2) + 1400, 6, 'vari'),
				swap(at(2) + 2200, 'vari', 'vari2'),
				run(at(2) + 2900, 8, 'fija'),
				type(at(2) + 3400, 'out-ars', 500),
			],
		}),
		step({
			id: 'as-const',
			chapter: 'const',
			title: l('El tipo más estrecho', 'The narrowest type'),
			captions: [
				say('`as const` pide el tipo más estrecho y de solo lectura para la lista.', '`as const` asks for the narrowest, read-only type for the list.'),
				say('De sus elementos sale la unión de roles, sin escribir la lista dos veces.', 'Its elements give the union of roles, without writing the list twice.'),
			],
			cues: (at) => [
				exit(0, 'fija', 'vari2', 'mon2', 't-lit', 't-str', 'out-ars'),
				program(100, 5, 6),
				enter(500, 'admin', 'editor', 'reader'),
				run(1000, 1, 'editor'),
				enter(1800, 't-const'),
				pulse(3200, 'admin', 'editor', 'reader'),
				run(at(1), 3, 'editor'),
				enter(at(1) + 800, 't-union'),
				enter(at(1) + 2100, 'once'),
				pulse(at(1) + 3200, 't-union'),
			],
		}),
		step({
			id: 'enum',
			chapter: 'enum',
			title: l('Por qué no enum', 'Why not enum'),
			captions: [
				say('`enum` genera código y no se puede borrar, así que Node y este curso lo rechazan.', '`enum` generates code and cannot be erased, so Node and this course reject it.'),
				say('La alternativa: un objeto `as const` y una unión de sus valores.', 'The alternative: an `as const` object and a union of its values.'),
			],
			cues: (at) => [
				exit(0, 'admin', 'editor', 'reader', 't-const', 't-union', 'once'),
				program(100, 6, 7),
				enter(500, 'e0', 'e1'),
				run(900, 1, 'e0'),
				enter(1500, 'code'),
				type(2300, 'err-enum', 500),
				type(2900, 'err-enum2', 300),
				exit(at(1), 'e0', 'e1', 'code', 'err-enum', 'err-enum2'),
				program(at(1), 7, 8),
				enter(at(1) + 600, 'p', 's', 't-obj'),
				run(at(1) + 1000, 1, 'p'),
				run(at(1) + 2000, 6, 's'),
				enter(at(1) + 2600, 'erase'),
			],
		}),
		step({
			id: 'close',
			chapter: 'enum',
			title: l('Más precisión, menos sorpresas', 'More precision, fewer surprises'),
			captions: [
				say('Cuanto más preciso el tipo, menos valores equivocados caben en tus datos.', 'The more precise the type, the fewer wrong values fit in your data.'),
				say('Lista, solo lectura, tupla o literal: elige según lo que no deba cambiar.', 'List, read-only, tuple or literal: choose by what must not change.'),
			],
			cues: (at) => [
				wide(0),
				shot(1600, 'shot-all', 1400),
				exit(0, 'hl', 'fx'),
				pulse(600, 'p'),
				pulse(1600, 's'),
				pulse(2600, 't-obj'),
				pulse(at(1) + 400, 'erase'),
				pulse(at(1) + 1800, 'p', 's'),
			],
		}),
	],
	anchors: [{ id: 'door', x: 660, y: 190 }],
};
