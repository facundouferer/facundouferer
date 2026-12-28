import { draw, enter, exit, l, line, move, pulse, say, shot, step, swap, type, wide, type Cues } from '../kit.ts';
import type { Film, SceneItem, Text, Tone } from '../types';

// Story: a variable does not hold the values, it points at a row of numbered cells.
// Two names can point at the same row; `[..]` builds a second row; a string never
// changes, so every method hands back a new one.

const cell = (id: string, x: number, y: number, top?: Text, tone: Tone = 'flow', values?: string[]): SceneItem => ({
	kind: 'box', id, x, y, w: 32, d: 20, h: 18, tone, top, values,
});
const index = (id: string, x: number, y: number, text: string): SceneItem => ({
	kind: 'text', id, x, y, text, look: 'mono', tone: 'steel',
});
/** A cell of the copy: it travels when the copy is sorted. */
const mobile = (value: number, x: number): SceneItem => ({
	kind: 'box', id: `k${value}`, x, y: 346, w: 32, d: 20, h: 18, tone: 'violet', top: String(value), travels: true,
});

const TEMPS = [21, 18, 25, 19, 23];
const SORTED = [18, 19, 21, 23, 25];
const at5 = (i: number) => 488 + i * 76;

export const film: Film = {
	slug: 'arreglos-y-cadenas-csharp',
	course: 'csharp',
	lesson: 'arreglos-y-cadenas',
	title: l('Una fila de casillas: arreglos', 'A row of cells: arrays'),
	description: l(
		'Un corto sobre casillas numeradas y flechas: dos nombres pueden compartir un arreglo, `[..]` crea una copia que se ordena aparte y las cadenas nunca cambian.',
		'A short film on numbered cells and arrows: two names can share one array, `[..]` builds a copy that is sorted on its own, and strings never change.',
	),
	language: 'csharp',
	programs: [
		{
			file: 'app.cs',
			source: l(
				`int[] notas = [8, 6, 10, 7];
string[] nombres = new string[3];
nombres[0] = "Ana";

Console.WriteLine(notas[0]);
Console.WriteLine(notas[^1]);
Console.WriteLine(notas.Length);
Console.WriteLine(nombres[0]);`,
				`int[] grades = [8, 6, 10, 7];
string[] names = new string[3];
names[0] = "Anna";

Console.WriteLine(grades[0]);
Console.WriteLine(grades[^1]);
Console.WriteLine(grades.Length);
Console.WriteLine(names[0]);`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`void Duplicar(int[] valores)
{
    for (int i = 0; i < valores.Length; i++)
    {
        valores[i] *= 2;
    }
}

int[] datos = [1, 2, 3];
Duplicar(datos);
Console.WriteLine(string.Join(" ", datos));`,
				`void DoubleAll(int[] values)
{
    for (int i = 0; i < values.Length; i++)
    {
        values[i] *= 2;
    }
}

int[] data = [1, 2, 3];
DoubleAll(data);
Console.WriteLine(string.Join(" ", data));`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`int[] copia = temperaturas[..];
Array.Sort(copia);
Console.WriteLine(string.Join(", ", copia));
Console.WriteLine(string.Join(", ", copia[..3]));
Console.WriteLine(Array.IndexOf(temperaturas, 25));`,
				`int[] copy = temperatures[..];
Array.Sort(copy);
Console.WriteLine(string.Join(", ", copy));
Console.WriteLine(string.Join(", ", copy[..3]));
Console.WriteLine(Array.IndexOf(temperatures, 25));`,
			),
		},
		{
			file: 'app.cs',
			source: l(
				`string frase = "  Aprender C# es divertido  ";
string limpia = frase.Trim();
string[] palabras = limpia.Split(' ');

Console.WriteLine(limpia.ToUpper());`,
				`string sentence = "  Learning C# is fun  ";
string clean = sentence.Trim();
string[] words = clean.Split(' ');

Console.WriteLine(clean.ToUpper());`,
			),
		},
	],
	console: [
		{ id: 'o8', row: 0, text: '8' },
		{ id: 'o7', row: 1, text: '7' },
		{ id: 'o4', row: 2, text: '4' },
		{ id: 'o-ana', row: 3, text: l('Ana', 'Anna') },
		{ id: 'o-data', row: 0, text: '2 4 6' },
		{ id: 'o-sorted', row: 0, text: '18, 19, 21, 23, 25' },
		{ id: 'o-slice', row: 1, text: '18, 19, 21' },
		{ id: 'o-index', row: 2, text: '2' },
		{ id: 'o-upper', row: 0, text: l('APRENDER C# ES DIVERTIDO', 'LEARNING C# IS FUN') },
	],
	scene: [
		// Indexed row
		{ kind: 'box', id: 'grades', x: 640, y: 112, w: 56, d: 28, tone: 'violet', top: l('notas', 'grades') },
		{ kind: 'track', id: 'arrow-grades', points: [[640, 142], [640, 196]], tone: 'violet', arrow: true, look: 'wire' },
		cell('n0', 526, 240, '8'),
		cell('n1', 602, 240, '6'),
		cell('n2', 678, 240, '10'),
		cell('n3', 754, 240, '7'),
		cell('n4', 846, 240, '?', 'magenta'),
		index('i0', 526, 292, '0'),
		index('i1', 602, 292, '1'),
		index('i2', 678, 292, '2'),
		index('i3', 754, 292, '^1'),
		index('i4', 846, 292, '4'),
		{ kind: 'box', id: 'names', x: 526, y: 402, w: 52, d: 27, tone: 'violet', top: l('nombres', 'names') },
		{ kind: 'box', id: 'm0', x: 640, y: 402, w: 38, d: 20, h: 18, tone: 'flow', top: l('"Ana"', '"Anna"') },
		cell('m1', 716, 402, undefined, 'ghost'),
		cell('m2', 792, 402, undefined, 'ghost'),
		{ kind: 'chip', id: 'length', x: 640, y: 326, lines: [l('Length: 4, y no cambia', 'Length: 4, and it stays')], tone: 'violet' },
		{ kind: 'chip', id: 'boom', x: 790, y: 184, lines: ['IndexOutOfRangeException'], tone: 'magenta', mono: true },

		// Two names, one row
		{ kind: 'box', id: 'data', x: 540, y: 122, w: 56, d: 28, tone: 'violet', top: l('datos', 'data') },
		{ kind: 'box', id: 'values', x: 750, y: 122, w: 60, d: 28, tone: 'violet', top: l('valores', 'values') },
		{ kind: 'track', id: 'arrow-data', points: [[540, 152], [586, 226]], tone: 'violet', arrow: true, look: 'wire' },
		{ kind: 'track', id: 'arrow-values', points: [[750, 152], [700, 226]], tone: 'violet', arrow: true, look: 'wire' },
		cell('d0', 566, 270, undefined, 'flow', ['1', '2']),
		cell('d1', 642, 270, undefined, 'flow', ['2', '4']),
		cell('d2', 718, 270, undefined, 'flow', ['3', '6']),
		{ kind: 'chip', id: 'one-row', x: 642, y: 336, lines: [l('un solo arreglo, dos nombres', 'one array, two names')], tone: 'violet' },

		// The original row, the copy and a slice
		{ kind: 'text', id: 't-name', x: 640, y: 174, text: l('temperaturas', 'temperatures'), tone: 'flow' },
		...TEMPS.map((value, i) => cell(`t${i}`, at5(i), 222, String(value))),
		{ kind: 'text', id: 'k-name', x: 640, y: 302, text: l('copia', 'copy'), tone: 'violet' },
		...TEMPS.map((value, i) => mobile(value, at5(i))),
		{ kind: 'text', id: 's-name', x: 640, y: 420, text: l('copia[..3]', 'copy[..3]'), look: 'mono', tone: 'violet' },
		cell('s0', at5(1), 462, '18', 'violet'),
		cell('s1', at5(2), 462, '19', 'violet'),
		cell('s2', at5(3), 462, '21', 'violet'),
		{ kind: 'chip', id: 'found', x: 640, y: 526, lines: [l('el 25 está en el índice 2', '25 sits at index 2')], tone: 'flow' },

		// Strings
		{ kind: 'box', id: 'sentence', x: 640, y: 176, w: 160, d: 42, tone: 'flow', top: l('"  Aprender C# es divertido  "', '"  Learning C# is fun  "'), name: l('frase', 'sentence') },
		{ kind: 'box', id: 'clean', x: 640, y: 318, w: 152, d: 42, tone: 'violet', top: l('"Aprender C# es divertido"', '"Learning C# is fun"'), name: l('limpia', 'clean') },
		{ kind: 'box', id: 'upper', x: 640, y: 458, w: 152, d: 42, tone: 'violet', top: l('"APRENDER C# ES DIVERTIDO"', '"LEARNING C# IS FUN"'), name: 'ToUpper()' },
		{ kind: 'chip', id: 'immutable', x: 640, y: 546, lines: [l('cada método devuelve una cadena nueva', 'each method returns a new string')], tone: 'violet' },
	],
	shots: [
		{ id: 'shot-row', x: 664, y: 256, zoom: 1.36 },
		{ id: 'shot-pair', x: 645, y: 236, zoom: 1.6 },
		{ id: 'shot-copy', x: 640, y: 346, zoom: 1.34 },
		{ id: 'shot-text', x: 640, y: 352, zoom: 1.34 },
	],
	anchors: [
		...SORTED.map((_, i) => ({ id: `slot-${i}`, x: at5(i), y: 346 })),
	],
	start: 'grades',
	answers: [
		{ question: '¿Desde dónde cuentan los índices?', es: 'los índices empiezan en 0', en: 'indexes start at 0' },
		{ question: '¿Cambia el tamaño de un arreglo?', es: 'el tamaño no cambia', en: 'the size does not change' },
		{ question: '¿Qué guarda la variable de un arreglo?', es: 'guarda una referencia', en: 'holds a reference' },
		{ question: '¿Qué hace `[..]`?', es: 'crea un arreglo nuevo', en: 'creates a new array' },
		{ question: '¿Qué hace `Array.Sort`?', es: 'ordena el mismo arreglo', en: 'sorts that same array' },
		{ question: '¿Se puede modificar una cadena?', es: 'las cadenas son inmutables', en: 'strings are immutable' },
	],
	chapters: [
		{ id: 'index', label: l('Índices', 'Indexes') },
		{ id: 'size', label: l('Tamaño fijo', 'Fixed size') },
		{ id: 'ref', label: l('Referencia', 'Reference') },
		{ id: 'copy', label: l('Copiar', 'Copy') },
		{ id: 'range', label: l('Rangos', 'Ranges') },
		{ id: 'string', label: l('Cadenas', 'Strings') },
	],
	steps: [
		step({
			id: 'indexes',
			chapter: 'index',
			title: l('Casillas numeradas', 'Numbered cells'),
			captions: [
				say('Un arreglo agrupa valores del mismo tipo bajo un solo nombre.', 'An array groups values of the same type under a single name.'),
				say('Los índices empiezan en 0: `notas[0]` es 8 y `notas[^1]` es el último, 7.', 'Indexes start at 0: `grades[0]` is 8 and `grades[^1]` is the last one, 7.'),
				say('`Length` cuenta 4 casillas, y `nombres[0]` guarda el único texto asignado.', '`Length` counts 4 cells, and `names[0]` holds the only text assigned.'),
			],
			cues: (at) => [
				shot(0, 'shot-row', 1400),
				enter(300, 'grades'),
				draw(700, 'arrow-grades', 500),
				[0, 1, 2, 3].map((i) => enter(1000 + i * 300, `n${i}`, `i${i}`)),
				enter(2400, 'hl', 'fx'),
				line(2400, 1),
				enter(3200, 'names', 'm0', 'm1', 'm2'),
				line(3400, 2),
				line(at(1) - 700, 5),
				move(at(1), 'fx', 'a-n0', 500),
				pulse(at(1) + 500, 'n0'),
				type(at(1) + 800, 'o8', 200),
				line(at(1) + 2400, 6),
				move(at(1) + 2400, 'fx', 'a-n3', 600),
				pulse(at(1) + 3000, 'n3'),
				type(at(1) + 3200, 'o7', 200),
				line(at(2), 7),
				enter(at(2) + 300, 'length'),
				type(at(2) + 600, 'o4', 200),
				line(at(2) + 2200, 8),
				move(at(2) + 2200, 'fx', 'a-m0', 600),
				type(at(2) + 2900, 'o-ana', 300),
			],
		}),
		step({
			id: 'bounds',
			chapter: 'size',
			title: l('Fuera de rango', 'Out of range'),
			captions: [
				say('El tamaño no cambia después de crear el arreglo: no puedes agregar casillas.', 'The size does not change after the array is created: you cannot add cells.'),
				say('El último índice válido es `Length - 1`. Pedir `notas[4]` detiene el programa.', 'The last valid index is `Length - 1`. Asking for `grades[4]` stops the program.'),
			],
			cues: (at) => [
				exit(0, 'hl', 'fx'),
				pulse(500, 'length'),
				pulse(1800, 'n0', 'n1', 'n2', 'n3'),
				pulse(3300, 'n3'),
				enter(at(1), 'n4', 'i4'),
				pulse(at(1) + 900, 'i3'),
				enter(at(1) + 2000, 'boom'),
				pulse(at(1) + 3200, 'n4'),
			],
		}),
		step({
			id: 'reference',
			chapter: 'ref',
			title: l('Dos nombres, una fila', 'Two names, one row'),
			captions: [
				say('La variable de un arreglo guarda una referencia, no los elementos.', 'An array variable holds a reference, not the elements.'),
				say('Al pasar `datos` al método, `valores` apunta al mismo arreglo: no hay copia.', 'Passing `data` to the method, `values` points at the same array: there is no copy.'),
				say('El método duplica cada casilla y `datos` ve los cambios: `2 4 6`.', 'The method doubles each cell and `data` sees the changes: `2 4 6`.'),
			],
			cues: (at) => [
				shot(0, 'shot-pair', 1600),
				exit(0, 'ed', 'file', 'grades', 'arrow-grades', 'n0', 'n1', 'n2', 'n3', 'n4', 'i0', 'i1', 'i2', 'i3', 'i4', 'names', 'm0', 'm1', 'm2', 'length', 'boom', 'o8', 'o7', 'o4', 'o-ana'),
				enter(400, 'ed-2', 'file-2', 'data', 'd0', 'd1', 'd2', 'd0-v0', 'd1-v0', 'd2-v0', 'hl'),
				line(600, 9),
				draw(1400, 'arrow-data', 600),
				line(at(1) - 400, 10),
				enter(at(1), 'values'),
				draw(at(1) + 700, 'arrow-values', 800),
				line(at(1) + 1900, 1),
				enter(at(1) + 2600, 'one-row'),
				line(at(2) - 500, 5),
				[0, 1, 2].map((i) => [swap(at(2) + i * 700, `d${i}-v0`, `d${i}-v1`), pulse(at(2) + i * 700 + 200, `d${i}`)]),
				line(at(2) + 2600, 11),
				type(at(2) + 3100, 'o-data', 400),
			],
		}),
		step({
			id: 'copy',
			chapter: 'copy',
			title: l('Copiar y ordenar', 'Copy and sort'),
			captions: [
				say('`temperaturas[..]` crea un arreglo nuevo con los mismos valores.', '`temperatures[..]` creates a new array with the same values.'),
				say('`Array.Sort` ordena el mismo arreglo que recibe: aquí, solo la copia.', '`Array.Sort` sorts that same array it receives: here, only the copy.'),
				say('`temperaturas` conserva su orden original: son dos arreglos distintos.', '`temperatures` keeps its original order: they are two different arrays.'),
			],
			cues: (at) => [
				shot(0, 'shot-copy', 1600),
				exit(0, 'ed-2', 'file-2', 'data', 'values', 'arrow-data', 'arrow-values', 'd0', 'd1', 'd2', 'd0-v1', 'd1-v1', 'd2-v1', 'one-row', 'o-data'),
				enter(400, 'ed-3', 'file-3', 't-name', 't0', 't1', 't2', 't3', 't4'),
				line(700, 1),
				enter(1600, 'k-name'),
				TEMPS.map((value, i) => enter(1900 + i * 250, `k${value}`)),
				line(at(1), 2),
				SORTED.map((value, i) => move(at(1) + 700 + i * 250, `k${value}`, `slot-${i}`, 800)),
				line(at(1) + 3000, 3),
				type(at(1) + 3300, 'o-sorted', 600),
				[0, 1, 2, 3, 4].map((i) => pulse(at(2) + 200 + i * 400, `t${i}`)),
			],
		}),
		step({
			id: 'range',
			chapter: 'range',
			title: l('Una porción', 'A slice'),
			captions: [
				say('Un rango como `copia[..3]` crea otro arreglo con las tres primeras casillas.', 'A range like `copy[..3]` creates another array with the first three cells.'),
				say('El extremo final no se incluye: se toman los índices 0, 1 y 2.', 'The end of the range is not included: indexes 0, 1 and 2 are taken.'),
				say('`Array.IndexOf` busca el 25 en el original y responde 2.', '`Array.IndexOf` looks for 25 in the original and answers 2.'),
			],
			cues: (at) => [
				line(0, 4),
				pulse(800, 'k18', 'k19', 'k21'),
				enter(1800, 's-name', 's0'),
				enter(2200, 's1'),
				enter(2600, 's2'),
				type(3200, 'o-slice', 400),
				pulse(at(1) + 200, 's0'),
				pulse(at(1) + 900, 's1'),
				pulse(at(1) + 1600, 's2'),
				pulse(at(1) + 2600, 'k23'),
				line(at(2), 5),
				pulse(at(2) + 700, 't2'),
				enter(at(2) + 1300, 'found'),
				type(at(2) + 1800, 'o-index', 200),
			],
		}),
		step({
			id: 'strings',
			chapter: 'string',
			title: l('Las cadenas no cambian', 'Strings never change'),
			captions: [
				say('Una `string` es una secuencia de caracteres, y las cadenas son inmutables.', 'A `string` is a sequence of characters, and strings are immutable.'),
				say('`Trim` no toca `frase`: devuelve una cadena nueva sin los espacios de los bordes.', '`Trim` does not touch `sentence`: it returns a new string without the outer spaces.'),
				say('`ToUpper` crea otra más en mayúsculas, y `limpia` queda como estaba.', '`ToUpper` creates yet another one in capitals, and `clean` stays as it was.'),
			],
			cues: (at) => [
				shot(0, 'shot-text', 1500),
				exit(0, 'ed-3', 'file-3', 't-name', 't0', 't1', 't2', 't3', 't4', 'k-name', 'k18', 'k19', 'k21', 'k23', 'k25', 's-name', 's0', 's1', 's2', 'found', 'o-sorted', 'o-slice', 'o-index'),
				enter(400, 'ed-4', 'file-4', 'sentence'),
				line(700, 1),
				pulse(2600, 'sentence'),
				line(at(1), 2),
				enter(at(1) + 600, 'clean'),
				enter(at(1) + 2200, 'immutable'),
				pulse(at(1) + 3400, 'sentence'),
				line(at(2), 5),
				enter(at(2) + 600, 'upper'),
				type(at(2) + 1400, 'o-upper', 900),
				pulse(at(2) + 3000, 'clean'),
			],
		}),
		step({
			id: 'recap',
			chapter: 'string',
			title: l('Lo que debes recordar', 'What to remember'),
			captions: [
				say('Si ignoras lo que devuelven `ToUpper` o `Replace`, no pasa nada con la original.', 'If you ignore what `ToUpper` or `Replace` return, nothing happens to the original.'),
				say('En los arreglos ocurre lo contrario: quien tiene la referencia puede cambiarlos.', 'Arrays behave the opposite way: whoever holds the reference can change them.'),
			],
			cues: (at) => [
				wide(0),
				exit(0, 'hl'),
				pulse(900, 'upper'),
				pulse(2000, 'clean'),
				pulse(3100, 'sentence'),
				exit(at(1), 'sentence', 'clean', 'upper', 'immutable', 'ed-4', 'file-4', 'o-upper'),
				enter(at(1) + 400, 'ed-2', 'file-2', 'data', 'values', 'd0', 'd1', 'd2', 'd0-v1', 'd1-v1', 'd2-v1', 'one-row'),
				draw(at(1) + 700, 'arrow-data', 600),
				draw(at(1) + 700, 'arrow-values', 600),
				shot(at(1) + 400, 'shot-pair', 1500),
				pulse(at(1) + 2600, 'd0', 'd1', 'd2'),
			],
		}),
	],
};
