import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film, Text } from '../types';

// Story: a border. Data arrives from outside as `unknown` and stops at a checkpoint.
// Only what a run-time check accepts crosses into the program with a type. Promises are
// parcels that have not arrived yet.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const parcel = (id: string, text: Text, tone: ChipItem['tone'] = 'flow', y = 300): ChipItem => ({ kind: 'chip', id, x: 470, y, lines: [text], tone, mono: true, travels: true });
const note = (id: string, es: string, en: string, tone: ChipItem['tone'] = 'violet', y = 448): ChipItem => ({ kind: 'chip', id, x: 646, y, lines: [l(es, en)], tone });

export const film: Film = {
	slug: 'asincronia-y-datos-externos-typescript',
	course: 'typescript',
	lesson: 'asincronia-y-datos-externos',
	title: l('La frontera del programa', 'The border of the program'),
	description: l(
		'Un corto sobre lo que llega de afuera: promesas tipadas, errores `unknown`, `JSON.parse` y guardas de tipo que comprueban al ejecutar.',
		'A short film about what comes from outside: typed promises, `unknown` errors, `JSON.parse` and type guards that check at run time.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('total.ts', 'total.ts'),
			source: l(
				`async function obtenerTotal(): Promise<number> {
  const precios = await esperar([100, 250], 10);
  return precios.reduce((a, b) => a + b, 0);
}

const total = await obtenerTotal();
console.log(total);`,
				`async function getTotal(): Promise<number> {
  const prices = await delay([100, 250], 10);
  return prices.reduce((a, b) => a + b, 0);
}

const total = await getTotal();
console.log(total);`,
			),
		},
		{
			file: l('ambas.ts', 'both.ts'),
			source: l(
				`const resultados = await Promise.allSettled([
  Promise.resolve(10),
  Promise.reject(new Error("caído")),
]);

for (const r of resultados) {
  console.log(r.status === "fulfilled" ? r.value : "falló");
}`,
				`const results = await Promise.allSettled([
  Promise.resolve(10),
  Promise.reject(new Error("down")),
]);

for (const r of results) {
  console.log(r.status === "fulfilled" ? r.value : "failed");
}`,
			),
		},
		{
			file: l('cargar.ts', 'load.ts'),
			source: l(
				`async function cargar(): Promise<string> {
  throw new Error("sin conexión");
}

try {
  await cargar();
} catch (error) {`,
				`async function load(): Promise<string> {
  throw new Error("no connection");
}

try {
  await load();
} catch (error) {`,
			),
		},
		{
			file: l('crudo.ts', 'raw.ts'),
			source: l(
				`const crudo = '{"id":1,"nombre":"Ana"}';
const dato: unknown = JSON.parse(crudo);

console.log(typeof dato);`,
				`const raw = '{"id":1,"name":"Ana"}';
const data: unknown = JSON.parse(raw);

console.log(typeof data);`,
			),
		},
		{
			file: l('usuario.ts', 'user.ts'),
			source: l(
				`function leerUsuario(json: string): Usuario | null {
  const dato: unknown = JSON.parse(json);
  return esUsuario(dato) ? dato : null;
}

console.log(leerUsuario('{"id":1,"nombre":"Ana"}')?.nombre);
console.log(leerUsuario('{"id":"1"}'));`,
				`function readUser(json: string): User | null {
  const data: unknown = JSON.parse(json);
  return isUser(data) ? data : null;
}

console.log(readUser('{"id":1,"name":"Ana"}')?.name);
console.log(readUser('{"id":"1"}'));`,
			),
		},
		{
			file: l('red.ts', 'net.ts'),
			source: l(
				`if (!respuesta.ok) throw new Error(\`HTTP \${respuesta.status}\`);
const dato: unknown = await respuesta.json();`,
				`if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
const data: unknown = await response.json();`,
			),
		},
	],
	console: [
		{ id: 'out-350', row: 0, text: '350' },
		{ id: 'out-10', row: 0, text: '10' },
		{ id: 'out-fail', row: 1, text: l('falló', 'failed') },
		{ id: 'out-err', row: 0, text: l('sin conexión', 'no connection') },
		{ id: 'out-obj', row: 0, text: 'object' },
		{ id: 'out-ana', row: 0, text: 'Ana' },
		{ id: 'out-null', row: 1, text: 'null' },
	],
	scene: [
		{ kind: 'track', id: 'road', points: [[490, 300], [760, 300]], arrow: true },
		{ kind: 'box', id: 'outside', x: 470, y: 352, w: 52, d: 28, h: 18, values: [l('red', 'network'), 'JSON'] },
		{ kind: 'box', id: 'inside', x: 810, y: 352, w: 58, d: 31, h: 18, tone: 'violet', top: l('programa', 'program') },
		{ kind: 'gate', id: 'guard', x: 646, y: 346, height: 104, tone: 'violet' },

		parcel('p-prom', 'Promise<number[]>'),
		parcel('p-arr', '[100, 250]'),
		parcel('p-ok', 'fulfilled: 10'),
		parcel('p-no', 'rejected', 'magenta', 232),
		parcel('p-error', 'Error', 'magenta'),
		parcel('p-text', '\'{"id":1,…}\''),
		parcel('p-obj', 'unknown', 'magenta'),
		parcel('p-good', '{ id: 1 … }'),
		parcel('p-bad', '{ id: "1" }', 'magenta'),
		parcel('p-404', '404', 'magenta'),

		note('future', 'un valor que todavía no llegó', 'a value that has not arrived yet'),
		note('each', 'con allSettled conoces cada resultado', 'allSettled shows every outcome'),
		note('anything', 'se puede lanzar cualquier cosa', 'anything can be thrown', 'magenta'),
		note('notype', 'JSON.parse devuelve any', 'JSON.parse returns any', 'magenta'),
		note('noas', '«as Usuario» no comprueba nada', '"as User" checks nothing', 'magenta'),
		note('trusted', 'el compilador confía en la guarda', 'the compiler trusts the guard'),
		note('http', 'fetch no falla con un 404', 'fetch does not fail on a 404', 'magenta'),
		note('erased', 'los tipos no viajan: se comprueba', 'types do not travel: check'),
		{ kind: 'chip', id: 'is', x: 646, y: 180, lines: [l('x is Usuario', 'x is User')], tone: 'violet', mono: true },
	],
	anchors: [
		{ id: 'at-gate', x: 570, y: 300 },
		{ id: 'home', x: 790, y: 270 },
		{ id: 'side', x: 556, y: 232 },
		{ id: 'bounce', x: 500, y: 232 },
	],
	shots: [
		{ id: 'shot-all', x: 646, y: 316, zoom: 1.34 },
		{ id: 'shot-near', x: 646, y: 300, zoom: 1.38 },
	],
	start: 'outside',
	answers: [
		{ question: '¿Qué es Promise<T>?', es: 'una promesa que se resuelve con un `T`', en: 'a promise that resolves with a `T`' },
		{ question: '¿Qué hace allSettled?', es: 'conocer el resultado de cada promesa', en: 'the outcome of each promise' },
		{ question: '¿De qué tipo es el error capturado?', es: 'es `unknown`', en: 'is `unknown`' },
		{ question: '¿Cómo tratar el JSON?', es: 'anótalo como `unknown`', en: 'annotate it as `unknown`' },
		{ question: '¿Qué es una guarda de tipo?', es: 'estrecha el valor cuando devuelve `true`', en: 'narrows the value when it returns `true`' },
		{ question: '¿fetch falla con un 404?', es: 'la promesa se resuelve igual', en: 'the promise still resolves' },
	],
	chapters: [
		{ id: 'promise', label: l('Promesas', 'Promises') },
		{ id: 'settled', label: l('allSettled', 'allSettled') },
		{ id: 'errors', label: l('Errores', 'Errors') },
		{ id: 'json', label: l('JSON', 'JSON') },
		{ id: 'guards', label: l('Guardas', 'Guards') },
		{ id: 'fetch', label: l('fetch', 'fetch') },
	],
	steps: [
		step({
			id: 'promise',
			chapter: 'promise',
			title: l('Un paquete en camino', 'A parcel on its way'),
			captions: [
				say('`Promise<T>` es una promesa que se resuelve con un `T`, más tarde.', '`Promise<T>` is a promise that resolves with a `T`, later on.'),
				say('`await` espera y convierte la promesa de precios en el arreglo de números.', '`await` waits and turns the promise of prices into the array of numbers.'),
				say('La función `async` devuelve a su vez una promesa: el total, `350`.', 'The `async` function returns a promise in turn: the total, `350`.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 'hl', 'fx', 'outside', 'outside-v0', 'inside', 'road', 'guard'),
				line(900, 1),
				enter(1600, 'p-prom'),
				enter(2200, 'future'),
				line(at(1), 2),
				exit(at(1), 'future'),
				move(at(1) + 300, 'p-prom', 'at-gate', 800),
				exit(at(1) + 1500, 'p-prom'),
				enter(at(1) + 1600, 'p-arr'),
				move(at(1) + 1900, 'p-arr', 'home', 900),
				line(at(2), 3),
				pulse(at(2) + 200, 'inside'),
				line(at(2) + 1200, 7),
				type(at(2) + 1700, 'out-350', 400),
			],
		}),
		step({
			id: 'settled',
			chapter: 'settled',
			title: l('Uno falla, se ven todos', 'One fails, all are seen'),
			captions: [
				say('`allSettled` permite conocer el resultado de cada promesa, aunque alguna falle.', '`allSettled` lets you learn the outcome of each promise, even if one fails.'),
				say('Devuelve una unión discriminada: hay que estrechar antes de leer `value`.', 'It returns a discriminated union: narrow before reading `value`.'),
			],
			cues: (at) => [
				exit(0, 'p-arr', 'out-350'),
				program(100, 1, 2),
				line(800, 1),
				enter(1100, 'p-ok', 'p-no'),
				enter(1900, 'each'),
				move(2400, 'p-ok', 'at-gate', 800),
				move(2900, 'p-no', 'side', 800),
				line(at(1), 6),
				pulse(at(1) + 400, 'p-ok', 'p-no'),
				line(at(1) + 1200, 7),
				move(at(1) + 1400, 'p-ok', 'home', 800),
				type(at(1) + 2300, 'out-10', 300),
				type(at(1) + 2900, 'out-fail', 300),
				exit(at(1) + 3400, 'p-no'),
			],
		}),
		step({
			id: 'errors',
			chapter: 'errors',
			title: l('El error es unknown', 'The error is unknown'),
			captions: [
				say('Se puede lanzar cualquier cosa, así que en `strict` el error es `unknown`.', 'Anything can be thrown, so under `strict` the caught error is `unknown`.'),
				say('Comprueba con `instanceof Error` antes de leer el mensaje.', 'Check with `instanceof Error` before reading the message.'),
			],
			cues: (at) => [
				exit(0, 'p-ok', 'each', 'out-10', 'out-fail'),
				program(100, 2, 3),
				line(800, 2),
				enter(1100, 'p-error'),
				enter(1500, 'anything'),
				move(2200, 'p-error', 'at-gate', 800),
				line(3200, 6),
				line(at(1), 7),
				pulse(at(1) + 300, 'guard'),
				move(at(1) + 1100, 'p-error', 'home', 900),
				type(at(1) + 2200, 'out-err', 600),
			],
		}),
		step({
			id: 'json',
			chapter: 'json',
			title: l('El JSON no tiene tipo', 'JSON has no type'),
			captions: [
				say('`JSON.parse` devuelve `any`, que se traga cualquier error: anótalo como `unknown`.', '`JSON.parse` returns `any`, which hides every mistake: annotate it as `unknown`.'),
				say('`typeof` dice `object`, pero no puedes leer `nombre` sin comprobar.', '`typeof` says `object`, but you cannot read `name` without checking.'),
				say('Escribir `as Usuario` es tentador, pero no verifica nada.', 'Writing `as User` is tempting, but it verifies nothing.'),
			],
			cues: (at) => [
				exit(0, 'p-error', 'anything', 'out-err'),
				program(100, 3, 4),
				swap(300, 'outside-v0', 'outside-v1'),
				line(800, 1),
				enter(1100, 'p-text'),
				enter(1500, 'notype'),
				line(2500, 2),
				exit(3000, 'p-text'),
				enter(3100, 'p-obj'),
				move(at(1), 'p-obj', 'at-gate', 800),
				line(at(1) + 900, 4),
				type(at(1) + 1400, 'out-obj', 400),
				pulse(at(1) + 2600, 'guard'),
				exit(at(2), 'notype'),
				enter(at(2) + 200, 'noas'),
				pulse(at(2) + 1400, 'p-obj'),
				pulse(at(2) + 2600, 'guard'),
			],
		}),
		step({
			id: 'guard',
			chapter: 'guards',
			title: l('La guarda decide', 'The guard decides'),
			captions: [
				say('Una guarda `x is Usuario` estrecha el valor cuando devuelve `true`.', 'A guard `x is User` narrows the value when it returns `true`.'),
				say('El objeto con `id` numérico y `nombre` pasa: se imprime `Ana`.', 'The object with a numeric `id` and a `name` passes: `Ana` is printed.'),
				say('Con `id` de texto la guarda devuelve `false` y el resultado es `null`.', 'With a text `id` the guard returns `false` and the result is `null`.'),
			],
			cues: (at) => [
				exit(0, 'p-obj', 'noas', 'out-obj'),
				program(100, 4, 5),
				line(800, 3),
				enter(1200, 'is'),
				pulse(2200, 'guard'),
				line(at(1), 6),
				enter(at(1), 'p-good'),
				move(at(1) + 300, 'p-good', 'at-gate', 700),
				pulse(at(1) + 1100, 'guard'),
				move(at(1) + 1500, 'p-good', 'home', 800),
				type(at(1) + 2500, 'out-ana', 300),
				exit(at(2), 'p-good'),
				line(at(2), 7),
				enter(at(2) + 100, 'p-bad'),
				move(at(2) + 400, 'p-bad', 'at-gate', 700),
				pulse(at(2) + 1200, 'guard'),
				move(at(2) + 1600, 'p-bad', 'bounce', 600),
				type(at(2) + 2300, 'out-null', 300),
			],
		}),
		step({
			id: 'trust',
			chapter: 'guards',
			title: l('Una guarda honesta', 'An honest guard'),
			captions: [
				say('El compilador confía en la guarda: si está mal escrita, el tipo miente.', 'The compiler trusts the guard: if it is badly written, the type lies.'),
				say('Por eso pruébala con datos inválidos; `JSON.parse` además puede lanzar.', 'So test it with invalid data; `JSON.parse` can also throw.'),
			],
			cues: (at) => [
				enter(300, 'trusted'),
				line(400, 3),
				pulse(1400, 'is'),
				pulse(2800, 'guard'),
				pulse(at(1), 'p-bad'),
				line(at(1) + 700, 2),
				pulse(at(1) + 1800, 'guard'),
				pulse(at(1) + 3000, 'trusted'),
			],
		}),
		step({
			id: 'fetch',
			chapter: 'fetch',
			title: l('La respuesta de la red', 'The answer from the network'),
			captions: [
				say('Con `fetch`, un 404 no falla: la promesa se resuelve igual; revisa `ok`.', 'With `fetch`, a 404 does not fail: the promise still resolves; check `ok`.'),
				say('Y `respuesta.json()` promete `any`: trátalo como `unknown` y valídalo.', 'And `response.json()` promises `any`: treat it as `unknown` and validate it.'),
			],
			cues: (at) => [
				exit(0, 'p-bad', 'trusted', 'is', 'out-ana', 'out-null'),
				program(100, 5, 6),
				swap(300, 'outside-v1', 'outside-v0'),
				line(800, 1),
				enter(1100, 'p-404'),
				move(1400, 'p-404', 'at-gate', 800),
				enter(1900, 'http'),
				pulse(3200, 'guard'),
				exit(at(1), 'p-404', 'http'),
				line(at(1), 2),
				enter(at(1) + 100, 'p-obj'),
				move(at(1) + 400, 'p-obj', 'at-gate', 800),
				pulse(at(1) + 1600, 'guard'),
				pulse(at(1) + 3000, 'p-obj'),
			],
		}),
		step({
			id: 'close',
			chapter: 'fetch',
			title: l('Comprobar en la frontera', 'Check at the border'),
			captions: [
				say('Los tipos se borran: lo que entra al programa se comprueba al ejecutar.', 'Types are erased: what enters the program is checked at run time.'),
				say('Para esquemas grandes, Zod valida la forma y deriva el tipo.', 'For large schemas, Zod validates the shape and derives the type.'),
			],
			cues: (at) => [
				wide(0),
				shot(1500, 'shot-all', 1400),
				exit(0, 'p-obj', 'hl', 'fx'),
				enter(700, 'erased'),
				draw(1200, 'road'),
				flow(2200, 'road'),
				pulse(3200, 'guard'),
				pulse(at(1) + 300, 'inside'),
				flow(at(1) + 1200, 'road'),
				pulse(at(1) + 2600, 'erased'),
			],
		}),
	],
};
