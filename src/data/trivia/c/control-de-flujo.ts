import type { TriviaQuestion } from '../types.ts';

/** `c` trivia, category `control-de-flujo`. Ids: `c-control-de-flujo-NNN`. */
export const questions: TriviaQuestion[] = [
	{
		id: 'c-control-de-flujo-001',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'sentencia-if-else',
		difficulty: 1,
		prompt: {
			es: 'En C, una condición que vale 0 es falsa y cualquier otro valor es verdadero.',
			en: 'In C, a condition that evaluates to 0 is false and any other value is true.',
		},
		correctAnswer: true,
		explanation: {
			es: 'C no exige un tipo `bool`: la regla es numérica. Cero es falso; cualquier valor distinto de cero es verdadero.',
			en: 'C does not require a `bool` type: the rule is numeric. Zero is false; any non-zero value is true.',
		},
	},
	{
		id: 'c-control-de-flujo-002',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-if-else',
		difficulty: 2,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int x = 7;
if (x > 5)
	if (x > 10)
		printf("A");
else
	printf("B");`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: 'A', en: 'A' } },
			{ id: 'b', text: { es: 'B', en: 'B' } },
			{ id: 'c', text: { es: 'AB', en: 'AB' } },
			{ id: 'd', text: { es: 'No imprime nada', en: 'Nothing' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'El `else` pertenece al `if` más cercano sin `else`, que es `if (x > 10)`. Con `x = 7` ese `if` es falso y se ejecuta su `else`.',
			en: 'The `else` belongs to the nearest `if` without an `else`, which is `if (x > 10)`. With `x = 7` that `if` is false, so its `else` runs.',
		},
	},
	{
		id: 'c-control-de-flujo-003',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-if-else',
		difficulty: 2,
		prompt: {
			es: '¿Qué ocurre con `if (edad = 18)` si se escribió `=` en lugar de `==`?',
			en: 'What happens with `if (edad = 18)` when `=` was typed instead of `==`?',
		},
		options: [
			{ id: 'a', text: { es: 'Compara `edad` con 18', en: 'It compares `edad` with 18' } },
			{ id: 'b', text: { es: 'No compila', en: 'It does not compile' } },
			{ id: 'c', text: { es: 'Asigna 18 y la condición siempre es verdadera', en: 'It assigns 18 and the condition is always true' } },
			{ id: 'd', text: { es: 'Asigna 18 y la condición es falsa', en: 'It assigns 18 and the condition is false' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'La asignación guarda 18 y la expresión vale 18, distinto de cero, así que la condición siempre es verdadera. Compila, aunque `-Wall` avisa.',
			en: 'The assignment stores 18 and the expression evaluates to 18, which is non-zero, so the condition is always true. It compiles, although `-Wall` warns.',
		},
	},
	{
		id: 'c-control-de-flujo-004',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'sentencia-if-else',
		difficulty: 3,
		prompt: {
			es: 'Este código imprime `1`.',
			en: 'This code prints `1`.',
		},
		code: `double suma = 0.1 + 0.2;
printf("%d", suma == 0.3);`,
		codeLanguage: 'c',
		correctAnswer: false,
		explanation: {
			es: 'Los `double` guardan aproximaciones binarias: `0.1 + 0.2` difiere de `0.3` en el último bit, la comparación da 0 y se imprime `0`.',
			en: 'A `double` stores binary approximations: `0.1 + 0.2` differs from `0.3` in the last bit, so the comparison gives 0 and `0` is printed.',
		},
	},
	{
		id: 'c-control-de-flujo-005',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'operador-ternario',
		difficulty: 1,
		prompt: {
			es: '`a > b ? a : b` es una expresión que produce un valor, no una sentencia.',
			en: '`a > b ? a : b` is an expression that produces a value, not a statement.',
		},
		correctAnswer: true,
		explanation: {
			es: 'El operador condicional forma una expresión, por eso puede usarse a la derecha de una asignación, como argumento de `printf` o en un `return`.',
			en: 'The conditional operator forms an expression, so it can appear on the right of an assignment, as a `printf` argument or in a `return`.',
		},
	},
	{
		id: 'c-control-de-flujo-006',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'operador-ternario',
		difficulty: 2,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int base = 1000;
int conEnvio = 1;
printf("%d", base + conEnvio ? 500 : 0);`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '500', en: '500' } },
			{ id: 'b', text: { es: '1500', en: '1500' } },
			{ id: 'c', text: { es: '1001', en: '1001' } },
			{ id: 'd', text: { es: '0', en: '0' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`+` tiene más precedencia que `?:`, así que se evalúa `(base + conEnvio) ? 500 : 0`. Como `1001` es distinto de cero, el resultado es `500`.',
			en: '`+` binds tighter than `?:`, so it evaluates `(base + conEnvio) ? 500 : 0`. Since `1001` is non-zero, the result is `500`.',
		},
	},
	{
		id: 'c-control-de-flujo-007',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'operador-ternario',
		difficulty: 3,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `bool oferta = true;
printf("%.1f", oferta ? 1 : 2.5);`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '1', en: '1' } },
			{ id: 'b', text: { es: '1.0', en: '1.0' } },
			{ id: 'c', text: { es: '2.5', en: '2.5' } },
			{ id: 'd', text: { es: '0.0', en: '0.0' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'El ternario tiene un solo tipo: como una rama es `double`, el resultado es `double` aunque se elija el `1`. Se imprime `1.0`.',
			en: 'A ternary has a single type: since one branch is `double`, the result is `double` even when the `1` is chosen. It prints `1.0`.',
		},
	},
	{
		id: 'c-control-de-flujo-008',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-switch-y-bloques-de-codigo',
		difficulty: 2,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int n = 2;
switch (n) {
	case 1: printf("A");
	case 2: printf("B");
	case 3: printf("C"); break;
	default: printf("D");
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: 'B', en: 'B' } },
			{ id: 'b', text: { es: 'C', en: 'C' } },
			{ id: 'c', text: { es: 'BC', en: 'BC' } },
			{ id: 'd', text: { es: 'BCD', en: 'BCD' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Salta a `case 2`, imprime `B` y, como falta `break`, cae en `case 3`: imprime `C` y ahí el `break` termina el `switch`.',
			en: 'It jumps to `case 2`, prints `B` and, with no `break`, falls into `case 3`: it prints `C` and that `break` ends the `switch`.',
		},
	},
	{
		id: 'c-control-de-flujo-009',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'sentencia-switch-y-bloques-de-codigo',
		difficulty: 1,
		prompt: {
			es: 'En C, un `switch` puede evaluar una expresión de tipo `double`.',
			en: 'In C, a `switch` can evaluate an expression of type `double`.',
		},
		correctAnswer: false,
		explanation: {
			es: 'La expresión del `switch` debe ser de tipo entero (`int`, `char`, `bool`...). Para valores de punto flotante se usa una cadena `else if`.',
			en: 'The `switch` expression must be of an integer type (`int`, `char`, `bool`...). For floating-point values use an `else if` chain.',
		},
	},
	{
		id: 'c-control-de-flujo-010',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-switch-y-bloques-de-codigo',
		difficulty: 2,
		prompt: {
			es: '¿Cuál de estas etiquetas es válida en C estándar para un `case`?',
			en: 'Which of these labels is valid standard C for a `case`?',
		},
		options: [
			{ id: 'a', text: { es: '`case 3.5:`', en: '`case 3.5:`' } },
			{ id: 'b', text: { es: '`case nota >= 6:`', en: '`case nota >= 6:`' } },
			{ id: 'c', text: { es: '`case limite:` con `int limite = 3;`', en: '`case limite:` with `int limite = 3;`' } },
			{ id: 'd', text: { es: '`case 2 * 4:`', en: '`case 2 * 4:`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Cada `case` necesita una expresión constante entera conocida al compilar. `2 * 4` lo es; un `double`, un rango o una variable no.',
			en: 'Each `case` needs an integer constant expression known at compile time. `2 * 4` is one; a `double`, a range or a variable is not.',
		},
	},
	{
		id: 'c-control-de-flujo-011',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'sentencia-while',
		difficulty: 1,
		prompt: {
			es: 'El cuerpo de un `while` puede ejecutarse cero veces.',
			en: 'The body of a `while` can run zero times.',
		},
		correctAnswer: true,
		explanation: {
			es: '`while` evalúa la condición antes de cada vuelta. Si es falsa desde el principio, el cuerpo nunca se ejecuta.',
			en: '`while` evaluates the condition before every iteration. If it is false from the start, the body never runs.',
		},
	},
	{
		id: 'c-control-de-flujo-012',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-while',
		difficulty: 2,
		prompt: {
			es: '¿Qué valor imprime este código?',
			en: 'What value does this code print?',
		},
		code: `int i = 1;
while (i <= 5) {
	i = i + 2;
}
printf("%d", i);`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '5', en: '5' } },
			{ id: 'b', text: { es: '6', en: '6' } },
			{ id: 'c', text: { es: '9', en: '9' } },
			{ id: 'd', text: { es: '7', en: '7' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`i` pasa por 1, 3 y 5 (los tres cumplen `i <= 5`) y llega a 7, el primer valor que no cumple la condición. Entonces el ciclo termina.',
			en: '`i` goes through 1, 3 and 5 (all satisfy `i <= 5`) and reaches 7, the first value that fails the condition. Then the loop ends.',
		},
	},
	{
		id: 'c-control-de-flujo-013',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-while',
		difficulty: 3,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int i = 0;
int c = 0;
while (i < 10) {
	if (i % 2 == 0) {
		c++;
	}
	i++;
}
printf("%d", c);`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '5', en: '5' } },
			{ id: 'b', text: { es: '4', en: '4' } },
			{ id: 'c', text: { es: '6', en: '6' } },
			{ id: 'd', text: { es: '10', en: '10' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`i` recorre de 0 a 9 y `c` cuenta los pares: 0, 2, 4, 6 y 8. Son cinco; el 10 no entra porque la condición es `i < 10`.',
			en: '`i` runs from 0 to 9 and `c` counts the even values: 0, 2, 4, 6 and 8. That is five; 10 is excluded because the condition is `i < 10`.',
		},
	},
	{
		id: 'c-control-de-flujo-014',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-for',
		difficulty: 1,
		prompt: {
			es: '¿Cuándo se ejecuta la actualización de un `for`?',
			en: 'When does the update part of a `for` run?',
		},
		options: [
			{ id: 'a', text: { es: 'Antes de evaluar la condición, en cada vuelta', en: 'Before evaluating the condition, on every iteration' } },
			{ id: 'b', text: { es: 'Una sola vez, al comienzo', en: 'Only once, at the start' } },
			{ id: 'c', text: { es: 'Al final de cada vuelta, antes de volver a la condición', en: 'At the end of each iteration, before going back to the condition' } },
			{ id: 'd', text: { es: 'Solo cuando la condición es falsa', en: 'Only when the condition is false' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'La inicialización corre una vez; luego se evalúa la condición, se ejecuta el cuerpo y al final de cada vuelta se ejecuta la actualización.',
			en: 'The initialization runs once; then the condition is evaluated, the body runs, and the update runs at the end of every iteration.',
		},
	},
	{
		id: 'c-control-de-flujo-015',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-for',
		difficulty: 2,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `for (int i = 5; i > 0; i -= 2) {
	printf("%d ", i);
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '5 3 1', en: '5 3 1' } },
			{ id: 'b', text: { es: '5 3 1 -1', en: '5 3 1 -1' } },
			{ id: 'c', text: { es: '5 4 3 2 1', en: '5 4 3 2 1' } },
			{ id: 'd', text: { es: '3 1', en: '3 1' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`i` vale 5, 3 y 1; después de 1 pasa a -1, que ya no cumple `i > 0`. El ciclo termina sin imprimir el -1.',
			en: '`i` is 5, 3 and 1; after 1 it becomes -1, which fails `i > 0`. The loop ends without printing -1.',
		},
	},
	{
		id: 'c-control-de-flujo-016',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'sentencia-for',
		difficulty: 3,
		prompt: {
			es: 'Este código compila y imprime `3`.',
			en: 'This code compiles and prints `3`.',
		},
		code: `for (int i = 0; i < 3; i++) {
	/* empty body */
}
printf("%d", i);`,
		codeLanguage: 'c',
		correctAnswer: false,
		explanation: {
			es: 'La variable declarada en el `for` solo existe dentro del ciclo. Usar `i` después es un error de compilación: no está declarada en ese alcance.',
			en: 'A variable declared in the `for` only exists inside the loop. Using `i` afterwards is a compile error: it is not declared in that scope.',
		},
	},
	{
		id: 'c-control-de-flujo-017',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'sentencia-do-while',
		difficulty: 1,
		prompt: {
			es: 'El cuerpo de un `do-while` se ejecuta al menos una vez, aunque la condición sea falsa desde el inicio.',
			en: 'The body of a `do-while` runs at least once, even if the condition is false from the start.',
		},
		correctAnswer: true,
		explanation: {
			es: 'En `do-while` la condición se evalúa después del cuerpo, por eso hay como mínimo una vuelta. Es ideal para validar entradas y menús.',
			en: 'In a `do-while` the condition is evaluated after the body, so there is at least one iteration. It suits input validation and menus.',
		},
	},
	{
		id: 'c-control-de-flujo-018',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'sentencia-do-while',
		difficulty: 3,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int s = 0;
for (int i = 1; i <= 6; i++) {
	if (i % 3 == 0) {
		continue;
	}
	s += i;
}
printf("%d", s);`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '6', en: '6' } },
			{ id: 'b', text: { es: '12', en: '12' } },
			{ id: 'c', text: { es: '9', en: '9' } },
			{ id: 'd', text: { es: '21', en: '21' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: '`continue` salta los múltiplos de 3 (3 y 6), pero el `for` igual ejecuta `i++`. Se suman 1 + 2 + 4 + 5 = 12.',
			en: '`continue` skips the multiples of 3 (3 and 6), but the `for` still runs `i++`. The sum is 1 + 2 + 4 + 5 = 12.',
		},
	},
	{
		id: 'c-control-de-flujo-019',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'programacion-esquematica-y-sentencias-anidadas',
		difficulty: 2,
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int c = 0;
for (int i = 1; i <= 3; i++) {
	for (int j = 1; j <= i; j++) {
		c++;
	}
}
printf("%d", c);`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '3', en: '3' } },
			{ id: 'b', text: { es: '9', en: '9' } },
			{ id: 'c', text: { es: '12', en: '12' } },
			{ id: 'd', text: { es: '6', en: '6' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'El ciclo interno depende del externo: da 1, 2 y 3 vueltas. En total, 1 + 2 + 3 = 6 incrementos de `c`.',
			en: 'The inner loop depends on the outer one: it runs 1, 2 and 3 times. In total, 1 + 2 + 3 = 6 increments of `c`.',
		},
	},
	{
		id: 'c-control-de-flujo-020',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'programacion-esquematica-y-sentencias-anidadas',
		difficulty: 2,
		prompt: {
			es: 'Un `break` dentro del ciclo interno de dos ciclos anidados termina ambos ciclos.',
			en: 'A `break` inside the inner loop of two nested loops ends both loops.',
		},
		correctAnswer: false,
		explanation: {
			es: '`break` sale solo del ciclo más interno que lo contiene. El ciclo externo continúa con su siguiente vuelta.',
			en: '`break` only leaves the innermost loop that contains it. The outer loop continues with its next iteration.',
		},
	},
	{
		id: 'c-control-de-flujo-021',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'secuencias-de-caracteres',
		difficulty: 2,
		prompt: {
			es: '¿Por qué se guarda el resultado de `getchar` en un `int`?',
			en: 'Why is the result of `getchar` stored in an `int`?',
		},
		options: [
			{ id: 'a', text: { es: 'Porque es más rápido.', en: 'Because it is faster.' } },
			{ id: 'b', text: { es: 'Porque lee cuatro caracteres.', en: 'Because it reads four characters.' } },
			{ id: 'c', text: { es: 'Porque los caracteres son negativos.', en: 'Because characters are negative.' } },
			{ id: 'd', text: { es: 'Para poder distinguir `EOF` de cualquier carácter.', en: 'To tell `EOF` apart from any character.' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`EOF` es un valor negativo que no es ningún carácter. En un `char` podría confundirse o no reconocerse.',
			en: '`EOF` is a negative value that is not a character. In a `char` it could be mistaken or never recognized.',
		},
	},
	{
		id: 'c-control-de-flujo-022',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'secuencias-de-caracteres',
		difficulty: 1,
		prompt: {
			es: '¿Cuánto vale `\'7\' - \'0\'`?',
			en: 'What is the value of `\'7\' - \'0\'`?',
		},
		options: [
			{ id: 'a', text: { es: '7', en: '7' } },
			{ id: 'b', text: { es: '55', en: '55' } },
			{ id: 'c', text: { es: '\'7\'', en: '\'7\'' } },
			{ id: 'd', text: { es: '0', en: '0' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Los dígitos son caracteres consecutivos, así que la resta da el valor del dígito.',
			en: 'Digits are consecutive characters, so the subtraction gives the value of the digit.',
		},
	},
	{
		id: 'c-control-de-flujo-023',
		kind: 'true-false',
		category: 'control-de-flujo',
		lesson: 'secuencias-de-caracteres',
		difficulty: 2,
		prompt: {
			es: 'Contar los espacios y sumar 1 siempre da la cantidad de palabras de una línea.',
			en: 'Counting the spaces and adding 1 always gives the number of words in a line.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Falla con espacios dobles, con espacios en los extremos y con la línea vacía. Hay que contar comienzos de palabra con una bandera.',
			en: 'It fails with double spaces, with spaces at the ends and with an empty line. Word starts must be counted with a flag.',
		},
	},
	{
		id: 'c-control-de-flujo-024',
		kind: 'single-choice',
		category: 'control-de-flujo',
		lesson: 'secuencias-de-caracteres',
		difficulty: 3,
		prompt: {
			es: '¿Qué muestra este fragmento si se escribe `a  b` (dos espacios) y Enter?',
			en: 'What does this fragment print if you type `a  b` (two spaces) and Enter?',
		},
		code: 'int n = 0;\nbool dentro = false;\nint c = getchar();\nwhile (c != \'\\n\' && c != EOF) {\n    if (c == \' \') {\n        dentro = false;\n    } else if (!dentro) {\n        n++;\n        dentro = true;\n    }\n    c = getchar();\n}\nprintf("%d\\n", n);',
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '1', en: '1' } },
			{ id: 'b', text: { es: '4', en: '4' } },
			{ id: 'c', text: { es: '2', en: '2' } },
			{ id: 'd', text: { es: '3', en: '3' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Cuenta comienzos de palabra. El segundo espacio no cambia la bandera, que ya estaba en `false`.',
			en: 'It counts word starts. The second space does not change the flag, which was already `false`.',
		},
	},
];
