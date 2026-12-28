---
course: 'typescript'
lesson: 'arreglos-tuplas-y-literales'
slug: 'autoevaluacion-arreglos-tuplas-y-literales'
title: 'Autoevaluación: Arreglos, tuplas y literales'
description: 'Doce preguntas sobre métodos de arreglos, readonly, tuplas, ampliación de literales, as const y las alternativas a enum.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "[ 7, 10 ]\nninguna"
    prompt: '¿Qué muestra este programa?'
    code: |-
      const notas = [3, 7, 10];

      console.log(notas.filter((n) => n >= 6));
      console.log(notas.find((n) => n < 2) ?? "ninguna");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`[ 7, 10 ]` y `3`'
      - id: 'b'
        text: '`[ 7, 10 ]` y `ninguna`'
      - id: 'c'
        text: '`[ false, true, true ]` y `ninguna`'
      - id: 'd'
        text: '`7` y `ninguna`'
    correctOptionId: 'b'
    explanation: >-
      `filter` devuelve un arreglo con todos los que cumplen. Ningún valor es
      menor que 2, así que `find` da `undefined` y `??` pone el texto.
  - kind: 'single-choice'
    id: 'q2'
    # check: compile
    prompt: '¿Qué tipo tiene `baja`?'
    code: |-
      const notas: number[] = [8, 5];
      const baja = notas.find((n) => n < 6);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number`'
      - id: 'b'
        text: '`number[]`'
      - id: 'c'
        text: '`number | undefined`'
      - id: 'd'
        text: '`boolean`'
    correctOptionId: 'c'
    explanation: >-
      `find` devuelve un elemento o, si ninguno cumple, `undefined`. El tipo
      obliga a contemplar ese caso.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "TS2339"
    prompt: '¿Qué pasa con este código?'
    code: |-
      function registrar(dias: readonly string[]) {
        dias.push("domingo");
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'No compila: `push` no existe en `readonly string[]`.'
      - id: 'b'
        text: 'Compila, pero `push` lanza una excepción.'
      - id: 'c'
        text: 'Compila y agrega el texto a una copia.'
      - id: 'd'
        text: 'No compila: un parámetro no puede ser `readonly`.'
    correctOptionId: 'a'
    explanation: >-
      A través de una referencia `readonly` no existen los métodos que modifican
      el arreglo. La función promete no alterar lo que recibe.
  - kind: 'true-false'
    id: 'q4'
    # check: output "[ 'ana', 'beto' ] [ 'beto', 'ana' ]"
    prompt: 'Este programa muestra `[ ''ana'', ''beto'' ] [ ''beto'', ''ana'' ]`: el arreglo original no cambia.'
    code: |-
      const original: readonly string[] = ["beto", "ana"];

      console.log(original.toSorted(), original);
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `toSorted` devuelve una copia ordenada sin mutar el arreglo, por eso está
      disponible también en los de solo lectura.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "5 3"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function dividir(total: number, por: number): [cociente: number, resto: number] {
        return [Math.floor(total / por), total % por];
      }

      const [c, r] = dividir(23, 4);
      console.log(c, r);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`3 5`'
      - id: 'b'
        text: '`5.75 3`'
      - id: 'c'
        text: '`6 3`'
      - id: 'd'
        text: '`5 3`'
    correctOptionId: 'd'
    explanation: >-
      La tupla tiene un valor por posición: primero el cociente entero (5) y
      después el resto (3). La desestructuración los toma en ese orden.
  - kind: 'true-false'
    id: 'q6'
    # check: error "TS2322"
    prompt: 'El tipo `[number, number]` admite el valor `[1, 2, 3]`.'
    code: |-
      const punto: [number, number] = [1, 2, 3];
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      Una tupla tiene largo fijo: tres valores no caben en una de dos posiciones.
  - kind: 'single-choice'
    id: 'q7'
    # check: compile
    prompt: '¿Cuál de estos tiene el tipo literal `"ARS"`?'
    code: |-
      const fija = "ARS";
      let variable = "ARS";
      const config = { moneda: "ARS" };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Solo `fija`.'
      - id: 'b'
        text: '`fija` y `config.moneda`.'
      - id: 'c'
        text: '`fija` y `variable`.'
      - id: 'd'
        text: 'Los tres.'
    correctOptionId: 'a'
    explanation: >-
      `variable` y `config.moneda` pueden reasignarse, así que se amplían a
      `string`. `const` solo impide reasignar el nombre, no las propiedades.
  - kind: 'single-choice'
    id: 'q8'
    # check: compile
    prompt: '¿Cuál es el tipo `Rol`?'
    code: |-
      const ROLES = ["admin", "lector"] as const;

      type Rol = (typeof ROLES)[number];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number`'
      - id: 'b'
        text: '`"admin" | "lector"`'
      - id: 'c'
        text: '`string`'
      - id: 'd'
        text: '`readonly ["admin", "lector"]`'
    correctOptionId: 'b'
    explanation: >-
      `typeof ROLES` es la tupla de solo lectura y `[number]` toma el tipo de sus
      elementos. Así la lista se escribe una sola vez.
  - kind: 'true-false'
    id: 'q9'
    # check: error "TS1294"
    prompt: 'Con `erasableSyntaxOnly` activado, esta declaración es un error.'
    code: |-
      enum Color {
        Rojo,
        Verde,
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `enum` genera código en ejecución, así que no se puede simplemente borrar.
      Node tampoco lo admite.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Necesitas nombres para un conjunto de estados sin usar `enum`. ¿Qué usa este curso?'
    options:
      - id: 'a'
        text: 'Una variable `let` por cada estado.'
      - id: 'b'
        text: 'Un arreglo `any[]` con los nombres.'
      - id: 'c'
        text: 'Un objeto `as const` y la unión de sus valores.'
      - id: 'd'
        text: 'El tipo `string` para todos los estados.'
    correctOptionId: 'c'
    explanation: >-
      El objeto da los nombres en ejecución y la unión limita los valores, todo
      con sintaxis que se puede borrar. `string` aceptaría cualquier texto.
  - kind: 'single-choice'
    id: 'q11'
    # check: compile
    prompt: 'Aquí falta `as const`. ¿Cuál es el tipo `Color`?'
    code: |-
      const COLORES = ["rojo", "verde"];

      type Color = (typeof COLORES)[number];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`"rojo" | "verde"`'
      - id: 'b'
        text: '`"rojo"`'
      - id: 'c'
        text: '`never`'
      - id: 'd'
        text: '`string`'
    correctOptionId: 'd'
    explanation: >-
      Sin `as const` los literales se amplían y el arreglo es `string[]`, por lo
      que sus elementos son `string`.
  - kind: 'true-false'
    id: 'q12'
    prompt: '`readonly` impide modificar el arreglo también mientras el programa se ejecuta.'
    correctAnswer: false
    explanation: >-
      Solo lo vigila el compilador: al borrar los tipos, en ejecución queda un
      arreglo común.
---
