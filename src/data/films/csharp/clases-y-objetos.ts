import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: one bank account. The class is the mold, `new` builds one object, its balance
// sits behind a private fence and only two doors, the methods, can change it.

/** Shows one of the three programs: 1 the class, 2 the calls, 3 `Retirar`. */
const program = (at: number, from: number, to: number): Cues[] => {
	const id = (n: number) => (n === 1 ? '' : `-${n}`);
	return [exit(at, `ed${id(from)}`, `file${id(from)}`), enter(at + 200, `ed${id(to)}`, `file${id(to)}`)];
};

export const film: Film = {
	slug: 'clases-y-objetos-csharp',
	course: 'csharp',
	lesson: 'clases-y-objetos',
	title: l('El saldo detrás de la puerta: clases y objetos', 'The balance behind the door: classes and objects'),
	description: l(
		'Un corto sobre una sola cuenta: el molde `class`, el objeto que crea `new`, el campo privado y las dos puertas, `Depositar` y `Retirar`, que cuidan sus reglas.',
		'A short film about one account: the `class` mold, the object `new` builds, the private field and the two doors, `Deposit` and `Withdraw`, that keep its rules.',
	),
	language: 'csharp',
	programs: [
		{
			file: l('Cuenta.cs', 'Account.cs'),
			source: l(
				`class Cuenta
{
    private decimal saldo;

    public Cuenta(string titular) => Titular = titular;

    public string Titular { get; }
    public string Alias { get; init; } = "sin alias";
    public decimal Saldo => saldo;

    public void Depositar(decimal monto)
    {
        if (monto > 0m)
        {
            saldo += monto;
        }
    }`,
				`class Account
{
    private decimal balance;

    public Account(string owner) => Owner = owner;

    public string Owner { get; }
    public string Nickname { get; init; } = "no nickname";
    public decimal Balance => balance;

    public void Deposit(decimal amount)
    {
        if (amount > 0m)
        {
            balance += amount;
        }
    }`,
			),
		},
		{
			file: 'Program.cs',
			source: l(
				`var cuenta = new Cuenta("Lucía") { Alias = "ahorros" };
cuenta.Depositar(100m);

Console.WriteLine(cuenta.Retirar(500m));
Console.WriteLine(cuenta.Retirar(30m));`,
				`var account = new Account("Lucy") { Nickname = "savings" };
account.Deposit(100m);

Console.WriteLine(account.Withdraw(500m));
Console.WriteLine(account.Withdraw(30m));`,
			),
		},
		{
			file: l('Cuenta.cs', 'Account.cs'),
			source: l(
				`    public bool Retirar(decimal monto)
    {
        if (monto <= 0m || monto > saldo)
        {
            return false;
        }
        saldo -= monto;
        return true;
    }`,
				`    public bool Withdraw(decimal amount)
    {
        if (amount <= 0m || amount > balance)
        {
            return false;
        }
        balance -= amount;
        return true;
    }`,
			),
		},
	],
	console: [
		{ id: 'out-false', row: 0, text: 'False' },
		{ id: 'out-true', row: 1, text: 'True' },
		{ id: 'out-sum', row: 2, text: l('Lucía (ahorros): 70.00', 'Lucy (savings): 70.00') },
	],
	scene: [
		{ kind: 'track', id: 'stamp', points: [[640, 196], [640, 232]], look: 'wire', arrow: true },
		{ kind: 'track', id: 'in', points: [[500, 562], [500, 458]], look: 'dashed' },
		{ kind: 'track', id: 'out', points: [[780, 458], [780, 562]], look: 'dashed' },
		{ kind: 'shape', id: 'shell', x: 0, y: 0, d: 'M432 236 H848 V500 H432 Z', tone: 'steel' },
		{ kind: 'shape', id: 'fence', x: 0, y: 0, d: 'M574 346 H706 V466 H574 Z', tone: 'violet', dashed: true },
		{ kind: 'box', id: 'mold', x: 640, y: 144, w: 56, d: 28, h: 18, tone: 'violet', top: 'class', name: l('Cuenta', 'Account'), front: l('el molde', 'the mold') },
		{ kind: 'chip', id: 'var', x: 500, y: 208, lines: [l('cuenta', 'account')], tone: 'flow', mono: true },
		{ kind: 'box', id: 'owner', x: 532, y: 302, w: 62, d: 28, name: l('Titular', 'Owner'), front: '{ get; }', values: ['?', l('Lucía', 'Lucy')] },
		{ kind: 'box', id: 'alias', x: 748, y: 302, w: 62, d: 28, name: l('Alias', 'Nickname'), front: '{ get; init; }', values: [l('sin alias', 'no nickname'), l('ahorros', 'savings')] },
		{ kind: 'box', id: 'money', x: 640, y: 410, w: 46, d: 26, h: 18, tone: 'flow', name: l('saldo', 'balance'), values: ['0', '100', '70'] },
		{ kind: 'text', id: 'private', x: 640, y: 482, text: 'private', look: 'mono', tone: 'violet' },
		{ kind: 'box', id: 'dep', x: 500, y: 418, w: 52, d: 28, tone: 'violet', top: l('Depositar', 'Deposit'), front: '> 0m' },
		{ kind: 'box', id: 'wit', x: 780, y: 418, w: 52, d: 28, tone: 'violet', top: l('Retirar', 'Withdraw'), front: l('<= saldo', '<= balance') },
		{ kind: 'orb', id: 'c100', x: 500, y: 566, r: 18, text: '100', travels: true },
		{ kind: 'orb', id: 'c500', x: 780, y: 566, r: 18, text: '500', tone: 'magenta', travels: true },
		{ kind: 'orb', id: 'c30', x: 780, y: 566, r: 18, text: '30', travels: true },
		{ kind: 'chip', id: 'no', x: 772, y: 532, lines: [l('500 > 100: rechazado', '500 > 100: rejected')], tone: 'magenta' },
		{ kind: 'chip', id: 'yes', x: 772, y: 532, lines: [l('30 <= 100: aceptado', '30 <= 100: accepted')], tone: 'violet' },
		{ kind: 'chip', id: 'ok', x: 508, y: 532, lines: [l('100 > 0: aceptado', '100 > 0: accepted')], tone: 'violet' },
		{ kind: 'chip', id: 'prop', x: 640, y: 532, lines: [l('Saldo: solo lectura', 'Balance: read only')], tone: 'flow' },
		{ kind: 'chip', id: 'recap', x: 640, y: 600, lines: [l('datos + operaciones que los cuidan', 'data + the operations that guard it')], tone: 'violet' },
	],
	anchors: [
		{ id: 'a-pocket', x: 640, y: 420 },
		{ id: 'a-door', x: 500, y: 390 },
		{ id: 'a-bounce', x: 780, y: 476 },
		{ id: 'a-leave', x: 780, y: 620 },
	],
	shots: [
		{ id: 'shot-make', x: 640, y: 302, zoom: 1.36 },
		{ id: 'shot-doors', x: 640, y: 362, zoom: 1.18 },
	],
	start: 'mold',
	answers: [
		{ question: '¿Qué diferencia hay entre clase y objeto?', es: 'es un molde', en: 'is a mold' },
		{ question: '¿Para qué sirve el constructor?', es: 'un estado válido', en: 'a valid state' },
		{ question: '¿Quién puede cambiar un campo privado?', es: 'nadie de fuera puede cambiarlo', en: 'nobody outside can change it' },
		{ question: '¿Qué hace Depositar?', es: 'pasa de 0 a 100', en: 'goes from 0 to 100' },
		{ question: '¿Qué pasa si la regla rechaza un retiro?', es: 'el saldo sigue en 100', en: 'the balance stays at 100' },
		{ question: '¿Se puede asignar Saldo desde fuera?', es: 'se puede leer pero no asignar', en: 'can be read but not assigned' },
	],
	chapters: [
		{ id: 'class', label: l('Molde', 'Mold') },
		{ id: 'ctor', label: l('Constructor', 'Constructor') },
		{ id: 'private', label: l('private', 'private') },
		{ id: 'deposit', label: l('Depositar', 'Deposit') },
		{ id: 'withdraw', label: l('Retirar', 'Withdraw') },
		{ id: 'read', label: l('Leer', 'Read') },
	],
	steps: [
		step({
			id: 'mold',
			chapter: 'class',
			title: l('El molde y el objeto', 'The mold and the object'),
			captions: [
				say('`class Cuenta` es un molde: describe los datos y las operaciones de cada cuenta.', '`class Account` is a mold: it describes the data and operations of each account.'),
				say('Con `new` se crea un objeto a partir de él, y la variable `cuenta` apunta a ese objeto.', 'With `new` an object is built from it, and the variable `account` points to that object.'),
			],
			cues: (at) => [
				shot(0, 'shot-make', 1600),
				enter(300, 'mold'),
				enter(900, 'hl'),
				line(900, 1),
				pulse(1600, 'mold'),
				line(2600, 3),
				line(3900, 11),
				pulse(3900, 'mold'),
				program(at(1), 1, 2),
				line(at(1) + 500, 1),
				enter(at(1) + 500, 'fx'),
				draw(at(1) + 900, 'stamp', 600),
				enter(at(1) + 1500, 'shell'),
				run(at(1) + 1600, 1, 'mold', 400),
				enter(at(1) + 2200, 'owner', 'owner-v0', 'alias', 'alias-v0'),
				enter(at(1) + 2800, 'money', 'money-v0'),
				enter(at(1) + 3600, 'var'),
				pulse(at(1) + 4600, 'var'),
			],
		}),
		step({
			id: 'constructor',
			chapter: 'ctor',
			title: l('El objeto nace completo', 'The object is born complete'),
			captions: [
				say('El constructor lleva el nombre de la clase y guarda el titular: deja un estado válido.', 'The constructor has the class name and stores the owner: it leaves a valid state.'),
				say('`Alias` empieza como "sin alias" y el inicializador `{ Alias = "ahorros" }` lo cambia.', '`Nickname` starts as "no nickname" and the initializer `{ Nickname = "savings" }` changes it.'),
			],
			cues: (at) => [
				program(0, 2, 1),
				run(500, 5, 'owner'),
				swap(1500, 'owner-v0', 'owner-v1'),
				pulse(3000, 'owner'),
				pulse(4400, 'owner'),
				run(at(1), 8, 'alias'),
				pulse(at(1) + 900, 'alias-v0'),
				program(at(1) + 2000, 1, 2),
				run(at(1) + 2500, 1, 'alias'),
				swap(at(1) + 3400, 'alias-v0', 'alias-v1'),
				pulse(at(1) + 4600, 'alias'),
			],
		}),
		step({
			id: 'private',
			chapter: 'private',
			title: l('Un dato cercado', 'A fenced value'),
			captions: [
				say('`saldo` es un campo `private`: pertenece a este objeto y nadie de fuera puede cambiarlo.', '`balance` is a `private` field: it belongs to this object and nobody outside can change it.'),
				say('Para moverlo hay que pasar por un método de la clase, que puede exigir sus reglas.', 'To move it you must go through a method of the class, which can enforce its rules.'),
			],
			cues: (at) => [
				program(0, 2, 1),
				shot(200, 'shot-doors', 1600),
				run(700, 3, 'money'),
				enter(1300, 'fence', 'private'),
				pulse(2800, 'fence'),
				pulse(4400, 'money'),
				run(at(1), 11, 'dep'),
				enter(at(1), 'dep'),
				enter(at(1) + 1400, 'wit'),
				pulse(at(1) + 2600, 'dep'),
				pulse(at(1) + 3600, 'wit'),
			],
		}),
		step({
			id: 'deposit',
			chapter: 'deposit',
			title: l('Cien pasa la puerta', 'A hundred gets through'),
			captions: [
				say('`Depositar(100m)` lleva 100 hasta la puerta, donde la regla pregunta si es positivo.', '`Deposit(100m)` takes 100 to the door, where the rule asks whether it is positive.'),
				say('Es mayor que 0, así que el método suma: el saldo del mismo objeto pasa de 0 a 100.', 'It is greater than 0, so the method adds: the balance of that same object goes from 0 to 100.'),
			],
			cues: (at) => [
				program(0, 1, 2),
				run(400, 2, 'dep'),
				draw(600, 'in', 500),
				enter(900, 'c100'),
				move(1700, 'c100', 'a-door', 1200),
				pulse(3000, 'dep'),
				program(3800, 2, 1),
				line(4300, 13),
				enter(at(1), 'ok'),
				run(at(1) + 900, 15, 'money'),
				move(at(1) + 1200, 'c100', 'a-pocket', 700),
				exit(at(1) + 1900, 'c100'),
				swap(at(1) + 2100, 'money-v0', 'money-v1'),
				pulse(at(1) + 3200, 'money'),
				pulse(at(1) + 4600, 'money-v1'),
			],
		}),
		step({
			id: 'reject',
			chapter: 'withdraw',
			title: l('Quinientos rebota', 'Five hundred bounces'),
			captions: [
				say('`Retirar(500m)` pide más de lo que hay: la condición se cumple antes de restar nada.', '`Withdraw(500m)` asks for more than there is: the condition holds before anything is taken.'),
				say('El método devuelve `false`, se muestra `False` y el saldo sigue en 100.', 'The method returns `false`, `False` is printed and the balance stays at 100.'),
			],
			cues: (at) => [
				exit(0, 'ok', 'in'),
				program(0, 1, 3),
				run(500, 1, 'wit'),
				enter(1000, 'c500'),
				move(1800, 'c500', 'a-bounce', 900),
				run(2900, 3, 'wit'),
				enter(3900, 'no'),
				run(at(1), 5, 'wit'),
				move(at(1) + 300, 'c500', 'a-leave', 800),
				exit(at(1) + 1300, 'c500'),
				type(at(1) + 1400, 'out-false', 500),
				pulse(at(1) + 2600, 'money'),
				pulse(at(1) + 3600, 'money-v1'),
			],
		}),
		step({
			id: 'accept',
			chapter: 'withdraw',
			title: l('Treinta sí sale', 'Thirty comes out'),
			captions: [
				say('`Retirar(30m)` respeta la regla: 30 es positivo y no supera el saldo de 100.', '`Withdraw(30m)` respects the rule: 30 is positive and does not exceed the balance of 100.'),
				say('El método resta, deja 70 en el saldo y devuelve `true`: en la salida aparece `True`.', 'The method subtracts, leaves 70 in the balance and returns `true`: `True` shows up.'),
			],
			cues: (at) => [
				exit(0, 'no'),
				run(200, 3, 'wit'),
				enter(500, 'c30'),
				move(1100, 'c30', 'a-bounce', 800),
				enter(2400, 'yes'),
				pulse(3800, 'wit'),
				run(at(1), 7, 'money'),
				swap(at(1) + 800, 'money-v1', 'money-v2'),
				draw(at(1) + 1200, 'out', 500),
				run(at(1) + 2000, 8, 'wit'),
				move(at(1) + 2200, 'c30', 'a-leave', 800),
				type(at(1) + 2900, 'out-true', 500),
				pulse(at(1) + 4200, 'money'),
			],
		}),
		step({
			id: 'property',
			chapter: 'read',
			title: l('Mirar sin tocar', 'Look, do not touch'),
			captions: [
				say('Desde fuera, `Saldo` se puede leer pero no asignar: se calcula a partir del campo.', 'From outside, `Balance` can be read but not assigned: it is computed from the field.'),
				say('La última línea lee titular, alias y saldo, y muestra los tres en una sola salida.', 'The last line reads owner, nickname and balance, and prints the three in one output.'),
			],
			cues: (at) => [
				exit(0, 'yes', 'c30', 'out'),
				program(0, 3, 1),
				run(500, 9, 'money'),
				enter(1400, 'prop'),
				pulse(2800, 'prop'),
				pulse(4300, 'money'),
				pulse(at(1), 'owner'),
				pulse(at(1) + 900, 'alias'),
				pulse(at(1) + 1800, 'money'),
				type(at(1) + 2600, 'out-sum', 900),
				pulse(at(1) + 4200, 'prop'),
			],
		}),
		step({
			id: 'close',
			chapter: 'read',
			title: l('Todo en un solo tipo', 'All in one type'),
			captions: [
				say('La clase reunió en un solo tipo los datos y las operaciones que los protegen.', 'The class gathered in one type the data and the operations that protect it.'),
				say('`new` crea el objeto, el constructor lo deja listo y `private` obliga a usar las reglas.', '`new` creates the object, the constructor leaves it ready and `private` forces the rules.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'prop', 'fx', 'hl'),
				pulse(900, 'mold'),
				enter(1800, 'recap'),
				pulse(3400, 'dep', 'wit'),
				pulse(at(1), 'mold'),
				pulse(at(1) + 1200, 'owner'),
				pulse(at(1) + 2600, 'fence'),
				pulse(at(1) + 4000, 'money'),
			],
		}),
	],
};
