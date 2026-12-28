---
course: 'typescript'
lesson: 'genericos'
slug: 'autoevaluacion-genericos'
title: 'Autoevaluación: Genéricos'
description: 'Once preguntas sobre parámetros de tipo, inferencia, restricciones con extends, tipos y clases genéricas, valores por defecto y cuándo usar un genérico.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué ventaja tiene `ultimo<T>(lista: T[])` frente a `ultimo(lista: any[])`?'
    options:
      - id: 'a'
        text: 'Se ejecuta más rápido.'
      - id: 'b'
        text: 'El resultado conserva el tipo de los elementos.'
      - id: 'c'
        text: 'Comprueba en ejecución que todos los elementos sean iguales.'
      - id: 'd'
        text: 'Permite mezclar el arreglo con cualquier otro valor.'
    correctOptionId: 'b'
    explanation: >-
      `T` relaciona la entrada con la salida, así que el compilador sigue
      sabiendo qué se devuelve. Con `any` se pierde el control, y en ejecución
      los parámetros de tipo no existen.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "6.0\nB"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function ultimo<T>(lista: T[]): T | undefined {
        return lista[lista.length - 1];
      }

      console.log(ultimo([4, 5, 6])?.toFixed(1));
      console.log(ultimo(["a", "b"])?.toUpperCase());
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`6.0` y `B`'
      - id: 'b'
        text: '`4.0` y `A`'
      - id: 'c'
        text: '`6` y `B`'
      - id: 'd'
        text: '`6.0` y `b`'
    correctOptionId: 'a'
    explanation: >-
      `T` se infiere como `number` en la primera llamada y como `string` en la
      segunda, por eso cada resultado admite sus propios métodos.
  - kind: 'true-false'
    id: 'q3'
    # check: error "TS2345"
    prompt: 'La última línea es un error de tipos.'
    code: |-
      function crearLista<T>(): T[] {
        return [];
      }

      const nombres = crearLista<string>();
      nombres.push(3);
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `<string>` fija `T` a mano, porque no hay argumentos de los cuales
      inferirlo. El arreglo es `string[]` y no admite un número.
  - kind: 'single-choice'
    id: 'q4'
    # check: run
    prompt: '¿Qué tipo tiene `r`?'
    code: |-
      function transformar<E, S>(lista: E[], cambio: (x: E) => S): S[] {
        return lista.map(cambio);
      }

      const r = transformar([1, 2], (n) => String(n));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number[]`'
      - id: 'b'
        text: '`string`'
      - id: 'c'
        text: '`any[]`'
      - id: 'd'
        text: '`string[]`'
    correctOptionId: 'd'
    explanation: >-
      `E` se deduce como `number` del arreglo y `S` como `string` de lo que
      devuelve el callback. El resultado es `S[]`.
  - kind: 'single-choice'
    id: 'q5'
    # check: error "TS2345"
    prompt: '¿Qué pasa con la llamada de la última línea?'
    code: |-
      function masLargo<T extends { length: number }>(a: T, b: T): T {
        return a.length >= b.length ? a : b;
      }

      masLargo(10, 20);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Devuelve `20`.'
      - id: 'b'
        text: 'Devuelve `10`.'
      - id: 'c'
        text: 'No compila: un `number` no tiene `length`.'
      - id: 'd'
        text: 'No compila: `extends` solo se usa en interfaces.'
    correctOptionId: 'c'
    explanation: >-
      La restricción exige que el argumento tenga `length`. Los textos y los
      arreglos la cumplen; los números no.
  - kind: 'true-false'
    id: 'q6'
    prompt: '`T extends ConLargo` obliga a que el argumento no tenga más propiedades que las de `ConLargo`.'
    correctAnswer: false
    explanation: >-
      La restricción es un mínimo, no una igualdad: `T` puede tener propiedades
      adicionales y el resultado las conserva.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "división por cero"
    prompt: '¿Qué muestra este programa?'
    code: |-
      type Resultado<T> =
        | { ok: true; valor: T }
        | { ok: false; error: string };

      function dividir(a: number, b: number): Resultado<number> {
        return b === 0
          ? { ok: false, error: "división por cero" }
          : { ok: true, valor: a / b };
      }

      const r = dividir(1, 0);
      console.log(r.ok ? r.valor : r.error);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`Infinity`'
      - id: 'b'
        text: '`división por cero`'
      - id: 'c'
        text: '`false`'
      - id: 'd'
        text: '`undefined`'
    correctOptionId: 'b'
    explanation: >-
      Como `b` es 0, se devuelve el caso `ok: false`. La discriminante `ok`
      permite leer `error` en esa rama.
  - kind: 'single-choice'
    id: 'q8'
    # check: error "TS2345"
    prompt: '¿Qué ocurre con la última línea?'
    code: |-
      class Pila<T = string> {
        private items: T[] = [];
        apilar(item: T): void {
          this.items.push(item);
        }
      }

      new Pila().apilar(5);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'No compila: sin argumento de tipo, `T` es `string`.'
      - id: 'b'
        text: 'Compila: `T` se infiere como `number` al llamar a `apilar`.'
      - id: 'c'
        text: 'Compila: sin argumento de tipo, `T` es `any`.'
      - id: 'd'
        text: 'No compila: `new Pila` exige siempre escribir el tipo.'
    correctOptionId: 'a'
    explanation: >-
      `T = string` es el valor por defecto. El tipo queda fijado al crear la
      pila, de modo que `apilar` espera un texto.
  - kind: 'true-false'
    id: 'q9'
    # check: compile
    prompt: 'En este código, el tipo de `cantidad` incluye `undefined`.'
    code: |-
      const stock = new Map<string, number>();
      const cantidad = stock.get("yerba");
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `Map<K, V>.get` devuelve `V | undefined`, porque la clave puede no estar.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿En cuál de estas firmas el genérico no aporta nada?'
    options:
      - id: 'a'
        text: '`function primero<T>(lista: T[]): T | undefined`'
      - id: 'b'
        text: '`function copiar<T>(lista: T[]): T[]`'
      - id: 'c'
        text: '`function par<T>(a: T, b: T): T[]`'
      - id: 'd'
        text: '`function registrar<T>(x: T): void`'
    correctOptionId: 'd'
    explanation: >-
      En `registrar`, `T` aparece una sola vez y no relaciona nada: `unknown`
      alcanza. En las otras, conecta la entrada con la salida o los argumentos
      entre sí.
  - kind: 'true-false'
    id: 'q11'
    # check: error "TS2339"
    prompt: 'Este código compila, porque se pasó un texto a la función.'
    code: |-
      function elegir(a: string | number): string | number {
        return a;
      }

      elegir("mate").toUpperCase();
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      Con la unión, el resultado es `string | number` sin importar el argumento.
      Un genérico `<T>(a: T): T` sí conservaría que es un texto.
---
