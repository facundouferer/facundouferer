import { draw, enter, exit, flow, l, line, move, pulse, say, shot, step, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film, SceneItem, Text } from '../types';

// Story: files are islands. Nothing crosses unless it is exported and imported. Values travel
// to run time; types travel only while checking. A `.d.ts` is a label describing an island
// that was written without types.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const island = (id: string, x: number, values: Text[], tone: 'violet' | 'flow' = 'flow'): SceneItem => ({ kind: 'box', id, x, y: 330, w: 72, d: 37, h: 26, tone, values });
const goes = (id: string, text: Text, y: number, tone: ChipItem['tone'] = 'flow'): ChipItem => ({ kind: 'chip', id, x: 494, y, lines: [text], tone, mono: true, travels: true });
const note = (id: string, es: string, en: string, tone: ChipItem['tone'] = 'violet', y = 448): ChipItem => ({ kind: 'chip', id, x: 646, y, lines: [l(es, en)], tone });

export const film: Film = {
	slug: 'modulos-y-declaraciones-typescript',
	course: 'typescript',
	lesson: 'modulos-y-declaraciones',
	title: l('Islas que se conectan', 'Connected islands'),
	description: l(
		'Un corto sobre módulos: qué cruza de un archivo a otro, por qué los tipos usan `import type` y cómo un `.d.ts` describe código sin tipos.',
		'A short film about modules: what crosses from one file to another, why types use `import type` and how a `.d.ts` describes untyped code.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('precios.ts', 'prices.ts'),
			source: l(
				`export interface Producto {
  nombre: string;
  precio: number;
}

export const IVA = 0.21;

export function conIva(p: Producto): number {
  return p.precio * (1 + IVA);
}`,
				`export interface Product {
  name: string;
  price: number;
}

export const VAT = 0.21;

export function withVat(p: Product): number {
  return p.price * (1 + VAT);
}`,
			),
		},
		{
			file: 'index.ts',
			source: l(
				`import { conIva, IVA } from "./precios.ts";
import type { Producto } from "./precios.ts";

const yerba: Producto = { nombre: "Yerba", precio: 100 };

console.log(IVA);
console.log(conIva(yerba).toFixed(2));`,
				`import { withVat, VAT } from "./prices.ts";
import type { Product } from "./prices.ts";

const yerba: Product = { name: "Yerba", price: 100 };

console.log(VAT);
console.log(withVat(yerba).toFixed(2));`,
			),
		},
		{
			file: 'index.ts',
			source: l(
				`export { conIva, IVA } from "./precios.ts";
export type { Producto } from "./precios.ts";`,
				`export { withVat, VAT } from "./prices.ts";
export type { Product } from "./prices.ts";`,
			),
		},
		{
			file: l('etiquetas.d.ts', 'tags.d.ts'),
			source: l(
				`export declare function etiqueta(texto: string): string;`,
				`export declare function tag(text: string): string;`,
			),
		},
		{
			file: 'index.ts',
			source: l(
				`import { etiqueta } from "./etiquetas.js";

console.log(etiqueta("OFERTA"));`,
				`import { tag } from "./tags.js";

console.log(tag("SALE"));`,
			),
		},
		{
			file: l('biblioteca.d.ts', 'library.d.ts'),
			source: l(
				`declare module "biblioteca-antigua" {
  export function formatear(valor: number): string;
}`,
				`declare module "old-library" {
  export function format(value: number): string;
}`,
			),
		},
		{
			file: l('config.ts', 'config.ts'),
			source: l(
				`declare global {
  var configuracion: { nombreApp: string };
}

globalThis.configuracion = { nombreApp: "Tienda" };

console.log(configuracion.nombreApp);

export {};`,
				`declare global {
  var configuration: { appName: string };
}

globalThis.configuration = { appName: "Store" };

console.log(configuration.appName);

export {};`,
			),
		},
	],
	console: [
		{ id: 'out-iva', row: 0, text: '0.21' },
		{ id: 'out-total', row: 1, text: '121.00' },
		{ id: 'err-ext', row: 0, text: 'error TS2835: Relative import paths need', look: 'err' },
		{ id: 'err-ext2', row: 1, text: 'explicit file extensions…', look: 'err' },
		{ id: 'out-tag', row: 0, text: l('#oferta', '#sale') },
		{ id: 'out-app', row: 0, text: l('Tienda', 'Store') },
	],
	scene: [
		{ kind: 'track', id: 'bridge', points: [[574, 300], [718, 300]], arrow: true },
		island('left', 494, [l('precios.ts', 'prices.ts'), l('etiquetas.js', 'tags.js'), l('antigua', 'old lib')]),
		island('right', 798, ['index.ts'], 'violet'),

		goes('x-iva', l('IVA', 'VAT'), 262),
		goes('x-fn', l('conIva', 'withVat'), 214),
		goes('x-type', l('type Producto', 'type Product'), 166, 'violet'),
		goes('x-tag', l('etiqueta', 'tag'), 262),
		goes('x-dts', '.d.ts', 190, 'violet'),

		{ kind: 'gate', id: 'node', x: 646, y: 346, height: 92, tone: 'violet' },
		note('own', 'cada archivo tiene sus nombres', 'each file has its own names'),
		note('cross', 'solo cruza lo exportado', 'only exports cross over'),
		note('erased', 'el tipo se borra antes de ejecutar', 'the type is erased before running', 'magenta'),
		note('ext', 'la ruta lleva la extensión', 'the path carries the extension'),
		note('hub', 'un punto de entrada reexporta', 'one entry point re-exports'),
		note('label', 'describe la forma, sin código', 'describes the shape, no code', 'violet', 448),
		note('trust', 'nadie verifica que sea verdad', 'nobody checks it is true', 'magenta', 498),
		note('third', '@types o declare module', '@types or declare module'),
		note('global', 'global: úsalo con moderación', 'global: use it sparingly', 'magenta'),
	],
	anchors: [{ id: 'dock', x: 798, y: 262 }, { id: 'dock-fn', x: 798, y: 214 }, { id: 'dock-type', x: 798, y: 166 }, { id: 'stop', x: 582, y: 166 }, { id: 'dock-dts', x: 494, y: 252 }],
	shots: [
		{ id: 'shot-all', x: 646, y: 320, zoom: 1.34 },
		{ id: 'shot-near', x: 646, y: 306, zoom: 1.38 },
	],
	start: 'left',
	answers: [
		{ question: '¿Qué es un módulo?', es: 'con `import` o `export` es un módulo', en: 'with `import` or `export` is a module' },
		{ question: '¿Por qué import type?', es: 'un tipo no existe en ejecución', en: 'a type does not exist at run time' },
		{ question: '¿Qué lleva la ruta?', es: 'incluye la extensión `.ts`', en: 'includes the `.ts` extension' },
		{ question: '¿Qué es un .d.ts?', es: 'contiene solo tipos', en: 'holds only types' },
		{ question: '¿Qué significa declare?', es: 'existe en otra parte', en: 'exists somewhere else' },
		{ question: '¿Qué hace declare global?', es: 'agrega propiedades al objeto global', en: 'adds properties to the global object' },
	],
	chapters: [
		{ id: 'modules', label: l('Módulos', 'Modules') },
		{ id: 'types', label: l('import type', 'import type') },
		{ id: 'paths', label: l('Rutas', 'Paths') },
		{ id: 'dts', label: l('.d.ts', '.d.ts') },
		{ id: 'third', label: l('Terceros', 'Third party') },
		{ id: 'global', label: l('Globales', 'Globals') },
	],
	steps: [
		step({
			id: 'export',
			chapter: 'modules',
			title: l('Un archivo, una isla', 'One file, one island'),
			captions: [
				say('Un archivo con `import` o `export` es un módulo: sus nombres no se mezclan.', 'A file with `import` or `export` is a module: its names do not mix.'),
				say('Con `export`, `precios.ts` ofrece la interfaz, `IVA` y `conIva`.', 'With `export`, `prices.ts` offers the interface, `VAT` and `withVat`.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 'hl', 'fx', 'left', 'left-v0', 'right', 'right-v0'),
				line(900, 1),
				pulse(1700, 'left'),
				enter(2400, 'own'),
				line(at(1), 1),
				enter(at(1) + 100, 'x-type'),
				line(at(1) + 1200, 6),
				enter(at(1) + 1300, 'x-iva'),
				line(at(1) + 2400, 8),
				enter(at(1) + 2500, 'x-fn'),
			],
		}),
		step({
			id: 'import',
			chapter: 'modules',
			title: l('Cruzar el puente', 'Across the bridge'),
			captions: [
				say('`index.ts` importa por nombre y solo cruza lo que se exportó.', '`index.ts` imports by name, and only what was exported crosses over.'),
				say('Con los dos archivos, Node imprime el `IVA` y el precio final: `121.00`.', 'With both files, Node prints the `VAT` and the final price: `121.00`.'),
			],
			cues: (at) => [
				exit(0, 'own'),
				program(100, 1, 2),
				draw(500, 'bridge'),
				line(900, 1),
				move(1200, 'x-iva', 'dock', 900),
				move(1500, 'x-fn', 'dock-fn', 900),
				enter(2400, 'cross'),
				line(at(1), 6),
				type(at(1) + 600, 'out-iva', 400),
				line(at(1) + 1500, 7),
				type(at(1) + 2100, 'out-total', 500),
				pulse(at(1) + 3000, 'right'),
			],
		}),
		step({
			id: 'types',
			chapter: 'types',
			title: l('El tipo no viaja', 'The type does not travel'),
			captions: [
				say('`Producto` se importa con `import type`, porque un tipo no existe en ejecución.', '`Product` uses `import type`, because a type does not exist at run time.'),
				say('Node no puede adivinar qué borrar: olvidar `type` es un error al revisar.', 'Node cannot guess what to erase: forgetting `type` is a checking error.'),
			],
			cues: (at) => [
				exit(0, 'cross', 'out-iva', 'out-total'),
				line(300, 2),
				move(600, 'x-type', 'stop', 800),
				enter(1400, 'node'),
				pulse(2400, 'node'),
				enter(3000, 'erased'),
				pulse(at(1) + 200, 'x-type'),
				line(at(1) + 900, 4),
				pulse(at(1) + 2000, 'node'),
				pulse(at(1) + 3200, 'erased'),
			],
		}),
		step({
			id: 'path',
			chapter: 'paths',
			title: l('La ruta completa', 'The whole path'),
			captions: [
				say('La ruta incluye la extensión `.ts`: Node ejecuta esos archivos tal cual.', 'The path includes the `.ts` extension: Node runs those files as they are.'),
				say('Si la omites, el compilador avisa con el error TS2835.', 'If you leave it out, the compiler warns with error TS2835.'),
				say('Un `index.ts` puede reexportar todo; los tipos, con `export type`.', 'An `index.ts` can re-export everything; types use `export type`.'),
			],
			cues: (at) => [
				exit(0, 'x-type', 'node', 'erased'),
				line(300, 1),
				enter(700, 'ext'),
				pulse(1600, 'right'),
				flow(2400, 'bridge'),
				type(at(1) + 100, 'err-ext', 800),
				type(at(1) + 900, 'err-ext2', 500),
				pulse(at(1) + 2200, 'ext'),
				exit(at(2), 'ext', 'err-ext', 'err-ext2', 'x-iva', 'x-fn'),
				program(at(2) + 100, 2, 3),
				line(at(2) + 500, 1),
				enter(at(2) + 600, 'hub'),
				line(at(2) + 1700, 2),
				flow(at(2) + 2400, 'bridge'),
			],
		}),
		step({
			id: 'dts',
			chapter: 'dts',
			title: l('Una etiqueta de tipos', 'A label of types'),
			captions: [
				say('`etiquetas.js` no tiene tipos: un `.d.ts` al lado describe su forma.', '`tags.js` has no types: a `.d.ts` next to it describes its shape.'),
				say('Contiene solo tipos, y `declare` dice que el código existe en otra parte.', 'It holds only types, and `declare` says the code exists somewhere else.'),
				say('La ruta termina en `.js`, el archivo real, y la función ya tiene tipos.', 'The path ends in `.js`, the real file, and the function now has types.'),
			],
			cues: (at) => [
				exit(0, 'hub', 'left-v0'),
				enter(200, 'left-v1'),
				program(100, 3, 4),
				enter(700, 'x-dts'),
				move(900, 'x-dts', 'dock-dts', 900),
				line(1700, 1),
				enter(2400, 'label'),
				pulse(at(1) + 200, 'x-dts'),
				pulse(at(1) + 1500, 'label'),
				enter(at(1) + 2400, 'trust'),
				exit(at(2), 'label', 'trust'),
				program(at(2) + 100, 4, 5),
				line(at(2) + 500, 1),
				enter(at(2) + 600, 'x-tag'),
				move(at(2) + 900, 'x-tag', 'dock', 900),
				line(at(2) + 1900, 3),
				type(at(2) + 2400, 'out-tag', 500),
			],
		}),
		step({
			id: 'third',
			chapter: 'third',
			title: l('Sin tipos en ningún lado', 'No types anywhere'),
			captions: [
				say('Muchos paquetes traen sus tipos o los ofrece `@types`, como `@types/node`.', 'Many packages ship their types or `@types` offers them, like `@types/node`.'),
				say('Si no hay tipos, decláralo tú con `declare module` en un `.d.ts`.', 'If there are none, declare it yourself with `declare module` in a `.d.ts`.'),
			],
			cues: (at) => [
				exit(0, 'x-tag', 'x-dts', 'out-tag', 'left-v1'),
				enter(200, 'left-v2'),
				program(100, 5, 6),
				enter(900, 'third'),
				pulse(2000, 'left'),
				flow(2800, 'bridge'),
				line(800, 1),
				line(at(1), 1),
				line(at(1) + 1100, 2),
				pulse(at(1) + 2200, 'third'),
				pulse(at(1) + 3200, 'right'),
			],
		}),
		step({
			id: 'global',
			chapter: 'global',
			title: l('El objeto global', 'The global object'),
			captions: [
				say('`declare global` agrega propiedades al objeto global, como la configuración.', '`declare global` adds properties to the global object, such as settings.'),
				say('Con `export {}` el archivo es un módulo, requisito para usarlo.', 'With `export {}` the file is a module, a requirement to use it.'),
			],
			cues: (at) => [
				exit(0, 'third', 'left', 'left-v2', 'bridge'),
				program(100, 6, 7),
				move(300, 'fx', 'dock', 700),
				line(700, 1),
				enter(1100, 'global'),
				line(1900, 5),
				pulse(2300, 'right'),
				line(3000, 7),
				type(3500, 'out-app', 500),
				line(at(1), 9),
				pulse(at(1) + 1000, 'right'),
				pulse(at(1) + 2400, 'global'),
			],
		}),
		step({
			id: 'close',
			chapter: 'global',
			title: l('Lo que cruza', 'What crosses'),
			captions: [
				say('Los valores cruzan hasta la ejecución; los tipos ayudan solo al revisar.', 'Values cross into run time; types help only while checking.'),
				say('Y un `.d.ts` falso no falla al compilar: el error aparece al ejecutar.', 'And a false `.d.ts` does not fail to compile: the error shows at run time.'),
			],
			cues: (at) => [
				wide(0),
				shot(1500, 'shot-all', 1400),
				exit(0, 'global', 'out-app', 'hl', 'fx'),
				enter(400, 'left', 'left-v1', 'bridge'),
				enter(900, 'cross'),
				flow(2000, 'bridge'),
				pulse(3200, 'right'),
				exit(at(1), 'cross'),
				enter(at(1) + 200, 'trust'),
				pulse(at(1) + 1600, 'left'),
				flow(at(1) + 2600, 'bridge'),
			],
		}),
	],
};
