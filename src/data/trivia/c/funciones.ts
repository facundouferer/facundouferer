import type { TriviaQuestion } from '../types.ts';

/** `c` trivia, category `funciones`. Ids: `c-funciones-NNN`. */
export const questions: TriviaQuestion[] = [
	// --- modularizacion-subprogramas-y-funciones ---
	{
		id: 'c-funciones-001',
		category: 'funciones',
		lesson: 'modularizacion-subprogramas-y-funciones',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué significa que una función tenga tipo de retorno `void`?',
			en: 'What does it mean for a function to have return type `void`?',
		},
		options: [
			{ id: 'a', text: { es: 'Devuelve siempre el valor 0', en: 'It always returns the value 0' } },
			{ id: 'b', text: { es: 'No devuelve ningún valor', en: 'It returns no value' } },
			{ id: 'c', text: { es: 'Puede devolver cualquier tipo', en: 'It can return any type' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Una función `void` realiza una acción y no entrega un resultado a quien la llamó. Es lo que en otros lenguajes se llama procedimiento.',
			en: 'A `void` function performs an action and hands no result back to its caller. It is what other languages call a procedure.',
		},
	},
	{
		id: 'c-funciones-002',
		category: 'funciones',
		lesson: 'modularizacion-subprogramas-y-funciones',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'En C, los procedimientos son un mecanismo distinto de las funciones.',
			en: 'In C, procedures are a different mechanism from functions.',
		},
		correctAnswer: false,
		explanation: {
			es: 'C tiene un único mecanismo: la función. Un procedimiento es solo una función cuyo tipo de retorno es `void`.',
			en: 'C has a single mechanism: the function. A procedure is just a function whose return type is `void`.',
		},
	},
	{
		id: 'c-funciones-003',
		category: 'funciones',
		lesson: 'modularizacion-subprogramas-y-funciones',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Para qué sirve un prototipo como `int sumar(int a, int b);`?',
			en: 'What is a prototype such as `int sumar(int a, int b);` for?',
		},
		options: [
			{ id: 'a', text: { es: 'Para definir el cuerpo de la función', en: 'To define the function body' } },
			{ id: 'b', text: { es: 'Para que la función sea más rápida', en: 'To make the function faster' } },
			{
				id: 'c',
				text: {
					es: 'Para anunciar la función y que el compilador compruebe sus llamadas',
					en: 'To announce the function so the compiler can check its calls',
				},
			},
			{ id: 'd', text: { es: 'Para ocultar la función a otros archivos', en: 'To hide the function from other files' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'El prototipo declara nombre, parámetros y tipo de retorno sin cuerpo. Así la función puede definirse más abajo y cada llamada se comprueba al compilar.',
			en: 'A prototype declares name, parameters and return type without a body. The function can then be defined further down and every call is checked at compile time.',
		},
	},
	{
		id: 'c-funciones-004',
		category: 'funciones',
		lesson: 'modularizacion-subprogramas-y-funciones',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'En C17 y anteriores, `int f()` significa lo mismo que `int f(void)`: sin parámetros.',
			en: 'In C17 and earlier, `int f()` means the same as `int f(void)`: no parameters.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Antes de C23, `int f()` significa "parámetros sin especificar" y el compilador no comprueba los argumentos. `(void)` significa lo mismo en todos los estándares.',
			en: 'Before C23, `int f()` means "unspecified parameters" and the compiler does not check the arguments. `(void)` means the same in every standard.',
		},
	},
	{
		id: 'c-funciones-005',
		category: 'funciones',
		lesson: 'modularizacion-subprogramas-y-funciones',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué logran las guardas `#ifndef CALCULADORA_H` / `#define CALCULADORA_H` / `#endif` en un encabezado?',
			en: 'What do the guards `#ifndef CALCULADORA_H` / `#define CALCULADORA_H` / `#endif` achieve in a header?',
		},
		options: [
			{
				id: 'a',
				text: {
					es: 'El contenido no se repite si el encabezado se incluye dos veces en la misma unidad',
					en: 'The content is not repeated if the header is included twice in the same unit',
				},
			},
			{ id: 'b', text: { es: 'El encabezado se compila como un archivo `.c`', en: 'The header is compiled like a `.c` file' } },
			{ id: 'c', text: { es: 'Las funciones del encabezado pasan a ser privadas', en: 'The header functions become private' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'La segunda vez el nombre ya está definido y el preprocesador salta el contenido. Es imprescindible cuando el encabezado trae definiciones de tipos, que no pueden repetirse.',
			en: 'The second time the name is already defined and the preprocessor skips the content. This matters once headers hold type definitions, which cannot be repeated.',
		},
	},
	{
		id: 'c-funciones-006',
		category: 'funciones',
		lesson: 'modularizacion-subprogramas-y-funciones',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: 'Al enlazar solo `main.o` aparece `undefined reference to \'sumar\'`. ¿Cuál es la causa?',
			en: 'Linking only `main.o` gives `undefined reference to \'sumar\'`. What is the cause?',
		},
		options: [
			{ id: 'a', text: { es: 'Falta un `#include` en `main.c`', en: 'A `#include` is missing in `main.c`' } },
			{ id: 'b', text: { es: 'La función `sumar` tiene un error de sintaxis', en: 'The `sumar` function has a syntax error' } },
			{ id: 'c', text: { es: 'El encabezado no tiene guardas de inclusión', en: 'The header has no include guards' } },
			{
				id: 'd',
				text: {
					es: 'Falta enlazar el `.o` que contiene la definición de `sumar`',
					en: 'The `.o` file holding the definition of `sumar` is missing from the link',
				},
			},
		],
		correctOptionId: 'd',
		explanation: {
			es: '`main.o` compiló bien y deja una referencia pendiente a `sumar`. El enlazador no encuentra su definición porque no recibió el `.o` correspondiente.',
			en: '`main.o` compiled fine and leaves a pending reference to `sumar`. The linker cannot find its definition because it was not given the matching `.o`.',
		},
	},
	{
		id: 'c-funciones-007',
		category: 'funciones',
		lesson: 'modularizacion-subprogramas-y-funciones',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: 'Con un compilador C99 o posterior, ¿qué pasa al compilar este programa?',
			en: 'With a C99 or later compiler, what happens when compiling this program?',
		},
		code: `#include <stdio.h>

int main(void) {
	printf("%d\\n", doble(4));
	return 0;
}

int doble(int n) {
	return 2 * n;
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: 'Imprime 8', en: 'It prints 8' } },
			{
				id: 'b',
				text: {
					es: 'Error: `doble` no fue declarada antes de la llamada',
					en: 'Error: `doble` was not declared before the call',
				},
			},
			{ id: 'c', text: { es: 'Compila, pero falla al enlazar', en: 'It compiles, but fails at link time' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'El compilador lee de arriba hacia abajo y desde C99 llamar a una función no declarada es un error. Un prototipo antes de `main` lo resuelve.',
			en: 'The compiler reads top to bottom, and since C99 calling an undeclared function is an error. A prototype before `main` fixes it.',
		},
	},

	// --- variables-parametros-y-pasaje ---
	{
		id: 'c-funciones-008',
		category: 'funciones',
		lesson: 'variables-parametros-y-pasaje',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: 'En C, ¿cómo se pasan los argumentos a una función?',
			en: 'In C, how are arguments passed to a function?',
		},
		options: [
			{ id: 'a', text: { es: 'Siempre por valor', en: 'Always by value' } },
			{ id: 'b', text: { es: 'Siempre por referencia', en: 'Always by reference' } },
			{ id: 'c', text: { es: 'Por valor o por referencia, a elección', en: 'By value or by reference, your choice' } },
			{ id: 'd', text: { es: 'Los números por valor y el resto por referencia', en: 'Numbers by value and everything else by reference' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Cada argumento se evalúa y su valor se copia en el parámetro. La función trabaja con esa copia, sin excepciones.',
			en: 'Each argument is evaluated and its value is copied into the parameter. The function works on that copy, with no exceptions.',
		},
	},
	{
		id: 'c-funciones-009',
		category: 'funciones',
		lesson: 'variables-parametros-y-pasaje',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este programa?',
			en: 'What does this program print?',
		},
		code: `#include <stdio.h>

void duplicar(int x) {
	x = x * 2;
}

int main(void) {
	int n = 5;
	duplicar(n);
	printf("%d\\n", n);
	return 0;
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '10', en: '10' } },
			{ id: 'b', text: { es: '0', en: '0' } },
			{ id: 'c', text: { es: '5', en: '5' } },
			{ id: 'd', text: { es: 'No compila', en: 'It does not compile' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: '`duplicar` modifica su copia `x`; `n` en `main` es otra variable y sigue valiendo 5.',
			en: '`duplicar` changes its own copy `x`; `n` in `main` is a different variable and stays at 5.',
		},
	},
	{
		id: 'c-funciones-010',
		category: 'funciones',
		lesson: 'variables-parametros-y-pasaje',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este programa?',
			en: 'What does this program print?',
		},
		code: `#include <stdio.h>

int turno(void) {
	static int c = 0;
	c = c + 1;
	return c;
}

int main(void) {
	turno();
	turno();
	printf("%d\\n", turno());
	return 0;
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '1', en: '1' } },
			{ id: 'b', text: { es: '0', en: '0' } },
			{ id: 'c', text: { es: '2', en: '2' } },
			{ id: 'd', text: { es: '3', en: '3' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'La variable `static` se inicializa una sola vez y conserva su valor entre llamadas: tras la tercera llamada vale 3.',
			en: 'The `static` variable is initialized only once and keeps its value between calls: after the third call it is 3.',
		},
	},
	{
		id: 'c-funciones-011',
		category: 'funciones',
		lesson: 'variables-parametros-y-pasaje',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Cuando se pasa un puntero a una función, C hace pasaje por referencia.',
			en: 'When a pointer is passed to a function, C performs pass by reference.',
		},
		correctAnswer: false,
		explanation: {
			es: 'C no tiene pasaje por referencia. El puntero también se pasa por valor: la función recibe una copia de la dirección.',
			en: 'C has no pass by reference. The pointer is also passed by value: the function receives a copy of the address.',
		},
	},
	{
		id: 'c-funciones-012',
		category: 'funciones',
		lesson: 'variables-parametros-y-pasaje',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este programa?',
			en: 'What does this program print?',
		},
		code: `#include <stdio.h>

int x = 1;

int main(void) {
	int x = 2;
	{
		int x = 3;
		x = x + 1;
	}
	printf("%d\\n", x);
	return 0;
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '1', en: '1' } },
			{ id: 'b', text: { es: '2', en: '2' } },
			{ id: 'c', text: { es: '3', en: '3' } },
			{ id: 'd', text: { es: '4', en: '4' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'El `x` del bloque interno oculta al de `main` y desaparece al cerrarse el bloque. Al imprimir, `x` es el de `main`, que vale 2.',
			en: 'The inner-block `x` hides the one in `main` and disappears when the block closes. When printing, `x` is the one in `main`, which is 2.',
		},
	},
	{
		id: 'c-funciones-013',
		category: 'funciones',
		lesson: 'variables-parametros-y-pasaje',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué valor tiene una variable local `int` que se lee sin haberla inicializado?',
			en: 'What value does a local `int` variable have if it is read before being initialized?',
		},
		options: [
			{ id: 'a', text: { es: 'Siempre 0', en: 'Always 0' } },
			{ id: 'b', text: { es: 'El último valor que tuvo en la llamada anterior', en: 'The last value it had in the previous call' } },
			{ id: 'c', text: { es: 'Indeterminado: leerla es un error', en: 'Indeterminate: reading it is a bug' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Las locales se crean de nuevo en cada llamada y no se inicializan solas. Por eso conviene inicializarlas siempre.',
			en: 'Locals are created anew on every call and are not initialized for you. That is why you should always initialize them.',
		},
	},
	{
		id: 'c-funciones-014',
		category: 'funciones',
		lesson: 'variables-parametros-y-pasaje',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Una variable local `static` solo se ve dentro de su función, pero conserva su valor entre llamadas.',
			en: 'A `static` local variable is only visible inside its function, yet keeps its value between calls.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Combina alcance de bloque (nadie más puede tocarla) con duración estática (existe durante toda la ejecución).',
			en: 'It combines block scope (nobody else can touch it) with static duration (it exists for the whole execution).',
		},
	},

	// --- recursividad ---
	{
		id: 'c-funciones-015',
		category: 'funciones',
		lesson: 'recursividad',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué es el caso base de una función recursiva?',
			en: 'What is the base case of a recursive function?',
		},
		options: [
			{ id: 'a', text: { es: 'La condición en que responde sin llamarse a sí misma', en: 'The condition where it answers without calling itself' } },
			{ id: 'b', text: { es: 'La primera vez que se llama desde `main`', en: 'The first time it is called from `main`' } },
			{ id: 'c', text: { es: 'La llamada que se hace con el argumento más grande', en: 'The call made with the largest argument' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'El caso base es la salida de la recursión. Sin él, la función se llamaría para siempre.',
			en: 'The base case is the exit of the recursion. Without it, the function would call itself forever.',
		},
	},
	{
		id: 'c-funciones-016',
		category: 'funciones',
		lesson: 'recursividad',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué devuelve `suma_digitos(472)`?',
			en: 'What does `suma_digitos(472)` return?',
		},
		code: `int suma_digitos(int n) {
	if (n < 10) {
		return n;
	}
	return n % 10 + suma_digitos(n / 10);
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '7', en: '7' } },
			{ id: 'b', text: { es: '11', en: '11' } },
			{ id: 'c', text: { es: '4', en: '4' } },
			{ id: 'd', text: { es: '13', en: '13' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Se calcula 2 + (7 + 4), porque 472 / 10 da 47 y 47 / 10 da 4. La suma de los dígitos es 13.',
			en: 'It computes 2 + (7 + 4), since 472 / 10 is 47 and 47 / 10 is 4. The digit sum is 13.',
		},
	},
	{
		id: 'c-funciones-017',
		category: 'funciones',
		lesson: 'recursividad',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Al llegar al caso base de `factorial(4)`, hay cuatro marcos de `factorial` en la pila al mismo tiempo.',
			en: 'When `factorial(4)` reaches its base case, four `factorial` frames are on the stack at the same time.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Están `factorial(4)`, `(3)`, `(2)` y `(1)`, cada uno con su propia `n`. La profundidad de la recursión es `n`.',
			en: '`factorial(4)`, `(3)`, `(2)` and `(1)` are all pending, each with its own `n`. The recursion depth is `n`.',
		},
	},
	{
		id: 'c-funciones-018',
		category: 'funciones',
		lesson: 'recursividad',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué devuelve `mcd(35, 14)`?',
			en: 'What does `mcd(35, 14)` return?',
		},
		code: `int mcd(int a, int b) {
	if (b == 0) {
		return a;
	}
	return mcd(b, a % b);
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: '35', en: '35' } },
			{ id: 'b', text: { es: '14', en: '14' } },
			{ id: 'c', text: { es: '7', en: '7' } },
			{ id: 'd', text: { es: '1', en: '1' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'La cadena es `mcd(35, 14)` → `mcd(14, 7)` → `mcd(7, 0)`, que devuelve 7.',
			en: 'The chain is `mcd(35, 14)` → `mcd(14, 7)` → `mcd(7, 0)`, which returns 7.',
		},
	},
	{
		id: 'c-funciones-019',
		category: 'funciones',
		lesson: 'recursividad',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué ocurre al ejecutar `potencia_mal(2, 3)`?',
			en: 'What happens when running `potencia_mal(2, 3)`?',
		},
		code: `long long potencia_mal(long long base, int exponente) {
	if (exponente == 0) {
		return 1;
	}
	return base * potencia_mal(base, exponente);
}`,
		codeLanguage: 'c',
		options: [
			{ id: 'a', text: { es: 'Devuelve 8', en: 'It returns 8' } },
			{
				id: 'b',
				text: {
					es: 'Desborda la pila: nunca se acerca al caso base',
					en: 'It overflows the stack: it never gets closer to the base case',
				},
			},
			{ id: 'c', text: { es: 'Devuelve 6', en: 'It returns 6' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'La llamada recursiva repite el mismo `exponente`, así que nunca llega a 0. Cada llamada apila un marco hasta agotar la pila.',
			en: 'The recursive call repeats the same `exponente`, so it never reaches 0. Each call stacks a frame until the stack runs out.',
		},
	},
	{
		id: 'c-funciones-020',
		category: 'funciones',
		lesson: 'recursividad',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'El Fibonacci recursivo ingenuo recalcula los mismos subproblemas y tiene costo exponencial.',
			en: 'Naive recursive Fibonacci recomputes the same subproblems and has exponential cost.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Por ejemplo, `fib(5)` hace 15 llamadas y `fib(3)` se calcula dos veces. Un ciclo obtiene el mismo resultado en `n` pasos.',
			en: 'For example, `fib(5)` makes 15 calls and `fib(3)` is computed twice. A loop gets the same result in `n` steps.',
		},
	},
];
