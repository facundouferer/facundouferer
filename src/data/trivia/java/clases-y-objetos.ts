import type { TriviaQuestion } from '../types.ts';

/** `java` trivia, category `clases-y-objetos`. Ids: `java-clases-y-objetos-NNN`. */
export const questions: TriviaQuestion[] = [
	// --- 06-introduccion-y-pilares-poo ---
	{
		id: 'java-clases-y-objetos-001',
		category: 'clases-y-objetos',
		lesson: '06-introduccion-y-pilares-poo',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué pilar de la POO oculta el estado interno de un objeto y lo expone solo mediante una interfaz pública controlada?',
			en: "Which OOP pillar hides an object's internal state and exposes it only through a controlled public interface?",
		},
		options: [
			{ id: 'a', text: { es: 'Abstracción', en: 'Abstraction' } },
			{ id: 'b', text: { es: 'Encapsulamiento', en: 'Encapsulation' } },
			{ id: 'c', text: { es: 'Herencia', en: 'Inheritance' } },
			{ id: 'd', text: { es: 'Polimorfismo', en: 'Polymorphism' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'El encapsulamiento protege el estado y solo permite modificarlo a través de métodos públicos, como getters y setters con validaciones.',
			en: 'Encapsulation protects the state and only allows changing it through public methods, such as getters and setters with validation.',
		},
	},
	{
		id: 'java-clases-y-objetos-002',
		category: 'clases-y-objetos',
		lesson: '06-introduccion-y-pilares-poo',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'La herencia establece una relación del tipo "es un" entre una subclase y su superclase.',
			en: 'Inheritance establishes an "is a" relationship between a subclass and its superclass.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Un `Perro` es un `Animal`: la subclase adquiere las propiedades y los métodos de la superclase.',
			en: 'A `Perro` is an `Animal`: the subclass acquires the properties and methods of the superclass.',
		},
	},
	{
		id: 'java-clases-y-objetos-003',
		category: 'clases-y-objetos',
		lesson: '06-introduccion-y-pilares-poo',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `public class Animal {
    protected String nombre;
    public Animal(String nombre) { this.nombre = nombre; }
    public void hacerSonido() {
        System.out.println("El animal emite un sonido indeterminado.");
    }
}
public class Perro extends Animal {
    public Perro(String nombre) { super(nombre); }
    @Override
    public void hacerSonido() {
        System.out.println(nombre + " dice: ¡Guau, guau!");
    }
}
// en main:
Animal a = new Perro("Firulais");
a.hacerSonido();`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Nada: no compila', en: 'Nothing: it does not compile' } },
			{ id: 'b', text: { es: 'El animal emite un sonido indeterminado.', en: 'El animal emite un sonido indeterminado.' } },
			{ id: 'c', text: { es: 'Firulais dice: ¡Guau, guau!', en: 'Firulais dice: ¡Guau, guau!' } },
			{ id: 'd', text: { es: 'null dice: ¡Guau, guau!', en: 'null dice: ¡Guau, guau!' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'La JVM ejecuta la implementación del objeto real (`Perro`), no la del tipo de la variable. El nombre llegó por `super(nombre)`.',
			en: "The JVM runs the implementation of the real object (`Perro`), not the one of the variable's type. The name arrived through `super(nombre)`.",
		},
	},
	{
		id: 'java-clases-y-objetos-004',
		category: 'clases-y-objetos',
		lesson: '06-introduccion-y-pilares-poo',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'La abstracción consiste en modelar todos los detalles de implementación de una entidad del mundo real.',
			en: 'Abstraction consists of modeling every implementation detail of a real-world entity.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Es lo contrario: la abstracción modela solo las características esenciales y omite los detalles irrelevantes para el dominio.',
			en: 'It is the opposite: abstraction models only the essential characteristics and leaves out the details that are irrelevant to the domain.',
		},
	},
	// --- 07-fundamentos-poo-clases-y-objetos ---
	{
		id: 'java-clases-y-objetos-005',
		category: 'clases-y-objetos',
		lesson: '07-fundamentos-poo-clases-y-objetos',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: 'En la metáfora del arquitecto, ¿qué representa el plano de la casa?',
			en: "In the architect metaphor, what does the house's blueprint represent?",
		},
		options: [
			{ id: 'a', text: { es: 'La clase', en: 'The class' } },
			{ id: 'b', text: { es: 'El objeto', en: 'The object' } },
			{ id: 'c', text: { es: 'La variable de referencia', en: 'The reference variable' } },
			{ id: 'd', text: { es: 'El Heap', en: 'The Heap' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'La clase es el plano o molde; los objetos son las casas concretas que se construyen a partir de él.',
			en: 'The class is the blueprint or mold; objects are the concrete houses built from it.',
		},
	},
	{
		id: 'java-clases-y-objetos-006',
		category: 'clases-y-objetos',
		lesson: '07-fundamentos-poo-clases-y-objetos',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: 'Tras `new Persona()`, ¿qué valor tiene un atributo `String nombre` que nadie inicializó?',
			en: 'After `new Persona()`, what value does an uninitialized `String nombre` attribute hold?',
		},
		options: [
			{ id: 'a', text: { es: 'Una cadena vacía', en: 'An empty string' } },
			{ id: 'b', text: { es: 'El texto "null"', en: 'The text "null"' } },
			{ id: 'c', text: { es: '0', en: '0' } },
			{ id: 'd', text: { es: 'null', en: 'null' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Las referencias a objetos, como `String`, arrancan en `null`; los números en `0` y los `boolean` en `false`.',
			en: 'References to objects, such as `String`, start as `null`; numbers start at `0` and `boolean` at `false`.',
		},
	},
	{
		id: 'java-clases-y-objetos-007',
		category: 'clases-y-objetos',
		lesson: '07-fundamentos-poo-clases-y-objetos',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `Persona p1 = new Persona();
p1.nombre = "Ana";
Persona p2 = p1;
p2.nombre = "Ana María";
System.out.println(p1.nombre);`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Ana María', en: 'Ana María' } },
			{ id: 'b', text: { es: 'Ana', en: 'Ana' } },
			{ id: 'c', text: { es: 'null', en: 'null' } },
			{ id: 'd', text: { es: 'Error de compilación', en: 'Compilation error' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`Persona p2 = p1;` copia la referencia, no el objeto: ambas variables apuntan al mismo objeto en el Heap.',
			en: '`Persona p2 = p1;` copies the reference, not the object: both variables point to the same object on the Heap.',
		},
	},
	{
		id: 'java-clases-y-objetos-008',
		category: 'clases-y-objetos',
		lesson: '07-fundamentos-poo-clases-y-objetos',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Dentro de un método de instancia, `this` es una referencia al objeto que está ejecutando ese método.',
			en: 'Inside an instance method, `this` is a reference to the object that is running that method.',
		},
		correctAnswer: true,
		explanation: {
			es: '`this` es una referencia implícita al objeto actual, y sirve, por ejemplo, para distinguir un atributo de un parámetro con el mismo nombre.',
			en: '`this` is an implicit reference to the current object, and it helps, for example, to tell an attribute from a parameter with the same name.',
		},
	},
	{
		id: 'java-clases-y-objetos-009',
		category: 'clases-y-objetos',
		lesson: '07-fundamentos-poo-clases-y-objetos',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: 'Al ejecutar `new`, ¿cuál es el primer paso que realiza la JVM?',
			en: 'When `new` runs, what is the first step the JVM performs?',
		},
		options: [
			{ id: 'a', text: { es: 'Ejecutar el cuerpo del constructor', en: 'Run the constructor body' } },
			{ id: 'b', text: { es: 'Reservar memoria para el objeto en el Heap', en: 'Reserve memory for the object on the Heap' } },
			{ id: 'c', text: { es: 'Guardar la referencia en la variable del Stack', en: 'Store the reference in the Stack variable' } },
			{ id: 'd', text: { es: 'Asignar los valores que pasó el programador', en: 'Assign the values the programmer passed in' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Primero se reserva el bloque en el Heap, luego se ponen los valores por defecto, después corre el constructor y al final se asigna la referencia.',
			en: 'First the block is reserved on the Heap, then default values are set, then the constructor runs, and finally the reference is assigned.',
		},
	},
	// --- 07-constructores-y-encapsulamiento ---
	{
		id: 'java-clases-y-objetos-010',
		category: 'clases-y-objetos',
		lesson: '07-constructores-y-encapsulamiento',
		difficulty: 1,
		kind: 'single-choice',
		prompt: { es: '¿Cómo se reconoce un constructor en Java?', en: 'How do you recognize a constructor in Java?' },
		options: [
			{ id: 'a', text: { es: 'Se llama `init` y devuelve `void`', en: 'It is named `init` and returns `void`' } },
			{ id: 'b', text: { es: 'Se llama igual que la clase y devuelve `void`', en: 'It has the same name as the class and returns `void`' } },
			{ id: 'c', text: { es: 'Se llama igual que la clase y no declara tipo de retorno', en: 'It has the same name as the class and declares no return type' } },
			{ id: 'd', text: { es: 'Es cualquier método `public` de la clase', en: 'It is any `public` method of the class' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Un constructor lleva exactamente el nombre de la clase y no declara tipo de retorno, ni siquiera `void`.',
			en: 'A constructor has exactly the class name and declares no return type, not even `void`.',
		},
	},
	{
		id: 'java-clases-y-objetos-011',
		category: 'clases-y-objetos',
		lesson: '07-constructores-y-encapsulamiento',
		difficulty: 3,
		kind: 'true-false',
		prompt: { es: '¿Este código compila sin errores?', en: 'Does this code compile without errors?' },
		code: `public class Persona {
    private String nombre;
    public Persona(String nombre) {
        this.nombre = nombre;
    }
}
// en main:
Persona p = new Persona();`,
		codeLanguage: 'java',
		correctAnswer: false,
		explanation: {
			es: 'Al escribir un constructor propio desaparece el constructor por defecto, así que `new Persona()` es un error de compilación.',
			en: 'Writing your own constructor removes the default constructor, so `new Persona()` is a compilation error.',
		},
	},
	{
		id: 'java-clases-y-objetos-012',
		category: 'clases-y-objetos',
		lesson: '07-constructores-y-encapsulamiento',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `public class Estudiante {
    private String nombre;
    public void setNombre(String nombre) {
        nombre = nombre;
    }
    public String getNombre() {
        return nombre;
    }
}
// en main:
Estudiante e = new Estudiante();
e.setNombre("Ana");
System.out.println(e.getNombre());`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Ana', en: 'Ana' } },
			{ id: 'b', text: { es: 'Una línea vacía', en: 'An empty line' } },
			{ id: 'c', text: { es: 'Error de compilación', en: 'Compilation error' } },
			{ id: 'd', text: { es: 'null', en: 'null' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Sin `this`, el parámetro se asigna a sí mismo y el atributo nunca cambia: sigue en `null`. Compila sin avisos.',
			en: 'Without `this`, the parameter is assigned to itself and the attribute never changes: it stays `null`. It compiles without warnings.',
		},
	},
	{
		id: 'java-clases-y-objetos-013',
		category: 'clases-y-objetos',
		lesson: '07-constructores-y-encapsulamiento',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Dónde debe ubicarse la llamada `this(...)` dentro de un constructor (hasta Java 24)?',
			en: 'Where must the `this(...)` call be placed inside a constructor (up to Java 24)?',
		},
		options: [
			{ id: 'a', text: { es: 'Como primera sentencia', en: 'As the first statement' } },
			{ id: 'b', text: { es: 'Como última sentencia', en: 'As the last statement' } },
			{ id: 'c', text: { es: 'En cualquier lugar, tras validar', en: 'Anywhere, after validating' } },
			{ id: 'd', text: { es: 'Dentro de un bloque `if`', en: 'Inside an `if` block' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'Hasta Java 24, el compilador exige que `this(...)` sea la primera sentencia: no puede haber nada antes, ni siquiera un `println`. Desde Java 25 se permiten sentencias previas que no usen el objeto en construcción.',
			en: 'Up to Java 24, the compiler requires `this(...)` to be the first statement: nothing can come before it, not even a `println`. Since Java 25, statements that do not use the object under construction are allowed before it.',
		},
	},
	{
		id: 'java-clases-y-objetos-014',
		category: 'clases-y-objetos',
		lesson: '07-constructores-y-encapsulamiento',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué modificador permite acceso desde la misma clase, el mismo paquete y las subclases de otros paquetes, pero no desde cualquier clase?',
			en: 'Which modifier allows access from the same class, the same package and subclasses in other packages, but not from any class?',
		},
		options: [
			{ id: 'a', text: { es: '`private`', en: '`private`' } },
			{ id: 'b', text: { es: '`protected`', en: '`protected`' } },
			{ id: 'c', text: { es: '`public`', en: '`public`' } },
			{ id: 'd', text: { es: 'Sin modificador', en: 'No modifier' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: '`protected` abre el acceso hasta las subclases de otros paquetes; `public` es el único que llega a cualquier clase.',
			en: '`protected` opens access up to subclasses in other packages; `public` is the only one that reaches any class.',
		},
	},
	{
		id: 'java-clases-y-objetos-015',
		category: 'clases-y-objetos',
		lesson: '07-constructores-y-encapsulamiento',
		difficulty: 3,
		kind: 'true-false',
		prompt: {
			es: 'Si un atributo array es `private`, un getter que devuelve ese mismo array sin copiarlo mantiene el encapsulamiento.',
			en: 'If an array attribute is `private`, a getter that returns that same array without copying it keeps encapsulation intact.',
		},
		correctAnswer: false,
		explanation: {
			es: '`private` protege el campo, no el objeto al que apunta: quien recibe la referencia puede modificar el array interno.',
			en: '`private` protects the field, not the object it points to: whoever receives the reference can modify the internal array.',
		},
	},
	{
		id: 'java-clases-y-objetos-016',
		category: 'clases-y-objetos',
		lesson: '07-constructores-y-encapsulamiento',
		difficulty: 3,
		kind: 'true-false',
		prompt: {
			es: 'Un `public void Producto(String nombre)` dentro de la clase `Producto` se compila como un método común, no como un constructor.',
			en: 'A `public void Producto(String nombre)` inside the `Producto` class compiles as a regular method, not as a constructor.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Al declarar un tipo de retorno deja de ser constructor: Java lo toma como un método llamado `Producto` y no avisa del error.',
			en: 'Declaring a return type means it is no longer a constructor: Java treats it as a method named `Producto` and gives no warning.',
		},
	},
	// --- 09-arrays-de-objetos ---
	{
		id: 'java-clases-y-objetos-017',
		category: 'clases-y-objetos',
		lesson: '09-arrays-de-objetos',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué ocurre al ejecutar este código?', en: 'What happens when this code runs?' },
		code: `Persona[] personas = new Persona[3];
personas[0] = new Persona("Laura", 28);
for (Persona p : personas) {
    System.out.println(p.getNombre());
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Imprime Laura y dos líneas con null', en: 'Prints Laura and two lines with null' } },
			{ id: 'b', text: { es: 'Imprime solo Laura y termina bien', en: 'Prints only Laura and ends normally' } },
			{ id: 'c', text: { es: 'Imprime Laura y luego lanza NullPointerException', en: 'Prints Laura and then throws NullPointerException' } },
			{ id: 'd', text: { es: 'No compila', en: 'It does not compile' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Las casillas 1 y 2 quedaron en `null`: en la segunda vuelta, `p.getNombre()` lanza `NullPointerException`.',
			en: 'Slots 1 and 2 stayed `null`: on the second iteration, `p.getNombre()` throws `NullPointerException`.',
		},
	},
	{
		id: 'java-clases-y-objetos-018',
		category: 'clases-y-objetos',
		lesson: '09-arrays-de-objetos',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: 'Con este código, ¿la última línea imprime `true`?', en: 'With this code, does the last line print `true`?' },
		code: `Persona[] equipo = { new Persona("Laura", 28), new Persona("Carlos", 35) };
Persona[] copia = Arrays.copyOf(equipo, equipo.length);
System.out.println(copia[0] == equipo[0]);`,
		codeLanguage: 'java',
		correctAnswer: true,
		explanation: {
			es: '`Arrays.copyOf` copia las referencias, no los objetos: ambos arrays comparten las mismas instancias de `Persona`.',
			en: '`Arrays.copyOf` copies the references, not the objects: both arrays share the same `Persona` instances.',
		},
	},
	{
		id: 'java-clases-y-objetos-019',
		category: 'clases-y-objetos',
		lesson: '09-arrays-de-objetos',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'La instrucción `new Persona[3]` crea tres objetos `Persona`.',
			en: 'The statement `new Persona[3]` creates three `Persona` objects.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Solo reserva tres casillas vacías (`null`) capaces de apuntar a una `Persona`; los objetos hay que crearlos aparte.',
			en: 'It only reserves three empty (`null`) slots able to point to a `Persona`; the objects must be created separately.',
		},
	},
	{
		id: 'java-clases-y-objetos-020',
		category: 'clases-y-objetos',
		lesson: '09-arrays-de-objetos',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `Persona[] equipo = {
    new Persona("Laura", 28),
    new Persona("Carlos", 35)
};
equipo[1] = equipo[0];
System.out.println(equipo[1].getNombre());`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Carlos', en: 'Carlos' } },
			{ id: 'b', text: { es: 'null', en: 'null' } },
			{ id: 'c', text: { es: 'NullPointerException', en: 'NullPointerException' } },
			{ id: 'd', text: { es: 'Laura', en: 'Laura' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Asignar una casilla a otra copia la referencia: ahora `equipo[1]` apunta al mismo objeto que `equipo[0]`, el de Laura.',
			en: 'Assigning one slot to another copies the reference: now `equipo[1]` points to the same object as `equipo[0]`, Laura.',
		},
	},
];
