import { enter, exit, l, move, pulse, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text } from '../types';

// Story: a type is a template and an object is checked against it, property by
// property. The template stays on the left, the object arrives on the right, and each
// matching pair lights up. A missing or unknown property is seen at once.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const LEFT = 436;
const RIGHT = 664;
const TOP = 190;

const template = (id: string, name: Text, rows: [Text, Text][], marks: number[] = [], bad?: number): SceneItem => ({
	kind: 'table',
	id,
	x: LEFT,
	y: TOP,
	rowH: 32,
	name,
	cols: [108, 98],
	header: [l('propiedad', 'property'), l('tipo', 'type')],
	rows,
	marks: [
		...marks.map((row) => ({ id: `ok${row}`, row, tone: 'violet' as const })),
		...(bad === undefined ? [] : [{ id: 'bad', row: bad, tone: 'magenta' as const }]),
	],
});
const object = (id: string, name: Text, rows: [Text, Text][], marks: number[] = [], bad?: number): SceneItem => ({
	kind: 'table',
	id,
	x: RIGHT,
	y: TOP,
	rowH: 32,
	name,
	cols: [104, 122],
	header: [l('propiedad', 'property'), l('valor', 'value')],
	rows,
	marks: [
		...marks.map((row) => ({ id: `ok${row}`, row, tone: 'violet' as const })),
		...(bad === undefined ? [] : [{ id: 'bad', row: bad, tone: 'magenta' as const }]),
	],
});

/** A table appears with its rows one after another. */
const show = (at: number, id: string, rows: number): Cues[] => [
	enter(at, id),
	Array.from({ length: rows }, (_, i) => enter(at + 250 + i * 250, `${id}-r${i}`)),
];
/** Takes a table away; `rows` must list what is on screen. */
const hide = (at: number, id: string, rows: number[], marks: string[] = []): Cues[] => [
	exit(at, id, ...rows.map((i) => `${id}-r${i}`), ...marks.map((m) => `${id}-${m}`)),
];
/** One property is compared on both sides. */
const match = (at: number, a: string, b: string, row: number, other = row): Cues[] => [
	move(at - 500, 'fx', `a-${a}-r${row}`, 450),
	enter(at, `${a}-ok${row}`, `${b}-ok${other}`),
];

export const film: Film = {
	slug: 'objetos-interfaces-y-alias-typescript',
	course: 'typescript',
	lesson: 'objetos-interfaces-y-alias',
	title: l('La forma de un objeto', 'The shape of an object'),
	description: l(
		'Un corto donde cada tipo es un molde y cada objeto se compara con él propiedad por propiedad: faltantes, sobrantes, opcionales y de solo lectura.',
		'A short film where each type is a template and each object is compared with it property by property: missing, extra, optional and read-only.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('catalogo.ts', 'catalog.ts'),
			source: l(
				`type Producto = {
  nombre: string;
  precio: number;
};

const catalogo: Producto[] = [
  { nombre: "Mate", precio: 9500 },
  { nombre: "Termo", precio: 32000 },
];`,
				`type Product = {
  name: string;
  price: number;
};

const catalog: Product[] = [
  { name: "Mate", price: 9500 },
  { name: "Thermos", price: 32000 },
];`,
			),
		},
		{
			file: l('usuario.ts', 'user.ts'),
			source: l(
				`interface Usuario {
  id: number;
  nombre: string;
}`,
				`interface User {
  id: number;
  name: string;
}`,
			),
		},
		{
			file: l('perfil.ts', 'profile.ts'),
			source: l(
				`interface Usuario {
  readonly id: number;
  nombre: string;
  apodo?: string;
}

const usuario: Usuario = { id: 1, nombre: "Lucía" };

console.log(usuario.apodo ?? "sin apodo");
usuario.nombre = "Lucía Paz";
console.log(usuario.id, usuario.nombre);`,
				`interface User {
  readonly id: number;
  name: string;
  nickname?: string;
}

const user: User = { id: 1, name: "Lucy" };

console.log(user.nickname ?? "no nickname");
user.name = "Lucy Paz";
console.log(user.id, user.name);`,
			),
		},
		{
			file: l('vip.ts', 'vip.ts'),
			source: l(
				`interface Cliente {
  nombre: string;
  direccion: Direccion;
}

interface ClienteVip extends Cliente {
  descuento: number;
}`,
				`interface Customer {
  name: string;
  address: Address;
}

interface VipCustomer extends Customer {
  discount: number;
}`,
			),
		},
		{
			file: l('gato.ts', 'cat.ts'),
			source: l(
				`interface ConNombre {
  nombre: string;
}

function presentar(x: ConNombre): string {
  return x.nombre;
}

const gato = { nombre: "Michi", vidas: 7 };

console.log(presentar(gato));`,
				`interface Named {
  name: string;
}

function introduce(x: Named): string {
  return x.name;
}

const cat = { name: "Michi", lives: 7 };

console.log(introduce(cat));`,
			),
		},
	],
	console: [
		{ id: 'err-extra', row: 0, text: "error TS2353: Object literal may only specify known", look: 'err' },
		{ id: 'err-extra2', row: 1, text: "properties, and 'emial' does not exist in type", look: 'err' },
		{ id: 'err-extra3', row: 2, text: l("'Usuario'.", "'User'."), look: 'err' },
		{ id: 'err-miss', row: 0, text: l("error TS2741: Property 'nombre' is missing in type", "error TS2741: Property 'name' is missing in type"), look: 'err' },
		{ id: 'err-miss2', row: 1, text: l("'{ id: number; }' but required in type 'Usuario'.", "'{ id: number; }' but required in type 'User'."), look: 'err' },
		{ id: 'out-nick', row: 0, text: l('sin apodo', 'no nickname') },
		{ id: 'out-user', row: 1, text: l('1 Lucía Paz', '1 Lucy Paz') },
		{ id: 'err-ro', row: 2, text: "error TS2540: Cannot assign to 'id'", look: 'err' },
		{ id: 'out-cat', row: 0, text: 'Michi' },
	],
	scene: [
		{ kind: 'text', id: 't-mold', x: 539, y: 130, text: l('el molde (tipo)', 'the template (type)'), tone: 'violet' },
		{ kind: 'text', id: 't-obj', x: 777, y: 130, text: l('el objeto (valor)', 'the object (value)'), tone: 'flow' },

		template('prod', l('Producto', 'Product'), [[l('nombre', 'name'), 'string'], [l('precio', 'price'), 'number']], [0, 1]),
		object('mate', l('catalogo[0]', 'catalog[0]'), [[l('nombre', 'name'), '"Mate"'], [l('precio', 'price'), '9500']], [0, 1]),
		object('termo', l('catalogo[1]', 'catalog[1]'), [[l('nombre', 'name'), l('"Termo"', '"Thermos"')], [l('precio', 'price'), '32000']], [0, 1]),

		template('usr', l('Usuario', 'User'), [['id', 'number'], [l('nombre', 'name'), 'string']], [0, 1], 1),
		object('extra', 'u', [['id', '1'], [l('nombre', 'name'), '"Ana"'], ['emial', '"a@…"']], [0, 1], 2),
		object('missing', 'u', [['id', '1']], [0]),

		template('perf', l('Usuario', 'User'), [['id', 'number'], [l('nombre', 'name'), 'string'], [l('apodo?', 'nickname?'), 'string']], [0, 1], 0),
		object('lucia', l('usuario', 'user'), [['id', '1'], [l('nombre', 'name'), l('"Lucía"', '"Lucy"')]], [0, 1]),
		object('lucia2', l('usuario', 'user'), [['id', '1'], [l('nombre', 'name'), l('"Lucía Paz"', '"Lucy Paz"')]], [0, 1]),
		{ kind: 'chip', id: 'lock', x: 539, y: 366, lines: [l('readonly: no se reasigna', 'readonly: no reassigning')], tone: 'violet' },
		{ kind: 'chip', id: 'newname', x: 777, y: 366, lines: [l('nombre = "Lucía Paz"', 'name = "Lucy Paz"')], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'maybe', x: 777, y: 330, lines: [l('apodo: puede faltar', 'nickname: may be absent')], tone: 'ghost' },

		template('cli', l('Cliente', 'Customer'), [[l('nombre', 'name'), 'string'], [l('direccion', 'address'), l('Direccion', 'Address')]]),
		{
			kind: 'table',
			id: 'vip',
			x: RIGHT,
			y: TOP,
			rowH: 32,
			name: l('ClienteVip', 'VipCustomer'),
			cols: [108, 98],
			header: [l('propiedad', 'property'), l('tipo', 'type')],
			rows: [[l('nombre', 'name'), 'string'], [l('direccion', 'address'), l('Direccion', 'Address')], [l('descuento', 'discount'), 'number']],
			marks: [{ id: 'new', row: 2, tone: 'violet' }],
		},
		{ kind: 'chip', id: 'grows', x: 640, y: 380, lines: [l('extends: copia y agrega', 'extends: copy and add')], tone: 'violet' },

		template('named', l('ConNombre', 'Named'), [[l('nombre', 'name'), 'string']], [0]),
		object('cat', l('gato', 'cat'), [[l('nombre', 'name'), '"Michi"'], [l('vidas', 'lives'), '7']], [0]),
		{ kind: 'chip', id: 'fits', x: 640, y: 344, lines: [l('tiene al menos lo pedido', 'it has at least what is asked')], tone: 'violet' },
		{ kind: 'chip', id: 'extra-ok', x: 777, y: 310, lines: [l('sobra: no molesta', 'extra: harmless')], tone: 'flow' },
		{ kind: 'chip', id: 'erased', x: 539, y: 240, lines: [l('al ejecutar no existe', 'gone at run time')], tone: 'magenta' },
	],
	shots: [
		{ id: 'shot-all', x: 650, y: 280, zoom: 1.3 },
		{ id: 'shot-close', x: 650, y: 275, zoom: 1.32 },
	],
	start: 't-mold',
	answers: [
		{ question: '¿Qué describe un tipo de objeto?', es: 'las propiedades y el tipo de cada una', en: 'the properties and the type of each one' },
		{ question: '¿Qué pasa con una propiedad de más en un literal?', es: 'una propiedad de más en un literal es un error', en: 'an extra property in a literal is an error' },
		{ question: '¿Qué significan ? y readonly?', es: '`?` puede faltar y `readonly` no se reasigna', en: '`?` may be missing and `readonly` cannot be reassigned' },
		{ question: '¿Qué hace extends?', es: 'crea una interfaz a partir de otra', en: 'builds one interface from another' },
		{ question: '¿Importan los nombres o las formas?', es: 'compara formas, no nombres', en: 'compares shapes, not names' },
		{ question: '¿Existe el tipo en ejecución?', es: 'los tipos no existen en ejecución', en: 'types do not exist at run time' },
	],
	chapters: [
		{ id: 'alias', label: l('El molde', 'The template') },
		{ id: 'exact', label: l('Exactitud', 'Exactness') },
		{ id: 'optional', label: l('? y readonly', '? and readonly') },
		{ id: 'extends', label: l('extends', 'extends') },
		{ id: 'structural', label: l('Estructura', 'Structure') },
		{ id: 'close', label: l('En ejecución', 'At run time') },
	],
	steps: [
		step({
			id: 'template',
			chapter: 'alias',
			title: l('Un nombre para una forma', 'A name for a shape'),
			captions: [
				say('`type` pone nombre a una forma: las propiedades y el tipo de cada una.', '`type` names a shape: the properties and the type of each one.'),
				say('El primer objeto se compara con el molde, propiedad por propiedad, y encaja.', 'The first object is compared with the template, property by property, and it fits.'),
				say('Cada par que coincide se ilumina: nombre de propiedad y tipo del valor.', 'Each matching pair lights up: property name and value type.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 't-mold', 't-obj', 'hl', 'fx'),
				pulse(400, 't-mold'),
				show(600, 'prod', 2),
				show(at(1) - 300, 'mate', 2),
				match(at(1) + 900, 'prod', 'mate', 0),
				match(at(1) + 2000, 'prod', 'mate', 1),
				pulse(at(1) + 3000, 'mate'),
				pulse(at(2) + 200, 'prod-ok0', 'mate-ok0'),
				pulse(at(2) + 1600, 'prod-ok1', 'mate-ok1'),
			],
		}),
		step({
			id: 'catalog',
			chapter: 'alias',
			title: l('El mismo molde, muchos objetos', 'One template, many objects'),
			captions: [
				say('`Producto[]` es una lista: todos sus elementos deben tener la misma forma.', '`Product[]` is a list: every element must have the same shape.'),
				say('Si escribes mal una propiedad, como `precoi`, el compilador la rechaza.', 'If you misspell a property, like `precoi`, the compiler rejects it.'),
			],
			cues: (at) => [
				hide(0, 'mate', [0, 1], ['ok0', 'ok1']),
				exit(0, 'prod-ok0', 'prod-ok1'),
				show(500, 'termo', 2),
				match(1900, 'prod', 'termo', 0),
				match(2900, 'prod', 'termo', 1),
				pulse(at(1), 'prod'),
				pulse(at(1) + 1400, 'termo'),
				pulse(at(1) + 2800, 'prod'),
			],
		}),
		step({
			id: 'exact',
			chapter: 'exact',
			title: l('Ni de más ni de menos', 'No more, no less'),
			captions: [
				say('Una propiedad de más en un literal es un error: así se atrapan erratas como `emial`.', 'An extra property in a literal is an error: that catches typos such as `emial`.'),
				say('Y si falta una obligatoria, como `nombre`, el mensaje dice cuál falta.', 'And if a required one is missing, like `name`, the message says which.'),
			],
			cues: (at) => [
				hide(0, 'termo', [0, 1], ['ok0', 'ok1']),
				hide(0, 'prod', [0, 1], ['ok0', 'ok1']),
				program(100, 1, 2),
				show(600, 'usr', 2),
				show(900, 'extra', 3),
				match(2200, 'usr', 'extra', 0),
				match(2800, 'usr', 'extra', 1),
				enter(3600, 'extra-bad'),
				type(3900, 'err-extra', 450),
				type(4350, 'err-extra2', 450),
				type(4800, 'err-extra3', 250),
				hide(at(1), 'extra', [0, 1, 2], ['ok0', 'ok1', 'bad']),
				exit(at(1), 'usr-ok1', 'err-extra', 'err-extra2', 'err-extra3'),
				show(at(1) + 500, 'missing', 1),
				enter(at(1) + 1300, 'missing-ok0'),
				enter(at(1) + 2000, 'usr-bad'),
				type(at(1) + 2500, 'err-miss', 500),
				type(at(1) + 3000, 'err-miss2', 500),
			],
		}),
		step({
			id: 'optional',
			chapter: 'optional',
			title: l('Opcional y solo lectura', 'Optional and read-only'),
			captions: [
				say('`?` puede faltar y `readonly` no se reasigna: `apodo` no está y aun así encaja.', '`?` may be missing and `readonly` cannot be reassigned: no `nickname`, yet it fits.'),
				say('Al leer lo que falta, `??` da un valor de respaldo, y `nombre` sí se puede cambiar.', 'Reading what is absent, `??` gives a fallback, and `name` can still change.'),
				say('En cambio, `usuario.id = 2` no compila, porque `id` es de solo lectura.', 'But `user.id = 2` does not compile, because `id` is read-only.'),
			],
			cues: (at) => [
				hide(0, 'missing', [0], ['ok0']),
				hide(0, 'usr', [0, 1], ['ok0', 'bad']),
				exit(0, 'err-miss', 'err-miss2'),
				program(100, 2, 3),
				show(500, 'perf', 3),
				show(800, 'lucia', 2),
				match(2100, 'perf', 'lucia', 0),
				match(2600, 'perf', 'lucia', 1),
				enter(3300, 'maybe'),
				enter(3900, 'lock'),
				type(at(1) + 500, 'out-nick', 500),
				pulse(at(1) + 500, 'maybe'),
				enter(at(1) + 2000, 'newname'),
				hide(at(1) + 2200, 'lucia', [0, 1], ['ok0', 'ok1']),
				enter(at(1) + 2500, 'lucia2', 'lucia2-r0', 'lucia2-r1', 'lucia2-ok0', 'lucia2-ok1'),
				type(at(1) + 3000, 'out-user', 500),
				enter(at(2) + 300, 'perf-bad'),
				type(at(2) + 900, 'err-ro', 600),
				pulse(at(2) + 1800, 'lock'),
			],
		}),
		step({
			id: 'extends',
			chapter: 'extends',
			title: l('Una forma que crece', 'A shape that grows'),
			captions: [
				say('`extends` crea una interfaz a partir de otra: copia sus propiedades.', '`extends` builds one interface from another: it copies the properties.'),
				say('Y agrega las propias: un `ClienteVip` además necesita `descuento`.', 'Then it adds its own: a `VipCustomer` also needs a `discount`.'),
			],
			cues: (at) => [
				hide(0, 'lucia2', [0, 1], ['ok0', 'ok1']),
				hide(0, 'perf', [0, 1, 2], ['ok0', 'ok1', 'bad']),
				exit(0, 'maybe', 'lock', 'newname', 'out-nick', 'out-user', 'err-ro', 't-obj'),
				program(100, 3, 4),
				show(500, 'cli', 2),
				enter(1600, 'vip'),
				enter(2200, 'vip-r0'),
				enter(2700, 'vip-r1'),
				pulse(3200, 'cli'),
				enter(at(1), 'vip-r2'),
				enter(at(1) + 500, 'vip-new'),
				enter(at(1) + 1200, 'grows'),
				pulse(at(1) + 2600, 'vip-new'),
			],
		}),
		step({
			id: 'structural',
			chapter: 'structural',
			title: l('Importa la forma', 'Shape is what counts'),
			captions: [
				say('`gato` nunca dijo ser `ConNombre`: TypeScript compara formas, no nombres.', '`cat` never claimed to be `Named`: TypeScript compares shapes, not names.'),
				say('Tiene `nombre`, así que entra. Como no es un literal en el lugar, lo demás sobra.', 'It has `name`, so it fits. It is not a literal written in place, so the rest is fine.'),
			],
			cues: (at) => [
				hide(0, 'cli', [0, 1]),
				hide(0, 'vip', [0, 1, 2], ['new']),
				exit(0, 'grows'),
				program(100, 4, 5),
				enter(400, 't-obj'),
				show(600, 'named', 1),
				show(900, 'cat', 2),
				match(2600, 'named', 'cat', 0),
				enter(at(1), 'extra-ok'),
				enter(at(1) + 1000, 'fits'),
				type(at(1) + 2200, 'out-cat', 500),
				pulse(at(1) + 3000, 'fits'),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('Solo mientras revisas', 'Only while checking'),
			captions: [
				say('El molde solo sirve al revisar: los tipos no existen en ejecución.', 'The template only serves the check: types do not exist at run time.'),
				say('Por eso `readonly` no congela nada al correr: es una protección del compilador.', 'So `readonly` freezes nothing while running: it is a compiler protection.'),
			],
			cues: (at) => [
				wide(0),
				shot(1600, 'shot-all', 1400),
				exit(0, 'extra-ok', 'fits', 'hl', 'fx'),
				exit(2200, 'named', 'named-r0', 'named-ok0', 't-mold', 'cat-ok0'),
				enter(2800, 'erased'),
				pulse(3600, 'cat'),
				pulse(at(1) + 400, 'erased'),
				pulse(at(1) + 1800, 'cat'),
				pulse(at(1) + 3400, 't-obj'),
			],
		}),
	],
};
