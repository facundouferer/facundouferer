import { enter, exit, l, line, move, pulse, run, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film, SceneItem, Text } from '../types';

// Story: one source of truth on the left and lenses that derive new types on the right.
// Nothing is copied by hand: change the source and the derived types follow. Each utility
// keeps, drops or changes rows of the same table.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const table = (id: string, x: number, y: number, name: Text, header: [Text, Text], rows: [Text, Text][], marks: { row: number; tone: 'violet' | 'magenta' | 'flow' }[] = [], cols: [number, number] = [100, 98]): SceneItem => ({
	kind: 'table',
	id,
	x,
	y,
	rowH: 30,
	name,
	cols,
	header,
	rows,
	marks: marks.map((mark) => ({ id: `m${mark.row}`, ...mark })),
});
const SRC = 420;
const DST = 678;
const HEAD: [Text, Text] = [l('propiedad', 'property'), l('tipo', 'type')];
const show = (at: number, id: string, rows: number): Cues[] => [enter(at, id), Array.from({ length: rows }, (_, i) => enter(at + 200 + i * 220, `${id}-r${i}`))];
const hide = (at: number, id: string, rows: number[], marks: number[] = []): Cues[] => [exit(at, id, ...rows.map((i) => `${id}-r${i}`), ...marks.map((i) => `${id}-m${i}`))];

const op = (id: string, text: string, y = 150): ChipItem => ({ kind: 'chip', id, x: 646, y, lines: [text], tone: 'violet', mono: true });
const note = (id: string, es: string, en: string, tone: ChipItem['tone'] = 'violet', y = 420): ChipItem => ({ kind: 'chip', id, x: 646, y, lines: [l(es, en)], tone });
const union = (id: string, x: number, y: number, es: string, en: string, tone: ChipItem['tone'] = 'flow'): ChipItem => ({ kind: 'chip', id, x, y, lines: [l(es, en)], tone, mono: true });

export const film: Film = {
	slug: 'tipos-utilitarios-typescript',
	course: 'typescript',
	lesson: 'tipos-utilitarios',
	title: l('Una fuente, muchos tipos', 'One source, many types'),
	description: l(
		'Un corto donde una sola tabla de propiedades se transforma: `keyof`, `Partial`, `Omit`, `Pick`, `Record`, `ReturnType` y `satisfies`.',
		'A short film where a single table of properties is transformed: `keyof`, `Partial`, `Omit`, `Pick`, `Record`, `ReturnType` and `satisfies`.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('producto.ts', 'product.ts'),
			source: l(
				`interface Producto {
  nombre: string;
  precio: number;
}

type Clave = keyof Producto;
type TipoPrecio = Producto["precio"];`,
				`interface Product {
  name: string;
  price: number;
}

type Key = keyof Product;
type PriceType = Product["price"];`,
			),
		},
		{
			file: l('usuario.ts', 'user.ts'),
			source: l(
				`console.log(actualizar(base, { nombre: "Ana Paz" }));`,
				`console.log(update(base, { name: "Ana Paz" }));`,
			),
		},
		{
			file: l('cuenta.ts', 'account.ts'),
			source: l(
				`type Publica = Omit<Cuenta, "clave">;
type Acceso = Pick<Cuenta, "correo" | "clave">;

function ocultar(c: Cuenta): Publica {
  const { clave, ...resto } = c;
  return resto;
}`,
				`type PublicAccount = Omit<Account, "password">;
type Login = Pick<Account, "email" | "password">;

function hide(a: Account): PublicAccount {
  const { password, ...rest } = a;
  return rest;
}`,
			),
		},
		{
			file: l('estados.ts', 'states.ts'),
			source: l(
				`type Estado = "borrador" | "publicado" | "archivado";

type Visible = Exclude<Estado, "borrador">;
type Editable = Extract<Estado, "borrador" | "eliminado">;
type Texto = NonNullable<string | null | undefined>;`,
				`type State = "draft" | "published" | "archived";

type Visible = Exclude<State, "draft">;
type Editable = Extract<State, "draft" | "deleted">;
type Text = NonNullable<string | null | undefined>;`,
			),
		},
		{
			file: l('pedido.ts', 'order.ts'),
			source: l(
				`function crearPedido(cliente: string, total: number) {
  return { cliente, total, pagado: false };
}

type Pedido = ReturnType<typeof crearPedido>;
type Argumentos = Parameters<typeof crearPedido>;`,
				`function createOrder(customer: string, total: number) {
  return { customer, total, paid: false };
}

type Order = ReturnType<typeof createOrder>;
type Args = Parameters<typeof createOrder>;`,
			),
		},
		{
			file: l('etiquetas.ts', 'labels.ts'),
			source: l(
				`const etiquetas = {
  pendiente: "En preparación",
  enviado: "En camino",
} satisfies Record<Estado, string>;`,
				`const labels = {
  pending: "Being prepared",
  shipped: "On the way",
} satisfies Record<Status, string>;`,
			),
		},
	],
	console: [
		{ id: 'out-upd', row: 0, text: l("{ id: 1, nombre: 'Ana Paz' }", "{ id: 1, name: 'Ana Paz' }") },
		{ id: 'out-pub', row: 0, text: l("{ id: 1, correo: 'a@ejemplo.com' }", "{ id: 1, email: 'a@example.com' }") },
	],
	scene: [
		{ kind: 'text', id: 't-src', x: SRC + 99, y: 196, text: l('fuente única', 'single source'), tone: 'steel' },
		{ kind: 'text', id: 't-dst', x: DST + 99, y: 196, text: l('tipo derivado', 'derived type'), tone: 'violet' },

		table('prod', SRC, 250, l('Producto', 'Product'), HEAD, [[l('nombre', 'name'), 'string'], [l('precio', 'price'), 'number']], [{ row: 1, tone: 'flow' }]),
		union('keys', 779, 262, '"nombre" | "precio"', '"name" | "price"', 'violet'),
		union('price-t', 779, 320, 'number', 'number'),
		op('o-keyof', 'keyof'),
		op('o-index', 'T["prop"]'),

		table('user', SRC, 250, l('Usuario', 'User'), HEAD, [['id', 'number'], [l('nombre', 'name'), 'string'], [l('tema?', 'theme?'), 'string']]),
		table('partial', DST, 250, 'Partial', HEAD, [['id?', 'number'], [l('nombre?', 'name?'), 'string'], [l('tema?', 'theme?'), 'string']], [{ row: 1, tone: 'violet' }]),
		op('o-partial', 'Partial<…>'),

		table('acc', SRC, 250, l('Cuenta', 'Account'), HEAD, [['id', 'number'], [l('correo', 'email'), 'string'], [l('clave', 'password'), 'string']], [{ row: 2, tone: 'magenta' }]),
		table('pub', DST, 250, 'Omit', HEAD, [['id', 'number'], [l('correo', 'email'), 'string']]),
		table('login', DST, 250, 'Pick', HEAD, [[l('correo', 'email'), 'string'], [l('clave', 'password'), 'string']]),
		op('o-omit', 'Omit<…>'),
		op('o-pick', 'Pick<…>'),
		note('obj', 'el tipo cambia, el objeto no', 'the type changes, not the object', 'magenta'),

		union('st-all', 544, 270, 'borrador | publicado | archivado', 'draft | published | archived', 'steel'),
		union('st-vis', 646, 340, 'publicado | archivado', 'published | archived', 'violet'),
		union('st-edit', 646, 340, 'borrador', 'draft', 'violet'),
		union('st-raw', 544, 270, 'string | null | undefined', 'string | null | undefined', 'steel'),
		union('st-text', 646, 340, 'string', 'string', 'violet'),
		op('o-ex', 'Exclude<…>'),
		op('o-xt', 'Extract<…>'),
		op('o-nn', 'NonNullable<…>'),

		{ kind: 'box', id: 'fn', x: 500, y: 300, w: 72, d: 38, h: 30, tone: 'flow', top: l('crearPedido', 'createOrder') },
		table('ret', DST, 250, 'ReturnType', HEAD, [[l('cliente', 'customer'), 'string'], ['total', 'number'], [l('pagado', 'paid'), 'boolean']]),
		union('args', 779, 300, '[string, number]', '[string, number]', 'violet'),
		op('o-ret', 'ReturnType<…>'),
		op('o-par', 'Parameters<…>'),

		table('keys-st', SRC, 250, l('Estado', 'Status'), [l('clave', 'key'), l('valor', 'value')], [[l('Pendiente', 'Pending'), l('"pendiente"', '"pending"')], [l('Enviado', 'Shipped'), l('"enviado"', '"shipped"')]]),
		table('lab', 662, 250, l('etiquetas', 'labels'), [l('clave', 'key'), l('valor', 'value')], [[l('pendiente', 'pending'), l('En preparación', 'Being prepared')], [l('enviado', 'shipped'), l('En camino', 'On the way')]], [{ row: 1, tone: 'violet' }], [88, 124]),
		op('o-sat', 'satisfies'),
		note('missing', 'si falta una clave, falla', 'a missing key fails', 'magenta'),
		note('sync', 'cambias la fuente y todo la sigue', 'change the source and all follows', 'violet'),
	],
	anchors: [{ id: 'between', x: 646, y: 118 }],
	shots: [
		{ id: 'shot-all', x: 646, y: 300, zoom: 1.34 },
		{ id: 'shot-near', x: 646, y: 292, zoom: 1.4 },
	],
	start: 'o-keyof',
	answers: [
		{ question: '¿Por qué derivar tipos?', es: 'de una única fuente', en: 'from a single source' },
		{ question: '¿Qué da keyof?', es: 'la unión de los nombres de propiedad', en: 'the union of the property names' },
		{ question: '¿Qué hace Partial?', es: 'vuelve opcionales todas las propiedades', en: 'makes every property of the original type optional' },
		{ question: '¿Omit y Pick?', es: '`Omit` quita y `Pick` conserva', en: '`Omit` removes and `Pick` keeps' },
		{ question: '¿Qué hace Exclude?', es: '`Exclude` quita miembros de una unión', en: '`Exclude` removes members from a union' },
		{ question: '¿Qué hace satisfies?', es: 'sin cambiar el tipo inferido', en: 'without changing the inferred type' },
	],
	chapters: [
		{ id: 'keyof', label: l('keyof', 'keyof') },
		{ id: 'partial', label: l('Partial', 'Partial') },
		{ id: 'pick', label: l('Omit y Pick', 'Omit, Pick') },
		{ id: 'unions', label: l('Uniones', 'Unions') },
		{ id: 'return', label: l('Funciones', 'Functions') },
		{ id: 'satisfies', label: l('satisfies', 'satisfies') },
	],
	steps: [
		step({
			id: 'keyof',
			chapter: 'keyof',
			title: l('Las claves de un tipo', 'The keys of a type'),
			captions: [
				say('Para no copiar interfaces a mano, deriva los tipos de una única fuente.', 'To avoid copying interfaces by hand, derive types from a single source.'),
				say('`keyof` da la unión de los nombres de propiedad: `nombre` o `precio`.', '`keyof` gives the union of the property names: `name` or `price`.'),
				say('Y `Producto["precio"]` es el tipo de esa propiedad: `number`.', 'And `Product["price"]` is the type of that property: `number`.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 't-src', 't-dst', 'hl', 'fx'),
				move(150, 'fx', 'between', 400),
				show(600, 'prod', 2),
				line(2000, 1),
				pulse(3000, 'prod'),
				line(at(1), 6),
				enter(at(1), 'o-keyof'),
				enter(at(1) + 900, 'keys'),
				pulse(at(1) + 2000, 'prod-r0', 'prod-r1'),
				line(at(2), 7),
				exit(at(2), 'o-keyof'),
				enter(at(2), 'o-index'),
				enter(at(2) + 500, 'prod-m1'),
				enter(at(2) + 1200, 'price-t'),
			],
		}),
		step({
			id: 'partial',
			chapter: 'partial',
			title: l('Todo opcional', 'Everything optional'),
			captions: [
				say('`Partial` vuelve opcionales todas las propiedades del tipo original.', '`Partial` makes every property of the original type optional.'),
				say('Así `actualizar` acepta solo los cambios: aquí, un nuevo `nombre`.', 'So `update` accepts only the changes: here, a new `name`.'),
			],
			cues: (at) => [
				hide(0, 'prod', [0, 1], [1]),
				exit(0, 'keys', 'price-t', 'o-index'),
				program(100, 1, 2),
				show(500, 'user', 3),
				line(1200, 1),
				enter(1800, 'o-partial'),
				show(2400, 'partial', 3),
				line(at(1), 1),
				enter(at(1) + 400, 'partial-m1'),
				pulse(at(1) + 1300, 'partial-r1'),
				type(at(1) + 1800, 'out-upd', 700),
				pulse(at(1) + 3000, 'user'),
			],
		}),
		step({
			id: 'pick-omit',
			chapter: 'pick',
			title: l('Quitar y elegir', 'Drop and pick'),
			captions: [
				say('`Omit` quita y `Pick` conserva: la versión pública no tiene `clave`.', '`Omit` removes and `Pick` keeps: the public version has no `password`.'),
				say('`Pick` deja solo `correo` y `clave`, lo que necesita el inicio de sesión.', '`Pick` keeps only `email` and `password`, what a login needs.'),
				say('`Omit` cambia el tipo, no el objeto: la clave se quita al desestructurar.', '`Omit` changes the type, not the object: destructuring removes the key.'),
			],
			cues: (at) => [
				hide(0, 'user', [0, 1, 2]),
				hide(0, 'partial', [0, 1, 2], [1]),
				exit(0, 'o-partial', 'out-upd'),
				program(100, 2, 3),
				show(500, 'acc', 3),
				line(1200, 1),
				enter(1700, 'o-omit', 'acc-m2'),
				show(2400, 'pub', 2),
				line(at(1), 2),
				hide(at(1), 'pub', [0, 1]),
				exit(at(1), 'o-omit', 'acc-m2'),
				enter(at(1) + 100, 'o-pick'),
				show(at(1) + 500, 'login', 2),
				line(at(2), 5),
				hide(at(2), 'login', [0, 1]),
				exit(at(2), 'o-pick'),
				show(at(2) + 500, 'pub', 2),
				enter(at(2) + 1200, 'obj'),
				type(at(2) + 2000, 'out-pub', 700),
			],
		}),
		step({
			id: 'unions',
			chapter: 'unions',
			title: l('Filtrar uniones', 'Filtering unions'),
			captions: [
				say('`Exclude` quita miembros de una unión: sin `borrador` quedan los visibles.', '`Exclude` removes members from a union: without `draft` you get the visible ones.'),
				say('`Extract` deja los que coinciden: solo `borrador`, porque no hay `eliminado`.', '`Extract` keeps the matches: only `draft`, since there is no `deleted`.'),
				say('`NonNullable` elimina `null` y `undefined`, y deja un `string`.', '`NonNullable` drops `null` and `undefined`, leaving a `string`.'),
			],
			cues: (at) => [
				hide(0, 'acc', [0, 1, 2]),
				hide(0, 'pub', [0, 1]),
				exit(0, 'obj', 'out-pub', 't-src', 't-dst'),
				program(100, 3, 4),
				line(500, 1),
				enter(700, 'st-all'),
				line(1600, 3),
				enter(1900, 'o-ex'),
				enter(2600, 'st-vis'),
				line(at(1), 4),
				exit(at(1), 'o-ex', 'st-vis'),
				enter(at(1) + 300, 'o-xt'),
				enter(at(1) + 1300, 'st-edit'),
				line(at(2), 5),
				exit(at(2), 'o-xt', 'st-edit', 'st-all'),
				enter(at(2) + 200, 'o-nn', 'st-raw'),
				enter(at(2) + 1500, 'st-text'),
			],
		}),
		step({
			id: 'functions',
			chapter: 'return',
			title: l('Leer una función', 'Reading a function'),
			captions: [
				say('`ReturnType` lee la firma y toma lo que devuelve `crearPedido`.', '`ReturnType` reads the signature and takes what `createOrder` returns.'),
				say('`Parameters` toma lo que recibe: una tupla de `string` y `number`.', '`Parameters` takes what it receives: a tuple of `string` and `number`.'),
			],
			cues: (at) => [
				exit(0, 'o-nn', 'st-raw', 'st-text'),
				program(100, 4, 5),
				enter(500, 'fn', 't-src', 't-dst'),
				run(900, 1, 'fn'),
				enter(1600, 'o-ret'),
				run(2000, 5, 'fn'),
				show(2500, 'ret', 3),
				run(at(1), 6, 'fn'),
				hide(at(1), 'ret', [0, 1, 2]),
				exit(at(1), 'o-ret'),
				enter(at(1) + 300, 'o-par'),
				enter(at(1) + 1100, 'args'),
				pulse(at(1) + 2500, 'fn'),
			],
		}),
		step({
			id: 'satisfies',
			chapter: 'satisfies',
			title: l('Comprobar sin cambiar', 'Check without changing'),
			captions: [
				say('`satisfies` comprueba el objeto contra `Record`: una entrada por cada estado.', '`satisfies` checks the object against `Record`: one entry per status.'),
				say('Lo hace sin cambiar el tipo inferido: cada propiedad conserva su tipo preciso.', 'It does so without changing the inferred type: each property keeps its own type.'),
			],
			cues: (at) => [
				exit(0, 'fn', 'o-par', 'args'),
				move(100, 'fx', 'between', 600),
				program(100, 5, 6),
				show(500, 'keys-st', 2),
				line(1100, 4),
				enter(1700, 'o-sat'),
				show(2300, 'lab', 2),
				enter(3400, 'missing'),
				pulse(4000, 'keys-st'),
				line(at(1), 1),
				exit(at(1), 'missing'),
				enter(at(1) + 600, 'lab-m1'),
				pulse(at(1) + 1500, 'lab'),
				pulse(at(1) + 3000, 'keys-st'),
			],
		}),
		step({
			id: 'close',
			chapter: 'satisfies',
			title: l('Todo desde la fuente', 'All from the source'),
			captions: [
				say('Define el tipo una vez y obtén las variantes: nada se desincroniza.', 'Define the type once and get the variants: nothing drifts apart.'),
				say('Todo esto pasa al revisar: al ejecutar solo quedan los objetos.', 'All of this happens while checking: at run time only objects remain.'),
			],
			cues: (at) => [
				wide(0),
				shot(1600, 'shot-all', 1400),
				exit(0, 'hl', 'fx', 'o-sat', 'lab-m1'),
				enter(700, 'sync'),
				pulse(2000, 'keys-st'),
				pulse(3200, 'lab'),
				pulse(at(1) + 200, 'sync'),
				pulse(at(1) + 1600, 'keys-st'),
				pulse(at(1) + 2800, 'lab'),
			],
		}),
	],
};
