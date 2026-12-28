---
course: 'csharp'
lesson: 'bucles'
slug: 'autoevaluacion-bucles'
title: 'Autoevaluación: Bucles'
description: 'Once preguntas sobre while, do while, for y foreach, acumuladores, break y continue, bucles anidados y errores de límite.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "0"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int n = 10;
      int vueltas = 0;

      while (n < 5)
      {
          vueltas++;
          n++;
      }

      Console.WriteLine(vueltas);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`10`'
    correctOptionId: 'c'
    explanation: >-
      `while` comprueba la condición antes de cada vuelta. `10 < 5` es falso
      desde el principio, así que el bloque no se ejecuta nunca.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'El bloque de un `do while` se ejecuta al menos una vez, aunque la condición sea falsa.'
    correctAnswer: true
    explanation: >-
      `do while` comprueba la condición después del bloque. Por eso es natural
      para pedir un dato hasta que sea válido.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "2 4 6 8 "
    prompt: '¿Qué muestra este programa?'
    code: |-
      for (int i = 2; i < 10; i += 2)
      {
          Console.Write($"{i} ");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`2 4 6 8`'
      - id: 'b'
        text: '`2 4 6 8 10`'
      - id: 'c'
        text: '`4 6 8 10`'
      - id: 'd'
        text: '`2 3 4 5 6 7 8 9`'
    correctOptionId: 'a'
    explanation: >-
      `i` empieza en 2 y avanza de a 2. Cuando llega a 10, `10 < 10` es falso y
      el bucle termina sin mostrarlo.
  - kind: 'single-choice'
    id: 'q4'
    # check: prints "4"
    prompt: 'Este programa debería sumar del 1 al 4, que da 10, pero muestra `4`. ¿Cuál es el error?'
    code: |-
      for (int i = 1; i <= 4; i++)
      {
          int suma = 0;
          suma += i;
          if (i == 4)
          {
              Console.WriteLine(suma);
          }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'La condición debe ser `i < 4` en lugar de `i <= 4`.'
      - id: 'b'
        text: 'El contador debe empezar en 0 en lugar de 1.'
      - id: 'c'
        text: 'Falta un `continue` después de sumar.'
      - id: 'd'
        text: '`suma` se declara dentro del bucle y se reinicia en cada vuelta.'
    correctOptionId: 'd'
    explanation: >-
      El acumulador debe declararse e inicializarse antes del `for`. Dentro, cada
      vuelta empieza otra vez desde 0 y solo queda el último valor.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "3"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string palabra = "banana";
      int cuenta = 0;

      foreach (char letra in palabra)
      {
          if (letra == 'a')
          {
              cuenta++;
          }
      }

      Console.WriteLine(cuenta);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`6`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'b'
    explanation: >-
      `foreach` recorre los seis caracteres uno por uno y el contador sube solo
      en las tres `a`.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "1\n2\n4"
    prompt: '¿Qué muestra este programa?'
    code: |-
      for (int n = 1; n <= 10; n++)
      {
          if (n == 3)
          {
              continue;
          }
          if (n == 5)
          {
              break;
          }
          Console.WriteLine(n);
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`, `2` y `3`'
      - id: 'b'
        text: '`1`, `2`, `4` y `5`'
      - id: 'c'
        text: '`1`, `2` y `4`'
      - id: 'd'
        text: '`1` y `2`'
    correctOptionId: 'c'
    explanation: >-
      `continue` saltea solo la vuelta del 3. En el 5, `break` sale del bucle
      antes de llegar al `WriteLine`.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Un `break` dentro del bucle interior también termina el bucle exterior.'
    correctAnswer: false
    explanation: >-
      `break` solo sale del bucle más cercano. El exterior continúa con su
      siguiente vuelta.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "##\n##\n##"
    prompt: '¿Qué muestra este programa?'
    code: |-
      for (int fila = 1; fila <= 3; fila++)
      {
          for (int col = 1; col <= 2; col++)
          {
              Console.Write('#');
          }
          Console.WriteLine();
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Tres líneas con `##` cada una.'
      - id: 'b'
        text: 'Dos líneas con `###` cada una.'
      - id: 'c'
        text: 'Una línea con `######`.'
      - id: 'd'
        text: 'Seis líneas con `#` cada una.'
    correctOptionId: 'a'
    explanation: >-
      El bucle interior completa sus dos vueltas en cada vuelta del exterior, y
      `WriteLine` cierra la línea tres veces.
  - kind: 'true-false'
    id: 'q9'
    # check: output "Fin 3"
    prompt: 'Este programa muestra `Fin 0`.'
    code: |-
      int i;

      for (i = 0; i < 3; i++);

      Console.WriteLine($"Fin {i}");
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      El `;` es el cuerpo vacío del `for`, que igual da sus tres vueltas. Al
      terminar, `i` vale 3 y se muestra `Fin 3`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Debes leer líneas hasta que se escriba `salir`, sin saber cuántas serán, y leer al menos una. ¿Qué bucle expresa mejor la intención?'
    options:
      - id: 'a'
        text: '`for` con un contador fijo'
      - id: 'b'
        text: '`foreach` sobre una cadena'
      - id: 'c'
        text: 'Dos `for` anidados'
      - id: 'd'
        text: '`do while`'
    correctOptionId: 'd'
    explanation: >-
      El cuerpo debe ejecutarse una vez antes de poder comprobar lo leído y no
      hay una cantidad conocida de vueltas.
  - kind: 'true-false'
    id: 'q11'
    # check: output "7"
    prompt: 'Este programa muestra `7`.'
    code: |-
      int numero = 124;
      int suma = 0;

      while (numero > 0)
      {
          suma += numero % 10;
          numero /= 10;
      }

      Console.WriteLine(suma);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `% 10` toma la última cifra y `/= 10` la quita: 4 + 2 + 1 = 7. El bucle
      termina cuando `numero` llega a 0.
---
