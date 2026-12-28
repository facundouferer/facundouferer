import { draw, enter, exit, flow, l, line, move, pulse, run, say, shot, step, swap, type, wide } from '../kit.ts';
import type { Film } from '../types';

// Story: building a type that looks after itself. Loose values are framed into a
// `struct`; an `enum class` leaves only named options; member functions work on the
// object's own data; and `private` turns it into a vault with doors that check the rules.

export const film: Film = {
	slug: 'estructuras-y-clases-cpp',
	course: 'cpp',
	lesson: 'estructuras-y-clases',
	title: l('Un tipo que cuida sus datos', 'A type that looks after its data'),
	description: l(
		'Un corto que arma tipos propios: un `struct` junta datos, `enum class` cierra las opciones, las funciones miembro los usan y `private` hace cumplir las reglas.',
		'A short film that builds your own types: a `struct` gathers data, `enum class` closes the options, member functions use them and `private` enforces the rules.',
	),
	language: 'cpp',
	programs: [
		{
			file: l('producto.cpp', 'product.cpp'),
			source: l(
				`struct Producto {
    std::string nombre{};
    double precio{};
    int existencias{};
};`,
				`struct Product {
    std::string name{};
    double price{};
    int stock{};
};`,
			),
		},
		{
			file: l('producto.cpp', 'product.cpp'),
			source: l(
				`    std::vector<Producto> productos{
        {"Cuaderno", 3.5, 20},
        {"Lápiz", 0.8, 100},
    };
    productos.at(0).existencias -= 2;`,
				`    std::vector<Product> products{
        {"Notebook", 3.5, 20},
        {"Pencil", 0.8, 100},
    };
    products.at(0).stock -= 2;`,
			),
		},
		{
			file: l('estado.cpp', 'status.cpp'),
			source: l(
				`enum class Estado { pendiente, enviado, entregado };

const char* texto(Estado estado) {
    switch (estado) {
        case Estado::pendiente: return "pendiente";
        case Estado::enviado: return "enviado";
        case Estado::entregado: return "entregado";
    }`,
				`enum class Status { pending, shipped, delivered };

const char* text(Status status) {
    switch (status) {
        case Status::pending: return "pending";
        case Status::shipped: return "shipped";
        case Status::delivered: return "delivered";
    }`,
			),
		},
		{
			file: l('rectangulo.cpp', 'rectangle.cpp'),
			source: l(
				`struct Rectangulo {
    double base{};
    double altura{};

    double area() const {
        return base * altura;
    }

    void escalar(double factor) {
        base *= factor;
        altura *= factor;
    }
};

int main() {
    Rectangulo r{3, 4};
    std::cout << r.area() << '\\n';
    r.escalar(2);
    std::cout << r.area() << '\\n';`,
				`struct Rectangle {
    double base{};
    double height{};

    double area() const {
        return base * height;
    }

    void scale(double factor) {
        base *= factor;
        height *= factor;
    }
};

int main() {
    Rectangle r{3, 4};
    std::cout << r.area() << '\\n';
    r.scale(2);
    std::cout << r.area() << '\\n';`,
			),
		},
		{
			file: l('cuenta.cpp', 'account.cpp'),
			source: l(
				`    bool retirar(double monto) {
        if (monto <= 0 || monto > saldo_) {
            return false;
        }
        saldo_ -= monto;
        return true;
    }

    void depositar(double monto) {
        if (monto > 0) {
            saldo_ += monto;
        }
    }

    double saldo() const {
        return saldo_;
    }

private:
    double saldo_{0.0};`,
				`    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance_) {
            return false;
        }
        balance_ -= amount;
        return true;
    }

    void deposit(double amount) {
        if (amount > 0) {
            balance_ += amount;
        }
    }

    double balance() const {
        return balance_;
    }

private:
    double balance_{0.0};`,
			),
		},
		{
			file: l('main.cpp', 'main.cpp'),
			source: l(
				`    Cuenta cuenta{};
    cuenta.depositar(100);
    if (!cuenta.retirar(150)) {
        std::cout << "Saldo insuficiente\\n";
    }
    cuenta.retirar(30);
    std::cout << cuenta.saldo() << '\\n';`,
				`    Account account{};
    account.deposit(100);
    if (!account.withdraw(150)) {
        std::cout << "Insufficient funds\\n";
    }
    account.withdraw(30);
    std::cout << account.balance() << '\\n';`,
			),
		},
	],
	console: [
		{ id: 'o-state', row: 0, text: l('enviado', 'shipped') },
		{ id: 'o-12', row: 0, text: '12' },
		{ id: 'o-48', row: 1, text: '48' },
		{ id: 'o-funds', row: 0, text: l('Saldo insuficiente', 'Insufficient funds') },
		{ id: 'o-70', row: 1, text: '70' },
	],
	scene: [
		// The product
		{ kind: 'shape', id: 'frame', x: 480, y: 204, d: 'M-112 -138 H112 V126 H-112 Z', tone: 'violet' },
		{ kind: 'text', id: 'frame-name', x: 480, y: 82, look: 'value', tone: 'violet', text: l('Producto', 'Product') },
		{ kind: 'box', id: 'f-name', x: 480, y: 126, w: 58, d: 22, tone: 'flow', front: l('nombre', 'name'), values: [l('Cuaderno', 'Notebook')] },
		{ kind: 'box', id: 'f-price', x: 480, y: 200, w: 58, d: 22, tone: 'flow', front: l('precio', 'price'), values: ['3.5'] },
		{ kind: 'box', id: 'f-stock', x: 480, y: 274, w: 58, d: 22, tone: 'flow', front: l('existencias', 'stock'), values: ['20', '18'] },
		{ kind: 'chip', id: 'mixed', x: 480, y: 352, lines: [l('sueltas, se mezclan', 'loose, they get mixed')], tone: 'magenta' },
		{ kind: 'chip', id: 'second', x: 480, y: 352, lines: [l('{"Lápiz", 0.8, 100}', '{"Pencil", 0.8, 100}')], mono: true, tone: 'flow' },

		// The closed set
		{ kind: 'box', id: 's0', x: 814, y: 118, w: 58, d: 23, top: l('pendiente', 'pending') },
		{ kind: 'box', id: 's1', x: 814, y: 196, w: 58, d: 23, tone: 'flow', top: l('enviado', 'shipped') },
		{ kind: 'box', id: 's2', x: 814, y: 274, w: 58, d: 23, top: l('entregado', 'delivered') },
		{ kind: 'orb', id: 'state', x: 706, y: 196, r: 16, text: '●', tone: 'violet', travels: true },
		{ kind: 'chip', id: 'no-int', x: 800, y: 346, lines: [l('no se convierte solo a int', 'no automatic turn into int')], tone: 'magenta' },

		// The rectangle
		{ kind: 'shape', id: 'small', x: 420, y: 614, d: 'M0 0 H60 V-80 H0 Z', fill: true, tone: 'flow' },
		{ kind: 'shape', id: 'big', x: 420, y: 614, d: 'M0 0 H120 V-160 H0 Z', fill: true, tone: 'violet' },
		{ kind: 'text', id: 'w3', x: 450, y: 634, look: 'value', text: '3' },
		{ kind: 'text', id: 'h4', x: 404, y: 574, look: 'value', text: '4' },
		{ kind: 'text', id: 'w6', x: 480, y: 634, look: 'value', text: '6' },
		{ kind: 'text', id: 'h8', x: 404, y: 534, look: 'value', text: '8' },
		{ kind: 'chip', id: 'area', x: 480, y: 416, lines: ['area() const'], mono: true, tone: 'violet' },
		{ kind: 'chip', id: 'scale', x: 480, y: 664, lines: [l('escalar(2): sí modifica', 'scale(2): it does modify')], tone: 'magenta' },
		{ kind: 'chip', id: 'reads', x: 480, y: 664, lines: [l('const: promete no modificar', 'const: promises not to modify')], tone: 'violet' },

		// The vault
		{ kind: 'shape', id: 'vault', x: 856, y: 540, d: 'M-72 -96 H72 V96 H-72 Z', tone: 'violet' },
		{ kind: 'text', id: 'vault-name', x: 856, y: 466, look: 'value', tone: 'violet', text: l('Cuenta', 'Account') },
		{ kind: 'box', id: 'bal', x: 856, y: 546, w: 46, d: 24, tone: 'flow', name: l('saldo_', 'balance_'), front: 'private', values: ['0', '100', '70'] },
		{ kind: 'box', id: 'm-dep', x: 694, y: 470, w: 56, d: 22, tone: 'violet', top: l('depositar', 'deposit') },
		{ kind: 'box', id: 'm-ret', x: 694, y: 548, w: 56, d: 22, tone: 'violet', top: l('retirar', 'withdraw') },
		{ kind: 'box', id: 'm-get', x: 694, y: 626, w: 56, d: 22, tone: 'violet', top: l('saldo', 'balance') },
		{ kind: 'chip', id: 'hack', x: 856, y: 390, lines: [l('saldo_ = -5', 'balance_ = -5')], mono: true, tone: 'magenta', travels: true },
		{ kind: 'chip', id: 'blocked', x: 724, y: 396, lines: [l('no compila', 'does not compile')], tone: 'magenta' },
		{ kind: 'chip', id: 'k100', x: 694, y: 400, lines: ['100'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'k150', x: 694, y: 400, lines: ['150'], mono: true, travels: true, tone: 'magenta' },
		{ kind: 'chip', id: 'k30', x: 694, y: 400, lines: ['30'], mono: true, travels: true, tone: 'flow' },
		{ kind: 'chip', id: 'defaults', x: 776, y: 678, lines: [l('struct: público · class: privado', 'struct: public · class: private')], tone: 'steel' },
	],
	anchors: [
		{ id: 'p-f0', x: 414, y: 126 },
		{ id: 'p-f1', x: 414, y: 200 },
		{ id: 'p-f2', x: 414, y: 274 },
		{ id: 'p-s0', x: 736, y: 118 },
		{ id: 'p-s1', x: 736, y: 196 },
		{ id: 'p-s2', x: 736, y: 274 },
		{ id: 'p-hit', x: 856, y: 420 },
		{ id: 'p-dep', x: 694, y: 444 },
		{ id: 'p-ret', x: 694, y: 522 },
		{ id: 'p-bal', x: 856, y: 512 },
		{ id: 'p-home', x: 694, y: 400 },
	],
	shots: [
		{ id: 'shot-prod', x: 480, y: 222, zoom: 1.85 },
		{ id: 'shot-enum', x: 796, y: 220, zoom: 1.85 },
		{ id: 'shot-rect', x: 480, y: 530, zoom: 1.85 },
		{ id: 'shot-vault', x: 790, y: 530, zoom: 1.75 },
	],
	start: 'f-name',
	answers: [
		{ question: '¿Para qué sirve struct?', es: 'agrupa datos relacionados', en: 'groups related data' },
		{ question: '¿Qué aporta enum class?', es: 'un conjunto cerrado de opciones con nombre', en: 'a closed set of named options' },
		{ question: '¿Qué promete una función const?', es: 'no modificar el objeto', en: 'not to modify the object' },
		{ question: '¿Para qué sirve private?', es: 'oculta los datos para proteger las reglas', en: 'hides the data to protect the rules' },
		{ question: '¿Quién puede cambiar el saldo?', es: 'solo las funciones públicas', en: 'only the public functions' },
		{ question: '¿En qué se diferencian struct y class?', es: 'el acceso por defecto', en: 'the default access' },
	],
	chapters: [
		{ id: 'struct', label: l('struct', 'struct') },
		{ id: 'enum', label: l('enum class', 'enum class') },
		{ id: 'member', label: l('Miembros', 'Members') },
		{ id: 'private', label: l('private', 'private') },
		{ id: 'use', label: l('Usarlo', 'Using it') },
		{ id: 'close', label: l('Cuál elegir', 'Which to pick') },
	],
	steps: [
		step({
			id: 'struct',
			chapter: 'struct',
			title: l('Juntar lo que va junto', 'Gather what belongs together'),
			captions: [
				say('Nombre, precio y existencias en variables sueltas invitan a mezclarlos.', 'Name, price and stock in loose variables invite mixing them up.'),
				say('Un `struct` agrupa datos relacionados en un tipo nuevo: `Producto`.', 'A `struct` groups related data into a new type: `Product`.'),
				say('Las llaves vacías son el inicializador por defecto: nada queda indeterminado.', 'The empty braces are the default initializer: nothing is left undetermined.'),
			],
			cues: (at) => [
				shot(0, 'shot-prod', 1600),
				enter(300, 'f-name'),
				enter(800, 'f-price'),
				enter(1300, 'f-stock'),
				enter(2200, 'mixed'),
				pulse(3400, 'f-name', 'f-stock'),
				exit(at(1), 'mixed'),
				enter(at(1) - 100, 'hl', 'fx'),
				run(at(1) + 100, 1, 'f-name'),
				enter(at(1) + 800, 'frame', 'frame-name'),
				line(at(1) + 1800, 2), move(at(1) + 1800, 'fx', 'p-f0', 500), pulse(at(1) + 2300, 'f-name'),
				line(at(1) + 2700, 3), move(at(1) + 2700, 'fx', 'p-f1', 500), pulse(at(1) + 3200, 'f-price'),
				line(at(1) + 3600, 4), move(at(1) + 3600, 'fx', 'p-f2', 500), pulse(at(1) + 4100, 'f-stock'),
				pulse(at(2), 'f-name'),
				pulse(at(2) + 1200, 'f-price'),
				pulse(at(2) + 2400, 'f-stock'),
				pulse(at(2) + 3800, 'frame'),
			],
		}),
		step({
			id: 'values',
			chapter: 'struct',
			title: l('Cada objeto, sus datos', 'Each object, its own data'),
			captions: [
				say('Cada producto tiene sus propios datos: cuaderno, 3.5 y 20 existencias.', 'Every product has its own data: notebook, 3.5 and a stock of 20.'),
				say('Con el punto llegas a un miembro: se restan 2 y quedan 18.', 'With the dot you reach a member: 2 are subtracted and 18 remain.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'fx', 'hl'),
				enter(200, 'ed-2', 'file-2'),
				enter(400, 'hl'),
				line(500, 2),
				enter(900, 'f-name-v0'),
				enter(1400, 'f-price-v0'),
				enter(1900, 'f-stock-v0'),
				line(2800, 3),
				enter(3200, 'second'),
				pulse(4300, 'second'),
				line(at(1), 5),
				pulse(at(1) + 700, 'f-stock'),
				swap(at(1) + 1500, 'f-stock-v0', 'f-stock-v1'),
				pulse(at(1) + 2600, 'f-stock'),
				pulse(at(1) + 3800, 'frame'),
			],
		}),
		step({
			id: 'enum',
			chapter: 'enum',
			title: l('Opciones con nombre', 'Named options'),
			captions: [
				say('`enum class` define un conjunto cerrado de opciones con nombre.', '`enum class` defines a closed set of named options.'),
				say('El `switch` reconoce `Estado::enviado` y devuelve el texto.', 'The `switch` recognizes `Status::shipped` and returns the text.'),
				say('Sus valores no se convierten solos a `int`, así no se confunden con números.', 'Its values do not turn into `int` on their own, so they are not mistaken for numbers.'),
			],
			cues: (at) => [
				exit(0, 'ed-2', 'file-2', 'second', 'hl'),
				enter(200, 'ed-3', 'file-3'),
				shot(0, 'shot-enum', 1800),
				enter(900, 'hl'),
				line(1000, 1),
				enter(1300, 's0'),
				enter(1800, 's1'),
				enter(2300, 's2'),
				pulse(3400, 's0', 's1', 's2'),
				line(at(1), 4),
				enter(at(1) + 300, 'state'),
				move(at(1) + 800, 'state', 'p-s1', 700),
				line(at(1) + 1600, 6),
				pulse(at(1) + 1700, 's1'),
				type(at(1) + 2600, 'o-state', 500),
				line(at(2), 1),
				enter(at(2) + 600, 'no-int'),
				pulse(at(2) + 1800, 's0'),
				pulse(at(2) + 3200, 's2'),
				pulse(at(2) + 4600, 'no-int'),
			],
		}),
		step({
			id: 'member',
			chapter: 'member',
			title: l('Operar sobre sus datos', 'Working on its own data'),
			captions: [
				say('Una función miembro trabaja con los datos del propio objeto.', 'A member function works with the data of its own object.'),
				say('`r` mide 3 por 4, y `area()` devuelve 12.', '`r` measures 3 by 4, and `area()` returns 12.'),
				say('Marcada `const`, promete no modificar el objeto: sirve en objetos constantes.', 'Marked `const`, it promises not to modify the object: it works on constant objects.'),
			],
			cues: (at) => [
				exit(0, 'ed-3', 'file-3', 'o-state', 'no-int', 'state', 'hl'),
				enter(200, 'ed-4', 'file-4'),
				shot(0, 'shot-rect', 1800),
				enter(900, 'hl'),
				line(1000, 16),
				enter(1400, 'small', 'w3', 'h4'),
				pulse(2600, 'small'),
				line(at(1), 5),
				enter(at(1) + 500, 'area'),
				line(at(1) + 1400, 6),
				pulse(at(1) + 1500, 'small'),
				line(at(1) + 2600, 17),
				type(at(1) + 2900, 'o-12', 400),
				line(at(2), 5),
				enter(at(2) + 600, 'reads'),
				pulse(at(2) + 1800, 'area'),
				pulse(at(2) + 3200, 'w3', 'h4'),
				pulse(at(2) + 4600, 'reads'),
			],
		}),
		step({
			id: 'scale',
			chapter: 'member',
			title: l('Y también cambiarlos', 'And changing them too'),
			captions: [
				say('`escalar` no es `const`: multiplica la base y la altura del objeto.', '`scale` is not `const`: it multiplies the base and height of the object.'),
				say('Con factor 2 queda 6 por 8 y el área pasa a 48.', 'With factor 2 it becomes 6 by 8 and the area goes to 48.'),
			],
			cues: (at) => [
				exit(0, 'reads'),
				line(200, 18),
				line(1100, 9),
				enter(1400, 'scale'),
				line(2400, 10),
				pulse(2500, 'w3'),
				line(3300, 11),
				pulse(3400, 'h4'),
				enter(at(1), 'big'),
				exit(at(1), 'w3', 'h4', 'small'),
				enter(at(1) + 300, 'w6', 'h8'),
				pulse(at(1) + 900, 'big'),
				line(at(1) + 1500, 19),
				type(at(1) + 2000, 'o-48', 400),
				pulse(at(1) + 3000, 'big'),
			],
		}),
		step({
			id: 'private',
			chapter: 'private',
			title: l('Una caja fuerte', 'A vault'),
			captions: [
				say('Con todo público, cualquiera puede escribir un saldo de -5.', 'With everything public, anyone can write a balance of -5.'),
				say('`private` oculta los datos para proteger las reglas del objeto.', '`private` hides the data to protect the rules of the object.'),
				say('Desde fuera, `saldo_` cambia solo por sus puertas: solo las funciones públicas.', 'From outside, `balance_` changes only through its doors: only the public functions.'),
			],
			cues: (at) => [
				exit(0, 'ed-4', 'file-4', 'o-12', 'o-48', 'scale', 'area', 'hl'),
				enter(200, 'ed-5', 'file-5'),
				shot(0, 'shot-vault', 1800),
				enter(900, 'bal', 'bal-v0'),
				enter(1500, 'hack'),
				move(2300, 'hack', 'p-bal', 1400),
				pulse(3900, 'bal'),
				enter(at(1) - 200, 'hl'),
				line(at(1), 19),
				move(at(1), 'hack', 'p-hit', 500),
				enter(at(1) + 400, 'vault', 'vault-name'),
				enter(at(1) + 1200, 'blocked'),
				line(at(1) + 2200, 20),
				pulse(at(1) + 3200, 'bal'),
				exit(at(2), 'hack', 'blocked'),
				enter(at(2) + 500, 'm-dep'),
				line(at(2) + 700, 9),
				enter(at(2) + 1700, 'm-ret'),
				line(at(2) + 1900, 1),
				enter(at(2) + 2900, 'm-get'),
				line(at(2) + 3100, 15),
				pulse(at(2) + 4400, 'vault'),
			],
		}),
		step({
			id: 'use',
			chapter: 'use',
			title: l('Las puertas hacen cumplir', 'The doors enforce it'),
			captions: [
				say('`depositar(100)` comprueba que el monto sea positivo y el saldo sube a 100.', '`deposit(100)` checks that the amount is positive and the balance rises to 100.'),
				say('`retirar(150)` supera el saldo: devuelve `false` y nada cambia.', '`withdraw(150)` exceeds the balance: it returns `false` and nothing changes.'),
				say('`retirar(30)` sí cumple: quedan 70, y eso muestra `saldo()`.', '`withdraw(30)` does pass: 70 remain, and that is what `balance()` shows.'),
			],
			cues: (at) => [
				exit(0, 'ed-5', 'file-5', 'hl'),
				enter(200, 'ed-6', 'file-6'),
				enter(400, 'hl'),
				line(500, 2),
				enter(800, 'k100'),
				move(1100, 'k100', 'p-dep', 700),
				pulse(1900, 'm-dep'),
				move(2500, 'k100', 'p-bal', 800),
				exit(3300, 'k100'),
				swap(3500, 'bal-v0', 'bal-v1'),
				line(at(1), 3),
				enter(at(1) + 200, 'k150'),
				move(at(1) + 500, 'k150', 'p-ret', 800),
				pulse(at(1) + 1400, 'm-ret'),
				move(at(1) + 2100, 'k150', 'p-home', 700),
				line(at(1) + 2600, 4),
				type(at(1) + 3000, 'o-funds', 600),
				exit(at(1) + 3600, 'k150'),
				line(at(2), 6),
				enter(at(2) + 200, 'k30'),
				move(at(2) + 500, 'k30', 'p-ret', 600),
				pulse(at(2) + 1200, 'm-ret'),
				move(at(2) + 1600, 'k30', 'p-bal', 700),
				exit(at(2) + 2300, 'k30'),
				swap(at(2) + 2500, 'bal-v1', 'bal-v2'),
				line(at(2) + 3200, 7),
				pulse(at(2) + 3300, 'm-get'),
				type(at(2) + 3600, 'o-70', 400),
			],
		}),
		step({
			id: 'close',
			chapter: 'close',
			title: l('struct o class', 'struct or class'),
			captions: [
				say('La única diferencia es el acceso por defecto: público en `struct`, privado en `class`.', 'The only difference is the default access: public in `struct`, private in `class`.'),
				say('Usa `struct` para datos simples y `class` cuando haya reglas que proteger.', 'Use `struct` for plain data and `class` when there are rules to protect.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl'),
				enter(1200, 'defaults'),
				pulse(2400, 'frame'),
				pulse(3400, 'vault'),
				pulse(at(1), 'f-name', 'f-price', 'f-stock'),
				pulse(at(1) + 1400, 's1'),
				pulse(at(1) + 2400, 'big'),
				pulse(at(1) + 3600, 'bal', 'm-dep', 'm-ret', 'm-get'),
			],
		}),
	],
};
