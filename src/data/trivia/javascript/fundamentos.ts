import type { TriviaQuestion } from '../types.ts';

/** `javascript` trivia, category `fundamentos`. Ids: `javascript-fundamentos-NNN`. */
export const questions: TriviaQuestion[] = [
	{
		id: 'javascript-fundamentos-001',
		category: 'fundamentos',
		lesson: 'introduccion',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué aporta JavaScript a una página web frente a HTML y CSS?',
			en: 'What does JavaScript add to a web page compared to HTML and CSS?',
		},
		options: [
			{ id: 'a', text: { es: 'Interactividad y comportamiento dinámico', en: 'Interactivity and dynamic behavior' } },
			{ id: 'b', text: { es: 'La estructura del contenido', en: 'The structure of the content' } },
			{ id: 'c', text: { es: 'El diseño visual y los colores', en: 'The visual design and colors' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'HTML aporta la estructura y CSS el diseño; JavaScript hace que la página sea interactiva y dinámica.',
			en: 'HTML provides the structure and CSS the design; JavaScript makes the page interactive and dynamic.',
		},
	},
	{
		id: 'javascript-fundamentos-002',
		category: 'fundamentos',
		lesson: 'introduccion',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Decir que JavaScript corre "del lado del cliente" significa que se ejecuta en el navegador de quien visita la web.',
			en: 'Saying JavaScript runs "on the client side" means it runs in the browser of the person visiting the site.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Así puede modificar la página en tiempo real, validar formularios al instante y crear animaciones.',
			en: 'That lets it change the page in real time, validate forms instantly and create animations.',
		},
	},
	{
		id: 'javascript-fundamentos-003',
		category: 'fundamentos',
		lesson: 'introduccion',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué entorno permite usar JavaScript del lado del servidor?',
			en: 'Which environment lets you use JavaScript on the server side?',
		},
		options: [
			{ id: 'a', text: { es: 'CSS', en: 'CSS' } },
			{ id: 'b', text: { es: 'Node.js', en: 'Node.js' } },
			{ id: 'c', text: { es: 'El atributo `alt` de HTML', en: 'The HTML `alt` attribute' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Node.js permite usar JavaScript como el "cerebro" de aplicaciones que manejan bases de datos y archivos.',
			en: 'Node.js lets JavaScript act as the "brain" of applications that handle databases and files.',
		},
	},
	{
		id: 'javascript-fundamentos-004',
		category: 'fundamentos',
		lesson: 'introduccion',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Cuál de estas funciones abre un cuadro para que la persona ingrese texto?',
			en: 'Which of these functions opens a box for the user to type text?',
		},
		options: [
			{ id: 'a', text: { es: '`alert()`', en: '`alert()`' } },
			{ id: 'b', text: { es: '`console.log()`', en: '`console.log()`' } },
			{ id: 'c', text: { es: '`prompt()`', en: '`prompt()`' } },
			{ id: 'd', text: { es: '`document.write()`', en: '`document.write()`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: '`prompt()` pide texto al usuario; `alert()` solo avisa y `console.log()` escribe en la consola.',
			en: '`prompt()` asks the user for text; `alert()` only notifies and `console.log()` writes to the console.',
		},
	},
	{
		id: 'javascript-fundamentos-005',
		category: 'fundamentos',
		lesson: 'introduccion',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: '`alert()` muestra sus mensajes en la consola del navegador (F12).',
			en: '`alert()` shows its messages in the browser console (F12).',
		},
		correctAnswer: false,
		explanation: {
			es: 'Eso lo hace `console.log()`. `alert()` abre una ventana emergente de aviso.',
			en: 'That is what `console.log()` does. `alert()` opens a pop-up notice window.',
		},
	},
	{
		id: 'javascript-fundamentos-006',
		category: 'fundamentos',
		lesson: 'introduccion',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: 'Si la persona escribe `Ana`, ¿qué muestra la consola?',
			en: 'If the user types `Ana`, what does the console show?',
		},
		code: `const nombre = prompt("¿Cómo te llamas?");
console.log("Hola, " + nombre);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '`Hola,Ana`', en: '`Hola,Ana`' } },
			{ id: 'b', text: { es: '`Hola, nombre`', en: '`Hola, nombre`' } },
			{ id: 'c', text: { es: '`Hola Ana`', en: '`Hola Ana`' } },
			{ id: 'd', text: { es: '`Hola, Ana`', en: '`Hola, Ana`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`prompt` devuelve lo escrito y `+` lo concatena con `"Hola, "`, que ya incluye la coma y el espacio.',
			en: '`prompt` returns what was typed and `+` concatenates it to `"Hola, "`, which already includes the comma and the space.',
		},
	},
	{
		id: 'javascript-fundamentos-007',
		category: 'fundamentos',
		lesson: 'introduccion',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'JavaScript fue creado en 1995 por Brendan Eich tras varios años de desarrollo.',
			en: 'JavaScript was created in 1995 by Brendan Eich after several years of development.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Eich lo creó en apenas 10 días, y empezó como un "juguete" para pequeños trucos.',
			en: 'Eich created it in just 10 days, and it started as a "toy" for small tricks.',
		},
	},
	{
		id: 'javascript-fundamentos-008',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Cómo se escribe un comentario de una sola línea?',
			en: 'How do you write a single-line comment?',
		},
		options: [
			{ id: 'a', text: { es: '`#` al inicio', en: '`#` at the start' } },
			{ id: 'b', text: { es: '`//` al inicio', en: '`//` at the start' } },
			{ id: 'c', text: { es: '`<!-- -->` alrededor', en: '`<!-- -->` around it' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: '`//` comenta una línea; para varias líneas se usa `/* ... */`.',
			en: '`//` comments out one line; for several lines use `/* ... */`.',
		},
	},
	{
		id: 'javascript-fundamentos-009',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Los comentarios son notas en el código que no se ejecutan.',
			en: 'Comments are notes in the code that are not executed.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Sirven para nosotros u otros desarrolladores; el motor los ignora.',
			en: 'They are for us or other developers; the engine ignores them.',
		},
	},
	{
		id: 'javascript-fundamentos-010',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué palabra clave se usa para un valor que no va a cambiar?',
			en: 'Which keyword is used for a value that will not change?',
		},
		options: [
			{ id: 'a', text: { es: '`const`', en: '`const`' } },
			{ id: 'b', text: { es: '`let`', en: '`let`' } },
			{ id: 'c', text: { es: '`var`', en: '`var`' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Con `const`, una vez asignado el valor no se puede modificar.',
			en: 'With `const`, once the value is assigned it cannot be modified.',
		},
	},
	{
		id: 'javascript-fundamentos-011',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Cuál permite reasignar valores y tiene ámbito de bloque?',
			en: 'Which one allows reassigning values and has block scope?',
		},
		options: [
			{ id: 'a', text: { es: '`var`', en: '`var`' } },
			{ id: 'b', text: { es: '`const`', en: '`const`' } },
			{ id: 'c', text: { es: '`let`', en: '`let`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: '`let` es la forma moderna: se puede reasignar y vive solo dentro de su bloque `{ }`.',
			en: '`let` is the modern form: it can be reassigned and lives only inside its `{ }` block.',
		},
	},
	{
		id: 'javascript-fundamentos-012',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué muestra la consola?',
			en: 'What does the console show?',
		},
		code: `if (true) {
	let mensaje = "Hola";
	var saludo = "Buen día";
}
console.log(saludo);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '`ReferenceError`', en: '`ReferenceError`' } },
			{ id: 'b', text: { es: '`undefined`', en: '`undefined`' } },
			{ id: 'c', text: { es: '`Hola`', en: '`Hola`' } },
			{ id: 'd', text: { es: '`Buen día`', en: '`Buen día`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`var` escapa al bloque `if`, así que `saludo` sigue accesible afuera; ese es el problema de `var`.',
			en: '`var` escapes the `if` block, so `saludo` is still accessible outside; that is the problem with `var`.',
		},
	},
	{
		id: 'javascript-fundamentos-013',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: '`var` tiene ámbito de bloque, igual que `let`.',
			en: '`var` has block scope, just like `let`.',
		},
		correctAnswer: false,
		explanation: {
			es: '`var` tiene ámbito de función y puede escapar de un bloque; por eso conviene evitarla.',
			en: '`var` has function scope and can escape a block; that is why it should be avoided.',
		},
	},
	{
		id: 'javascript-fundamentos-014',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Este código reasigna `edad` a 21 sin ningún problema.',
			en: 'This code reassigns `edad` to 21 without any problem.',
		},
		code: `const edad = 20;
edad = 21;`,
		codeLanguage: 'javascript',
		correctAnswer: false,
		explanation: {
			es: 'Una `const` no se puede modificar una vez asignada, así que la segunda línea produce un error.',
			en: 'A `const` cannot be modified once assigned, so the second line causes an error.',
		},
	},
	{
		id: 'javascript-fundamentos-015',
		category: 'fundamentos',
		lesson: 'variables-y-comentarios',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Regla de oro: usar `const` por defecto y `let` solo si hay que cambiar el valor.',
			en: 'Golden rule: use `const` by default and `let` only if the value must change.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Así el código deja claro qué valores no cambian.',
			en: 'That way the code makes clear which values never change.',
		},
	},
	{
		id: 'javascript-fundamentos-016',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué devuelve `typeof NaN`?',
			en: 'What does `typeof NaN` return?',
		},
		options: [
			{ id: 'a', text: { es: '`"NaN"`', en: '`"NaN"`' } },
			{ id: 'b', text: { es: '`"undefined"`', en: '`"undefined"`' } },
			{ id: 'c', text: { es: '`"number"`', en: '`"number"`' } },
			{ id: 'd', text: { es: '`"object"`', en: '`"object"`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Aunque significa "Not-a-Number", `NaN` es de tipo `"number"`; es un dato curioso del lenguaje.',
			en: 'Although it means "Not-a-Number", `NaN` is of type `"number"`; it is a quirk of the language.',
		},
	},
	{
		id: 'javascript-fundamentos-017',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `console.log(NaN === NaN);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '`false`', en: '`false`' } },
			{ id: 'b', text: { es: '`true`', en: '`true`' } },
			{ id: 'c', text: { es: '`NaN`', en: '`NaN`' } },
			{ id: 'd', text: { es: 'Un error', en: 'An error' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`NaN` no es igual a nada, ni siquiera a sí mismo. Para verificarlo se usa `isNaN()`.',
			en: '`NaN` is not equal to anything, not even itself. To check for it use `isNaN()`.',
		},
	},
	{
		id: 'javascript-fundamentos-018',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `console.log("hola" * 2);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '`holahola`', en: '`holahola`' } },
			{ id: 'b', text: { es: '`NaN`', en: '`NaN`' } },
			{ id: 'c', text: { es: '`0`', en: '`0`' } },
			{ id: 'd', text: { es: 'Un error', en: 'An error' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Multiplicar un texto no numérico es una operación matemática inválida, y el resultado es `NaN`.',
			en: 'Multiplying non-numeric text is an invalid math operation, and the result is `NaN`.',
		},
	},
	{
		id: 'javascript-fundamentos-019',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: '`typeof null` devuelve `"object"`.',
			en: '`typeof null` returns `"object"`.',
		},
		correctAnswer: true,
		explanation: {
			es: '`null` representa la ausencia intencionada de un valor, y `typeof null` es `"object"`.',
			en: '`null` represents the intentional absence of a value, and `typeof null` is `"object"`.',
		},
	},
	{
		id: 'javascript-fundamentos-020',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué significa que una variable sea `undefined`?',
			en: 'What does it mean for a variable to be `undefined`?',
		},
		options: [
			{ id: 'a', text: { es: 'Se la vació a propósito', en: 'It was emptied on purpose' } },
			{ id: 'b', text: { es: 'Vale cero', en: 'It equals zero' } },
			{ id: 'c', text: { es: 'Contiene una cadena vacía', en: 'It holds an empty string' } },
			{ id: 'd', text: { es: 'Se declaró pero aún no se le asignó valor', en: 'It was declared but not assigned a value yet' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`undefined` es una variable declarada sin valor asignado todavía; la ausencia intencionada es `null`.',
			en: '`undefined` is a variable declared with no value assigned yet; intentional absence is `null`.',
		},
	},
	{
		id: 'javascript-fundamentos-021',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `let nombre = "";
if (nombre) {
	console.log("Hay nombre");
} else {
	console.log("Vacío");
}`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '`Vacío`', en: '`Vacío`' } },
			{ id: 'b', text: { es: '`Hay nombre`', en: '`Hay nombre`' } },
			{ id: 'c', text: { es: 'Nada', en: 'Nothing' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'La cadena vacía `""` es un valor falsy, así que el `if` falla y se ejecuta el `else`.',
			en: 'The empty string `""` is a falsy value, so the `if` fails and the `else` runs.',
		},
	},
	{
		id: 'javascript-fundamentos-022',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Cuál de estos valores NO es falsy?',
			en: 'Which of these values is NOT falsy?',
		},
		options: [
			{ id: 'a', text: { es: '`NaN`', en: '`NaN`' } },
			{ id: 'b', text: { es: '`""`', en: '`""`' } },
			{ id: 'c', text: { es: '`"hola"`', en: '`"hola"`' } },
			{ id: 'd', text: { es: '`undefined`', en: '`undefined`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Los falsy son `0`, `""`, `null`, `undefined`, `NaN` y `false`; un texto con contenido es truthy.',
			en: 'The falsy values are `0`, `""`, `null`, `undefined`, `NaN` and `false`; non-empty text is truthy.',
		},
	},
	{
		id: 'javascript-fundamentos-023',
		category: 'fundamentos',
		lesson: 'tipos-de-datos',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Para comprobar si un valor es `NaN` se debe usar `isNaN()`, no `===`.',
			en: 'To check whether a value is `NaN` you should use `isNaN()`, not `===`.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Como `NaN === NaN` es `false`, la comparación directa nunca lo detecta.',
			en: 'Since `NaN === NaN` is `false`, a direct comparison never detects it.',
		},
	},
];
