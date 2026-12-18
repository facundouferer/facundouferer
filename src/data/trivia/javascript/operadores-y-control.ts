import type { TriviaQuestion } from '../types.ts';

/** `javascript` trivia, category `operadores-y-control`. Ids: `javascript-operadores-y-control-NNN`. */
export const questions: TriviaQuestion[] = [
	{
		id: 'javascript-operadores-y-control-001',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 1,
		prompt: { es: '¿Qué devuelve `7 % 3`?', en: 'What does `7 % 3` return?' },
		options: [
			{ id: 'a', text: { es: '2', en: '2' } },
			{ id: 'b', text: { es: '1', en: '1' } },
			{ id: 'c', text: { es: '2.33', en: '2.33' } },
			{ id: 'd', text: { es: '0', en: '0' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'El operador `%` devuelve el resto de la división: 7 entre 3 da 2 y sobra 1.', en: 'The `%` operator returns the remainder of the division: 7 divided by 3 is 2 with 1 left over.' },
	},
	{
		id: 'javascript-operadores-y-control-002',
		kind: 'true-false',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 1,
		prompt: { es: '`===` compara valor y tipo, por eso es la igualdad recomendada.', en: '`===` compares value and type, which is why it is the recommended equality.' },
		correctAnswer: true,
		explanation: { es: 'La igualdad estricta `===` exige el mismo valor y el mismo tipo, mientras que `==` ignora el tipo.', en: 'Strict equality `===` requires the same value and the same type, while `==` ignores the type.' },
	},
	{
		id: 'javascript-operadores-y-control-003',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 2,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `console.log(5 == "5", 5 === "5");`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: 'true false', en: 'true false' } },
			{ id: 'b', text: { es: 'true true', en: 'true true' } },
			{ id: 'c', text: { es: 'false false', en: 'false false' } },
			{ id: 'd', text: { es: 'false true', en: 'false true' } },
		],
		correctOptionId: 'a',
		explanation: { es: '`==` ignora el tipo, así que `5 == "5"` es true; `===` compara también el tipo, así que es false.', en: '`==` ignores the type, so `5 == "5"` is true; `===` also compares the type, so it is false.' },
	},
	{
		id: 'javascript-operadores-y-control-004',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 2,
		prompt: { es: '¿Qué devuelve `parseInt("10.5")`?', en: 'What does `parseInt("10.5")` return?' },
		options: [
			{ id: 'a', text: { es: '10.5', en: '10.5' } },
			{ id: 'b', text: { es: '11', en: '11' } },
			{ id: 'c', text: { es: '10', en: '10' } },
			{ id: 'd', text: { es: 'NaN', en: 'NaN' } },
		],
		correctOptionId: 'c',
		explanation: { es: '`parseInt` convierte a entero y descarta la parte decimal, por lo que devuelve 10.', en: '`parseInt` converts to an integer and drops the decimal part, so it returns 10.' },
	},
	{
		id: 'javascript-operadores-y-control-005',
		kind: 'true-false',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 1,
		prompt: { es: '`Boolean(0)` devuelve `true`.', en: '`Boolean(0)` returns `true`.' },
		correctAnswer: false,
		explanation: { es: '`Boolean(0)` devuelve false; en cambio, `Boolean(1)` devuelve true.', en: '`Boolean(0)` returns false; `Boolean(1)`, on the other hand, returns true.' },
	},
	{
		id: 'javascript-operadores-y-control-006',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 3,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `let n = 5;
n += 3;
n *= 2;
console.log(n);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '13', en: '13' } },
			{ id: 'b', text: { es: '10', en: '10' } },
			{ id: 'c', text: { es: '11', en: '11' } },
			{ id: 'd', text: { es: '16', en: '16' } },
		],
		correctOptionId: 'd',
		explanation: { es: '`n += 3` deja n en 8 y luego `n *= 2` lo lleva a 16.', en: '`n += 3` makes n 8, and then `n *= 2` takes it to 16.' },
	},
	{
		id: 'javascript-operadores-y-control-007',
		kind: 'true-false',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 2,
		prompt: { es: 'La expresión `5 !== "5"` da `true`.', en: 'The expression `5 !== "5"` gives `true`.' },
		correctAnswer: true,
		explanation: { es: '`!==` es la desigualdad estricta: como los tipos difieren (número y string), el resultado es true.', en: '`!==` is strict inequality: since the types differ (number and string), the result is true.' },
	},
	{
		id: 'javascript-operadores-y-control-008',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 1,
		prompt: { es: '¿Qué función convierte el número 123 en el string `"123"`?', en: 'Which function turns the number 123 into the string `"123"`?' },
		options: [
			{ id: 'a', text: { es: 'Number(123)', en: 'Number(123)' } },
			{ id: 'b', text: { es: 'String(123)', en: 'String(123)' } },
			{ id: 'c', text: { es: 'Boolean(123)', en: 'Boolean(123)' } },
			{ id: 'd', text: { es: 'parseFloat(123)', en: 'parseFloat(123)' } },
		],
		correctOptionId: 'b',
		explanation: { es: '`String(123)` convierte el valor a texto y devuelve `"123"`.', en: '`String(123)` converts the value to text and returns `"123"`.' },
	},
	{
		id: 'javascript-operadores-y-control-009',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 2,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `let c = 3;
c--;
c--;
console.log(c);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '1', en: '1' } },
			{ id: 'b', text: { es: '2', en: '2' } },
			{ id: 'c', text: { es: '0', en: '0' } },
			{ id: 'd', text: { es: '3', en: '3' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'Cada `c--` resta 1: de 3 se pasa a 2 y luego a 1.', en: 'Each `c--` subtracts 1: from 3 it goes to 2 and then to 1.' },
	},
	{
		id: 'javascript-operadores-y-control-010',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 1,
		prompt: { es: '¿Qué operador lógico representa NOT?', en: 'Which logical operator represents NOT?' },
		options: [
			{ id: 'a', text: { es: '&&', en: '&&' } },
			{ id: 'b', text: { es: '||', en: '||' } },
			{ id: 'c', text: { es: '!', en: '!' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'El operador `!` niega un valor booleano; `&&` es AND y `||` es OR.', en: 'The `!` operator negates a boolean value; `&&` is AND and `||` is OR.' },
	},
	{
		id: 'javascript-operadores-y-control-011',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 2,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `console.log(true && false, true || false);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: 'true true', en: 'true true' } },
			{ id: 'b', text: { es: 'false true', en: 'false true' } },
			{ id: 'c', text: { es: 'true false', en: 'true false' } },
			{ id: 'd', text: { es: 'false false', en: 'false false' } },
		],
		correctOptionId: 'b',
		explanation: { es: '`&&` exige que ambos lados sean true (da false), y a `||` le basta con uno (da true).', en: '`&&` needs both sides to be true (gives false), while `||` needs only one (gives true).' },
	},
	{
		id: 'javascript-operadores-y-control-012',
		kind: 'true-false',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 2,
		prompt: { es: '`parseFloat("10.5")` devuelve el número 10.5.', en: '`parseFloat("10.5")` returns the number 10.5.' },
		correctAnswer: true,
		explanation: { es: '`parseFloat` conserva la parte decimal, a diferencia de `parseInt`.', en: '`parseFloat` keeps the decimal part, unlike `parseInt`.' },
	},
	{
		id: 'javascript-operadores-y-control-013',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'operadores-y-conversion',
		difficulty: 3,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `const n = Number("123");
console.log(n === "123", n === 123);`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: 'false false', en: 'false false' } },
			{ id: 'b', text: { es: 'true false', en: 'true false' } },
			{ id: 'c', text: { es: 'false true', en: 'false true' } },
			{ id: 'd', text: { es: 'true true', en: 'true true' } },
		],
		correctOptionId: 'c',
		explanation: { es: '`Number("123") === "123"` es false (número contra string) y `Number("123") === 123` es true.', en: '`Number("123") === "123"` is false (number against string) and `Number("123") === 123` is true.' },
	},
	{
		id: 'javascript-operadores-y-control-014',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 1,
		prompt: { es: '¿Qué estructura es ideal para comparar una variable contra muchos valores fijos?', en: 'Which structure is ideal for comparing one variable against many fixed values?' },
		options: [
			{ id: 'a', text: { es: 'switch', en: 'switch' } },
			{ id: 'b', text: { es: 'Operador ternario', en: 'Ternary operator' } },
			{ id: 'c', text: { es: 'while', en: 'while' } },
			{ id: 'd', text: { es: 'Asignación `+=`', en: 'Assignment `+=`' } },
		],
		correctOptionId: 'a',
		explanation: { es: '`switch` está pensado para comparar un solo valor contra múltiples opciones específicas.', en: '`switch` is designed to compare a single value against many specific options.' },
	},
	{
		id: 'javascript-operadores-y-control-015',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 2,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `let edad = 12;
if (edad >= 18) {
	console.log("Puede pasar");
} else if (edad >= 16) {
	console.log("Pasa con tutor");
} else {
	console.log("No puede pasar");
}`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '"Puede pasar"', en: '"Puede pasar"' } },
			{ id: 'b', text: { es: '"Pasa con tutor"', en: '"Pasa con tutor"' } },
			{ id: 'c', text: { es: '"No puede pasar"', en: '"No puede pasar"' } },
			{ id: 'd', text: { es: 'Nada', en: 'Nothing' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'Con edad 12 fallan ambas condiciones (`>= 18` y `>= 16`), así que se ejecuta el `else`.', en: 'With edad 12 both conditions (`>= 18` and `>= 16`) fail, so the `else` runs.' },
	},
	{
		id: 'javascript-operadores-y-control-016',
		kind: 'true-false',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 1,
		prompt: { es: 'El operador ternario es una forma corta de escribir un `if/else` simple.', en: 'The ternary operator is a short way to write a simple `if/else`.' },
		correctAnswer: true,
		explanation: { es: 'Su forma es `condicion ? valor_si_true : valor_si_false`.', en: 'Its form is `condition ? value_if_true : value_if_false`.' },
	},
	{
		id: 'javascript-operadores-y-control-017',
		kind: 'true-false',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 2,
		prompt: { es: '`switch` es la mejor opción para condiciones complejas como `a > 10 && b < 5`.', en: '`switch` is the best choice for complex conditions like `a > 10 && b < 5`.' },
		correctAnswer: false,
		explanation: { es: 'Las condiciones complejas y los rangos se escriben con `if`; `switch` compara un valor contra opciones fijas.', en: 'Complex conditions and ranges are written with `if`; `switch` compares one value against fixed options.' },
	},
	{
		id: 'javascript-operadores-y-control-018',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 2,
		prompt: { es: '¿Qué valor tiene `mensaje`?', en: 'What value does `mensaje` hold?' },
		code: `const edad = 15;
const mensaje = edad >= 18 ? "Adulto" : "Menor";`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '"Adulto"', en: '"Adulto"' } },
			{ id: 'b', text: { es: '"Menor"', en: '"Menor"' } },
			{ id: 'c', text: { es: 'true', en: 'true' } },
			{ id: 'd', text: { es: 'undefined', en: 'undefined' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'Como `15 >= 18` es false, el ternario devuelve el valor de después de los dos puntos.', en: 'Since `15 >= 18` is false, the ternary returns the value after the colon.' },
	},
	{
		id: 'javascript-operadores-y-control-019',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 1,
		prompt: { es: '¿Cuál es la sintaxis correcta del operador ternario?', en: 'Which is the correct syntax of the ternary operator?' },
		options: [
			{ id: 'a', text: { es: 'condicion : valor_si_true ? valor_si_false', en: 'condition : value_if_true ? value_if_false' } },
			{ id: 'b', text: { es: 'condicion ? valor_si_true : valor_si_false', en: 'condition ? value_if_true : value_if_false' } },
			{ id: 'c', text: { es: 'condicion ? valor_si_true ; valor_si_false', en: 'condition ? value_if_true ; value_if_false' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'Primero va la condición, luego `?` con el valor si es true, `:` y el valor si es false.', en: 'The condition comes first, then `?` with the value if true, `:` and the value if false.' },
	},
	{
		id: 'javascript-operadores-y-control-020',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 2,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `let dia = 2;
switch (dia) {
	case 1: console.log("Lunes"); break;
	case 2: console.log("Martes"); break;
	default: console.log("Otro día");
}`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: 'Lunes', en: 'Lunes' } },
			{ id: 'b', text: { es: 'Martes', en: 'Martes' } },
			{ id: 'c', text: { es: 'Otro día', en: 'Otro día' } },
			{ id: 'd', text: { es: 'Martes y Otro día', en: 'Martes and Otro día' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'Con `dia = 2` coincide `case 2`, imprime "Martes" y el `break` evita seguir.', en: 'With `dia = 2`, `case 2` matches, prints "Martes" and `break` stops there.' },
	},
	{
		id: 'javascript-operadores-y-control-021',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 3,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `let dia = 5;
switch (dia) {
	case 1: console.log("Lunes"); break;
	case 2: console.log("Martes"); break;
	default: console.log("Otro día");
}`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: 'Lunes', en: 'Lunes' } },
			{ id: 'b', text: { es: 'Martes', en: 'Martes' } },
			{ id: 'c', text: { es: 'Otro día', en: 'Otro día' } },
			{ id: 'd', text: { es: 'Nada', en: 'Nothing' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'Ningún `case` coincide con 5, por eso se ejecuta `default`.', en: 'No `case` matches 5, so `default` runs.' },
	},
	{
		id: 'javascript-operadores-y-control-022',
		kind: 'true-false',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 3,
		prompt: { es: 'Con este código, también se ejecuta la rama `else if (edad >= 16)`.', en: 'With this code, the `else if (edad >= 16)` branch also runs.' },
		code: `let edad = 20;
if (edad >= 18) {
	console.log("Puede pasar");
} else if (edad >= 16) {
	console.log("Pasa con tutor");
} else {
	console.log("No puede pasar");
}`,
		codeLanguage: 'javascript',
		correctAnswer: false,
		explanation: { es: 'En una cadena `if / else if / else` solo corre la primera rama verdadera: con 20 se ejecuta el `if` y el resto se omite.', en: 'In an `if / else if / else` chain only the first true branch runs: with 20 the `if` runs and the rest is skipped.' },
	},
	{
		id: 'javascript-operadores-y-control-023',
		kind: 'single-choice',
		category: 'operadores-y-control',
		lesson: 'estructuras-de-control',
		difficulty: 3,
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `let edad = 16;
if (edad >= 18) {
	console.log("Puede pasar");
} else if (edad >= 16) {
	console.log("Pasa con tutor");
} else {
	console.log("No puede pasar");
}`,
		codeLanguage: 'javascript',
		options: [
			{ id: 'a', text: { es: '"Puede pasar"', en: '"Puede pasar"' } },
			{ id: 'b', text: { es: '"Pasa con tutor"', en: '"Pasa con tutor"' } },
			{ id: 'c', text: { es: '"No puede pasar"', en: '"No puede pasar"' } },
			{ id: 'd', text: { es: 'Las dos primeras', en: 'The first two' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'Con edad 16, `>= 18` es false pero `>= 16` es true, así que corre la segunda rama.', en: 'With edad 16, `>= 18` is false but `>= 16` is true, so the second branch runs.' },
	},
];
