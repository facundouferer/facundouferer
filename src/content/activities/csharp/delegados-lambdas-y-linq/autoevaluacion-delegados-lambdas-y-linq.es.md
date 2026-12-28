---
course: 'csharp'
lesson: 'delegados-lambdas-y-linq'
slug: 'autoevaluacion-delegados-lambdas-y-linq'
title: 'Autoevaluación: Delegados, lambdas y LINQ'
description: 'Once preguntas sobre delegados, Func y Action, capturas, los operadores de LINQ, sintaxis de consulta y ejecución diferida.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué representa `Func<int, string, bool>`?'
    options:
      - id: 'a'
        text: 'Un método que recibe un `int` y devuelve un `string` y un `bool`.'
      - id: 'b'
        text: 'Un método que recibe un `int` y un `string` y devuelve un `bool`.'
      - id: 'c'
        text: 'Un método que recibe un `bool` y devuelve un `int` y un `string`.'
      - id: 'd'
        text: 'Un método que recibe tres valores y no devuelve nada.'
    correctOptionId: 'b'
    explanation: >-
      En `Func`, el último tipo es el del resultado. Si no hubiera resultado se
      usaría `Action`.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "25"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Func<int, int> cuadrado = x => x * x;
      Console.WriteLine(cuadrado(5));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`25`'
      - id: 'd'
        text: 'No compila.'
    correctOptionId: 'c'
    explanation: >-
      La lambda recibe `x` y devuelve `x * x`; se la llama como a un método.
  - kind: 'true-false'
    id: 'q3'
    # check: output "True"
    prompt: 'Este programa muestra `True`.'
    code: |-
      int limite = 100;
      Func<int, bool> supera = n => n > limite;
      limite = 5;
      Console.WriteLine(supera(10));
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      La lambda captura la variable `limite`, no su valor de ese momento. Al
      llamarla vale 5, y `10 > 5` es verdadero.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "2, 4"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int[] datos = [4, 7, 2, 9];
      var pares = datos.Where(n => n % 2 == 0).OrderBy(n => n);
      Console.WriteLine(string.Join(", ", pares));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4, 2`'
      - id: 'b'
        text: '`7, 9`'
      - id: 'c'
        text: '`4, 7, 2, 9`'
      - id: 'd'
        text: '`2, 4`'
    correctOptionId: 'd'
    explanation: >-
      `Where` deja 4 y 2, y `OrderBy` los ordena de menor a mayor.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "2, 3, 5"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string[] nombres = ["al", "eva", "marta"];
      var largos = nombres.Select(n => n.Length);
      Console.WriteLine(string.Join(", ", largos));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`2, 3, 5`'
      - id: 'b'
        text: '`al, eva, marta`'
      - id: 'c'
        text: '`10`'
      - id: 'd'
        text: '`5, 3, 2`'
    correctOptionId: 'a'
    explanation: >-
      `Select` transforma cada elemento: aquí en su longitud, sin cambiar el
      orden.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "2 3 4\n2 3"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var numeros = new List<int> { 1, 2, 3 };
      var mayores = numeros.Where(n => n > 1);
      var copia = mayores.ToList();

      numeros.Add(4);

      Console.WriteLine(string.Join(" ", mayores));
      Console.WriteLine(string.Join(" ", copia));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`2 3` y `2 3`'
      - id: 'b'
        text: '`2 3 4` y `2 3`'
      - id: 'c'
        text: '`2 3 4` y `2 3 4`'
      - id: 'd'
        text: '`2 3` y `2 3 4`'
    correctOptionId: 'b'
    explanation: >-
      `Where` es diferido: se evalúa al recorrerlo, ya con el 4. `ToList` guardó
      el resultado antes de agregarlo.
  - kind: 'true-false'
    id: 'q7'
    # check: output "0"
    prompt: 'Este programa muestra `3`, porque `Where` ejecuta la lambda al escribir la consulta.'
    code: |-
      int vueltas = 0;
      var consulta = new[] { 1, 2, 3 }.Where(n =>
      {
          vueltas++;
          return true;
      });
      Console.WriteLine(vueltas);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      La consulta solo está descrita; como nadie la recorre, la lambda no se
      ejecuta y muestra 0.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "ninguno"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string[] frutas = ["pera", "uva"];
      string? hallada = frutas.FirstOrDefault(f => f.StartsWith("m"));
      Console.WriteLine(hallada ?? "ninguno");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`pera`'
      - id: 'b'
        text: 'Una línea vacía.'
      - id: 'c'
        text: 'Se detiene con una excepción.'
      - id: 'd'
        text: '`ninguno`'
    correctOptionId: 'd'
    explanation: >-
      `FirstOrDefault` devuelve el valor por defecto, `null`, si nada coincide.
      `First` sí lanzaría una excepción.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "a: 2\nb: 1"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string[] palabras = ["ala", "bote", "aro"];

      foreach (var grupo in palabras.GroupBy(p => p[0]))
      {
          Console.WriteLine($"{grupo.Key}: {grupo.Count()}");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`a: 2` y `b: 1`'
      - id: 'b'
        text: '`ala: 1`, `bote: 1` y `aro: 1`'
      - id: 'c'
        text: '`a: 3` y `b: 4`'
      - id: 'd'
        text: '`2: a` y `1: b`'
    correctOptionId: 'a'
    explanation: >-
      `GroupBy` reúne por la clave, aquí la primera letra, y `Count` dice cuántas
      palabras hay en cada grupo.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`Any` devuelve `true` solo cuando todos los elementos cumplen la condición.'
    correctAnswer: false
    explanation: >-
      Eso hace `All`. `Any` devuelve `true` si al menos uno la cumple.
  - kind: 'true-false'
    id: 'q11'
    # check: output "30 10"
    prompt: 'La sintaxis de consulta de este programa muestra `30 10`.'
    code: |-
      int[] datos = [1, 2, 3];

      var impares = from n in datos
                    where n % 2 == 1
                    orderby n descending
                    select n * 10;

      Console.WriteLine(string.Join(" ", impares));
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      Se filtran 1 y 3, se ordenan de mayor a menor y se multiplican por 10. El
      compilador traduce la consulta a métodos de LINQ.
---
