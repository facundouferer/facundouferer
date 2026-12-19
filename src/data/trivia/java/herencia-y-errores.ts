import type { TriviaQuestion } from '../types.ts';

/** `java` trivia, category `herencia-y-errores`. Ids: `java-herencia-y-errores-NNN`. */
export const questions: TriviaQuestion[] = [
	{
		id: 'java-herencia-y-errores-001',
		category: 'herencia-y-errores',
		lesson: '08-herencia-polimorfismo-y-sobrecarga',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: 'Una clase Java puede escribir `extends A, B` para heredar de dos clases a la vez.', en: 'A Java class can write `extends A, B` to inherit from two classes at once.' },
		correctAnswer: false,
		explanation: { es: 'Java tiene herencia simple: una clase extiende a una sola clase. Para combinar capacidades se usan interfaces.', en: 'Java has single inheritance: a class extends only one class. Interfaces are used to combine capabilities.' },
	},
	{
		id: 'java-herencia-y-errores-002',
		category: 'herencia-y-errores',
		lesson: '08-herencia-polimorfismo-y-sobrecarga',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué ocurre al compilar este código?', en: 'What happens when this code is compiled?' },
		code: `class Base {
	Base(String s) { }
}
class Derived extends Base {
	Derived() { }
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Compila, y el parámetro queda en `null`', en: 'It compiles, and the parameter stays `null`' } },
			{ id: 'b', text: { es: 'Error de compilación: falta un constructor sin argumentos en `Base`', en: 'Compile error: `Base` has no no-argument constructor' } },
			{ id: 'c', text: { es: 'Compila, pero falla al ejecutar `new Derived()`', en: 'It compiles, but fails when running `new Derived()`' } },
			{ id: 'd', text: { es: 'Compila: Java crea un constructor vacío en `Base`', en: 'It compiles: Java creates an empty constructor in `Base`' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'Java inserta `super()` sin argumentos, pero `Base` solo tiene un constructor con parámetro. Hay que llamar a `super(...)` de forma explícita.', en: 'Java inserts a no-argument `super()`, but `Base` only has a constructor with a parameter. You must call `super(...)` explicitly.' },
	},
	{
		id: 'java-herencia-y-errores-003',
		category: 'herencia-y-errores',
		lesson: '08-herencia-polimorfismo-y-sobrecarga',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: 'Sin `@Override`, un método con parámetros distintos a los del padre compila y se trata como un método nuevo.', en: 'Without `@Override`, a method whose parameters differ from the parent\'s compiles and is treated as a new method.' },
		correctAnswer: true,
		explanation: { es: 'Cambiar los parámetros ya no es sobrescribir. `@Override` convierte ese bug silencioso en un error de compilación.', en: 'Changing the parameters is no longer overriding. `@Override` turns that silent bug into a compile error.' },
	},
	{
		id: 'java-herencia-y-errores-004',
		category: 'herencia-y-errores',
		lesson: '08-herencia-polimorfismo-y-sobrecarga',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `class A {
	void hola() { System.out.println("A"); }
}
class B extends A {
	@Override
	void hola() { System.out.println("B"); }
}

A x = new B();
x.hola();`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`A`', en: '`A`' } },
			{ id: 'b', text: { es: 'Nada: error de compilación', en: 'Nothing: compile error' } },
			{ id: 'c', text: { es: '`B`', en: '`B`' } },
			{ id: 'd', text: { es: '`A` y luego `B`', en: '`A` and then `B`' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'La variable es de tipo `A`, pero el objeto es un `B`: el despacho dinámico ejecuta la versión sobrescrita de `B`.', en: 'The variable is of type `A`, but the object is a `B`: dynamic dispatch runs the overridden version in `B`.' },
	},
	{
		id: 'java-herencia-y-errores-005',
		category: 'herencia-y-errores',
		lesson: '08-herencia-polimorfismo-y-sobrecarga',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime `new B();`?', en: 'What does `new B();` print?' },
		code: `class A {
	A() { System.out.print("A"); }
}
class B extends A {
	B() { System.out.print("B"); }
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`AB`', en: '`AB`' } },
			{ id: 'b', text: { es: '`BA`', en: '`BA`' } },
			{ id: 'c', text: { es: '`B`', en: '`B`' } },
			{ id: 'd', text: { es: '`A`', en: '`A`' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'Al crear una subclase se ejecuta toda la cadena de constructores: primero el del padre (por el `super()` implícito) y después el propio.', en: 'Creating a subclass runs the whole constructor chain: the parent\'s first (through the implicit `super()`), then its own.' },
	},
	{
		id: 'java-herencia-y-errores-006',
		category: 'herencia-y-errores',
		lesson: '08-herencia-polimorfismo-y-sobrecarga',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: '`int calcular()` y `double calcular()` pueden convivir en la misma clase como sobrecarga.', en: '`int calcular()` and `double calcular()` can coexist in the same class as overloads.' },
		correctAnswer: false,
		explanation: { es: 'El tipo de retorno no cuenta para la sobrecarga: el compilador no podría decidir cuál llamar con `calcular();`.', en: 'The return type does not count for overloading: the compiler could not decide which one to call with `calcular();`.' },
	},
	{
		id: 'java-herencia-y-errores-007',
		category: 'herencia-y-errores',
		lesson: '09-clases-abstractas-interfaces-y-modelado',
		difficulty: 1,
		kind: 'single-choice',
		prompt: { es: '¿Qué pasa si se escribe `new Figura(...)` y `Figura` es una clase `abstract`?', en: 'What happens if you write `new Figura(...)` and `Figura` is an `abstract` class?' },
		options: [
			{ id: 'a', text: { es: 'Se crea el objeto con los métodos vacíos', en: 'The object is created with empty methods' } },
			{ id: 'b', text: { es: 'Compila, pero lanza una excepción al ejecutar', en: 'It compiles, but throws an exception at run time' } },
			{ id: 'c', text: { es: 'Se crea un objeto de alguna subclase', en: 'An object of some subclass is created' } },
			{ id: 'd', text: { es: 'Error de compilación', en: 'Compile error' } },
		],
		correctOptionId: 'd',
		explanation: { es: 'Una clase abstracta no se puede instanciar: solo existe para ser extendida.', en: 'An abstract class cannot be instantiated: it exists only to be extended.' },
	},
	{
		id: 'java-herencia-y-errores-008',
		category: 'herencia-y-errores',
		lesson: '09-clases-abstractas-interfaces-y-modelado',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: 'Una misma clase puede implementar varias interfaces a la vez.', en: 'A single class can implement several interfaces at once.' },
		correctAnswer: true,
		explanation: { es: 'Se declaran con `implements` separadas por comas; por eso las interfaces permiten combinar capacidades.', en: 'They are listed after `implements`, separated by commas; that is why interfaces let you combine capabilities.' },
	},
	{
		id: 'java-herencia-y-errores-009',
		category: 'herencia-y-errores',
		lesson: '09-clases-abstractas-interfaces-y-modelado',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '`Pato`, `Pez` y `Submarino` no comparten ancestro, pero los tres deben poder nadar. ¿Qué conviene?', en: '`Pato`, `Pez` and `Submarino` share no ancestor, but all three must be able to swim. What fits best?' },
		options: [
			{ id: 'a', text: { es: 'Una interfaz `Nadable` que los tres implementen', en: 'A `Nadable` interface that all three implement' } },
			{ id: 'b', text: { es: 'Una clase abstracta `Nadador` de la que hereden los tres', en: 'An abstract class `Nadador` that all three extend' } },
			{ id: 'c', text: { es: 'Copiar `nadar()` en cada clase, sin contrato común', en: 'Copy `nadar()` into each class, with no shared contract' } },
			{ id: 'd', text: { es: 'Hacer que `Submarino` extienda a `Pato`', en: 'Make `Submarino` extend `Pato`' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'La interfaz expresa una capacidad ("es capaz de") y no consume el único `extends` de cada clase.', en: 'An interface expresses a capability ("is able to") and does not use up each class\'s only `extends`.' },
	},
	{
		id: 'java-herencia-y-errores-010',
		category: 'herencia-y-errores',
		lesson: '09-clases-abstractas-interfaces-y-modelado',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: 'Un método `static` de una interfaz se hereda y puede invocarse desde una instancia de la clase que la implementa.', en: 'A `static` method of an interface is inherited and can be called from an instance of the implementing class.' },
		correctAnswer: false,
		explanation: { es: 'Los `static` de una interfaz no se heredan: se invocan siempre con el nombre de la interfaz, como `Pagable.esMontoValido(500)`.', en: 'Static methods of an interface are not inherited: they are always called through the interface name, like `Pagable.esMontoValido(500)`.' },
	},
	{
		id: 'java-herencia-y-errores-011',
		category: 'herencia-y-errores',
		lesson: '09-clases-abstractas-interfaces-y-modelado',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: 'Una clase concreta `Hija` extiende una clase abstracta y no implementa uno de sus métodos abstractos. ¿Qué exige Java?', en: 'A concrete class `Hija` extends an abstract class and does not implement one of its abstract methods. What does Java require?' },
		options: [
			{ id: 'a', text: { es: 'Nada: el método queda vacío', en: 'Nothing: the method stays empty' } },
			{ id: 'b', text: { es: 'Que `Hija` lance una excepción al llamarlo', en: 'That `Hija` throws an exception when it is called' } },
			{ id: 'c', text: { es: 'Que `Hija` se declare `abstract` también', en: 'That `Hija` is declared `abstract` too' } },
			{ id: 'd', text: { es: 'Que el método se marque como `default`', en: 'That the method is marked `default`' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'Java no permite una clase concreta con huecos: o implementa todos los métodos abstractos o es abstracta ella también.', en: 'Java does not allow a concrete class with gaps: it either implements every abstract method or is abstract itself.' },
	},
	{
		id: 'java-herencia-y-errores-012',
		category: 'herencia-y-errores',
		lesson: '09-clases-abstractas-interfaces-y-modelado',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `abstract class F {
	abstract int sides();
	void describir() { System.out.println("n=" + sides()); }
}
class T extends F {
	int sides() { return 3; }
}

new T().describir();`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Error de compilación: `describir` usa un método sin cuerpo', en: 'Compile error: `describir` uses a method with no body' } },
			{ id: 'b', text: { es: '`n=3`', en: '`n=3`' } },
			{ id: 'c', text: { es: '`n=0`', en: '`n=0`' } },
			{ id: 'd', text: { es: '`n=null`', en: '`n=null`' } },
		],
		correctOptionId: 'b',
		explanation: { es: '`describir()` es un método concreto que llama al abstracto; en ejecución se usa la implementación de `T`, que devuelve 3.', en: '`describir()` is a concrete method that calls the abstract one; at run time `T`\'s implementation is used, and it returns 3.' },
	},
	{
		id: 'java-herencia-y-errores-013',
		category: 'herencia-y-errores',
		lesson: '09-clases-abstractas-interfaces-y-modelado',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: 'En una composición, el contenedor crea sus partes en su propio constructor y no las expone hacia afuera.', en: 'In a composition, the container creates its parts in its own constructor and does not expose them.' },
		correctAnswer: true,
		explanation: { es: 'Esa es la diferencia con la agregación, donde las partes llegan de afuera y sobreviven al contenedor.', en: 'That is the difference from aggregation, where the parts come from outside and outlive the container.' },
	},
	{
		id: 'java-herencia-y-errores-014',
		category: 'herencia-y-errores',
		lesson: '10-excepciones-y-manejo-de-errores',
		difficulty: 1,
		kind: 'single-choice',
		prompt: { es: '¿De qué clase deben heredar las excepciones propias para ser *unchecked*?', en: 'Which class must custom exceptions extend to be *unchecked*?' },
		options: [
			{ id: 'a', text: { es: '`Exception`', en: '`Exception`' } },
			{ id: 'b', text: { es: '`Throwable`', en: '`Throwable`' } },
			{ id: 'c', text: { es: '`IOException`', en: '`IOException`' } },
			{ id: 'd', text: { es: '`RuntimeException`', en: '`RuntimeException`' } },
		],
		correctOptionId: 'd',
		explanation: { es: 'Las unchecked son `RuntimeException` y sus hijas; extender `Exception` directamente produce una checked.', en: 'Unchecked exceptions are `RuntimeException` and its children; extending `Exception` directly gives a checked one.' },
	},
	{
		id: 'java-herencia-y-errores-015',
		category: 'herencia-y-errores',
		lesson: '10-excepciones-y-manejo-de-errores',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: 'El bloque `finally` se ejecuta tanto si hubo excepción como si no.', en: 'The `finally` block runs whether or not an exception was thrown.' },
		correctAnswer: true,
		explanation: { es: '`finally` es lo que hay que hacer sí o sí, pase lo que pase en el `try`.', en: '`finally` is what must be done no matter what happens in the `try`.' },
	},
	{
		id: 'java-herencia-y-errores-016',
		category: 'herencia-y-errores',
		lesson: '10-excepciones-y-manejo-de-errores',
		difficulty: 1,
		kind: 'single-choice',
		prompt: { es: '¿Qué garantiza `try-with-resources`?', en: 'What does `try-with-resources` guarantee?' },
		options: [
			{ id: 'a', text: { es: 'Que el `try` nunca lance excepciones', en: 'That the `try` never throws exceptions' } },
			{ id: 'b', text: { es: 'Que el recurso se cierre solo, aunque algo falle', en: 'That the resource is closed automatically, even if something fails' } },
			{ id: 'c', text: { es: 'Que el recurso se abra más rápido', en: 'That the resource opens faster' } },
			{ id: 'd', text: { es: 'Que no haga falta escribir ningún `catch`', en: 'That no `catch` ever has to be written' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'Cierra automáticamente los recursos `AutoCloseable`, así no hay forma de olvidarse el `close()`.', en: 'It automatically closes `AutoCloseable` resources, so there is no way to forget `close()`.' },
	},
	{
		id: 'java-herencia-y-errores-017',
		category: 'herencia-y-errores',
		lesson: '10-excepciones-y-manejo-de-errores',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `try {
	System.out.println("A");
	int x = 10 / 0;
	System.out.println("B");
} catch (ArithmeticException e) {
	System.out.println("C");
}
System.out.println("D");`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`A`, `C`, `D`', en: '`A`, `C`, `D`' } },
			{ id: 'b', text: { es: '`A`, `B`, `C`, `D`', en: '`A`, `B`, `C`, `D`' } },
			{ id: 'c', text: { es: '`A`, `B`, `D`', en: '`A`, `B`, `D`' } },
			{ id: 'd', text: { es: '`A`, `D`', en: '`A`, `D`' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'La excepción se lanza en la división: `B` nunca se ejecuta, el `catch` imprime `C` y luego el programa sigue con `D`.', en: 'The exception is thrown at the division: `B` never runs, the `catch` prints `C`, and the program then continues with `D`.' },
	},
	{
		id: 'java-herencia-y-errores-018',
		category: 'herencia-y-errores',
		lesson: '10-excepciones-y-manejo-de-errores',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: '`throws` es la sentencia que lanza la excepción dentro del cuerpo de un método.', en: '`throws` is the statement that throws the exception inside a method body.' },
		correctAnswer: false,
		explanation: { es: '`throw` es la acción de lanzar; `throws` se escribe en la firma para declarar que el método no se hace cargo.', en: '`throw` is the action of throwing; `throws` goes in the signature to declare that the method does not handle it.' },
	},
	{
		id: 'java-herencia-y-errores-019',
		category: 'herencia-y-errores',
		lesson: '10-excepciones-y-manejo-de-errores',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `try {
	Integer.parseInt("hola");
} catch (NumberFormatException e) {
	System.out.print("N");
} catch (IllegalArgumentException e) {
	System.out.print("I");
} catch (Exception e) {
	System.out.print("E");
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`E`', en: '`E`' } },
			{ id: 'b', text: { es: '`I`', en: '`I`' } },
			{ id: 'c', text: { es: '`N`', en: '`N`' } },
			{ id: 'd', text: { es: '`NIE`', en: '`NIE`' } },
		],
		correctOptionId: 'c',
		explanation: { es: '`Integer.parseInt("hola")` lanza `NumberFormatException`. Se ejecuta solo el primer `catch` que coincide.', en: '`Integer.parseInt("hola")` throws `NumberFormatException`. Only the first matching `catch` runs.' },
	},
	{
		id: 'java-herencia-y-errores-020',
		category: 'herencia-y-errores',
		lesson: '10-excepciones-y-manejo-de-errores',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué ocurre al ejecutar `System.out.println(f());`?', en: 'What happens when `System.out.println(f());` runs?' },
		code: `static int f() {
	try {
		throw new IllegalStateException("x");
	} finally {
		return 0;
	}
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Lanza `IllegalStateException`', en: 'It throws `IllegalStateException`' } },
			{ id: 'b', text: { es: 'No compila', en: 'It does not compile' } },
			{ id: 'c', text: { es: 'Imprime `null`', en: 'It prints `null`' } },
			{ id: 'd', text: { es: 'Imprime `0`', en: 'It prints `0`' } },
		],
		correctOptionId: 'd',
		explanation: { es: 'El `return` dentro de `finally` descarta la excepción que viajaba: nadie se entera y el método devuelve 0.', en: 'The `return` inside `finally` discards the exception in flight: nobody finds out and the method returns 0.' },
	},
];
