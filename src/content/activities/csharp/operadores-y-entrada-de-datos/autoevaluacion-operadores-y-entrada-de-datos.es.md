---
course: 'csharp'
lesson: 'operadores-y-entrada-de-datos'
slug: 'autoevaluacion-operadores-y-entrada-de-datos'
title: 'Autoevaluación: Operadores y entrada de datos'
description: 'Once preguntas sobre división entera y resto, asignación compuesta, desbordamiento, comparaciones y cortocircuito, precedencia, ReadLine, Parse y TryParse.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "4\n3"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int total = 23;
      int cajas = 5;
      Console.WriteLine(total / cajas);
      Console.WriteLine(total % cajas);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5` y `3`'
      - id: 'b'
        text: '`4` y `3`'
      - id: 'c'
        text: '`4` y `5`'
      - id: 'd'
        text: '`3` y `4`'
    correctOptionId: 'b'
    explanation: >-
      Entre enteros, `/` descarta los decimales: 23 entre 5 da 4. `%` devuelve
      lo que sobra: 23 - 4 * 5 = 3.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Con `int a = 7;` e `int b = 2;`, ¿qué expresión da `3.5`?'
    options:
      - id: 'a'
        text: '`a / b`'
      - id: 'b'
        text: '`(double)(a / b)`'
      - id: 'c'
        text: '`a % b`'
      - id: 'd'
        text: '`(double)a / b`'
    correctOptionId: 'd'
    explanation: >-
      Basta con que un operando sea `double`. En `(double)(a / b)` la división
      entera ocurre primero y el resultado es 3.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "21"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int puntos = 8;
      puntos += 2;
      puntos *= 2;
      puntos++;
      Console.WriteLine(puntos);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`13`'
      - id: 'b'
        text: '`19`'
      - id: 'c'
        text: '`21`'
      - id: 'd'
        text: '`22`'
    correctOptionId: 'c'
    explanation: >-
      Se aplica en orden: 8 + 2 = 10, 10 * 2 = 20 y `++` suma uno: 21.
  - kind: 'true-false'
    id: 'q4'
    # check: output "-2147483648"
    prompt: 'Este programa se detiene con un error porque el número ya no cabe en un `int`.'
    code: |-
      int maximo = int.MaxValue;
      maximo++;
      Console.WriteLine(maximo);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Hay desbordamiento, pero sin aviso: el valor da la vuelta y muestra el
      mínimo, `-2147483648`.
  - kind: 'true-false'
    id: 'q5'
    # check: output "False"
    prompt: 'Este programa muestra `False` sin intentar dividir entre cero.'
    code: |-
      int divisor = 0;
      Console.WriteLine(divisor != 0 && 10 / divisor > 1);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `&&` cortocircuita: como `divisor != 0` ya es falso, el segundo operando
      no se evalúa y no hay error.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "14\n20"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Console.WriteLine(2 + 3 * 4);
      Console.WriteLine((2 + 3) * 4);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`14` y `20`'
      - id: 'b'
        text: '`20` y `20`'
      - id: 'c'
        text: '`14` y `14`'
      - id: 'd'
        text: '`20` y `14`'
    correctOptionId: 'a'
    explanation: >-
      `*` se resuelve antes que `+`; los paréntesis obligan a sumar primero.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué tipo devuelve `Console.ReadLine()`?'
    options:
      - id: 'a'
        text: '`int`, si lo que se escribe son solo dígitos.'
      - id: 'b'
        text: '`bool`, que indica si se escribió algo.'
      - id: 'c'
        text: '`char`, el primer carácter escrito.'
      - id: 'd'
        text: '`string?`, porque puede no haber texto (`null`).'
    correctOptionId: 'd'
    explanation: >-
      `ReadLine` siempre entrega texto, aunque sean dígitos. El `?` avisa que
      puede ser `null`, y por eso se suele escribir `?? ""`.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "23"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string a = "2";
      string b = "3";
      Console.WriteLine(a + b);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5`'
      - id: 'b'
        text: '`23`'
      - id: 'c'
        text: '`2 3`'
      - id: 'd'
        text: '`6`'
    correctOptionId: 'b'
    explanation: >-
      Con cadenas, `+` une los textos. Para sumar números hay que convertirlos
      antes con `int.Parse` o `int.TryParse`.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "False\n0"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string texto = "doce";
      bool ok = int.TryParse(texto, out int numero);
      Console.WriteLine(ok);
      Console.WriteLine(numero);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`True` y `12`'
      - id: 'b'
        text: '`False` y `12`'
      - id: 'c'
        text: '`False` y `0`'
      - id: 'd'
        text: 'Se detiene con un error de formato.'
    correctOptionId: 'c'
    explanation: >-
      `TryParse` no falla: devuelve `False` y deja 0 en la variable `out`. El
      que detiene el programa con texto inválido es `int.Parse`.
  - kind: 'true-false'
    id: 'q10'
    # check: error "FormatException"
    prompt: 'Este programa se detiene con un error al ejecutarse.'
    code: |-
      int edad = int.Parse("veinte");
      Console.WriteLine(edad);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      El programa compila, pero `Parse` no puede convertir ese texto y lanza un
      error. Para entradas dudosas conviene `TryParse`.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`7 / 2.0` da `3`, igual que `7 / 2`.'
    correctAnswer: false
    explanation: >-
      Al ser `2.0` un `double`, la división conserva los decimales y da 3.5.
---
