import { draw, enter, exit, l, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film, Text } from '../types';

// Story: a railway junction. A value of a union arrives and could be any of its members,
// so only what they share is allowed. A check at the junction sends it down one branch,
// and inside that branch the type is known.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const car = (id: string, text: Text, tone: ChipItem['tone'] = 'flow'): ChipItem => ({
	kind: 'chip',
	id,
	x: 450,
	y: 270,
	lines: [text],
	tone,
	mono: true,
	travels: true,
});

/** A value leaves the source, is examined at the junction and takes branch `lane`. */
const ride = (at: number, id: string, lane: number): Cues[] => [
	enter(at, id),
	move(at + 300, id, 'junction', 600),
	pulse(at + 900, 'check'),
	move(at + 1200, id, `lane-${lane}`, 800),
	pulse(at + 2000, `b${lane}`),
];

export const film: Film = {
	slug: 'uniones-y-estrechamiento-typescript',
	course: 'typescript',
	lesson: 'uniones-y-estrechamiento',
	title: l('El cruce de vías: uniones', 'The rail junction: unions'),
	description: l(
		'Un corto sobre un cruce de vías: un valor que puede ser de varios tipos se examina y toma una rama donde su tipo ya es seguro.',
		'A short film at a rail junction: a value that may have several types is examined and takes a branch where its type is finally certain.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('mayusculas.ts', 'uppercase.ts'),
			source: l(
				`function mayusculas(id: string | number) {
  return id.toUpperCase();
}`,
				`function uppercase(id: string | number) {
  return id.toUpperCase();
}`,
			),
		},
		{
			file: l('formatear.ts', 'format.ts'),
			source: l(
				`function formatear(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0).padStart(5, "0");
}

console.log(formatear("ab-12"));
console.log(formatear(42));`,
				`function format(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0).padStart(5, "0");
}

console.log(format("ab-12"));
console.log(format(42));`,
			),
		},
		{
			file: l('primero.ts', 'first.ts'),
			source: l(
				`function primero(nombres: string[]): string {
  const nombre = nombres[0];
  if (nombre === undefined) {
    return "lista vacía";
  }
  return nombre.toUpperCase();
}`,
				`function first(names: string[]): string {
  const name = names[0];
  if (name === undefined) {
    return "empty list";
  }
  return name.toUpperCase();
}`,
			),
		},
		{
			file: l('pago.ts', 'payment.ts'),
			source: l(
				`type Pago =
  | { estado: "pendiente" }
  | { estado: "pagado"; fecha: string }
  | { estado: "rechazado"; motivo: string };

function informar(pago: Pago): string {
  switch (pago.estado) {
    case "pendiente":
      return "Esperando el pago";
    case "pagado":
      return \`Pagado el \${pago.fecha}\`;
    case "rechazado":
      return \`Rechazado: \${pago.motivo}\`;
  }
}`,
				`type Payment =
  | { status: "pending" }
  | { status: "paid"; date: string }
  | { status: "rejected"; reason: string };

function report(payment: Payment): string {
  switch (payment.status) {
    case "pending":
      return "Waiting for payment";
    case "paid":
      return \`Paid on \${payment.date}\`;
    case "rejected":
      return \`Rejected: \${payment.reason}\`;
  }
}`,
			),
		},
		{
			file: l('medir.ts', 'measure.ts'),
			source: l(
				`function medir(valor: unknown): string {
  if (typeof valor === "string") {
    return \`texto de \${valor.length} letras\`;
  }
  if (Array.isArray(valor)) {
    return \`arreglo de \${valor.length}\`;
  }
  return "otra cosa";
}`,
				`function measure(value: unknown): string {
  if (typeof value === "string") {
    return \`text of \${value.length} letters\`;
  }
  if (Array.isArray(value)) {
    return \`array of \${value.length}\`;
  }
  return "something else";
}`,
			),
		},
	],
	console: [
		{ id: 'err', row: 0, text: "error TS2339: Property 'toUpperCase' does not", look: 'err' },
		{ id: 'err2', row: 1, text: "exist on type 'string | number'.", look: 'err' },
		{ id: 'out-ab', row: 0, text: 'AB-12' },
		{ id: 'out-42', row: 1, text: '00042' },
		{ id: 'out-ana', row: 0, text: 'ANA' },
		{ id: 'out-empty', row: 1, text: l('lista vacía', 'empty list') },
		{ id: 'out-paid', row: 0, text: l('Pagado el 2026-03-01', 'Paid on 2026-03-01') },
		{ id: 'out-rej', row: 1, text: l('Rechazado: sin fondos', 'Rejected: no funds') },
		{ id: 'out-m1', row: 0, text: l('texto de 4 letras', 'text of 4 letters') },
		{ id: 'out-m2', row: 1, text: l('arreglo de 3', 'array of 3') },
		{ id: 'out-m3', row: 2, text: l('otra cosa', 'something else') },
	],
	scene: [
		{ kind: 'track', id: 'in', points: [[440, 300], [556, 300]] },
		{ kind: 'track', id: 'up', points: [[556, 300], [640, 180], [760, 180]], tone: 'violet' },
		{ kind: 'track', id: 'mid', points: [[556, 300], [760, 300]] },
		{ kind: 'track', id: 'down', points: [[556, 300], [640, 420], [760, 420]] },
		{ kind: 'box', id: 'check', x: 566, y: 300, w: 58, d: 30, tone: 'violet', values: ['?', 'typeof', '===', 'switch', 'typeof'] },
		{ kind: 'box', id: 'b0', x: 790, y: 180, w: 62, d: 30, values: ['string', l('pendiente', 'pending'), 'string'] },
		{ kind: 'box', id: 'b1', x: 790, y: 300, w: 62, d: 30, values: [l('pagado', 'paid'), 'array'] },
		{ kind: 'box', id: 'b2', x: 790, y: 420, w: 62, d: 30, values: ['number', 'undefined', l('rechazado', 'rejected'), l('otra cosa', 'other')] },
		{ kind: 'chip', id: 'either', x: 492, y: 350, lines: ['string | number'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'maybe', x: 492, y: 350, lines: ['string | undefined'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'payments', x: 492, y: 350, lines: [l('Pago', 'Payment')], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'unk', x: 492, y: 350, lines: ['unknown'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'stopped', x: 610, y: 470, lines: [l('no vale para number', 'not valid for number')], tone: 'magenta' },
		{ kind: 'chip', id: 'only-num', x: 650, y: 468, lines: [l('aquí solo puede ser number', 'here it can only be number')], tone: 'flow' },
		{ kind: 'chip', id: 'safe', x: 640, y: 236, lines: [l('aquí ya es string', 'here it is a string')], tone: 'violet' },
		{ kind: 'chip', id: 'fields', x: 650, y: 236, lines: [l('aquí existe fecha', 'here date exists')], tone: 'flow' },
		{ kind: 'chip', id: 'blocked', x: 566, y: 222, lines: [l('sin comprobar, no se usa', 'unchecked, unusable')], tone: 'magenta' },
		{ kind: 'chip', id: 'sum', x: 620, y: 510, lines: [l('comprobar estrecha el tipo en la rama', 'checking narrows the type in the branch')], tone: 'violet' },

		car('any-id', 'id'),
		car('c-ab', '"ab-12"'),
		car('c-42', '42'),
		car('c-ana', '"ana"'),
		car('c-none', 'undefined', 'ghost'),
		car('c-paid', l('pagado', 'paid')),
		car('c-rej', l('rechazado', 'rejected'), 'magenta'),
		car('c-mate', '"mate"'),
		car('c-arr', '[1,2,3]'),
		car('c-null', 'null', 'ghost'),
	],
	anchors: [
		{ id: 'junction', x: 566, y: 232 },
		{ id: 'lane-0', x: 790, y: 112 },
		{ id: 'lane-1', x: 790, y: 232 },
		{ id: 'lane-2', x: 790, y: 352 },
		{ id: 'home', x: 450, y: 270 },
	],
	shots: [
		{ id: 'shot-all', x: 636, y: 300, zoom: 1.34 },
		{ id: 'shot-junction', x: 636, y: 300, zoom: 1.3 },
	],
	start: 'check',
	answers: [
		{ question: '¿Qué es una unión?', es: 'uno de estos tipos', en: 'one of these types' },
		{ question: '¿Qué se puede usar sin comprobar?', es: 'solo lo que todos los miembros comparten', en: 'only what all members share' },
		{ question: '¿Qué hace typeof?', es: 'typeof estrecha el tipo', en: 'typeof narrows the type' },
		{ question: '¿Cómo se trata la ausencia?', es: 'descartar `undefined`', en: 'ruling out `undefined`' },
		{ question: '¿Qué es una discriminante?', es: 'una propiedad común con un literal distinto', en: 'a shared property with a different literal' },
		{ question: '¿Qué exige unknown?', es: '`unknown` obliga a comprobar antes de usar', en: '`unknown` forces a check before use' },
	],
	chapters: [
		{ id: 'union', label: l('La unión', 'The union') },
		{ id: 'typeof', label: l('typeof', 'typeof') },
		{ id: 'absence', label: l('Ausencia', 'Absence') },
		{ id: 'tagged', label: l('Discriminante', 'Discriminant') },
		{ id: 'unknown', label: l('unknown', 'unknown') },
		{ id: 'close', label: l('Estrechar', 'Narrow') },
	],
	steps: [
		step({
			id: 'union',
			chapter: 'union',
			title: l('Uno de estos', 'One of these'),
			captions: [
				say('La barra `|` significa uno de estos tipos: `id` es texto o número.', 'The bar `|` means one of these types: `id` is text or a number.'),
				say('Sin comprobar, solo lo que todos los miembros comparten: `toUpperCase` no sirve.', 'Unchecked, only what all members share is allowed: `toUpperCase` fails.'),
			],
			cues: (at) => [
				shot(0, 'shot-junction', 1400),
				enter(100, 'hl', 'fx', 'either'),
				draw(400, 'in'),
				enter(900, 'check', 'check-v0'),
				draw(1400, 'up'),
				draw(1600, 'down'),
				enter(2100, 'b0', 'b0-v0', 'b2', 'b2-v0'),
				run(2400, 1, 'check'),
				enter(at(1) - 800, 'any-id'),
				move(at(1) - 400, 'any-id', 'junction', 800),
				run(at(1) + 600, 2, 'check'),
				type(at(1) + 1300, 'err', 500),
				type(at(1) + 1900, 'err2', 400),
				enter(at(1) + 2200, 'stopped'),
				pulse(at(1) + 2800, 'any-id'),
			],
		}),
		step({
			id: 'typeof',
			chapter: 'typeof',
			title: l('Preguntar el tipo', 'Ask for the type'),
			captions: [
				say('`typeof` estrecha el tipo: con `"string"`, el texto toma la rama de arriba.', '`typeof` narrows the type: with `"string"`, the text takes the upper branch.'),
				say('El 42 no entra en el `if` y baja: allí TypeScript ya sabe que es `number`.', '42 skips the `if` and goes down: there TypeScript knows it is a `number`.'),
			],
			cues: (at) => [
				exit(0, 'any-id', 'stopped', 'err', 'err2'),
				program(100, 1, 2),
				shot(100, 'shot-all', 1400),
				swap(400, 'check-v0', 'check-v1'),
				run(900, 2, 'check'),
				ride(1400, 'c-ab', 0),
				enter(3400, 'safe'),
				run(3800, 3, 'b0'),
				type(4300, 'out-ab', 400),
				exit(at(1) - 200, 'safe', 'c-ab'),
				run(at(1), 2, 'check'),
				ride(at(1) + 200, 'c-42', 2),
				enter(at(1) + 2300, 'only-num'),
				run(at(1) + 2500, 5, 'b2'),
				type(at(1) + 3100, 'out-42', 400),
			],
		}),
		step({
			id: 'absence',
			chapter: 'absence',
			title: l('Puede no haber nada', 'There may be nothing'),
			captions: [
				say('Leer `nombres[0]` puede dar texto o nada: el tipo es `string | undefined`.', 'Reading `names[0]` may give text or nothing: the type is `string | undefined`.'),
				say('Al descartar `undefined` con un `return`, lo que sigue es un `string` seguro.', 'By ruling out `undefined` with a `return`, what follows is surely a `string`.'),
			],
			cues: (at) => [
				exit(0, 'c-42', 'only-num', 'out-ab', 'out-42', 'either'),
				program(100, 2, 3),
				swap(300, 'b2-v0', 'b2-v1'),
				swap(500, 'check-v1', 'check-v2'),
				enter(700, 'maybe'),
				run(1100, 2, 'check'),
				ride(1900, 'c-none', 2),
				run(3900, 4, 'b2'),
				type(4400, 'out-empty', 400),
				run(at(1), 3, 'check'),
				ride(at(1) + 200, 'c-ana', 0),
				run(at(1) + 2300, 6, 'b0'),
				type(at(1) + 2900, 'out-ana', 400),
			],
		}),
		step({
			id: 'discriminant',
			chapter: 'tagged',
			title: l('Una etiqueta que separa', 'A tag that separates'),
			captions: [
				say('Cada miembro tiene una propiedad común con un literal distinto: `estado`.', 'Each member has a shared property with a different literal: `status`.'),
				say('Con `switch` cada estado va por su vía, y allí existen solo sus propiedades.', 'With `switch` each status takes its own track, where only its properties exist.'),
			],
			cues: (at) => [
				exit(0, 'c-none', 'c-ana', 'maybe', 'out-ana', 'out-empty'),
				program(100, 3, 4),
				swap(300, 'b0-v0', 'b0-v1'),
				swap(500, 'b2-v1', 'b2-v2'),
				draw(700, 'mid'),
				enter(1200, 'b1', 'b1-v0'),
				swap(900, 'check-v2', 'check-v3'),
				enter(1500, 'payments'),
				run(2000, 7, 'check'),
				pulse(2900, 'b0', 'b1', 'b2'),
				ride(at(1), 'c-paid', 1),
				run(at(1) + 2000, 11, 'b1'),
				enter(at(1) + 2200, 'fields'),
				type(at(1) + 2600, 'out-paid', 500),
			],
		}),
		step({
			id: 'rejected',
			chapter: 'tagged',
			title: l('Sin estados absurdos', 'No absurd states'),
			captions: [
				say('El rechazado sigue su vía y allí, y solo allí, existe `motivo`.', 'The rejected one takes its track, and there, only there, `reason` exists.'),
				say('No se puede escribir un pago pendiente con motivo: el estado absurdo no existe.', 'A pending payment with a reason cannot be written: the absurd state is gone.'),
			],
			cues: (at) => [
				exit(0, 'fields', 'c-paid'),
				run(300, 7, 'check'),
				ride(800, 'c-rej', 2),
				run(2900, 13, 'b2'),
				type(3500, 'out-rej', 500),
				run(at(1), 1, 'check'),
				pulse(at(1) + 1000, 'b0'),
				pulse(at(1) + 2000, 'b1'),
				pulse(at(1) + 3000, 'b2'),
			],
		}),
		step({
			id: 'unknown',
			chapter: 'unknown',
			title: l('Lo desconocido se comprueba', 'The unknown is checked'),
			captions: [
				say('`unknown` acepta cualquier valor, pero `unknown` obliga a comprobar antes de usar.', '`unknown` accepts any value, but `unknown` forces a check before use.'),
				say('`typeof` separa el texto y `Array.isArray` reconoce los arreglos.', '`typeof` picks out the text and `Array.isArray` recognizes the arrays.'),
			],
			cues: (at) => [
				exit(0, 'c-rej', 'payments', 'out-paid', 'out-rej'),
				program(100, 4, 5),
				swap(300, 'b0-v1', 'b0-v2'),
				swap(500, 'b1-v0', 'b1-v1'),
				swap(700, 'b2-v2', 'b2-v3'),
				swap(900, 'check-v3', 'check-v4'),
				enter(1200, 'unk'),
				run(1600, 1, 'check'),
				enter(2300, 'blocked'),
				exit(at(1) - 300, 'blocked'),
				run(at(1), 2, 'check'),
				ride(at(1), 'c-mate', 0),
				type(at(1) + 2100, 'out-m1', 400),
				run(at(1) + 2500, 5, 'check'),
				ride(at(1) + 2600, 'c-arr', 1),
				type(at(1) + 4700, 'out-m2', 400),
			],
		}),
		step({
			id: 'other',
			chapter: 'unknown',
			title: l('Y si no es ninguno', 'And if it is neither'),
			captions: [
				say('Lo que no coincide con ninguna comprobación, como `null`, va al final.', 'Whatever matches no check, such as `null`, goes to the last branch.'),
				say('Prefiere `unknown` a `any` cuando no conoces el origen del dato.', 'Prefer `unknown` to `any` when you do not know where the data comes from.'),
			],
			cues: (at) => [
				exit(0, 'c-mate', 'c-arr'),
				run(300, 2, 'check'),
				run(1100, 5, 'check'),
				run(1900, 8, 'check'),
				ride(2000, 'c-null', 2),
				type(4200, 'out-m3', 400),
				pulse(at(1) + 500, 'unk'),
				pulse(at(1) + 1900, 'check'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Cada rama, un tipo', 'One type per branch'),
			captions: [
				say('Antes del cruce el valor puede ser varias cosas; después, solo una.', 'Before the junction the value may be several things; after it, only one.'),
				say('Esas comprobaciones son código real: se ejecutan, y el compilador las sigue.', 'Those checks are real code: they run, and the compiler follows them.'),
			],
			cues: (at) => [
				wide(0),
				shot(1600, 'shot-all', 1400),
				exit(0, 'hl', 'fx', 'c-null', 'unk'),
				enter(800, 'sum'),
				pulse(2400, 'check'),
				pulse(3400, 'b0'),
				pulse(3900, 'b1'),
				pulse(4400, 'b2'),
				pulse(at(1) + 600, 'check'),
				pulse(at(1) + 2200, 'sum'),
			],
		}),
	],
};
