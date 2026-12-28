---
course: 'csharp'
lesson: 'arreglos-y-cadenas'
slug: 'autoevaluacion-arreglos-y-cadenas'
title: 'Autoevaluación: Arreglos y cadenas'
description: 'Once preguntas sobre índices y rangos, recorrido y orden, referencias, matrices, métodos de cadenas y StringBuilder.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "6\n4"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int[] datos = [4, 9, 2, 6];
      Console.WriteLine(datos[^1]);
      Console.WriteLine(datos.Length);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4` y `4`'
      - id: 'b'
        text: '`2` y `3`'
      - id: 'c'
        text: '`6` y `3`'
      - id: 'd'
        text: '`6` y `4`'
    correctOptionId: 'd'
    explanation: >-
      `^1` es el último elemento y `Length` es la cantidad total, cuatro. El
      último índice válido es `Length - 1`.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "IndexOutOfRangeException"
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      int[] datos = new int[3];
      Console.WriteLine(datos[3]);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Muestra `0`, el valor inicial de un `int`.'
      - id: 'b'
        text: 'Se detiene con `IndexOutOfRangeException`.'
      - id: 'c'
        text: 'Muestra una línea vacía.'
      - id: 'd'
        text: 'El arreglo crece a cuatro posiciones.'
    correctOptionId: 'b'
    explanation: >-
      Un arreglo de tres elementos tiene los índices 0, 1 y 2. El tamaño es fijo
      y acceder al 3 detiene el programa.
  - kind: 'true-false'
    id: 'q3'
    # check: output "0"
    prompt: 'Este programa muestra `0`.'
    code: |-
      int[] cantidades = new int[5];
      Console.WriteLine(cantidades[2]);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      Al crear un arreglo con `new`, los números valen 0 y los `bool`, `false`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "20, 30"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int[] a = [10, 20, 30, 40];
      int[] parte = a[1..3];
      Console.WriteLine(string.Join(", ", parte));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`20, 30`'
      - id: 'b'
        text: '`20, 30, 40`'
      - id: 'c'
        text: '`10, 20, 30`'
      - id: 'd'
        text: '`10, 20`'
    correctOptionId: 'a'
    explanation: >-
      Un rango incluye el índice inicial y excluye el final: toma las posiciones
      1 y 2.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "99"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int[] original = [1, 2, 3];
      int[] otro = original;
      otro[0] = 99;
      Console.WriteLine(original[0]);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`99`'
      - id: 'd'
        text: '`100`'
    correctOptionId: 'c'
    explanation: >-
      La asignación copia la referencia, no los elementos: ambas variables ven el
      mismo arreglo. Para copiar se usa `original[..]`.
  - kind: 'true-false'
    id: 'q6'
    # check: output "3 1 2"
    prompt: 'Este programa muestra `1 2 3`.'
    code: |-
      int[] a = [3, 1, 2];
      int[] b = a[..];
      Array.Sort(b);
      Console.WriteLine(string.Join(" ", a));
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `a[..]` crea una copia, así que ordenar `b` no toca `a`, que sigue como
      `3 1 2`.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "2\n3"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int[,] tabla = { { 1, 2, 3 }, { 4, 5, 6 } };
      Console.WriteLine(tabla.GetLength(0));
      Console.WriteLine(tabla.GetLength(1));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`3` y `2`'
      - id: 'b'
        text: '`2` y `3`'
      - id: 'c'
        text: '`6` y `6`'
      - id: 'd'
        text: '`1` y `2`'
    correctOptionId: 'b'
    explanation: >-
      `GetLength(0)` es la cantidad de filas y `GetLength(1)` la de columnas.
      `Length` en cambio contaría los 6 elementos.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "hola"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string texto = "hola";
      texto.ToUpper();
      Console.WriteLine(texto);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`HOLA`'
      - id: 'b'
        text: '`Hola`'
      - id: 'c'
        text: 'No compila.'
      - id: 'd'
        text: '`hola`'
    correctOptionId: 'd'
    explanation: >-
      Las cadenas son inmutables: `ToUpper` devuelve una cadena nueva y aquí el
      resultado se ignora.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Cuándo conviene usar `StringBuilder`?'
    options:
      - id: 'a'
        text: 'Cuando se construye texto agregando partes en un bucle grande.'
      - id: 'b'
        text: 'Cuando se necesita comparar dos cadenas sin distinguir mayúsculas.'
      - id: 'c'
        text: 'Cuando se quiere leer una línea escrita con el teclado.'
      - id: 'd'
        text: 'Cuando se quiere convertir un texto en un número entero.'
    correctOptionId: 'a'
    explanation: >-
      Concatenar muchas veces crea cadenas intermedias; `StringBuilder` acumula
      el texto en un búfer.
  - kind: 'true-false'
    id: 'q10'
    # check: output "True"
    prompt: 'En C#, `==` entre cadenas compara su contenido, así que este programa muestra `True`.'
    code: |-
      string a = "so" + "l";
      string b = "sol";
      Console.WriteLine(a == b);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `==` compara los caracteres y distingue mayúsculas de minúsculas.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Para agregar un elemento a un arreglo ya creado basta con asignar en la posición `Length`.'
    correctAnswer: false
    explanation: >-
      El tamaño de un arreglo no cambia; la posición `Length` está fuera de
      rango y produce un error.
---
