---
course: 'typescript'
lesson: 'uniones-y-estrechamiento'
slug: 'autoevaluacion-uniones-y-estrechamiento'
title: 'Autoevaluación: Uniones y estrechamiento'
description: 'Doce preguntas sobre uniones, estrechamiento con typeof, in e instanceof, literales, uniones discriminadas y unknown.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: error "TS2339"
    prompt: 'Este código no compila. ¿Por qué?'
    code: |-
      function mayusculas(id: string | number) {
        return id.toUpperCase();
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Porque una unión no puede usarse como tipo de un parámetro.'
      - id: 'b'
        text: 'Porque falta anotar el tipo de retorno.'
      - id: 'c'
        text: 'Porque `toUpperCase` no existe en todos los miembros de la unión.'
      - id: 'd'
        text: 'Porque `toUpperCase` no existe en `string`.'
    correctOptionId: 'c'
    explanation: >-
      Sin estrechar, solo se puede usar lo que todos los miembros comparten.
      `id` podría ser un `number`, que no tiene `toUpperCase`.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "007\nXY"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function formatear(id: string | number): string {
        if (typeof id === "string") {
          return id.toUpperCase();
        }
        return id.toFixed(0).padStart(3, "0");
      }

      console.log(formatear(7));
      console.log(formatear("xy"));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`7` y `XY`'
      - id: 'b'
        text: '`007` y `XY`'
      - id: 'c'
        text: '`700` y `XY`'
      - id: 'd'
        text: '`007` y `xy`'
    correctOptionId: 'b'
    explanation: >-
      El número no entra en el `if`, así que se rellena con ceros a la izquierda
      hasta tres caracteres. El texto se pasa a mayúsculas.
  - kind: 'single-choice'
    id: 'q3'
    # check: compile
    prompt: 'Con `noUncheckedIndexedAccess`, ¿qué tipo tiene `primero`?'
    code: |-
      const nombres: string[] = ["ana"];
      const primero = nombres[0];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`string`'
      - id: 'b'
        text: '`"ana"`'
      - id: 'c'
        text: '`unknown`'
      - id: 'd'
        text: '`string | undefined`'
    correctOptionId: 'd'
    explanation: >-
      La opción recuerda que leer una posición puede no devolver nada. Antes de
      usar `primero` como texto hay que descartar `undefined`.
  - kind: 'true-false'
    id: 'q4'
    # check: output "sin dato"
    prompt: 'Este programa muestra `sin dato`.'
    code: |-
      function informar(cantidad: number | undefined): string {
        if (cantidad) {
          return "hay dato";
        }
        return "sin dato";
      }

      console.log(informar(0));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `0` es un valor válido, pero una comprobación de verdad lo descarta igual
      que a `undefined`. Para distinguirlos hay que comparar con `undefined`.
  - kind: 'single-choice'
    id: 'q5'
    # check: error "TS2345"
    prompt: '¿Qué ocurre con la llamada de la última línea?'
    code: |-
      type Tamano = "chico" | "grande";

      function precio(tamano: Tamano): number {
        return tamano === "chico" ? 1000 : 2000;
      }

      precio("enorme");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Es un error de compilación: `"enorme"` no pertenece a `Tamano`.'
      - id: 'b'
        text: 'Compila y devuelve `2000`.'
      - id: 'c'
        text: 'Compila y devuelve `undefined`.'
      - id: 'd'
        text: 'Compila, pero lanza una excepción al ejecutar.'
    correctOptionId: 'a'
    explanation: >-
      Una unión de literales limita los valores posibles. El compilador rechaza
      cualquier otro texto antes de ejecutar.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Dado `c: Email | Telefono`, donde solo `Email` tiene `direccion` y ambos son tipos de objeto, ¿qué condición estrecha `c` a `Email`?'
    options:
      - id: 'a'
        text: '`typeof c === "Email"`'
      - id: 'b'
        text: '`"direccion" in c`'
      - id: 'c'
        text: '`c instanceof Email`'
      - id: 'd'
        text: '`c === Email`'
    correctOptionId: 'b'
    explanation: >-
      `in` pregunta si el objeto tiene la propiedad. `typeof` devolvería
      `"object"`, y `Email` es solo un tipo: no existe en ejecución.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`typeof null` devuelve `"null"`.'
    correctAnswer: false
    explanation: >-
      Devuelve `"object"`. Para descartar `null` se compara con `=== null`.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "En camino desde Salta"
    prompt: '¿Qué muestra este programa?'
    code: |-
      type Envio =
        | { estado: "preparando" }
        | { estado: "enviado"; origen: string };

      function informar(envio: Envio): string {
        switch (envio.estado) {
          case "preparando":
            return "En preparación";
          case "enviado":
            return `En camino desde ${envio.origen}`;
        }
      }

      console.log(informar({ estado: "enviado", origen: "Salta" }));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`En preparación`'
      - id: 'b'
        text: '`enviado`'
      - id: 'c'
        text: '`En camino desde undefined`'
      - id: 'd'
        text: '`En camino desde Salta`'
    correctOptionId: 'd'
    explanation: >-
      La discriminante `estado` lleva al `case "enviado"`, donde el compilador
      sabe que existe `origen`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué necesita una unión de objetos para ser una unión discriminada?'
    options:
      - id: 'a'
        text: 'Una propiedad común con un literal distinto en cada miembro.'
      - id: 'b'
        text: 'Una propiedad común de tipo `string` en cada miembro.'
      - id: 'c'
        text: 'Que todos los miembros tengan exactamente las mismas propiedades.'
      - id: 'd'
        text: 'Que cada miembro sea una clase distinta.'
    correctOptionId: 'a'
    explanation: >-
      La discriminante tiene que ser un valor exacto. Si fuera `string`,
      compararla no permitiría saber de qué miembro se trata.
  - kind: 'true-false'
    id: 'q10'
    # check: error "TS18046"
    prompt: 'Este código compila sin errores.'
    code: |-
      function medir(valor: unknown): number {
        return valor.length;
      }
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `unknown` acepta cualquier valor, pero no deja usarlo hasta estrecharlo, por
      ejemplo con `typeof` o `Array.isArray`.
  - kind: 'single-choice'
    id: 'q11'
    # check: output "arreglo de 2\notra cosa"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function medir(valor: unknown): string {
        if (typeof valor === "string") return "texto";
        if (Array.isArray(valor)) return `arreglo de ${valor.length}`;
        return "otra cosa";
      }

      console.log(medir([4, 5]));
      console.log(medir(null));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`otra cosa` y `otra cosa`'
      - id: 'b'
        text: '`arreglo de 2` y `texto`'
      - id: 'c'
        text: '`arreglo de 2` y `otra cosa`'
      - id: 'd'
        text: '`arreglo de 9` y `otra cosa`'
    correctOptionId: 'c'
    explanation: >-
      El arreglo tiene dos elementos y entra en `Array.isArray`. `null` no es
      texto ni arreglo, así que llega al último `return`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'En un valor de tipo `Date | string`, `valor instanceof Date` sirve para estrechar entre los dos casos.'
    correctAnswer: true
    explanation: >-
      `instanceof` comprueba en ejecución si el valor es una instancia de `Date`,
      y el compilador usa esa información en cada rama.
---
