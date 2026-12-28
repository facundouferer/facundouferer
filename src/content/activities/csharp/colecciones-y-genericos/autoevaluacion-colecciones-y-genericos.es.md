---
course: 'csharp'
lesson: 'colecciones-y-genericos'
slug: 'autoevaluacion-colecciones-y-genericos'
title: 'Autoevaluación: Colecciones y genéricos'
description: 'Once preguntas sobre List, Dictionary, HashSet, Queue y Stack, métodos y clases genéricas, restricciones y errores comunes al recorrer.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "3\nb, c, d"
    prompt: '¿Qué muestra este programa?'
    code: |-
      List<string> letras = ["a", "b", "c"];
      letras.Add("d");
      letras.Remove("a");

      Console.WriteLine(letras.Count);
      Console.WriteLine(string.Join(", ", letras));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4` y `a, b, c, d`'
      - id: 'b'
        text: '`3` y `a, b, c`'
      - id: 'c'
        text: '`3` y `b, c, d`'
      - id: 'd'
        text: '`2` y `c, d`'
    correctOptionId: 'c'
    explanation: >-
      La lista crece con `Add` y se achica con `Remove`; quedan tres elementos.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "0"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var notas = new Dictionary<string, int> { ["Ana"] = 9 };

      notas.TryGetValue("Beto", out int nota);
      Console.WriteLine(nota);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`9`'
      - id: 'c'
        text: '`null`'
      - id: 'd'
        text: 'Lanza `KeyNotFoundException`.'
    correctOptionId: 'a'
    explanation: >-
      `TryGetValue` no falla si falta la clave: devuelve `False` y deja el valor
      por defecto, 0. Lanzaría excepción leer con `notas["Beto"]`.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "ArgumentException"
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      var precios = new Dictionary<string, int>();
      precios.Add("pan", 2);
      precios.Add("pan", 3);
      Console.WriteLine(precios["pan"]);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Muestra `2`, porque la primera clave gana.'
      - id: 'b'
        text: 'Muestra `3`, porque el segundo valor reemplaza.'
      - id: 'c'
        text: 'Muestra `5`, porque suma ambos valores.'
      - id: 'd'
        text: 'Lanza `ArgumentException` por la clave repetida.'
    correctOptionId: 'd'
    explanation: >-
      `Add` no admite claves repetidas. Para reemplazar se usa
      `precios["pan"] = 3`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "2\nFalse"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var colores = new HashSet<string> { "rojo", "azul", "rojo" };
      Console.WriteLine(colores.Count);
      Console.WriteLine(colores.Add("azul"));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`3` y `True`'
      - id: 'b'
        text: '`2` y `False`'
      - id: 'c'
        text: '`2` y `True`'
      - id: 'd'
        text: '`3` y `False`'
    correctOptionId: 'b'
    explanation: >-
      Un `HashSet` no guarda duplicados y `Add` devuelve `False` cuando el
      elemento ya estaba.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "uno\ndos"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var cola = new Queue<string>();
      cola.Enqueue("uno");
      cola.Enqueue("dos");

      var pila = new Stack<string>();
      pila.Push("uno");
      pila.Push("dos");

      Console.WriteLine(cola.Dequeue());
      Console.WriteLine(pila.Pop());
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`dos` y `uno`'
      - id: 'b'
        text: '`uno` y `uno`'
      - id: 'c'
        text: '`uno` y `dos`'
      - id: 'd'
        text: '`dos` y `dos`'
    correctOptionId: 'c'
    explanation: >-
      La cola entrega primero lo que llegó primero; la pila, lo último que
      entró.
  - kind: 'true-false'
    id: 'q6'
    # check: error "InvalidOperationException"
    prompt: 'Este programa agrega elementos dentro del `foreach` y termina normalmente.'
    code: |-
      var numeros = new List<int> { 1, 2 };

      foreach (int n in numeros)
      {
          numeros.Add(n);
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Modificar una lista mientras se la recorre con `foreach` lanza
      `InvalidOperationException`.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'El orden en que un `Dictionary` entrega sus elementos al recorrerlo está garantizado.'
    correctAnswer: false
    explanation: >-
      No hay garantía de orden; si importa, hay que ordenar las claves o usar
      otra estructura.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "8"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Console.WriteLine(Mayor(8, 5));

      static T Mayor<T>(T a, T b) where T : IComparable<T> =>
          a.CompareTo(b) >= 0 ? a : b;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`13`'
      - id: 'd'
        text: '`8`'
    correctOptionId: 'd'
    explanation: >-
      El compilador deduce que `T` es `int`, que implementa `IComparable<int>`,
      y el método devuelve el mayor.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'La restricción `where T : IComparable<T>` permite llamar a `CompareTo` sobre valores de tipo `T`.'
    correctAnswer: true
    explanation: >-
      Sin la restricción, sobre `T` solo se puede usar lo que tiene cualquier
      objeto.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Debes buscar muchas veces el teléfono de una persona a partir de su nombre. ¿Qué colección conviene?'
    options:
      - id: 'a'
        text: '`Dictionary<string, string>`'
      - id: 'b'
        text: '`List<string>`'
      - id: 'c'
        text: '`Queue<string>`'
      - id: 'd'
        text: '`Stack<string>`'
    correctOptionId: 'a'
    explanation: >-
      El diccionario asocia cada nombre (clave) con su teléfono (valor) y
      busca casi en tiempo constante.
  - kind: 'true-false'
    id: 'q11'
    # check: output "7 hola"
    prompt: 'Este programa muestra `7 hola`.'
    code: |-
      var a = new Caja<int>(7);
      var b = new Caja<string>("hola");
      Console.WriteLine($"{a.Valor} {b.Valor}");

      class Caja<T>
      {
          public Caja(T valor) => Valor = valor;
          public T Valor { get; }
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      Una misma clase genérica sirve para distintos tipos: cada objeto fija su
      propio `T`.
---
