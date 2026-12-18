import type { TriviaQuestion } from '../types.ts';

/** `java` trivia, category `estructuras-de-datos`. Ids: `java-estructuras-de-datos-NNN`. */
export const questions: TriviaQuestion[] = [
	{
		id: 'java-estructuras-de-datos-001',
		category: 'estructuras-de-datos',
		lesson: '11-tad-listas-estaticas-y-dinamicas',
		difficulty: 1,
		kind: 'single-choice',
		prompt: { es: '¿Qué define la **especificación** de un TAD?', en: 'What does the **specification** of an ADT define?' },
		options: [
			{ id: 'a', text: { es: 'Las operaciones que ofrece y lo que garantiza cada una', en: 'The operations it offers and what each one guarantees' } },
			{ id: 'b', text: { es: 'Si los datos viven en un arreglo o en una cadena de nodos', en: 'Whether the data lives in an array or in a chain of nodes' } },
			{ id: 'c', text: { es: 'Cuántos bytes ocupa cada elemento en memoria', en: 'How many bytes each element takes in memory' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'La especificación es el *qué*: operaciones y garantías. Cómo se guardan los datos es la implementación.', en: 'The specification is the *what*: operations and guarantees. How the data is stored is the implementation.' },
	},
	{
		id: 'java-estructuras-de-datos-002',
		category: 'estructuras-de-datos',
		lesson: '11-tad-listas-estaticas-y-dinamicas',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: 'Insertar al inicio de una lista enlazada simple cuesta O(1).', en: 'Inserting at the head of a singly linked list is O(1).' },
		correctAnswer: true,
		explanation: { es: 'Solo hacen falta dos asignaciones de referencias, sin correr ningún elemento.', en: 'It only takes two reference assignments, with no elements to shift.' },
	},
	{
		id: 'java-estructuras-de-datos-003',
		category: 'estructuras-de-datos',
		lesson: '11-tad-listas-estaticas-y-dinamicas',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué operación es O(1) en una lista enlazada simple (con solo `cabeza`) pero O(n) en un arreglo?', en: 'Which operation is O(1) in a singly linked list (with only `head`) but O(n) in an array?' },
		options: [
			{ id: 'a', text: { es: 'Obtener un elemento por índice', en: 'Getting an element by index' } },
			{ id: 'b', text: { es: 'Insertar al inicio', en: 'Inserting at the front' } },
			{ id: 'c', text: { es: 'Buscar un valor', en: 'Searching for a value' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'En el arreglo hay que correr todos los elementos a la derecha; en la lista basta enganchar un nodo nuevo. Buscar es O(n) en ambas.', en: 'The array must shift every element to the right; the list just hooks in a new node. Searching is O(n) in both.' },
	},
	{
		id: 'java-estructuras-de-datos-004',
		category: 'estructuras-de-datos',
		lesson: '11-tad-listas-estaticas-y-dinamicas',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este programa?', en: 'What does this program print?' },
		code: `class Nodo {
    int dato;
    Nodo siguiente;
    Nodo(int dato) { this.dato = dato; }
}

Nodo cabeza = new Nodo(1);
cabeza.siguiente = new Nodo(2);
cabeza.siguiente.siguiente = new Nodo(3);

Nodo actual = cabeza;
int suma = 0;
while (actual != null) {
    suma += actual.dato;
    actual = actual.siguiente;
}
System.out.println(suma + " " + cabeza.dato);`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '6 3', en: '6 3' } },
			{ id: 'b', text: { es: '6 null', en: '6 null' } },
			{ id: 'c', text: { es: '6 1', en: '6 1' } },
			{ id: 'd', text: { es: '3 1', en: '3 1' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'El recorrido usa la variable auxiliar `actual`, así que `cabeza` sigue apuntando al primer nodo (dato 1). La suma es 1 + 2 + 3 = 6.', en: 'The traversal moves the helper variable `actual`, so `cabeza` still points at the first node (data 1). The sum is 1 + 2 + 3 = 6.' },
	},
	{
		id: 'java-estructuras-de-datos-005',
		category: 'estructuras-de-datos',
		lesson: '11-tad-listas-estaticas-y-dinamicas',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: 'En una lista circular, el bucle `while (actual != null)` termina al pasar por el último nodo.', en: 'In a circular list, the loop `while (actual != null)` ends after the last node.' },
		correctAnswer: false,
		explanation: { es: 'En una lista circular nunca hay `null`: el bucle sería infinito. Se usa `do { ... } while (actual != cabeza);`.', en: 'A circular list never has a `null`, so the loop would run forever. Use `do { ... } while (actual != cabeza);` instead.' },
	},
	{
		id: 'java-estructuras-de-datos-006',
		category: 'estructuras-de-datos',
		lesson: '12-tad-pilas-y-colas',
		difficulty: 1,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `Deque<Integer> pila = new ArrayDeque<>();
pila.push(1);
pila.push(2);
pila.push(3);
System.out.println(pila.pop() + " " + pila.peek());`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '2 3', en: '2 3' } },
			{ id: 'b', text: { es: '1 2', en: '1 2' } },
			{ id: 'c', text: { es: '3 1', en: '3 1' } },
			{ id: 'd', text: { es: '3 2', en: '3 2' } },
		],
		correctOptionId: 'd',
		explanation: { es: '`pop()` saca el tope (3) y luego `peek()` mira el nuevo tope (2) sin sacarlo.', en: '`pop()` removes the top (3) and then `peek()` looks at the new top (2) without removing it.' },
	},
	{
		id: 'java-estructuras-de-datos-007',
		category: 'estructuras-de-datos',
		lesson: '12-tad-pilas-y-colas',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: '¿Qué imprime este código?', en: 'What does this code print?' },
		code: `Queue<String> cola = new ArrayDeque<>();
cola.offer("A");
cola.offer("B");
cola.offer("C");
cola.poll();
cola.poll();
cola.offer("D");
System.out.println(cola.peek() + cola.size());`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'C2', en: 'C2' } },
			{ id: 'b', text: { es: 'A3', en: 'A3' } },
			{ id: 'c', text: { es: 'D2', en: 'D2' } },
			{ id: 'd', text: { es: 'C3', en: 'C3' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'Tras dos `poll()` salen A y B. Quedan C y D, así que `peek()` devuelve "C" y `size()` vale 2.', en: 'After two `poll()` calls, A and B are gone. C and D remain, so `peek()` returns "C" and `size()` is 2.' },
	},
	{
		id: 'java-estructuras-de-datos-008',
		category: 'estructuras-de-datos',
		lesson: '12-tad-pilas-y-colas',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: 'Para implementar una pila en Java moderno se recomienda `java.util.Stack` antes que `ArrayDeque`.', en: 'For a stack in modern Java, `java.util.Stack` is recommended over `ArrayDeque`.' },
		correctAnswer: false,
		explanation: { es: '`Stack` es de 1996, hereda de `Vector`, está sincronizada sin necesidad e itera al revés. Se recomienda `ArrayDeque` como `Deque`.', en: '`Stack` dates from 1996, extends `Vector`, is needlessly synchronized and iterates backwards. `ArrayDeque` used as a `Deque` is the recommended choice.' },
	},
	{
		id: 'java-estructuras-de-datos-009',
		category: 'estructuras-de-datos',
		lesson: '12-tad-pilas-y-colas',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: 'En una cola circular sobre arreglo, ¿para qué sirve calcular `(indice + 1) % capacidad`?', en: 'In an array-based circular queue, what is `(indice + 1) % capacidad` for?' },
		options: [
			{ id: 'a', text: { es: 'Para ordenar los elementos al encolar', en: 'To sort the elements when enqueuing' } },
			{ id: 'b', text: { es: 'Para volver al inicio del arreglo y reutilizar las celdas liberadas', en: 'To wrap around to the start of the array and reuse freed cells' } },
			{ id: 'c', text: { es: 'Para duplicar la capacidad cuando se llena', en: 'To double the capacity when it fills up' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'El módulo hace que el índice vuelva a 0 al llegar al final. Sin él, la cola se llenaría "falsamente" con medio arreglo libre.', en: 'The modulo sends the index back to 0 at the end. Without it the queue would look full while half the array is free.' },
	},
	{
		id: 'java-estructuras-de-datos-010',
		category: 'estructuras-de-datos',
		lesson: '15-tad-arboles-binarios-y-busqueda',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: 'Un ABB tiene raíz 50; 30 y 70 como hijos de la raíz; 20 y 40 bajo 30; 60 y 80 bajo 70. ¿Qué imprime `preOrden(raiz)`?', en: 'A BST has root 50; 30 and 70 as its children; 20 and 40 under 30; 60 and 80 under 70. What does `preOrden(raiz)` print?' },
		code: `public void preOrden(NodoArbol nodo) {
    if (nodo == null) return;
    System.out.print(nodo.valor + " ");
    preOrden(nodo.izquierdo);
    preOrden(nodo.derecho);
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: '20 30 40 50 60 70 80', en: '20 30 40 50 60 70 80' } },
			{ id: 'b', text: { es: '20 40 30 60 80 70 50', en: '20 40 30 60 80 70 50' } },
			{ id: 'c', text: { es: '50 30 20 40 70 60 80', en: '50 30 20 40 70 60 80' } },
			{ id: 'd', text: { es: '50 30 70 20 40 60 80', en: '50 30 70 20 40 60 80' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'Preorden procesa la raíz, luego todo el subárbol izquierdo y después el derecho. La opción 50 30 70 ... es el recorrido por niveles.', en: 'Preorder processes the root, then the whole left subtree, then the right one. The option 50 30 70 ... is the level-order traversal.' },
	},
	{
		id: 'java-estructuras-de-datos-011',
		category: 'estructuras-de-datos',
		lesson: '15-tad-arboles-binarios-y-busqueda',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: 'El recorrido in-orden de un árbol binario de búsqueda devuelve los datos ordenados.', en: 'An in-order traversal of a binary search tree returns the data in sorted order.' },
		correctAnswer: true,
		explanation: { es: 'Visita el subárbol izquierdo (menores), la raíz y el derecho (mayores). Por eso un `TreeMap` se recorre en orden sin ordenar nada.', en: 'It visits the left subtree (smaller), the root, then the right subtree (larger). That is why a `TreeMap` iterates in order without sorting.' },
	},
	{
		id: 'java-estructuras-de-datos-012',
		category: 'estructuras-de-datos',
		lesson: '15-tad-arboles-binarios-y-busqueda',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: 'Se insertan 1, 2, 3, 4, 5 en ese orden en un ABB propio, sin balanceo. ¿Qué ocurre?', en: 'The values 1, 2, 3, 4, 5 are inserted in that order into a plain BST with no balancing. What happens?' },
		options: [
			{ id: 'a', text: { es: 'Queda perfectamente balanceado', en: 'It ends up perfectly balanced' } },
			{ id: 'b', text: { es: 'El recorrido in-orden sale desordenado', en: 'The in-order traversal comes out unsorted' } },
			{ id: 'c', text: { es: 'Se rechazan por llegar ya ordenados', en: 'They are rejected for arriving already sorted' } },
			{ id: 'd', text: { es: 'Degenera en una lista y buscar pasa a O(n)', en: 'It degenerates into a list and searching becomes O(n)' } },
		],
		correctOptionId: 'd',
		explanation: { es: 'Cada valor es mayor que el anterior y va siempre a la derecha, así que el árbol queda como una lista.', en: 'Each value is larger than the previous one and always goes right, so the tree ends up as a list.' },
	},
	{
		id: 'java-estructuras-de-datos-013',
		category: 'estructuras-de-datos',
		lesson: '15-tad-arboles-binarios-y-busqueda',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: 'Un árbol de un solo nodo tiene altura 0.', en: 'A tree with a single node has height 0.' },
		correctAnswer: true,
		explanation: { es: 'La altura cuenta aristas del camino más largo, no nodos. Con un solo nodo no hay aristas.', en: 'Height counts edges on the longest path, not nodes. A single node has no edges.' },
	},
	{
		id: 'java-estructuras-de-datos-014',
		category: 'estructuras-de-datos',
		lesson: '26-arboles-n-arios-y-representacion-con-vectores',
		difficulty: 2,
		kind: 'true-false',
		prompt: { es: 'Un árbol con 7 nodos tiene exactamente 7 relaciones padre-hijo.', en: 'A tree with 7 nodes has exactly 7 parent-child relationships.' },
		correctAnswer: false,
		explanation: { es: 'Todo nodo excepto la raíz tiene un padre, así que con `n` nodos hay `n - 1` relaciones: en este caso 6.', en: 'Every node except the root has one parent, so `n` nodes give `n - 1` relationships: 6 here.' },
	},
	{
		id: 'java-estructuras-de-datos-015',
		category: 'estructuras-de-datos',
		lesson: '26-arboles-n-arios-y-representacion-con-vectores',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: 'En la transformación primer hijo / siguiente hermano, ¿qué representa el enlace derecho de un nodo?', en: 'In the first-child / next-sibling transformation, what does a node\'s right link represent?' },
		options: [
			{ id: 'a', text: { es: 'El siguiente hermano', en: 'The next sibling' } },
			{ id: 'b', text: { es: 'El último hijo', en: 'The last child' } },
			{ id: 'c', text: { es: 'El padre', en: 'The parent' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'El enlace izquierdo apunta al primer hijo y el derecho al siguiente hermano. No son comparaciones como en un ABB.', en: 'The left link points to the first child and the right link to the next sibling. They are not comparisons as in a BST.' },
	},
	{
		id: 'java-estructuras-de-datos-016',
		category: 'estructuras-de-datos',
		lesson: '26-arboles-n-arios-y-representacion-con-vectores',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: 'Un árbol N-ario tiene raíz A con hijos B y C; B tiene hijos D y E; C tiene el hijo F. ¿Qué visita `preorden`?', en: 'An N-ary tree has root A with children B and C; B has children D and E; C has child F. What does `preorden` visit?' },
		code: `static <T> void preorden(NodoN<T> nodo, Consumer<T> visitar) {
    if (nodo == null) return;
    visitar.accept(nodo.valor());
    for (NodoN<T> hijo : nodo.hijos()) {
        preorden(hijo, visitar);
    }
}`,
		codeLanguage: 'java',
		options: [
			{ id: 'a', text: { es: 'A B C D E F', en: 'A B C D E F' } },
			{ id: 'b', text: { es: 'A B D E C F', en: 'A B D E C F' } },
			{ id: 'c', text: { es: 'D E B F C A', en: 'D E B F C A' } },
		],
		correctOptionId: 'b',
		explanation: { es: 'Preorden visita el nodo y luego cada subárbol hijo de izquierda a derecha. A B C D E F sería el recorrido por niveles.', en: 'Preorder visits the node and then each child subtree from left to right. A B C D E F would be level order.' },
	},
	{
		id: 'java-estructuras-de-datos-017',
		category: 'estructuras-de-datos',
		lesson: '16-grafos-representacion-y-algoritmos',
		difficulty: 2,
		kind: 'single-choice',
		prompt: { es: '¿Qué representación evita gastar O(V²) de memoria en un grafo grande con pocas aristas?', en: 'Which representation avoids spending O(V²) memory on a large graph with few edges?' },
		options: [
			{ id: 'a', text: { es: 'Una matriz de adyacencia', en: 'An adjacency matrix' } },
			{ id: 'b', text: { es: 'Una matriz de adyacencia con pesos', en: 'A weighted adjacency matrix' } },
			{ id: 'c', text: { es: 'Una lista de adyacencia (`Map<V, List<V>>`)', en: 'An adjacency list (`Map<V, List<V>>`)' } },
		],
		correctOptionId: 'c',
		explanation: { es: 'La lista guarda solo las aristas que existen. La matriz reserva una celda por cada par de vértices, existan o no.', en: 'The list stores only the edges that exist. The matrix reserves a cell for every pair of vertices, whether connected or not.' },
	},
	{
		id: 'java-estructuras-de-datos-018',
		category: 'estructuras-de-datos',
		lesson: '16-grafos-representacion-y-algoritmos',
		difficulty: 1,
		kind: 'true-false',
		prompt: { es: 'Dijkstra da resultados correctos aunque el grafo tenga aristas de peso negativo.', en: 'Dijkstra gives correct results even when the graph has negative-weight edges.' },
		correctAnswer: false,
		explanation: { es: 'Dijkstra asume que la distancia de un vértice visitado es definitiva, algo que un peso negativo rompe. Para ese caso existe Bellman-Ford.', en: 'Dijkstra assumes a visited vertex\'s distance is final, which a negative weight breaks. Bellman-Ford exists for that case.' },
	},
	{
		id: 'java-estructuras-de-datos-019',
		category: 'estructuras-de-datos',
		lesson: '16-grafos-representacion-y-algoritmos',
		difficulty: 3,
		kind: 'single-choice',
		prompt: { es: 'En un BFS, ¿en qué momento conviene marcar un vértice como visitado para no encolarlo dos veces?', en: 'In a BFS, when should a vertex be marked as visited so it is not enqueued twice?' },
		options: [
			{ id: 'a', text: { es: 'Al desencolarlo para procesarlo', en: 'When it is dequeued for processing' } },
			{ id: 'b', text: { es: 'Al terminar de procesar a sus vecinos', en: 'After all its neighbors are processed' } },
			{ id: 'c', text: { es: 'Solo al llegar al vértice destino', en: 'Only when the target vertex is reached' } },
			{ id: 'd', text: { es: 'En el momento de encolarlo', en: 'At the moment it is enqueued' } },
		],
		correctOptionId: 'd',
		explanation: { es: 'Si se espera al desencolar, un mismo vértice puede entrar a la cola varias veces antes de procesarse, y el trabajo se multiplica.', en: 'If marking waits until dequeue, the same vertex can enter the queue several times before being processed, multiplying the work.' },
	},
	{
		id: 'java-estructuras-de-datos-020',
		category: 'estructuras-de-datos',
		lesson: '16-grafos-representacion-y-algoritmos',
		difficulty: 1,
		kind: 'single-choice',
		prompt: { es: 'BFS y DFS son el mismo algoritmo con distinta memoria. ¿Qué estructura hace que el recorrido sea BFS?', en: 'BFS and DFS are the same algorithm with different memory. Which structure makes the traversal a BFS?' },
		options: [
			{ id: 'a', text: { es: 'Una cola (FIFO)', en: 'A queue (FIFO)' } },
			{ id: 'b', text: { es: 'Una pila (LIFO)', en: 'A stack (LIFO)' } },
			{ id: 'c', text: { es: 'Un `TreeMap`', en: 'A `TreeMap`' } },
		],
		correctOptionId: 'a',
		explanation: { es: 'La cola atiende primero a los vértices más antiguos, lo que recorre el grafo por niveles. Con una pila se obtiene DFS.', en: 'The queue serves the oldest vertices first, which walks the graph level by level. With a stack you get DFS.' },
	},
];
