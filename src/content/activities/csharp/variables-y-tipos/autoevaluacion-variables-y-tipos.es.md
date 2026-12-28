---
course: 'csharp'
lesson: 'variables-y-tipos'
slug: 'autoevaluacion-variables-y-tipos'
title: 'Autoevaluación: Variables y tipos'
description: 'Once preguntas sobre declaración y asignación, tipos básicos, decimal para dinero, var y const, interpolación y conversiones entre números.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 11
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "5\n8"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int stock = 5;
      Console.WriteLine(stock);
      stock = 8;
      Console.WriteLine(stock);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5` y `5`'
      - id: 'b'
        text: '`8` y `8`'
      - id: 'c'
        text: '`5` y `8`'
      - id: 'd'
        text: '`5` y `13`'
    correctOptionId: 'c'
    explanation: >-
      Cada `WriteLine` muestra el valor que la variable tiene en ese momento.
      `=` reemplaza el valor anterior, no lo suma.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "CS0029"
    prompt: 'Este programa no compila. ¿Por qué?'
    code: |-
      int edad = 30;
      edad = "treinta";
      Console.WriteLine(edad);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Porque `edad` es `int` y no puede guardar un texto.'
      - id: 'b'
        text: 'Porque una variable no puede recibir un segundo valor.'
      - id: 'c'
        text: 'Porque los textos van entre comillas simples.'
      - id: 'd'
        text: 'Porque había que declararla con `const`.'
    correctOptionId: 'a'
    explanation: >-
      Es el tipado estático: el tipo se fija al declarar y no cambia. Reasignar
      sí está permitido, pero con un valor del mismo tipo.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Vas a guardar el precio de un producto para calcular importes exactos. ¿Qué tipo conviene?'
    options:
      - id: 'a'
        text: '`int`'
      - id: 'b'
        text: '`double`'
      - id: 'c'
        text: '`long`'
      - id: 'd'
        text: '`decimal`'
    correctOptionId: 'd'
    explanation: >-
      `decimal` trabaja en base 10 y representa exactamente valores como 0.1.
      `double` es aproximado y queda para mediciones; `int` y `long` no guardan
      decimales.
  - kind: 'true-false'
    id: 'q4'
    # check: error "CS0664"
    prompt: 'Este programa compila sin errores.'
    code: |-
      decimal total = 19.99;
      Console.WriteLine(total);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `19.99` es un literal `double`. Para un `decimal` hay que agregar el
      sufijo: `19.99m`.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "{total}\n7"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int total = 7;
      Console.WriteLine("{total}");
      Console.WriteLine($"{total}");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`7` y `7`'
      - id: 'b'
        text: '`{total}` y `7`'
      - id: 'c'
        text: '`7` y `{total}`'
      - id: 'd'
        text: '`{total}` y `{7}`'
    correctOptionId: 'b'
    explanation: >-
      Sin `$`, las llaves son texto común. Con `$` la cadena es interpolada y
      `{total}` se reemplaza por el valor.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "007"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int codigo = 7;
      Console.WriteLine($"{codigo:D3}");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`7`'
      - id: 'b'
        text: '`700`'
      - id: 'c'
        text: '`007`'
      - id: 'd'
        text: '`D37`'
    correctOptionId: 'c'
    explanation: >-
      `D3` rellena un entero con ceros a la izquierda hasta tener tres dígitos.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "9\n-2"
    prompt: '¿Qué muestra este programa?'
    code: |-
      double medida = 9.8;
      double otra = -2.7;
      Console.WriteLine((int)medida);
      Console.WriteLine((int)otra);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`9` y `-2`'
      - id: 'b'
        text: '`10` y `-3`'
      - id: 'c'
        text: '`9` y `-3`'
      - id: 'd'
        text: '`10` y `-2`'
    correctOptionId: 'a'
    explanation: >-
      `(int)` trunca: descarta los decimales, sin redondear, así que de 9.8
      queda 9 y de -2.7 queda -2.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Pasar un `int` a una variable `double` es automático, sin escribir `(double)`.'
    correctAnswer: true
    explanation: >-
      Es una conversión hacia un tipo más amplio, donde no se pierde
      información. Las que pueden perder datos se escriben explícitamente.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué afirmación sobre `var` es correcta?'
    options:
      - id: 'a'
        text: 'La variable puede cambiar de tipo en cada asignación.'
      - id: 'b'
        text: 'La variable no tiene tipo hasta que el programa se ejecuta.'
      - id: 'c'
        text: 'Se puede declarar sin ningún valor inicial.'
      - id: 'd'
        text: 'El compilador deduce el tipo del valor inicial y queda fijo.'
    correctOptionId: 'd'
    explanation: >-
      `var` solo evita escribir el tipo. El tipado sigue siendo estático y por
      eso se necesita un valor inicial del cual deducirlo.
  - kind: 'true-false'
    id: 'q10'
    # check: error "CS0131"
    prompt: 'Este programa compila y muestra `200`.'
    code: |-
      const int Limite = 100;
      Limite = 200;
      Console.WriteLine(Limite);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `const` declara un valor conocido al compilar que no puede cambiar; la
      segunda línea es un error de compilación.
  - kind: 'true-false'
    id: 'q11'
    # check: output "False"
    prompt: 'Este programa muestra `False`.'
    code: |-
      char letra = 'a';
      bool activo = false;
      Console.WriteLine(activo);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      Un `bool` se muestra como `True` o `False`, con mayúscula inicial. `'a'`
      es un `char`, un solo carácter; con comillas dobles sería un `string`.
---
