import { enter, exit, l, move, pulse, run, say, shot, step, swap, type, type Cues } from '../kit.ts';
import type { BoxItem, ChipItem, Film, Text, Tone } from '../types';

// Story: a class is a mold and each object is a case with compartments. A visitor tries
// to reach each compartment: public ones open, private ones are closed only by the
// checker, and `#` ones stay closed even while the program runs.

const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

const field = (id: string, x: number, y: number, name: Text, values: Text[], tone: Tone = 'steel'): BoxItem => ({ kind: 'box', id, x, y, w: 50, d: 26, h: 22, tone, name, values });
const chip = (id: string, x: number, y: number, es: string, en: string, tone: ChipItem['tone'] = 'violet', mono = false): ChipItem => ({ kind: 'chip', id, x, y, lines: [l(es, en)], tone, mono });
const lock = ['M5 11h14v10H5z', 'M8 11V7a4 4 0 0 1 8 0v4'];

export const film: Film = {
	slug: 'clases-y-modificadores-typescript',
	course: 'typescript',
	lesson: 'clases-y-modificadores',
	title: l('Qué se puede tocar de un objeto', 'What you may touch in an object'),
	description: l(
		'Un corto donde un visitante intenta llegar a cada campo: `public`, `readonly`, `private`, `#`, y los contratos `implements` y `abstract`.',
		'A short film where a visitor tries to reach each field: `public`, `readonly`, `private`, `#`, plus the `implements` and `abstract` contracts.',
	),
	language: 'typescript',
	programs: [
		{
			file: l('producto.ts', 'product.ts'),
			source: l(
				`class Producto {
  readonly codigo: string;
  nombre: string;
  stock = 0;

  constructor(codigo: string, nombre: string) {
    this.codigo = codigo;
    this.nombre = nombre;
  }`,
				`class Product {
  readonly code: string;
  name: string;
  stock = 0;

  constructor(code: string, name: string) {
    this.code = code;
    this.name = name;
  }`,
			),
		},
		{
			file: l('cuenta.ts', 'account.ts'),
			source: l(
				`const cuenta = new Cuenta();
cuenta.depositar(100);
console.log(cuenta.disponible);

// @ts-expect-error: saldo es privado
console.log(cuenta.saldo);`,
				`const account = new Account();
account.deposit(100);
console.log(account.available);

// @ts-expect-error: balance is private
console.log(account.balance);`,
			),
		},
		{
			file: l('caja.ts', 'safe.ts'),
			source: l(
				`class Caja {
  #clave = "1234";

  validar(intento: string): boolean {
    return intento === this.#clave;
  }
}

console.log(new Caja().validar("1234"));
console.log(Object.keys(new Caja()).length);`,
				`class Safe {
  #code = "1234";

  validate(attempt: string): boolean {
    return attempt === this.#code;
  }
}

console.log(new Safe().validate("1234"));
console.log(Object.keys(new Safe()).length);`,
			),
		},
		{
			file: l('avisos.ts', 'notices.ts'),
			source: l(
				`interface Notificador {
  enviar(mensaje: string): string;
}

class Correo implements Notificador {
  enviar(mensaje: string): string {
    return \`correo: \${mensaje}\`;
  }
}`,
				`interface Notifier {
  send(message: string): string;
}

class Mail implements Notifier {
  send(message: string): string {
    return \`mail: \${message}\`;
  }
}`,
			),
		},
		{
			file: l('figura.ts', 'shape.ts'),
			source: l(
				`abstract class Figura {
  abstract area(): number;

  resumen(): string {
    return \`área: \${this.area().toFixed(1)}\`;
  }
}`,
				`abstract class Shape {
  abstract area(): number;

  summary(): string {
    return \`area: \${this.area().toFixed(1)}\`;
  }
}`,
			),
		},
		{
			file: l('punto.ts', 'point.ts'),
			source: l(
				`function distancia(p: Punto): number {
  return Math.hypot(p.x, p.y);
}

console.log(distancia(new Punto(3, 4)));
console.log(distancia({ x: 6, y: 8 }));`,
				`function distance(p: Point): number {
  return Math.hypot(p.x, p.y);
}

console.log(distance(new Point(3, 4)));
console.log(distance({ x: 6, y: 8 }));`,
			),
		},
	],
	console: [
		{ id: 'out-y', row: 0, text: 'Y1 Yerba (5)' },
		{ id: 'out-100', row: 0, text: '100' },
		{ id: 'out-100b', row: 1, text: '100' },
		{ id: 'out-true', row: 0, text: 'true' },
		{ id: 'out-0', row: 1, text: '0' },
		{ id: 'out-mail', row: 0, text: l('correo: Pedido confirmado', 'mail: Order confirmed') },
		{ id: 'out-sms', row: 1, text: l('sms: Pedido con', 'sms: Order conf') },
		{ id: 'out-area', row: 0, text: l('área: 9.0', 'area: 9.0') },
		{ id: 'out-5', row: 0, text: '5' },
		{ id: 'out-10', row: 1, text: '10' },
	],
	scene: [
		{ kind: 'shape', id: 'case', x: 660, y: 280, d: 'M-200 -90 H200 V100 H-200 Z', tone: 'steel', width: 2, dashed: true },
		{ kind: 'text', id: 't-obj', x: 660, y: 156, text: l('un objeto', 'one object'), tone: 'steel' },

		field('code', 540, 272, l('codigo', 'code'), ['"Y1"']),
		field('pname', 660, 272, l('nombre', 'name'), ['"Yerba"']),
		field('stock', 780, 272, 'stock', ['0', '5']),
		{ kind: 'icon', id: 'ro', x: 540, y: 350, paths: lock, tone: 'violet', r: 16 },
		chip('ctor', 660, 430, 'el constructor asigna cada campo', 'the constructor assigns each field', 'violet'),

		field('balance', 600, 272, l('saldo', 'balance'), ['0', '100'], 'violet'),
		field('avail', 764, 272, l('disponible', 'available'), ['100'], 'flow'),
		chip('priv', 600, 188, 'private', 'private', 'violet', true),
		{ kind: 'chip', id: 'visitor', x: 460, y: 430, lines: [l('.saldo', '.balance')], tone: 'flow', mono: true, travels: true },
		{ kind: 'chip', id: 'visitor-en', x: 460, y: 430, lines: ['.balance'], tone: 'flow', mono: true, travels: true },
		chip('blocked', 640, 436, 'tsc: es privado', 'tsc: it is private', 'magenta'),
		chip('runs', 640, 436, 'al ejecutar, private se borró', 'at run time, private is erased', 'magenta'),

		field('hash', 660, 272, l('#clave', '#code'), ['"1234"'], 'violet'),
		{ kind: 'gate', id: 'wall', x: 572, y: 330, height: 100, tone: 'violet' },
		{ kind: 'chip', id: 'knock', x: 460, y: 280, lines: [l('desde fuera', 'from outside')], tone: 'flow', travels: true },
		chip('real', 660, 188, 'privado también al ejecutar', 'private at run time too', 'violet'),

		field('mail', 560, 272, l('Correo', 'Mail'), [l('enviar', 'send')], 'flow'),
		field('sms', 760, 272, 'Sms', [l('enviar', 'send')], 'flow'),
		chip('contract', 660, 420, 'implements: solo verifica que exista enviar', 'implements: only checks that send exists', 'violet'),

		field('shape', 560, 272, l('Figura', 'Shape'), ['area ?'], 'ghost'),
		field('square', 760, 272, l('Cuadrado', 'Square'), [l('lado 3', 'side 3')], 'flow'),
		chip('noinst', 560, 340, 'no se instancia', 'cannot be instantiated', 'magenta'),
		chip('over', 760, 340, 'override area()', 'override area()', 'violet', true),
		chip('static', 660, 430, 'static creados = 1', 'static created = 1', 'violet', true),

		field('point', 560, 272, l('Punto', 'Point'), ['3, 4'], 'flow'),
		field('plain', 760, 272, l('literal', 'literal'), ['6, 8'], 'steel'),
		chip('same', 660, 420, 'misma forma: ambos sirven', 'same shape: both fit', 'violet'),
		chip('noinstance', 760, 340, 'instanceof: false', 'instanceof: false', 'magenta', true),
	],
	anchors: [
		{ id: 'at-saldo', x: 600, y: 370 },
		{ id: 'inside', x: 600, y: 330 },
		{ id: 'at-wall', x: 512, y: 280 },
	],
	shots: [
		{ id: 'shot-all', x: 646, y: 300, zoom: 1.34 },
		{ id: 'shot-case', x: 660, y: 292, zoom: 1.45 },
	],
	start: 'code',
	answers: [
		{ question: '¿Cómo quedan asignados los campos?', es: 'el constructor asigna cada campo', en: 'the constructor assigns each field' },
		{ question: '¿Qué hace readonly?', es: '`readonly` solo se asigna al crear', en: '`readonly` is only assigned at creation' },
		{ question: '¿private protege al ejecutar?', es: 'al ejecutar, `private` se borra', en: 'at run time, `private` is erased' },
		{ question: '¿Y los campos #?', es: 'inaccesible también en ejecución', en: 'inaccessible at run time too' },
		{ question: '¿Qué hace implements?', es: 'no hereda nada: solo verifica', en: 'inherits nothing: it only checks' },
		{ question: '¿Qué es una clase abstract?', es: 'no se instancia', en: 'cannot be instantiated' },
	],
	chapters: [
		{ id: 'fields', label: l('Campos', 'Fields') },
		{ id: 'private', label: l('private', 'private') },
		{ id: 'hash', label: l('#', '#') },
		{ id: 'implements', label: l('implements', 'implements') },
		{ id: 'abstract', label: l('abstract', 'abstract') },
		{ id: 'type', label: l('Como tipo', 'As a type') },
	],
	steps: [
		step({
			id: 'fields',
			chapter: 'fields',
			title: l('Un molde con campos', 'A mold with fields'),
			captions: [
				say('La clase declara sus campos con tipo, y el constructor asigna cada campo.', 'The class declares typed fields, and the constructor assigns each field.'),
				say('Con `strict`, un campo sin valor ni asignación es un error de compilación.', 'With `strict`, a field with no value and no assignment is a compile error.'),
			],
			cues: (at) => [
				shot(0, 'shot-case', 1400),
				enter(100, 'case', 't-obj', 'hl', 'fx'),
				run(800, 2, 'code'),
				enter(900, 'code'),
				run(1700, 3, 'pname'),
				enter(1800, 'pname'),
				run(2600, 4, 'stock'),
				enter(2700, 'stock', 'stock-v0'),
				run(3600, 7, 'code'),
				enter(4100, 'code-v0'),
				run(4500, 8, 'pname'),
				enter(5000, 'pname-v0'),
				enter(at(1), 'ctor'),
				run(at(1) + 400, 6, 'stock'),
				pulse(at(1) + 1800, 'code', 'pname', 'stock'),
			],
		}),
		step({
			id: 'readonly',
			chapter: 'fields',
			title: l('Solo al crear', 'Only at creation'),
			captions: [
				say('`readonly` solo se asigna al crear: en la declaración o en el constructor.', '`readonly` is only assigned at creation: in the declaration or constructor.'),
				say('Los demás campos sí cambian: `stock` sube a 5 y la descripción lo muestra.', 'The other fields do change: `stock` goes up to 5 and the description shows it.'),
			],
			cues: (at) => [
				exit(0, 'ctor'),
				run(300, 2, 'code'),
				enter(800, 'ro'),
				pulse(1800, 'ro'),
				run(2600, 7, 'code'),
				pulse(3400, 'code'),
				run(at(1), 4, 'stock'),
				swap(at(1) + 900, 'stock-v0', 'stock-v1'),
				type(at(1) + 2000, 'out-y', 700),
				pulse(at(1) + 3000, 'pname', 'stock'),
			],
		}),
		step({
			id: 'private',
			chapter: 'private',
			title: l('private, solo al revisar', 'private, only when checking'),
			captions: [
				say('`saldo` es `private`: solo el código de la clase puede tocarlo.', '`balance` is `private`: only the code of the class may touch it.'),
				say('Desde fuera se lee `disponible`; pedir `saldo` directo lo rechaza el compilador.', 'From outside you read `available`; asking for `balance` is rejected by the compiler.'),
			],
			cues: (at) => [
				exit(0, 'code', 'code-v0', 'pname', 'pname-v0', 'stock', 'stock-v1', 'ro', 'out-y'),
				program(100, 1, 2),
				run(600, 1, 'balance'),
				enter(700, 'balance', 'balance-v0', 'priv'),
				run(1900, 2, 'balance'),
				swap(2400, 'balance-v0', 'balance-v1'),
				run(3200, 3, 'avail'),
				enter(3300, 'avail', 'avail-v0'),
				type(3900, 'out-100', 400),
				run(at(1), 6, 'balance'),
				enter(at(1) + 300, 'visitor', 'visitor-en'),
				exit(at(1) + 320, 'visitor-en'),
				move(at(1) + 900, 'visitor', 'at-saldo', 900),
				enter(at(1) + 2000, 'blocked'),
				pulse(at(1) + 2600, 'priv'),
			],
		}),
		step({
			id: 'erased',
			chapter: 'private',
			title: l('En ejecución se abre', 'At run time it opens'),
			captions: [
				say('El comentario calla al compilador y, al ejecutar, `private` se borra.', 'The comment silences the compiler and, at run time, `private` is erased.'),
				say('La lectura funciona igual: se imprime 100. Era solo una revisión.', 'The read works anyway: 100 is printed. It was only a check.'),
			],
			cues: (at) => [
				exit(0, 'blocked'),
				run(300, 5, 'balance'),
				exit(900, 'priv'),
				enter(1300, 'runs'),
				pulse(2200, 'balance'),
				run(at(1), 6, 'balance'),
				move(at(1) + 300, 'visitor', 'inside', 900),
				pulse(at(1) + 1300, 'balance'),
				type(at(1) + 1700, 'out-100b', 500),
				pulse(at(1) + 2600, 'runs'),
			],
		}),
		step({
			id: 'hash',
			chapter: 'hash',
			title: l('Privacidad de verdad', 'Real privacy'),
			captions: [
				say('El campo `#clave` es de JavaScript: inaccesible también en ejecución.', 'The `#code` field is JavaScript: inaccessible at run time too.'),
				say('`validar` la usa desde dentro; `Object.keys` ni siquiera la ve: sale 0.', '`validate` uses it from inside; `Object.keys` does not even see it: it prints 0.'),
			],
			cues: (at) => [
				exit(0, 'balance', 'balance-v1', 'avail', 'avail-v0', 'visitor', 'runs', 'out-100', 'out-100b'),
				program(100, 2, 3),
				run(600, 2, 'hash'),
				enter(700, 'hash', 'hash-v0'),
				enter(1400, 'wall'),
				enter(2000, 'knock'),
				move(2500, 'knock', 'at-wall', 800),
				pulse(3400, 'wall'),
				enter(3900, 'real'),
				run(at(1), 9, 'hash'),
				pulse(at(1) + 700, 'hash'),
				type(at(1) + 1100, 'out-true', 400),
				run(at(1) + 2000, 10, 'hash'),
				type(at(1) + 2700, 'out-0', 400),
				pulse(at(1) + 3300, 'wall'),
			],
		}),
		step({
			id: 'implements',
			chapter: 'implements',
			title: l('Cumplir un contrato', 'Meeting a contract'),
			captions: [
				say('`implements` no hereda nada: solo verifica que la clase tenga lo pedido.', '`implements` inherits nothing: it only checks that the class has what is asked.'),
				say('Una lista de `Notificador` llama `enviar` en cada uno, sin mirar su clase.', 'A list of `Notifier` calls `send` on each one, whatever its class.'),
			],
			cues: (at) => [
				exit(0, 'hash', 'hash-v0', 'wall', 'knock', 'real', 'out-true', 'out-0', 't-obj', 'case'),
				program(100, 3, 4),
				run(900, 1, 'contract'),
				enter(800, 'contract'),
				run(1800, 5, 'mail'),
				enter(1900, 'mail', 'mail-v0'),
				enter(2700, 'sms', 'sms-v0'),
				run(at(1), 6, 'mail'),
				pulse(at(1) + 600, 'mail'),
				type(at(1) + 900, 'out-mail', 600),
				run(at(1) + 2000, 6, 'sms'),
				pulse(at(1) + 2600, 'sms'),
				type(at(1) + 2900, 'out-sms', 500),
			],
		}),
		step({
			id: 'abstract',
			chapter: 'abstract',
			title: l('Lo que falta completar', 'What must be filled in'),
			captions: [
				say('Una clase `abstract` no se instancia: comparte código y deja huecos.', 'An `abstract` class cannot be instantiated: it shares code and leaves gaps.'),
				say('La subclase completa `area` con `override`, y `static` pertenece a la clase.', 'The subclass fills `area` with `override`, and `static` belongs to the class.'),
			],
			cues: (at) => [
				exit(0, 'mail', 'mail-v0', 'sms', 'sms-v0', 'contract', 'out-mail', 'out-sms'),
				program(100, 4, 5),
				run(600, 1, 'shape'),
				enter(700, 'shape', 'shape-v0'),
				run(1600, 2, 'shape'),
				enter(2200, 'noinst'),
				pulse(3200, 'shape'),
				enter(at(1), 'square', 'square-v0'),
				run(at(1) + 300, 4, 'square'),
				enter(at(1) + 900, 'over'),
				type(at(1) + 1700, 'out-area', 500),
				enter(at(1) + 2600, 'static'),
			],
		}),
		step({
			id: 'as-type',
			chapter: 'type',
			title: l('Una clase es un tipo', 'A class is a type'),
			captions: [
				say('El nombre de la clase sirve como tipo, y la comparación es por forma.', 'The class name works as a type, and the comparison is by shape.'),
				say('Un literal con `x` e `y` también entra, aunque no sea un `Punto` real.', 'A literal with `x` and `y` fits too, even though it is not a real `Point`.'),
			],
			cues: (at) => [
				exit(0, 'shape', 'shape-v0', 'noinst', 'square', 'square-v0', 'over', 'static', 'out-area'),
				program(100, 5, 6),
				enter(600, 'point', 'point-v0'),
				run(900, 5, 'point'),
				type(1800, 'out-5', 400),
				pulse(2800, 'point'),
				enter(at(1) - 600, 'plain', 'plain-v0'),
				run(at(1), 6, 'plain'),
				enter(at(1) + 600, 'same'),
				type(at(1) + 1200, 'out-10', 400),
				enter(at(1) + 2000, 'noinstance'),
				pulse(at(1) + 2800, 'point', 'plain'),
			],
		}),
	],
};
