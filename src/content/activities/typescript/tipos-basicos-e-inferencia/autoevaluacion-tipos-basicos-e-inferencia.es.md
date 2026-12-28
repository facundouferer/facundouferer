---
course: 'typescript'
lesson: 'tipos-basicos-e-inferencia'
slug: 'autoevaluacion-tipos-basicos-e-inferencia'
title: 'Autoevaluación: Tipos básicos e inferencia'
description: 'Doce preguntas sobre los tipos primitivos, la inferencia, funciones y arreglos simples, null con el modo estricto, any y los mensajes del compilador.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué lista contiene los nombres de tipo recomendados para texto, número y verdadero o falso?'
    options:
      - id: 'a'
        text: '`string`, `number`, `boolean`'
      - id: 'b'
        text: '`String`, `Number`, `Boolean`'
      - id: 'c'
        text: '`text`, `number`, `bool`'
      - id: 'd'
        text: '`string`, `int`, `boolean`'
    correctOptionId: 'a'
    explanation: >-
      Los tipos primitivos se escriben en minúscula. `String`, `Number` y
      `Boolean` son los objetos envoltorio, y `number` cubre enteros y
      decimales.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "TS2322"
    prompt: '¿Qué ocurre al revisar este código?'
    code: |-
      let stock = 10;
      stock = "agotado";
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Compila: `stock` no tiene tipo porque no está anotado.'
      - id: 'b'
        text: 'Compila: `stock` pasa a ser de tipo `string`.'
      - id: 'c'
        text: 'Falla: `stock` se infirió como `number`.'
      - id: 'd'
        text: 'Falla: una variable declarada con `let` no se puede reasignar.'
    correctOptionId: 'c'
    explanation: >-
      Al declarar con un valor, TypeScript infiere el tipo. `stock` es `number`
      aunque no esté escrito, y un `string` no puede asignarse ahí.
  - kind: 'true-false'
    id: 'q3'
    # check: compile
    prompt: 'En este código, el tipo inferido de `moneda` es el texto exacto `"ARS"` y no `string`.'
    code: |-
      const moneda = "ARS";
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      Con `const` el valor no puede cambiar, así que el tipo inferido es más
      preciso: el literal `"ARS"`. Con `let` sería `string`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿En cuál de estos casos conviene escribir la anotación?'
    options:
      - id: 'a'
        text: 'En `const limite = 5`, porque el número no alcanza para deducir el tipo.'
      - id: 'b'
        text: 'En `let ciudad = "Salta"`, porque con `let` no hay inferencia.'
      - id: 'c'
        text: 'En `const listo = true`, porque los booleanos no se infieren.'
      - id: 'd'
        text: 'En los parámetros de una función, porque no hay un valor del cual deducirlos.'
    correctOptionId: 'd'
    explanation: >-
      Cuando una variable se inicializa con un valor obvio, la anotación solo
      agrega ruido. Un parámetro sin valor por defecto no tiene de dónde inferir.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "4.5\nfalse"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function mitad(n: number): number {
        return n / 2;
      }

      function esPar(n: number) {
        return n % 2 === 0;
      }

      console.log(mitad(9));
      console.log(esPar(9));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`4` y `false`'
      - id: 'b'
        text: '`4.5` y `false`'
      - id: 'c'
        text: '`4.5` y `true`'
      - id: 'd'
        text: '`4` y `true`'
    correctOptionId: 'b'
    explanation: >-
      `number` incluye decimales, así que 9 / 2 da 4.5. El retorno de `esPar` se
      infiere como `boolean` y 9 es impar.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "a - b\n30"
    prompt: '¿Qué muestra este programa?'
    code: |-
      const etiquetas: string[] = [];
      etiquetas.push("a", "b");

      const montos = [10, 20];
      let suma = 0;
      for (const monto of montos) {
        suma += monto;
      }

      console.log(etiquetas.join(" - "));
      console.log(suma);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`a - b` y `30`'
      - id: 'b'
        text: '`a - b` y `1020`'
      - id: 'c'
        text: '`ab` y `30`'
      - id: 'd'
        text: '`a, b` y `20`'
    correctOptionId: 'a'
    explanation: >-
      `join` une los textos con el separador indicado. `montos` se infiere como
      `number[]` y `suma` como `number`, así que `+=` suma en lugar de
      concatenar.
  - kind: 'true-false'
    id: 'q7'
    # check: error "TS2345"
    prompt: 'El compilador rechaza la última línea de este código.'
    code: |-
      const precios = [120, 80];
      precios.push("10");
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `precios` se infiere como `number[]` a partir de sus valores, de modo que
      no admite un texto aunque no tenga anotación.
  - kind: 'single-choice'
    id: 'q8'
    # check: error "TS2322"
    prompt: 'Con `strict` activado, ¿qué pasa con esta declaración?'
    code: |-
      const titulo: string = null;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Compila, porque `null` es compatible con cualquier tipo.'
      - id: 'b'
        text: 'Compila, y `titulo` queda como texto vacío.'
      - id: 'c'
        text: 'Compila, pero falla siempre al ejecutar.'
      - id: 'd'
        text: 'No compila: `null` no se puede asignar a `string`.'
    correctOptionId: 'd'
    explanation: >-
      El modo estricto separa `null` y `undefined` del resto de los tipos. Así se
      evitan errores como leer una propiedad de `null`.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "undefined"
    prompt: '¿Qué pasa con este programa?'
    code: |-
      const dato: any = 7;

      console.log(dato.length);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'No compila: un número no tiene `length`.'
      - id: 'b'
        text: 'Muestra `1`, la cantidad de cifras.'
      - id: 'c'
        text: 'Compila y muestra `undefined`.'
      - id: 'd'
        text: 'Compila, pero lanza un `TypeError` al ejecutar.'
    correctOptionId: 'c'
    explanation: >-
      `any` apaga la revisión, así que el compilador no objeta. En ejecución,
      leer una propiedad que un número no tiene devuelve `undefined`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Lo que se obtiene al leer una propiedad de un valor `any` vuelve a ser revisado con un tipo preciso.'
    correctAnswer: false
    explanation: >-
      El `any` se contagia: lo que sale de un `any` también es `any`, y el
      compilador tampoco revisa lo que hagas con ese resultado.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "TS7006"
    prompt: 'Con `strict`, este código produce un error. ¿Cuál es la mejor corrección si la función multiplica números?'
    code: |-
      function triple(valor) {
        return valor * 3;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Escribir `valor: any`.'
      - id: 'b'
        text: 'Escribir `valor: number`.'
      - id: 'c'
        text: 'Escribir `valor: Number`.'
      - id: 'd'
        text: 'Desactivar `strict`.'
    correctOptionId: 'b'
    explanation: >-
      El parámetro tiene un `any` implícito (TS7006). La solución es declarar el
      tipo real; `any` o quitar `strict` solo esconden el problema, y `Number` es
      el objeto envoltorio.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'En el mensaje `src/index.ts(4,7): error TS2322`, el 4 es la columna y el 7 es la línea.'
    correctAnswer: false
    explanation: >-
      El formato es archivo(línea,columna): el error está en la línea 4, columna
      7. Después vienen el código y la explicación.
---
