import { enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { ChipItem, Film, SceneItem, Text } from '../types';

// Story: a type is computed. A machine takes the keys of a source type one by one, applies
// a rule to each and writes the new type. Later rules decide (conditional), capture a part
// (infer) or build names (template literals).

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const key = (id: string, text: Text, y: number, tone: ChipItem['tone'] = 'flow'): ChipItem => ({ kind: 'chip', id, x: 480, y, lines: [text], tone, mono: true, travels: true });
const res = (id: string, text: Text, y: number, tone: ChipItem['tone'] = 'violet'): ChipItem => ({ kind: 'chip', id, x: 798, y, lines: [text], tone, mono: true });
const note = (id: string, es: string, en: string, tone: ChipItem['tone'] = 'violet', y = 440): ChipItem => ({ kind: 'chip', id, x: 646, y, lines: [l(es, en)], tone });
const head = (id: string, es: string, en: string, x: number, tone: 'steel' | 'violet'): SceneItem => ({ kind: 'text', id, x, y: 176, text: l(es, en), tone });

/** One item goes through the machine and its result appears. */
const map = (at: number, id: string, result: string): Cues[] => [
	enter(at, id),
	move(at + 250, id, 'mouth', 550),
	pulse(at + 800, 'engine'),
	exit(at + 1000, id),
	enter(at + 1100, result),
];

export const film: Film = {
	slug: 'tipos-avanzados-typescript',
	course: 'typescript',
	lesson: 'tipos-avanzados',
	title: l('La máquina de tipos', 'The type machine'),
	description: l(
		'Un corto donde una máquina calcula tipos a partir de tipos: mapeados, condicionales, `infer`, plantillas literales y sus límites.',
		'A short film where a machine computes types from types: mapped, conditional, `infer`, template literals and their limits.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('banderas.ts', 'flags.ts'),
			source: l(
				`type Banderas<T> = {
  [K in keyof T]: boolean;
};`,
				`type Flags<T> = {
  [K in keyof T]: boolean;
};`,
			),
		},
		{
			file: l('texto.ts', 'kind.ts'),
			source: l(
				`type SinNulos<T> = T extends null | undefined ? never : T;

type Limpio = SinNulos<string | null | number>;`,
				`type NoNulls<T> = T extends null | undefined ? never : T;

type Clean = NoNulls<string | null | number>;`,
			),
		},
		{
			file: 'infer.ts',
			source: l(
				`type Elemento<T> = T extends (infer E)[] ? E : T;`,
				`type Element<T> = T extends (infer E)[] ? E : T;`,
			),
		},
		{
			file: l('posicion.ts', 'position.ts'),
			source: l(
				`type Lado = "arriba" | "abajo";
type Alineacion = "izq" | "der";

type Posicion = \`\${Lado}-\${Alineacion}\`;`,
				`type Side = "top" | "bottom";
type Align = "left" | "right";

type Position = \`\${Side}-\${Align}\`;`,
			),
		},
		{
			file: l('manejadores.ts', 'handlers.ts'),
			source: l(
				`const manejadores: Manejadores<Formulario> = {
  alNombre: (v) => console.log("nombre:", v.toUpperCase()),
  alEdad: (v) => console.log("edad:", v + 1),
};

manejadores.alNombre("ana");
manejadores.alEdad(30);`,
				`const handlers: Handlers<Form> = {
  onName: (v) => console.log("name:", v.toUpperCase()),
  onAge: (v) => console.log("age:", v + 1),
};

handlers.onName("ana");
handlers.onAge(30);`,
			),
		},
		{
			file: l('textos.ts', 'texts.ts'),
			source: l(
				`type SoloTextos<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};`,
				`type OnlyTexts<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};`,
			),
		},
		{
			file: 'json.ts',
			source: l(
				`type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [clave: string]: Json };`,
				`type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };`,
			),
		},
	],
	console: [{ id: 'out-flags', row: 0, text: l('{ tema: true, volumen: false }', '{ theme: true, volume: false }') }, { id: 'out-h1', row: 0, text: l('nombre: ANA', 'name: ANA') }, { id: 'out-h2', row: 1, text: l('edad: 31', 'age: 31') }],
	scene: [
		{ kind: 'track', id: 'in', points: [[514, 300], [588, 300]], arrow: true },
		{ kind: 'track', id: 'out', points: [[706, 300], [762, 300]], tone: 'violet', arrow: true },
		head('h-in', 'entra', 'in', 480, 'steel'),
		head('h-out', 'sale', 'out', 798, 'violet'),
		{ kind: 'box', id: 'engine', x: 646, y: 304, w: 62, d: 34, h: 40, tone: 'violet', values: ['boolean', 'U ? A : B', 'infer E', '`${ }-${ }`', 'as `al…`', 'as never', 'Json'].map((v, i) => (i === 4 ? l('as `al…`', 'as `on…`') : v)) },

		key('k-tema', l('tema', 'theme'), 262),
		key('k-vol', l('volumen', 'volume'), 348),
		res('r-tema', l('tema: boolean', 'theme: boolean'), 262),
		res('r-vol', l('volumen: boolean', 'volume: boolean'), 348),
		note('loop', 'una propiedad por cada clave', 'one property per key'),

		key('c-str', 'string', 240),
		key('c-null', 'null', 300, 'magenta'),
		key('c-num', 'number', 360),
		res('r-str', 'string', 240),
		res('r-never', 'never', 300, 'ghost'),
		res('r-num', 'number', 360),
		note('dist', 'un miembro por vez', 'one member at a time'),
		note('gone', 'never desaparece de la unión', 'never vanishes from the union', 'magenta'),

		key('i-arr', 'string[]', 300),
		res('r-elem', 'E = string', 300),
		note('capture', 'infer nombra una parte del tipo', 'infer names a part of the type'),

		key('p-top', l('arriba', 'top'), 262),
		key('p-bot', l('abajo', 'bottom'), 348),
		res('r-p1', l('arriba-izq', 'top-left'), 226),
		res('r-p2', l('arriba-der', 'top-right'), 274),
		res('r-p3', l('abajo-izq', 'bottom-left'), 322),
		res('r-p4', l('abajo-der', 'bottom-right'), 370),
		note('four', '2 × 2 = 4 combinaciones', '2 × 2 = 4 combinations'),

		key('f-name', l('nombre', 'name'), 262),
		key('f-age', l('edad', 'age'), 348),
		res('r-on1', l('alNombre', 'onName'), 262),
		res('r-on2', l('alEdad', 'onAge'), 348),
		note('rename', 'as renombra las claves', 'as renames the keys'),

		key('a-id', 'id', 240),
		key('a-title', l('titulo', 'title'), 300),
		key('a-author', l('autor', 'author'), 360),
		res('r-id', l('id: never', 'id: never'), 240, 'ghost'),
		res('r-title', l('titulo: string', 'title: string'), 300),
		res('r-author', l('autor: string', 'author: string'), 360),
		note('dropped', 'clave never: se elimina', 'key never: it is removed', 'magenta'),

		key('j-str', '"app"', 262),
		key('j-arr', '[80, 443]', 348),
		res('r-j1', 'Json', 262),
		res('r-j2', 'Json[]', 348),
		note('self', 'un tipo puede usarse a sí mismo', 'a type can use itself'),
		note('limit', 'si exige un comentario, simplifica', 'if it needs a comment, simplify', 'magenta', 490),
	],
	anchors: [{ id: 'mouth', x: 556, y: 300 }],
	shots: [
		{ id: 'shot-all', x: 646, y: 320, zoom: 1.34 },
		{ id: 'shot-near', x: 646, y: 310, zoom: 1.38 },
	],
	start: 'engine',
	answers: [
		{ question: '¿Qué es un tipo mapeado?', es: 'recorre las claves', en: 'walks the keys' },
		{ question: '¿Qué hace un condicional con una unión?', es: 'se aplica a cada miembro', en: 'applies to each member' },
		{ question: '¿Para qué sirve infer?', es: 'nombra una parte del tipo', en: 'names a part of the type' },
		{ question: '¿Qué hacen las plantillas literales?', es: 'combinan literales', en: 'combine literals' },
		{ question: '¿Cómo se elimina una clave?', es: 'renombrarla a `never` la elimina', en: 'renaming it to `never` removes it' },
		{ question: '¿Cuándo es demasiado?', es: 'una forma más simple', en: 'a simpler way' },
	],
	chapters: [
		{ id: 'mapped', label: l('Mapeados', 'Mapped') },
		{ id: 'conditional', label: l('Condicionales', 'Conditional') },
		{ id: 'infer', label: l('infer', 'infer') },
		{ id: 'template', label: l('Plantillas', 'Templates') },
		{ id: 'combine', label: l('Combinar', 'Combine') },
		{ id: 'limits', label: l('Límites', 'Limits') },
	],
	steps: [
		step({
			id: 'mapped',
			chapter: 'mapped',
			title: l('Un bucle de tipos', 'A loop over types'),
			captions: [
				say('Un tipo mapeado recorre las claves de otro tipo, como un bucle.', 'A mapped type walks the keys of another type, like a loop.'),
				say('Cada clave entra en la máquina y sale con el tipo nuevo: `boolean`.', 'Each key enters the machine and leaves with the new type: `boolean`.'),
				say('Así está hecho `Partial`: recorre claves y las vuelve opcionales.', 'That is how `Partial` is built: it walks keys and makes them optional.'),
			],
			cues: (at) => [
				shot(0, 'shot-all', 1400),
				enter(100, 'hl', 'fx', 'engine', 'engine-v0', 'h-in', 'h-out', 'in', 'out'),
				line(900, 1),
				pulse(1500, 'engine'),
				line(2400, 2),
				enter(3000, 'k-tema', 'k-vol'),
				enter(3500, 'loop'),
				move(at(1), 'fx', 'mouth', 500),
				map(at(1), 'k-tema', 'r-tema'),
				map(at(1) + 1900, 'k-vol', 'r-vol'),
				line(at(1) + 3600, 1),
				type(at(1) + 3900, 'out-flags', 700),
				pulse(at(2) + 200, 'r-tema', 'r-vol'),
				pulse(at(2) + 1800, 'engine'),
			],
		}),
		step({
			id: 'conditional',
			chapter: 'conditional',
			title: l('Un sí o un no', 'A yes or a no'),
			captions: [
				say('Un condicional pregunta `T extends U` y elige una de dos ramas.', 'A conditional asks `T extends U` and picks one of two branches.'),
				say('Con una unión se aplica a cada miembro, y luego se unen los resultados.', 'With a union it applies to each member, and then the results are joined.'),
				say('`null` se convierte en `never`, que desaparece: queda `string | number`.', '`null` becomes `never`, which vanishes: `string | number` remains.'),
			],
			cues: (at) => [
				exit(0, 'r-tema', 'r-vol', 'loop', 'out-flags'),
				program(100, 1, 2),
				swap(400, 'engine-v0', 'engine-v1'),
				line(900, 1),
				enter(1400, 'c-str', 'c-null', 'c-num'),
				line(2600, 3),
				enter(at(1), 'dist'),
				map(at(1), 'c-str', 'r-str'),
				map(at(1) + 1500, 'c-null', 'r-never'),
				map(at(1) + 3000, 'c-num', 'r-num'),
				exit(at(2), 'dist'),
				enter(at(2) + 200, 'gone'),
				exit(at(2) + 1400, 'r-never'),
				pulse(at(2) + 2000, 'r-str', 'r-num'),
			],
		}),
		step({
			id: 'infer',
			chapter: 'infer',
			title: l('Capturar una parte', 'Capturing a part'),
			captions: [
				say('`infer` nombra una parte del tipo que se está comparando: aquí `E`.', '`infer` names a part of the type being compared: here `E`.'),
				say('De `string[]` captura `string`: es el tipo de los elementos.', 'From `string[]` it captures `string`: the type of the elements.'),
			],
			cues: (at) => [
				exit(0, 'r-str', 'r-num', 'gone'),
				program(100, 2, 3),
				swap(400, 'engine-v1', 'engine-v2'),
				line(900, 1),
				enter(1300, 'capture'),
				enter(2200, 'i-arr'),
				pulse(3200, 'i-arr'),
				map(at(1), 'i-arr', 'r-elem'),
				pulse(at(1) + 2000, 'r-elem'),
				pulse(at(1) + 3300, 'engine'),
			],
		}),
		step({
			id: 'template',
			chapter: 'template',
			title: l('Textos como tipos', 'Texts as types'),
			captions: [
				say('Las plantillas literales combinan literales como las plantillas de texto.', 'Template literal types combine literals like template strings do.'),
				say('Dos lados por dos alineaciones dan cuatro posiciones posibles.', 'Two sides times two alignments give four possible positions.'),
			],
			cues: (at) => [
				exit(0, 'r-elem', 'capture'),
				program(100, 3, 4),
				swap(400, 'engine-v2', 'engine-v3'),
				line(900, 1),
				enter(1200, 'p-top', 'p-bot'),
				line(2500, 4),
				move(at(1), 'p-top', 'mouth', 600),
				enter(at(1) + 700, 'r-p1'),
				enter(at(1) + 1200, 'r-p2'),
				exit(at(1) + 1500, 'p-top'),
				move(at(1) + 1700, 'p-bot', 'mouth', 600),
				enter(at(1) + 2400, 'r-p3'),
				enter(at(1) + 2900, 'r-p4'),
				exit(at(1) + 3200, 'p-bot'),
				enter(at(1) + 3300, 'four'),
			],
		}),
		step({
			id: 'rename',
			chapter: 'combine',
			title: l('Renombrar claves', 'Renaming keys'),
			captions: [
				say('Dentro de un tipo mapeado, `as` calcula el nombre nuevo de cada clave.', 'Inside a mapped type, `as` computes the new name of each key.'),
				say('`Capitalize` agrega mayúscula: de `nombre` sale `alNombre`.', '`Capitalize` adds the capital: `name` becomes `onName`.'),
			],
			cues: (at) => [
				exit(0, 'r-p1', 'r-p2', 'r-p3', 'r-p4', 'four'),
				program(100, 4, 5),
				swap(400, 'engine-v3', 'engine-v4'),
				line(900, 1),
				enter(1400, 'f-name', 'f-age'),
				enter(2200, 'rename'),
				map(at(1), 'f-name', 'r-on1'),
				map(at(1) + 1800, 'f-age', 'r-on2'),
				line(at(1) + 3500, 6),
				type(at(1) + 3700, 'out-h1', 400),
				line(at(1) + 4200, 7),
				type(at(1) + 4400, 'out-h2', 400),
			],
		}),
		step({
			id: 'filter',
			chapter: 'combine',
			title: l('Filtrar claves', 'Filtering keys'),
			captions: [
				say('Une las piezas: recorre claves y decide con un condicional.', 'Put the pieces together: walk the keys and decide with a conditional.'),
				say('Si el valor no es texto, renombrarla a `never` la elimina: se va `id`.', 'If the value is not text, renaming it to `never` removes it: `id` goes.'),
			],
			cues: (at) => [
				exit(0, 'r-on1', 'r-on2', 'rename', 'out-h1', 'out-h2'),
				program(100, 5, 6),
				swap(400, 'engine-v4', 'engine-v5'),
				line(900, 2),
				enter(1400, 'a-id', 'a-title', 'a-author'),
				pulse(2500, 'engine'),
				map(at(1), 'a-id', 'r-id'),
				enter(at(1) + 1100, 'dropped'),
				exit(at(1) + 2000, 'r-id'),
				map(at(1) + 1600, 'a-title', 'r-title'),
				map(at(1) + 3000, 'a-author', 'r-author'),
			],
		}),
		step({
			id: 'recursion',
			chapter: 'limits',
			title: l('Tipos que se repiten', 'Types that repeat'),
			captions: [
				say('Un tipo puede referirse a sí mismo para describir datos anidados.', 'A type can refer to itself to describe nested data.'),
				say('`Json` admite textos, números y listas de `Json`, tan hondo como haga falta.', '`Json` accepts texts, numbers and lists of `Json`, as deep as needed.'),
			],
			cues: (at) => [
				exit(0, 'r-title', 'r-author', 'dropped'),
				program(100, 6, 7),
				swap(400, 'engine-v5', 'engine-v6'),
				line(900, 1),
				enter(1300, 'self', 'j-str', 'j-arr'),
				line(2300, 6),
				map(at(1), 'j-str', 'r-j1'),
				map(at(1) + 1500, 'j-arr', 'r-j2'),
				pulse(at(1) + 3000, 'engine'),
				pulse(at(1) + 3800, 'r-j2'),
			],
		}),
		step({
			id: 'close',
			chapter: 'limits',
			title: l('Sin exagerar', 'Do not overdo it'),
			captions: [
				say('Los tipos complejos dan mensajes difíciles y compilaciones lentas.', 'Complex types give hard messages and slow builds.'),
				say('Si cuesta entenderlo, probablemente haya una forma más simple.', 'If it is hard to understand, there is probably a simpler way.'),
				say('Y todo se calcula al revisar: al ejecutar no queda nada de esto.', 'And it is all computed while checking: nothing of this remains at run time.'),
			],
			cues: (at) => [
				wide(0),
				shot(1500, 'shot-all', 1400),
				exit(0, 'r-j1', 'r-j2', 'self', 'hl', 'fx'),
				enter(600, 'limit'),
				pulse(2000, 'engine'),
				pulse(3200, 'limit'),
				pulse(at(1) + 800, 'engine'),
				pulse(at(2) + 200, 'engine'),
				pulse(at(2) + 1400, 'engine'),
				pulse(at(2) + 2600, 'limit'),
			],
		}),
	],
};
