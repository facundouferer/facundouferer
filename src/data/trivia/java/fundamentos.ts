import type { TriviaQuestion } from '../types.ts';

/** `java` trivia, category `fundamentos`. Ids: `java-fundamentos-NNN`. */
export const questions: TriviaQuestion[] = [
	{
		id: 'java-fundamentos-001',
		category: 'fundamentos',
		lesson: '01-conceptos-basicos',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué ejecuta realmente la JVM?',
			en: 'What does the JVM actually run?',
		},
		options: [
			{ id: 'a', text: { es: 'El código fuente `.java` directamente', en: 'The `.java` source code directly' } },
			{ id: 'b', text: { es: 'El bytecode de los archivos `.class`', en: 'The bytecode in `.class` files' } },
			{ id: 'c', text: { es: 'Solo programas escritos en C', en: 'Only programs written in C' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: '`javac` traduce el código fuente a bytecode (`.class`) y la JVM lo interpreta o lo compila con JIT. Por eso el mismo bytecode corre en cualquier sistema (WORA).',
			en: '`javac` translates the source into bytecode (`.class`), and the JVM interprets it or compiles it with the JIT. That is why the same bytecode runs anywhere (WORA).',
		},
	},
	{
		id: 'java-fundamentos-002',
		category: 'fundamentos',
		lesson: '01-conceptos-basicos',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'El archivo `.java` debe llamarse exactamente igual que la clase pública que contiene (por ejemplo `HolaMundo.java`).',
			en: 'The `.java` file must be named exactly like the public class it contains (for example `HolaMundo.java`).',
		},
		correctAnswer: true,
		explanation: {
			es: 'Es la regla de oro: el nombre del archivo coincide con la clase pública, respetando mayúsculas y minúsculas.',
			en: 'It is the golden rule: the file name matches the public class, respecting upper and lower case.',
		},
	},
	{
		id: 'java-fundamentos-003',
		category: 'fundamentos',
		lesson: '01-conceptos-basicos',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime `java Saludo` si se ejecuta sin pasar ningún argumento?',
			en: 'What does `java Saludo` print when it is run without any argument?',
		},
		code: `public class Saludo {
    public static void main(String[] args) {
        if (args.length > 0) {
            System.out.println("ARG: " + args[0]);
        } else {
            System.out.println("NO ARGS");
        }
    }
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`ARG: null`', en: '`ARG: null`' } },
			{ id: 'b', text: { es: 'Una `ArrayIndexOutOfBoundsException`', en: 'An `ArrayIndexOutOfBoundsException`' } },
			{ id: 'c', text: { es: 'No compila: falta un argumento', en: 'It does not compile: an argument is missing' } },
			{ id: 'd', text: { es: '`NO ARGS`', en: '`NO ARGS`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Sin argumentos `args.length` vale 0, así que la condición es falsa y se ejecuta el `else`.',
			en: 'With no arguments `args.length` is 0, so the condition is false and the `else` branch runs.',
		},
	},
	{
		id: 'java-fundamentos-004',
		category: 'fundamentos',
		lesson: '02-variables-tipos-datos-y-operadores',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Java es estáticamente tipado: el tipo de cada variable se declara y no cambia durante la ejecución.',
			en: 'Java is statically typed: the type of each variable is declared and does not change while the program runs.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Cada variable tiene un tipo declarado explícitamente, y ese tipo es fijo.',
			en: 'Every variable has an explicitly declared type, and that type is fixed.',
		},
	},
	{
		id: 'java-fundamentos-005',
		category: 'fundamentos',
		lesson: '02-variables-tipos-datos-y-operadores',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int a = 10;
int b = 3;
System.out.println(a / b + " " + a % b);`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`3 1`', en: '`3 1`' } },
			{ id: 'b', text: { es: '`3.33 1`', en: '`3.33 1`' } },
			{ id: 'c', text: { es: '`3 3`', en: '`3 3`' } },
			{ id: 'd', text: { es: '`1 3`', en: '`1 3`' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Con enteros, `/` da el cociente (10 / 3 = 3) y `%` da el resto (10 % 3 = 1).',
			en: 'With integers, `/` gives the quotient (10 / 3 = 3) and `%` gives the remainder (10 % 3 = 1).',
		},
	},
	{
		id: 'java-fundamentos-006',
		category: 'fundamentos',
		lesson: '02-variables-tipos-datos-y-operadores',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Tras ejecutar este código, `p` vale 46 porque el casting redondea.',
			en: 'After running this code, `p` is 46 because the cast rounds.',
		},
		code: `double precioExacto = 45.89;
int p = (int) precioExacto;`,
		codeLanguage: 'java',
		correctAnswer: false,
		explanation: {
			es: 'El casting explícito a `int` pierde los decimales sin redondear: `p` vale 45.',
			en: 'The explicit cast to `int` drops the decimals without rounding: `p` is 45.',
		},
	},
	{
		id: 'java-fundamentos-007',
		category: 'fundamentos',
		lesson: '02-variables-tipos-datos-y-operadores',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué ocurre con este código?',
			en: 'What happens with this code?',
		},
		code: `int edad = 20;
if (edad >= 18) {
    String mensaje = "OK";
}
System.out.println(mensaje);`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Imprime `null`', en: 'It prints `null`' } },
			{ id: 'b', text: { es: 'Imprime `OK`', en: 'It prints `OK`' } },
			{ id: 'c', text: { es: 'No compila: `mensaje` no es visible fuera del bloque', en: 'It does not compile: `mensaje` is not visible outside the block' } },
			{ id: 'd', text: { es: 'Lanza una excepción en ejecución', en: 'It throws an exception at runtime' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Una variable declarada dentro de un bloque `{ }` solo existe hasta que el bloque termina; usarla fuera es un error de compilación.',
			en: 'A variable declared inside a `{ }` block only exists until the block ends; using it outside is a compile error.',
		},
	},
	{
		id: 'java-fundamentos-008',
		category: 'fundamentos',
		lesson: '03-control-de-flujo-y-bucles',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué bucle garantiza ejecutar su cuerpo al menos una vez?',
			en: 'Which loop guarantees that its body runs at least once?',
		},
		options: [
			{ id: 'a', text: { es: '`for`', en: '`for`' } },
			{ id: 'b', text: { es: '`while`', en: '`while`' } },
			{ id: 'c', text: { es: '`do-while`', en: '`do-while`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'El `do-while` evalúa la condición al final, así que el bloque se ejecuta antes de la primera comprobación.',
			en: 'The `do-while` checks the condition at the end, so the block runs before the first check.',
		},
	},
	{
		id: 'java-fundamentos-009',
		category: 'fundamentos',
		lesson: '03-control-de-flujo-y-bucles',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este bucle?',
			en: 'What does this loop print?',
		},
		code: `for (int i = 1; i <= 10; i++) {
    if (i == 3) continue;
    if (i == 6) break;
    System.out.print(i + " ");
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`1 2 3 4 5`', en: '`1 2 3 4 5`' } },
			{ id: 'b', text: { es: '`1 2 4 5 6`', en: '`1 2 4 5 6`' } },
			{ id: 'c', text: { es: '`4 5`', en: '`4 5`' } },
			{ id: 'd', text: { es: '`1 2 4 5`', en: '`1 2 4 5`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`continue` salta el 3 y `break` corta el bucle al llegar al 6 antes de imprimirlo.',
			en: '`continue` skips 3 and `break` stops the loop at 6 before it is printed.',
		},
	},
	{
		id: 'java-fundamentos-010',
		category: 'fundamentos',
		lesson: '03-control-de-flujo-y-bucles',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'En un `switch` con flechas (`case 1 -> ...`) no hace falta `break`: cada caso ejecuta solo su instrucción.',
			en: 'In a `switch` with arrows (`case 1 -> ...`) no `break` is needed: each case runs only its own statement.',
		},
		correctAnswer: true,
		explanation: {
			es: 'La sintaxis `->` no "cae" en el caso siguiente, a diferencia del `switch` clásico sin `break`.',
			en: 'The `->` syntax does not fall through to the next case, unlike the classic `switch` without `break`.',
		},
	},
	{
		id: 'java-fundamentos-011',
		category: 'fundamentos',
		lesson: '04-arrays-y-strings',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'El tamaño de un array `numeros` se obtiene con `numeros.length()`.',
			en: 'The size of an array `numeros` is obtained with `numeros.length()`.',
		},
		correctAnswer: false,
		explanation: {
			es: 'En un array `length` es un atributo (`numeros.length`); en `String`, en cambio, es un método (`texto.length()`).',
			en: 'On an array `length` is an attribute (`numeros.length`); on a `String` it is a method (`texto.length()`).',
		},
	},
	{
		id: 'java-fundamentos-012',
		category: 'fundamentos',
		lesson: '04-arrays-y-strings',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué ocurre al ejecutar este código?',
			en: 'What happens when this code runs?',
		},
		code: `int[] datos = new int[3];
datos[3] = 99;`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'No compila', en: 'It does not compile' } },
			{ id: 'b', text: { es: 'Lanza `ArrayIndexOutOfBoundsException` en ejecución', en: 'It throws `ArrayIndexOutOfBoundsException` at runtime' } },
			{ id: 'c', text: { es: 'El array crece a 4 posiciones', en: 'The array grows to 4 positions' } },
			{ id: 'd', text: { es: 'Guarda 99 en `datos[0]`', en: 'It stores 99 in `datos[0]`' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Los índices válidos son 0, 1 y 2. `javac` no verifica los límites de un array, ni siquiera con un índice literal: la JVM comprueba el rango en cada acceso, así que el error aparece en ejecución.',
			en: 'The valid indexes are 0, 1 and 2. `javac` does not check array bounds, not even with a literal index: the JVM checks the range on every access, so the error shows up at runtime.',
		},
	},
	{
		id: 'java-fundamentos-013',
		category: 'fundamentos',
		lesson: '04-arrays-y-strings',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `String texto = "hola";
texto.toUpperCase();
System.out.println(texto);`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`hola`', en: '`hola`' } },
			{ id: 'b', text: { es: '`HOLA`', en: '`HOLA`' } },
			{ id: 'c', text: { es: '`Hola`', en: '`Hola`' } },
			{ id: 'd', text: { es: 'No compila', en: 'It does not compile' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Los `String` son inmutables: `toUpperCase()` devuelve una cadena nueva y aquí se descarta. Hay que guardar el resultado.',
			en: '`String`s are immutable: `toUpperCase()` returns a new string and here it is discarded. You have to store the result.',
		},
	},
	{
		id: 'java-fundamentos-014',
		category: 'fundamentos',
		lesson: '04-arrays-y-strings',
		difficulty: 3,
		kind: 'true-false',
		prompt: {
			es: 'La comparación `a == c` de este código da `true`, porque ambas cadenas dicen "Java".',
			en: 'The comparison `a == c` in this code gives `true`, because both strings say "Java".',
		},
		code: `String a = "Java";
String parte = "Ja";
String c = parte + "va";
System.out.println(a == c);`,
		codeLanguage: 'java',
		correctAnswer: false,
		explanation: {
			es: '`==` compara identidad de objetos. `c` se arma en ejecución, así que es otro objeto; `a.equals(c)` sí daría `true`.',
			en: '`==` compares object identity. `c` is built at runtime, so it is a different object; `a.equals(c)` would give `true`.',
		},
	},
	{
		id: 'java-fundamentos-015',
		category: 'fundamentos',
		lesson: '04-arrays-y-strings',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este código?',
			en: 'What does this code print?',
		},
		code: `int[] a = {1, 2, 3};
int[] b = {1, 2, 3};
System.out.println(a.equals(b) + " " + Arrays.equals(a, b));`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`true true`', en: '`true true`' } },
			{ id: 'b', text: { es: '`false false`', en: '`false false`' } },
			{ id: 'c', text: { es: '`false true`', en: '`false true`' } },
			{ id: 'd', text: { es: '`true false`', en: '`true false`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Un array no sobrescribe `equals`, así que `a.equals(b)` compara identidad. `Arrays.equals` compara el contenido.',
			en: 'An array does not override `equals`, so `a.equals(b)` compares identity. `Arrays.equals` compares the contents.',
		},
	},
	{
		id: 'java-fundamentos-016',
		category: 'fundamentos',
		lesson: '05-metodos-y-funciones',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'En Java todos los argumentos se pasan por valor, incluso las referencias a objetos y arrays.',
			en: 'In Java every argument is passed by value, even references to objects and arrays.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Se copia el valor: en un primitivo, el dato; en un objeto o array, la referencia. Nunca existe pasaje por referencia puro.',
			en: 'The value is copied: for a primitive, the data; for an object or array, the reference. Pure pass-by-reference never exists.',
		},
	},
	{
		id: 'java-fundamentos-017',
		category: 'fundamentos',
		lesson: '05-metodos-y-funciones',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime `main`?',
			en: 'What does `main` print?',
		},
		code: `static void modificar(int[] arr) {
    arr[0] = 99;
}

public static void main(String[] args) {
    int[] v = {1, 2, 3};
    modificar(v);
    System.out.println(v[0]);
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`1`', en: '`1`' } },
			{ id: 'b', text: { es: '`0`', en: '`0`' } },
			{ id: 'c', text: { es: '`3`', en: '`3`' } },
			{ id: 'd', text: { es: '`99`', en: '`99`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Se copia la referencia, pero apunta al mismo array: el método puede modificar su contenido y el cambio se ve en `main`.',
			en: 'The reference is copied, but it points to the same array: the method can change its contents and `main` sees the change.',
		},
	},
	{
		id: 'java-fundamentos-018',
		category: 'fundamentos',
		lesson: '05-metodos-y-funciones',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime la llamada de `main`?',
			en: 'What does the call in `main` print?',
		},
		code: `static int sumar(int a, int b) { return a + b; }
static double sumar(double a, double b) { return a + b; }

public static void main(String[] args) {
    System.out.println(sumar(3.5, 2.5));
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`6`', en: '`6`' } },
			{ id: 'b', text: { es: '`6.0`', en: '`6.0`' } },
			{ id: 'c', text: { es: '`5.5`', en: '`5.5`' } },
			{ id: 'd', text: { es: 'No compila: la llamada es ambigua', en: 'It does not compile: the call is ambiguous' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'La sobrecarga se resuelve por los tipos de los argumentos: dos `double` llaman a `sumar(double, double)`, que devuelve `6.0`.',
			en: 'Overloading is resolved by the argument types: two `double`s call `sumar(double, double)`, which returns `6.0`.',
		},
	},
	{
		id: 'java-fundamentos-019',
		category: 'fundamentos',
		lesson: '23-algoritmia-verificacion-y-complejidad',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'La búsqueda binaria exige que el array esté ordenado; si no lo está, puede devolver resultados incorrectos sin lanzar error.',
			en: 'Binary search requires the array to be sorted; if it is not, it can return wrong results without throwing an error.',
		},
		correctAnswer: true,
		explanation: {
			es: 'El orden es su precondición crítica. Si el llamador la viola, el algoritmo descarta mitades equivocadas y falla en silencio.',
			en: 'Sorting is its critical precondition. If the caller breaks it, the algorithm discards the wrong halves and fails silently.',
		},
	},
	{
		id: 'java-fundamentos-020',
		category: 'fundamentos',
		lesson: '23-algoritmia-verificacion-y-complejidad',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Cuál es la complejidad temporal de este código en función de `n`?',
			en: 'What is the time complexity of this code as a function of `n`?',
		},
		code: `for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        comparar(i, j);
    }
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`O(n²)`', en: '`O(n²)`' } },
			{ id: 'b', text: { es: '`O(n)`', en: '`O(n)`' } },
			{ id: 'c', text: { es: '`O(n log n)`', en: '`O(n log n)`' } },
			{ id: 'd', text: { es: '`O(log n)`', en: '`O(log n)`' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Cada elemento se compara con todos los posteriores: unas n²/2 comparaciones, y Big O ignora la constante, así que es cuadrático.',
			en: 'Each element is compared with all the later ones: about n²/2 comparisons, and Big O drops the constant, so it is quadratic.',
		},
	},
];
