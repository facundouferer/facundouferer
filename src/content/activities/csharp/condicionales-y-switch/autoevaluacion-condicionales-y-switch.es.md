---
course: 'csharp'
lesson: 'condicionales-y-switch'
slug: 'autoevaluacion-condicionales-y-switch'
title: 'Autoevaluación: Condicionales y switch'
description: 'Once preguntas sobre if y else, cadenas de condiciones, alcance de variables, el operador condicional, la sentencia switch y las expresiones switch.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "Fresco"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int grados = 15;

      if (grados > 25)
      {
          Console.WriteLine("Calor");
      }
      else if (grados > 10)
      {
          Console.WriteLine("Fresco");
      }
      else if (grados > 0)
      {
          Console.WriteLine("Frío");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Fresco`'
      - id: 'b'
        text: '`Frío`'
      - id: 'c'
        text: '`Fresco` y `Frío`'
      - id: 'd'
        text: '`Calor`'
    correctOptionId: 'a'
    explanation: >-
      Las condiciones se evalúan de arriba hacia abajo y solo se ejecuta la
      primera verdadera. Aunque `15 > 0` también lo es, esa rama ya no se mira.
  - kind: 'true-false'
    id: 'q2'
    # check: error "CS0029"
    prompt: 'En C# este programa compila y trata el `1` como verdadero.'
    code: |-
      if (1)
      {
          Console.WriteLine("Sí");
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      La condición de un `if` debe ser un `bool`. C# no convierte números a
      verdadero o falso.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "Aprobado"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int nota = 95;

      if (nota >= 60)
      {
          Console.WriteLine("Aprobado");
      }
      else if (nota >= 90)
      {
          Console.WriteLine("Excelente");
      }
      else
      {
          Console.WriteLine("Reprobado");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Excelente`'
      - id: 'b'
        text: '`Aprobado` y `Excelente`'
      - id: 'c'
        text: '`Reprobado`'
      - id: 'd'
        text: '`Aprobado`'
    correctOptionId: 'd'
    explanation: >-
      El rango más amplio está primero y oculta al segundo: 95 ya cumple
      `nota >= 60`. Habría que preguntar antes por `nota >= 90`.
  - kind: 'single-choice'
    id: 'q4'
    # check: error "CS0103"
    prompt: 'Este programa no compila. ¿Por qué?'
    code: |-
      int total = 8;

      if (total > 5)
      {
          string mensaje = "Alto";
      }

      Console.WriteLine(mensaje);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Porque falta un `else` después del `if`.'
      - id: 'b'
        text: 'Porque `mensaje` solo existe dentro del bloque donde se declaró.'
      - id: 'c'
        text: 'Porque no se puede declarar un `string` dentro de un `if`.'
      - id: 'd'
        text: 'Porque la condición debe compararse con `true`.'
    correctOptionId: 'b'
    explanation: >-
      El alcance de una variable termina en la llave que cierra su bloque. Para
      usarla fuera, hay que declararla antes del `if`.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "par"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int n = 18;
      string paridad = n % 2 == 0 ? "par" : "impar";
      Console.WriteLine(paridad);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`impar`'
      - id: 'b'
        text: '`True`'
      - id: 'c'
        text: '`par`'
      - id: 'd'
        text: '`18`'
    correctOptionId: 'c'
    explanation: >-
      El operador condicional devuelve el primer valor si la condición es
      verdadera y el segundo si es falsa. El resto de 18 entre 2 es 0.
  - kind: 'true-false'
    id: 'q6'
    # check: error "CS0163"
    prompt: 'Este programa compila y muestra `uno` y `dos`.'
    code: |-
      int n = 1;

      switch (n)
      {
          case 1:
              Console.WriteLine("uno");
          case 2:
              Console.WriteLine("dos");
              break;
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      A la primera sección le falta `break`. C# no permite pasar por accidente
      de un caso con instrucciones al siguiente y marca un error.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "Fin de semana"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int dia = 7;

      switch (dia)
      {
          case 6:
          case 7:
              Console.WriteLine("Fin de semana");
              break;
          default:
              Console.WriteLine("Laborable");
              break;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Fin de semana`'
      - id: 'b'
        text: '`Laborable`'
      - id: 'c'
        text: '`Fin de semana` y `Laborable`'
      - id: 'd'
        text: 'No muestra nada.'
    correctOptionId: 'a'
    explanation: >-
      Las etiquetas seguidas, como `case 6:` y `case 7:`, comparten el mismo
      código, y `break` evita llegar a `default`.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "medio"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int puntos = 50;

      string nivel = puntos switch
      {
          >= 80 => "alto",
          >= 50 => "medio",
          _ => "bajo"
      };

      Console.WriteLine(nivel);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`alto`'
      - id: 'b'
        text: '`bajo`'
      - id: 'c'
        text: '`medio` y `bajo`'
      - id: 'd'
        text: '`medio`'
    correctOptionId: 'd'
    explanation: >-
      `>= 50` incluye el 50. Se usa solo la primera rama que coincide; `_` queda
      para los demás valores.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'En una expresión `switch`, la rama `_` actúa como caso por defecto.'
    correctAnswer: true
    explanation: >-
      `_` coincide con cualquier valor que no haya cubierto una rama anterior.
      Sin ella, un valor no previsto detendría el programa.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Cada caso debe ejecutar varias instrucciones según el valor de una variable `opcion`. ¿Qué construcción es la más clara?'
    options:
      - id: 'a'
        text: 'Varios operadores `?:` anidados.'
      - id: 'b'
        text: 'Una sentencia `switch` con `break` en cada sección.'
      - id: 'c'
        text: 'Una expresión `switch` con `=>` en cada rama.'
      - id: 'd'
        text: 'Varios `if` seguidos sin llaves.'
    correctOptionId: 'b'
    explanation: >-
      La sentencia `switch` sirve cuando cada caso hace cosas; la expresión
      `switch`, cuando cada caso produce un valor.
  - kind: 'true-false'
    id: 'q11'
    # check: output "Dentro"
    prompt: 'Aunque `x` vale 0, este programa muestra `Dentro`.'
    code: |-
      int x = 0;

      if (x > 0);
      {
          Console.WriteLine("Dentro");
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      El `;` después de la condición deja el `if` vacío. El bloque siguiente ya
      no depende de él y se ejecuta siempre.
---
