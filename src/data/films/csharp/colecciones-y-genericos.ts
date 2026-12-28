import { draw, enter, exit, l, line, move, pulse, run, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film } from '../types';

// Story: one shelf of tasks, `List<string>`, that grows, makes room, closes a gap and
// reorders itself while its `Count` follows. It ends with the same `<T>` in your own code.

/** The four positions of the shelf. */
const SLOTS = [451, 577, 703, 829];
const item = { kind: 'box' as const, w: 56, d: 26, h: 16, travels: true };

export const film: Film = {
	slug: 'colecciones-y-genericos-csharp',
	course: 'csharp',
	lesson: 'colecciones-y-genericos',
	title: l('El estante que crece: listas y genéricos', 'The shelf that grows: lists and generics'),
	description: l(
		'Un corto sobre una `List<string>` que crece, hace lugar, cierra huecos y se ordena mientras `Count` la sigue, y sobre el `<T>` que escribes en tus propios métodos.',
		'A short film about a `List<string>` that grows, makes room, closes gaps and sorts itself while `Count` follows, and the `<T>` you write in your own methods.',
	),
	language: 'csharp',
	programs: [
		{ file: l('tareas.cs', 'tasks.cs'), source: l(`List<string> tareas = ["estudiar", "leer"];
tareas.Add("practicar");
tareas.Insert(0, "planificar");
tareas.Remove("leer");

Console.WriteLine(tareas.Count);
Console.WriteLine(tareas.Contains("estudiar"));
Console.WriteLine(string.Join(", ", tareas));

tareas.Sort();
Console.WriteLine(tareas[0]);`, `List<string> tasks = ["study", "read"];
tasks.Add("practice");
tasks.Insert(0, "plan");
tasks.Remove("read");

Console.WriteLine(tasks.Count);
Console.WriteLine(tasks.Contains("study"));
Console.WriteLine(string.Join(", ", tasks));

tasks.Sort();
Console.WriteLine(tasks[0]);`) },
		{ file: l('genericos.cs', 'generics.cs'), source: l(`Console.WriteLine(Mayor(3, 9));
Console.WriteLine(Mayor("pera", "manzana"));

static T Mayor<T>(T a, T b) where T : IComparable<T> =>
    a.CompareTo(b) >= 0 ? a : b;

class Caja<T>
{
    public Caja(T contenido) => Contenido = contenido;
    public T Contenido { get; }
}`, `Console.WriteLine(Larger(3, 9));
Console.WriteLine(Larger("pear", "apple"));

static T Larger<T>(T a, T b) where T : IComparable<T> =>
    a.CompareTo(b) >= 0 ? a : b;

class Box<T>
{
    public Box(T content) => Content = content;
    public T Content { get; }
}`) },
	],
	console: [
		{ id: 'count', row: 0, text: '3' },
		{ id: 'has', row: 1, text: 'True' },
		{ id: 'joined', row: 2, text: l('planificar, estudiar, practicar', 'plan, study, practice') },
		{ id: 'first', row: 3, text: l('estudiar', 'plan') },
		{ id: 'nine', row: 0, text: '9' },
		{ id: 'pear', row: 1, text: l('pera', 'pear') },
	],
	scene: [
		{ kind: 'chip', id: 'type', x: 640, y: 140, lines: [l('List<string> tareas', 'List<string> tasks')], tone: 'flow', mono: true },
		...SLOTS.map((x, i) => ({ kind: 'box' as const, id: `slot-${i}`, x, y: 302, w: 56, d: 26, h: 16, tone: 'ghost' as const })),
		...SLOTS.map((x, i) => ({ kind: 'text' as const, id: `index-${i}`, x, y: 362, text: `[${i}]`, look: 'mono' as const })),
		{ ...item, id: 'study', x: SLOTS[0], y: 300, top: l('estudiar', 'study') },
		{ ...item, id: 'read', x: SLOTS[1], y: 300, top: l('leer', 'read') },
		{ ...item, id: 'practice', x: SLOTS[2], y: 214, top: l('practicar', 'practice'), tone: 'flow' },
		{ ...item, id: 'plan', x: SLOTS[0], y: 214, top: l('planificar', 'plan'), tone: 'flow' },
		{ kind: 'box', id: 'sorted-0', x: SLOTS[0], y: 300, w: 56, d: 26, h: 16, tone: 'violet', top: l('estudiar', 'plan') },
		{ kind: 'box', id: 'sorted-1', x: SLOTS[1], y: 300, w: 56, d: 26, h: 16, tone: 'violet', top: l('planificar', 'practice') },
		{ kind: 'box', id: 'sorted-2', x: SLOTS[2], y: 300, w: 56, d: 26, h: 16, tone: 'violet', top: l('practicar', 'study') },
		{ kind: 'box', id: 'size', x: 640, y: 436, w: 46, d: 24, h: 18, tone: 'violet', name: 'Count', values: ['2', '3', '4', '3'] },
		{ kind: 'chip', id: 'int', x: 640, y: 190, lines: [l('un int no entra: solo string', 'an int does not fit: only string')], tone: 'magenta' },
		{ kind: 'chip', id: 'shift', x: 640, y: 238, lines: [l('todos se corren un lugar', 'everyone moves one place')], tone: 'flow' },

		// Your own generic method
		{ kind: 'track', id: 'in-a', points: [[420, 556], [592, 586]], look: 'dashed' },
		{ kind: 'track', id: 'in-b', points: [[420, 640], [592, 606]], look: 'dashed' },
		{ kind: 'track', id: 'out', points: [[690, 596], [850, 596]], tone: 'violet', arrow: true },
		{ kind: 'box', id: 'gen', x: 640, y: 596, w: 62, d: 30, h: 22, tone: 'violet', top: l('Mayor<T>', 'Larger<T>') },
		{ kind: 'orb', id: 'three', x: 420, y: 552, r: 22, text: '3', travels: true },
		{ kind: 'orb', id: 'nine-in', x: 420, y: 640, r: 22, text: '9', travels: true },
		{ kind: 'orb', id: 'pera', x: 420, y: 552, r: 30, text: l('pera', 'pear'), travels: true },
		{ kind: 'orb', id: 'apple', x: 420, y: 640, r: 30, text: l('manzana', 'apple'), travels: true },
		{ kind: 'chip', id: 'where', x: 640, y: 670, lines: ['where T : IComparable<T>'], tone: 'violet', mono: true },
		{ kind: 'chip', id: 'as-int', x: 640, y: 530, lines: ['T = int'], tone: 'flow', mono: true },
		{ kind: 'chip', id: 'as-string', x: 640, y: 530, lines: ['T = string'], tone: 'flow', mono: true },
	],
	anchors: [
		...SLOTS.map((x, i) => ({ id: `s${i}`, x, y: 300 })),
		...SLOTS.map((x, i) => ({ id: `up${i}`, x, y: 214 })),
		{ id: 'a-in', x: 600, y: 562 },
		{ id: 'a-in2', x: 600, y: 634 },
		{ id: 'a-win', x: 830, y: 596 },
	],
	shots: [
		{ id: 'shot-list', x: 640, y: 312, zoom: 1.27 },
		{ id: 'shot-gen', x: 640, y: 502, zoom: 1.3 },
	],
	start: 'gen',
	answers: [
		{ question: '¿Qué indica la T de List<T>?', es: 'el tipo de los elementos', en: 'the type of the items' },
		{ question: '¿Qué hace Insert en la posición 0?', es: 'corre a los demás', en: 'pushes the others' },
		{ question: '¿Qué pasa al quitar un elemento?', es: 'el hueco se cierra', en: 'the gap closes' },
		{ question: '¿Qué dice Count?', es: 'cuántos elementos hay ahora', en: 'how many items there are now' },
		{ question: '¿Qué hace Sort?', es: 'reordena la misma lista', en: 'reorders that same list' },
		{ question: '¿Para qué sirve la restricción where?', es: 'que sepa compararse', en: 'knows how to compare itself' },
	],
	chapters: [
		{ id: 'type', label: l('List<T>', 'List<T>') },
		{ id: 'grow', label: l('Crecer', 'Growing') },
		{ id: 'remove', label: l('Quitar', 'Removing') },
		{ id: 'read', label: l('Consultar', 'Asking') },
		{ id: 'sort', label: l('Ordenar', 'Sorting') },
		{ id: 'generic', label: l('Tu genérico', 'Your generic') },
	],
	steps: [
		step({
			id: 'type',
			chapter: 'type',
			title: l('Un estante con tipo', 'A typed shelf'),
			captions: [
				say('En `List<string>`, `string` es el tipo de los elementos: solo guarda textos.', 'In `List<string>`, `string` is the type of the items: it only holds texts.'),
				say('La lista empieza con dos tareas, cada una en una posición contada desde cero.', 'The list starts with two tasks, each in a position counted from zero.'),
				say('A diferencia de un arreglo, este estante puede crecer y achicarse.', 'Unlike an array, this shelf can grow and shrink.'),
			],
			cues: (at) => [
				shot(0, 'shot-list', 1600),
				enter(300, 'hl'),
				line(300, 1),
				enter(700, 'type'),
				pulse(1800, 'type'),
				enter(2600, 'int'),
				pulse(3800, 'int'),
				exit(at(1), 'int'),
				enter(at(1) + 300, 'slot-0', 'slot-1', 'slot-2', 'slot-3'),
				enter(at(1) + 900, 'index-0', 'index-1', 'index-2', 'index-3'),
				enter(at(1) + 1500, 'study'),
				enter(at(1) + 2200, 'read'),
				enter(at(1) + 3000, 'size', 'size-v0'),
				pulse(at(1) + 4400, 'size'),
				pulse(at(2) + 200, 'slot-2', 'slot-3'),
				pulse(at(2) + 1600, 'study', 'read'),
				pulse(at(2) + 3000, 'slot-2', 'slot-3'),
			],
		}),
		step({
			id: 'add-insert',
			chapter: 'grow',
			title: l('Hacer lugar', 'Making room'),
			captions: [
				say('`Add` pone "practicar" al final: la lista crece sola y `Count` pasa a 3.', '`Add` puts "practice" at the end: the list grows by itself and `Count` becomes 3.'),
				say('`Insert(0, ...)` corre a los demás un lugar y deja "planificar" en la posición 0.', '`Insert(0, ...)` pushes the others one place and leaves "plan" at position 0.'),
			],
			cues: (at) => [
				line(0, 2),
				enter(300, 'practice'),
				move(1400, 'practice', 's2', 900),
				swap(2500, 'size-v0', 'size-v1'),
				pulse(3800, 'size'),
				line(at(1), 3),
				enter(at(1) + 200, 'plan'),
				enter(at(1) + 900, 'shift'),
				move(at(1) + 1100, 'practice', 's3', 700),
				move(at(1) + 1500, 'read', 's2', 700),
				move(at(1) + 1900, 'study', 's1', 700),
				move(at(1) + 2900, 'plan', 's0', 800),
				swap(at(1) + 3900, 'size-v1', 'size-v2'),
				pulse(at(1) + 4800, 'size'),
			],
		}),
		step({
			id: 'remove',
			chapter: 'remove',
			title: l('Cerrar el hueco', 'Closing the gap'),
			captions: [
				say('`Remove("leer")` busca ese texto en la lista y saca ese elemento.', '`Remove("read")` looks for that text in the list and takes that item out.'),
				say('El hueco se cierra: "practicar" retrocede una posición y `Count` baja a 3.', 'The gap closes: "practice" moves one position back and `Count` drops to 3.'),
			],
			cues: (at) => [
				exit(0, 'shift'),
				line(0, 4),
				pulse(400, 'plan'),
				pulse(1100, 'study'),
				pulse(1800, 'read'),
				move(2700, 'read', 'up2', 800),
				exit(3800, 'read'),
				pulse(at(1), 'slot-2'),
				move(at(1) + 900, 'practice', 's2', 900),
				swap(at(1) + 2400, 'size-v2', 'size-v3'),
				pulse(at(1) + 3600, 'size'),
				pulse(at(1) + 4500, 'practice'),
			],
		}),
		step({
			id: 'ask',
			chapter: 'read',
			title: l('Preguntarle a la lista', 'Asking the list'),
			captions: [
				say('`Count` dice cuántos elementos hay ahora: 3. `Contains` los revisa uno por uno.', '`Count` says how many items there are now: 3. `Contains` checks them one by one.'),
				say('"estudiar" está, así que muestra `True`; `string.Join` une todos con una coma.', '"study" is there, so it prints `True`; `string.Join` joins them all with a comma.'),
			],
			cues: (at) => [
				line(0, 6),
				pulse(300, 'size'),
				type(1000, 'count', 300),
				line(2500, 7),
				enter(2600, 'fx'),
				move(2700, 'fx', 's0', 500),
				pulse(3200, 'plan'),
				move(4200, 'fx', 's1', 600),
				pulse(4800, 'study'),
				type(at(1), 'has', 400),
				exit(at(1) + 600, 'fx'),
				line(at(1) + 1900, 8),
				pulse(at(1) + 2100, 'plan'),
				pulse(at(1) + 2500, 'study'),
				pulse(at(1) + 2900, 'practice'),
				type(at(1) + 3200, 'joined', 1200),
			],
		}),
		step({
			id: 'sort',
			chapter: 'sort',
			title: l('Poner en orden', 'Putting in order'),
			captions: [
				say('`Sort` reordena la misma lista: no crea otra, cambia los elementos de posición.', '`Sort` reorders that same list: it does not create another one, items change place.'),
				say('En orden alfabético queda primero "estudiar", y `tareas[0]` lo muestra.', 'In alphabetical order "plan" comes first, and `tasks[0]` prints it.'),
				say('No agregues ni quites elementos mientras un `foreach` recorre la lista.', 'Do not add or remove items while a `foreach` is walking the list.'),
			],
			cues: (at) => [
				line(0, 10),
				move(600, 'plan', 'up0', 700),
				move(900, 'study', 'up1', 700),
				move(1200, 'practice', 'up2', 700),
				exit(2500, 'plan', 'study', 'practice'),
				enter(2900, 'sorted-0'),
				enter(3600, 'sorted-1'),
				enter(4300, 'sorted-2'),
				pulse(5400, 'size'),
				line(at(1), 11),
				pulse(at(1) + 400, 'index-0'),
				pulse(at(1) + 1400, 'sorted-0'),
				type(at(1) + 2000, 'first', 600),
				pulse(at(1) + 3400, 'sorted-0'),
				pulse(at(2) + 200, 'sorted-0', 'sorted-1', 'sorted-2'),
				pulse(at(2) + 1800, 'size'),
				pulse(at(2) + 3200, 'sorted-1'),
			],
		}),
		step({
			id: 'generic-int',
			chapter: 'generic',
			title: l('Tu propio <T>', 'Your own <T>'),
			captions: [
				say('Tú también usas `<T>`: `Mayor<T>` sirve para cualquier tipo que sepa compararse.', 'You can use `<T>` too: `Larger<T>` works for any type that knows how to compare itself.'),
				say('Con 3 y 9 el compilador deduce que `T` es `int`, y el método devuelve 9.', 'With 3 and 9 the compiler infers that `T` is `int`, and the method returns 9.'),
			],
			cues: (at) => [
				exit(0, 'ed', 'file', 'hl', 'count', 'has', 'joined', 'first'),
				enter(200, 'ed-2', 'file-2'),
				shot(200, 'shot-gen', 1800),
				line(800, 4),
				enter(800, 'hl'),
				enter(1400, 'gen'),
				enter(2600, 'where'),
				pulse(4000, 'where'),
				line(at(1), 1),
				draw(at(1), 'in-a', 500),
				draw(at(1), 'in-b', 500),
				enter(at(1) + 200, 'three', 'nine-in', 'as-int'),
				move(at(1) + 1000, 'three', 'a-in', 800),
				move(at(1) + 1000, 'nine-in', 'a-in2', 800),
				pulse(at(1) + 2000, 'gen'),
				draw(at(1) + 2400, 'out', 500),
				exit(at(1) + 2600, 'three'),
				move(at(1) + 2700, 'nine-in', 'a-win', 900),
				type(at(1) + 3600, 'nine', 300),
			],
		}),
		step({
			id: 'generic-string',
			chapter: 'generic',
			title: l('El mismo código, otro tipo', 'Same code, another type'),
			captions: [
				say('El mismo método recibe ahora dos textos: `T` es `string` y gana "pera".', 'The same method now gets two texts: `T` is `string` and "pear" wins.'),
				say('`where` exige que el tipo sepa compararse; por eso se puede llamar `CompareTo`.', '`where` requires a type that knows how to compare itself, so `CompareTo` can be called.'),
			],
			cues: (at) => [
				exit(0, 'nine-in', 'as-int'),
				line(0, 2),
				enter(200, 'pera', 'apple', 'as-string'),
				move(900, 'pera', 'a-in', 800),
				move(900, 'apple', 'a-in2', 800),
				pulse(1900, 'gen'),
				exit(2500, 'apple'),
				move(2600, 'pera', 'a-win', 900),
				type(3500, 'pear', 400),
				line(at(1), 4),
				pulse(at(1) + 300, 'where'),
				line(at(1) + 1800, 5),
				pulse(at(1) + 2000, 'gen'),
				wide(at(1) + 2600, 2000),
				exit(at(1) + 2600, 'hl'),
				pulse(at(1) + 4600, 'where'),
			],
		}),
	],
};
