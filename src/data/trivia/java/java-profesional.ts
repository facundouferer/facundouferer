import type { TriviaQuestion } from '../types.ts';

/** `java` trivia, category `java-profesional`. Ids: `java-java-profesional-NNN`. */
export const questions: TriviaQuestion[] = [
	{
		id: 'java-java-profesional-001',
		category: 'java-profesional',
		lesson: '17-archivos-persistencia-y-empaquetado-jar',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué lectura usa UTF-8 por defecto, sin depender del sistema operativo?',
			en: 'Which read uses UTF-8 by default, regardless of the operating system?',
		},
		options: [
			{ id: 'a', text: { es: '`new FileReader("datos.txt")`', en: '`new FileReader("datos.txt")`' } },
			{ id: 'b', text: { es: '`Files.readString(ruta)`', en: '`Files.readString(ruta)`' } },
			{ id: 'c', text: { es: '`new FileWriter("datos.txt")`', en: '`new FileWriter("datos.txt")`' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: '`Files.readString` lee en UTF-8 por defecto. `FileReader` y `FileWriter` sin charset usan la codificación del sistema y pueden romper tildes y `ñ` en otra máquina.',
			en: '`Files.readString` reads UTF-8 by default. `FileReader` and `FileWriter` without a charset use the system encoding and can garble accents and `ñ` on another machine.',
		},
	},
	{
		id: 'java-java-profesional-002',
		category: 'java-profesional',
		lesson: '17-archivos-persistencia-y-empaquetado-jar',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Un campo `transient` no se guarda al serializar y, al deserializar, queda en `null` o `0`.',
			en: 'A `transient` field is not saved on serialization and comes back as `null` or `0` on deserialization.',
		},
		correctAnswer: true,
		explanation: {
			es: '`transient` excluye el campo. Es lo correcto para contraseñas, conexiones abiertas y cachés.',
			en: '`transient` excludes the field. It is the right choice for passwords, open connections and caches.',
		},
	},
	{
		id: 'java-java-profesional-003',
		category: 'java-profesional',
		lesson: '17-archivos-persistencia-y-empaquetado-jar',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Al deserializar un objeto, Java vuelve a ejecutar su constructor y repite las validaciones.',
			en: 'When an object is deserialized, Java runs its constructor again and repeats the validations.',
		},
		correctAnswer: false,
		explanation: {
			es: 'El constructor no corre: Java reconstruye el objeto campo por campo, así que las validaciones del constructor no se aplican.',
			en: 'The constructor does not run: Java rebuilds the object field by field, so the constructor validations are not applied.',
		},
	},
	{
		id: 'java-java-profesional-004',
		category: 'java-profesional',
		lesson: '17-archivos-persistencia-y-empaquetado-jar',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: 'Hay que contar las líneas `ERROR` de un log de 2 GB sin agotar la RAM. ¿Qué conviene?',
			en: 'You must count the `ERROR` lines in a 2 GB log without exhausting RAM. What fits best?',
		},
		options: [
			{ id: 'a', text: { es: '`Files.readAllLines(ruta)` y filtrar la lista', en: '`Files.readAllLines(ruta)` and filter the list' } },
			{ id: 'b', text: { es: '`Files.readString(ruta)` y buscar con `contains`', en: '`Files.readString(ruta)` and search with `contains`' } },
			{ id: 'c', text: { es: '`FileReader` sin charset y sin buffer', en: '`FileReader` without a charset or a buffer' } },
			{ id: 'd', text: { es: '`Files.lines()` dentro de un `try-with-resources`', en: '`Files.lines()` inside a `try-with-resources`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: '`Files.lines()` devuelve un stream perezoso que procesa línea por línea sin cargar todo en memoria; hay que cerrarlo con `try-with-resources`.',
			en: '`Files.lines()` returns a lazy stream that processes line by line without loading everything into memory; it must be closed with `try-with-resources`.',
		},
	},
	{
		id: 'java-java-profesional-005',
		category: 'java-profesional',
		lesson: '17-archivos-persistencia-y-empaquetado-jar',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este programa?',
			en: 'What does this program print?',
		},
		code: `Path p = Path.of("nota.txt");
Files.writeString(p, "A");
Files.writeString(p, "B");
Files.writeString(p, "C", StandardOpenOption.APPEND);
System.out.println(Files.readString(p));`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`BC`', en: '`BC`' } },
			{ id: 'b', text: { es: '`ABC`', en: '`ABC`' } },
			{ id: 'c', text: { es: '`C`', en: '`C`' } },
			{ id: 'd', text: { es: '`B`', en: '`B`' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`writeString` sin opciones sobrescribe: tras la segunda llamada el archivo contiene `B`. Con `APPEND` se agrega `C` al final, y queda `BC`.',
			en: '`writeString` without options overwrites: after the second call the file holds `B`. With `APPEND`, `C` is added at the end, giving `BC`.',
		},
	},
	{
		id: 'java-java-profesional-006',
		category: 'java-profesional',
		lesson: '17-archivos-persistencia-y-empaquetado-jar',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '`java -jar app.jar` responde "no main manifest attribute". ¿Qué falta?',
			en: '`java -jar app.jar` answers "no main manifest attribute". What is missing?',
		},
		options: [
			{ id: 'a', text: { es: 'Un `serialVersionUID` en la clase principal', en: 'A `serialVersionUID` in the main class' } },
			{ id: 'b', text: { es: 'La bandera `v` al crear el JAR', en: 'The `v` flag when creating the JAR' } },
			{ id: 'c', text: { es: 'La clase principal declarada en el manifiesto (`jar cvfe`)', en: 'The main class declared in the manifest (`jar cvfe`)' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Sin `Main-Class` en el manifiesto el JAR no es ejecutable. La bandera `e` de `jar cvfe` declara la clase principal.',
			en: 'Without `Main-Class` in the manifest the JAR is not executable. The `e` flag of `jar cvfe` declares the main class.',
		},
	},
	{
		id: 'java-java-profesional-007',
		category: 'java-profesional',
		lesson: '17-archivos-persistencia-y-empaquetado-jar',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: 'Se serializa un `Usuario` y se lee de vuelta. ¿Qué imprime el último `println`?',
			en: 'A `Usuario` is serialized and read back. What does the last `println` print?',
		},
		code: `class Usuario implements Serializable {
    private static final long serialVersionUID = 1L;
    String nombre = "Ana";
    transient int intentos = 3;
}
// se escribe con ObjectOutputStream y se lee con ObjectInputStream
System.out.println(leido.nombre + " " + leido.intentos);`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`Ana 3`', en: '`Ana 3`' } },
			{ id: 'b', text: { es: '`Ana 0`', en: '`Ana 0`' } },
			{ id: 'c', text: { es: '`null 0`', en: '`null 0`' } },
			{ id: 'd', text: { es: 'Lanza `NotSerializableException`', en: 'Throws `NotSerializableException`' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: '`nombre` se guarda y vuelve como `Ana`. `intentos` es `transient`: no se guarda y, como el constructor no corre, queda en `0`.',
			en: '`nombre` is saved and comes back as `Ana`. `intentos` is `transient`: it is not saved and, since the constructor does not run, it stays at `0`.',
		},
	},
	{
		id: 'java-java-profesional-008',
		category: 'java-profesional',
		lesson: '19-programacion-concurrente-hilos-y-pools',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué imprime este programa?',
			en: 'What does this program print?',
		},
		code: `Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()));
t.setName("worker");
t.run();`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '`worker`', en: '`worker`' } },
			{ id: 'b', text: { es: '`Thread-0`', en: '`Thread-0`' } },
			{ id: 'c', text: { es: 'No imprime nada', en: 'Nothing is printed' } },
			{ id: 'd', text: { es: '`main`', en: '`main`' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Llamar a `run()` directamente no crea un hilo nuevo: la lambda corre en el hilo que llama, `main`. Hay que usar `start()`.',
			en: 'Calling `run()` directly does not create a new thread: the lambda runs on the calling thread, `main`. `start()` is required.',
		},
	},
	{
		id: 'java-java-profesional-009',
		category: 'java-profesional',
		lesson: '19-programacion-concurrente-hilos-y-pools',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'A diferencia de `Runnable`, un `Callable` puede devolver un valor y lanzar excepciones comprobadas.',
			en: 'Unlike `Runnable`, a `Callable` can return a value and throw checked exceptions.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Es justamente la diferencia: `Callable<V>` devuelve un `V` (que se recupera con un `Future`) y puede lanzar excepciones comprobadas.',
			en: 'That is exactly the difference: `Callable<V>` returns a `V` (retrieved through a `Future`) and may throw checked exceptions.',
		},
	},
	{
		id: 'java-java-profesional-010',
		category: 'java-profesional',
		lesson: '19-programacion-concurrente-hilos-y-pools',
		difficulty: 1,
		kind: 'single-choice',
		prompt: {
			es: '¿Por qué `count++` compartido entre hilos produce una condición de carrera?',
			en: 'Why does a shared `count++` cause a race condition?',
		},
		options: [
			{ id: 'a', text: { es: 'Son tres pasos (leer, sumar, escribir) y los hilos se pisan', en: 'It takes three steps (read, add, write) and threads overwrite each other' } },
			{ id: 'b', text: { es: 'Un `int` no puede usarse en varios hilos', en: 'An `int` cannot be used by several threads' } },
			{ id: 'c', text: { es: 'El Heap es privado de cada hilo', en: 'The Heap is private to each thread' } },
			{ id: 'd', text: { es: '`count++` corre siempre en el hilo `main`', en: '`count++` always runs on the `main` thread' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`count++` no es atómico: si dos hilos intercalan los tres pasos, uno sobrescribe el cambio del otro. El Heap es compartido; el Stack es el privado.',
			en: '`count++` is not atomic: if two threads interleave the three steps, one overwrites the other\'s change. The Heap is shared; the Stack is the private one.',
		},
	},
	{
		id: 'java-java-profesional-011',
		category: 'java-profesional',
		lesson: '19-programacion-concurrente-hilos-y-pools',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Llamar a `notify()` fuera de un bloque `synchronized` es válido: solo `wait()` exige tener el lock.',
			en: 'Calling `notify()` outside a `synchronized` block is valid: only `wait()` requires holding the lock.',
		},
		correctAnswer: false,
		explanation: {
			es: '`wait()`, `notify()` y `notifyAll()` exigen ser dueño del monitor; fuera de `synchronized` la JVM lanza `IllegalMonitorStateException`.',
			en: '`wait()`, `notify()` and `notifyAll()` all require owning the monitor; outside `synchronized` the JVM throws `IllegalMonitorStateException`.',
		},
	},
	{
		id: 'java-java-profesional-012',
		category: 'java-profesional',
		lesson: '19-programacion-concurrente-hilos-y-pools',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Por qué la condición de `wait()` se comprueba con `while` y no con `if`?',
			en: 'Why is the `wait()` condition checked with `while` instead of `if`?',
		},
		options: [
			{ id: 'a', text: { es: 'Porque `if` no compila dentro de `synchronized`', en: 'Because `if` does not compile inside `synchronized`' } },
			{ id: 'b', text: { es: 'Porque `while` libera el lock más rápido', en: 'Because `while` releases the lock faster' } },
			{ id: 'c', text: { es: 'Porque el hilo puede despertar sin que la condición sea cierta', en: 'Because the thread can wake up while the condition is still false' } },
			{ id: 'd', text: { es: 'Porque `notify()` solo funciona dentro de un `while`', en: 'Because `notify()` only works inside a `while`' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: 'Existen los despertares espurios y la condición puede haber sido consumida por otro hilo; el `while` la vuelve a verificar cada vez.',
			en: 'Spurious wakeups exist and another thread may have consumed the condition; the `while` re-checks it every time.',
		},
	},
	{
		id: 'java-java-profesional-013',
		category: 'java-profesional',
		lesson: '19-programacion-concurrente-hilos-y-pools',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: 'Dos hilos toman `LOCK_A` y `LOCK_B` en orden cruzado y se traban. ¿Qué evita el deadlock?',
			en: 'Two threads take `LOCK_A` and `LOCK_B` in crossed order and hang. What prevents the deadlock?',
		},
		options: [
			{ id: 'a', text: { es: 'Agregar más `Thread.sleep()` entre los locks', en: 'Adding more `Thread.sleep()` between the locks' } },
			{ id: 'b', text: { es: 'Que todos tomen los locks en el mismo orden: A y luego B', en: 'Having everyone take the locks in the same order: A, then B' } },
			{ id: 'c', text: { es: 'Cambiar `notifyAll()` por `notify()`', en: 'Replacing `notifyAll()` with `notify()`' } },
			{ id: 'd', text: { es: 'Subir la prioridad de uno de los hilos', en: 'Raising the priority of one of the threads' } },
		],
		correctOptionId: 'b',
		explanation: {
			es: 'Un orden consistente de adquisición rompe la espera circular, una de las cuatro condiciones de Coffman; sin ella no hay deadlock.',
			en: 'A consistent acquisition order breaks circular wait, one of the four Coffman conditions; without it there is no deadlock.',
		},
	},
	{
		id: 'java-java-profesional-014',
		category: 'java-profesional',
		lesson: '19-programacion-concurrente-hilos-y-pools',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: 'Con este código, ¿cuántos hilos distintos como máximo ejecutan las 5 tareas?',
			en: 'With this code, at most how many distinct threads run the 5 tasks?',
		},
		code: `ExecutorService pool = Executors.newFixedThreadPool(2);
for (int i = 0; i < 5; i++) {
    pool.submit(() -> System.out.println(Thread.currentThread().getName()));
}
pool.shutdown();`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '2 hilos, reutilizados por el pool', en: '2 threads, reused by the pool' } },
			{ id: 'b', text: { es: '5 hilos, uno por tarea', en: '5 threads, one per task' } },
			{ id: 'c', text: { es: '3 hilos, el promedio de las tareas', en: '3 threads, the average of the tasks' } },
			{ id: 'd', text: { es: '1 hilo, el `main`', en: '1 thread, `main`' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: '`newFixedThreadPool(2)` reutiliza dos hilos: las tareas sobrantes esperan en cola hasta que uno quede libre.',
			en: '`newFixedThreadPool(2)` reuses two threads: the remaining tasks wait in the queue until one is free.',
		},
	},
	{
		id: 'java-java-profesional-015',
		category: 'java-profesional',
		lesson: '19-acceso-a-bases-de-datos-jdbc',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: '¿Qué ocurre al ejecutar `ps.setLong(0, 7)`?',
			en: 'What happens when `ps.setLong(0, 7)` runs?',
		},
		code: `PreparedStatement ps = conn.prepareStatement(
    "SELECT id FROM productos WHERE id = ?");
ps.setLong(0, 7);`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'Asigna 7 al primer `?`', en: 'Binds 7 to the first `?`' } },
			{ id: 'b', text: { es: 'Asigna 7 al último `?`', en: 'Binds 7 to the last `?`' } },
			{ id: 'c', text: { es: 'Devuelve un `ResultSet` vacío', en: 'Returns an empty `ResultSet`' } },
			{ id: 'd', text: { es: 'Lanza `SQLException`: el índice 0 no existe', en: 'Throws `SQLException`: index 0 does not exist' } },
		],
		correctOptionId: 'd',
		explanation: {
			es: 'Los parámetros de JDBC empiezan en 1, no en 0; con el índice 0 se obtiene una `SQLException` por índice fuera de rango.',
			en: 'JDBC parameters start at 1, not 0; index 0 gives an `SQLException` for an out-of-range index.',
		},
	},
	{
		id: 'java-java-profesional-016',
		category: 'java-profesional',
		lesson: '19-acceso-a-bases-de-datos-jdbc',
		difficulty: 2,
		kind: 'true-false',
		prompt: {
			es: 'Con `PreparedStatement` y `?`, el dato del usuario no puede alterar la estructura de la consulta SQL.',
			en: 'With `PreparedStatement` and `?`, user data cannot change the structure of the SQL query.',
		},
		correctAnswer: true,
		explanation: {
			es: 'La estructura de la consulta queda fijada antes de que el dato exista, por eso evita la inyección SQL que produce la concatenación.',
			en: 'The query structure is fixed before the data exists, which is why it prevents the SQL injection that concatenation allows.',
		},
	},
	{
		id: 'java-java-profesional-017',
		category: 'java-profesional',
		lesson: '19-acceso-a-bases-de-datos-jdbc',
		difficulty: 2,
		kind: 'single-choice',
		prompt: {
			es: 'Un `UPDATE ... WHERE id = ? AND stock >= ?` devuelve 0 en `executeUpdate()`. ¿Qué significa?',
			en: 'An `UPDATE ... WHERE id = ? AND stock >= ?` returns 0 from `executeUpdate()`. What does it mean?',
		},
		options: [
			{ id: 'a', text: { es: 'Se actualizó la fila y el stock quedó en 0', en: 'The row was updated and stock became 0' } },
			{ id: 'b', text: { es: 'La transacción hizo rollback sola', en: 'The transaction rolled back on its own' } },
			{ id: 'c', text: { es: 'Ninguna fila cumplió: no existe o no alcanza el stock', en: 'No row matched: it does not exist or stock is not enough' } },
			{ id: 'd', text: { es: 'El `PreparedStatement` quedó sin cerrar', en: 'The `PreparedStatement` was left open' } },
		],
		correctOptionId: 'c',
		explanation: {
			es: '`executeUpdate()` devuelve cuántas filas se afectaron. Cero casi siempre indica que algo no salió como se esperaba.',
			en: '`executeUpdate()` returns how many rows were affected. Zero almost always means something did not go as expected.',
		},
	},
	{
		id: 'java-java-profesional-018',
		category: 'java-profesional',
		lesson: '19-acceso-a-bases-de-datos-jdbc',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Con un pool de conexiones, `conn.close()` devuelve la conexión al pool en lugar de destruirla.',
			en: 'With a connection pool, `conn.close()` returns the connection to the pool instead of destroying it.',
		},
		correctAnswer: true,
		explanation: {
			es: 'Con un pool, `close()` cambia de significado: devuelve la conexión. Por eso se sigue usando `try-with-resources`.',
			en: 'With a pool, `close()` changes meaning: it returns the connection. That is why `try-with-resources` is still used.',
		},
	},
	{
		id: 'java-java-profesional-019',
		category: 'java-profesional',
		lesson: '19-acceso-a-bases-de-datos-jdbc',
		difficulty: 3,
		kind: 'single-choice',
		prompt: {
			es: '¿Por qué el `finally` restaura `setAutoCommit(true)` antes de cerrar la conexión?',
			en: 'Why does the `finally` restore `setAutoCommit(true)` before closing the connection?',
		},
		options: [
			{ id: 'a', text: { es: 'Con un pool, el próximo que la use la hereda con esa configuración', en: 'With a pool, the next user inherits it with that setting' } },
			{ id: 'b', text: { es: 'Porque `close()` falla si el autocommit está apagado', en: 'Because `close()` fails if autocommit is off' } },
			{ id: 'c', text: { es: 'Porque `rollback()` solo funciona con autocommit activo', en: 'Because `rollback()` only works with autocommit on' } },
			{ id: 'd', text: { es: 'Porque HikariCP lo exige en cada consulta', en: 'Because HikariCP requires it on every query' } },
		],
		correctOptionId: 'a',
		explanation: {
			es: 'La conexión vuelve al pool tal como se la deje, y la siguiente persona que la tome heredaría el autocommit apagado.',
			en: 'The connection returns to the pool as you leave it, and the next person to take it would inherit autocommit turned off.',
		},
	},
	{
		id: 'java-java-profesional-020',
		category: 'java-profesional',
		lesson: '19-acceso-a-bases-de-datos-jdbc',
		difficulty: 1,
		kind: 'true-false',
		prompt: {
			es: 'Por defecto, JDBC arranca con autocommit desactivado: hay que llamar siempre a `commit()`.',
			en: 'By default, JDBC starts with autocommit off: `commit()` must always be called.',
		},
		correctAnswer: false,
		explanation: {
			es: 'Por defecto JDBC está en autocommit: cada sentencia se confirma sola. Para agrupar varias hay que usar `setAutoCommit(false)`.',
			en: 'By default JDBC is in autocommit: each statement is committed on its own. Grouping several requires `setAutoCommit(false)`.',
		},
	},
];
