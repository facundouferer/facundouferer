---
course: 'typescript'
lesson: 'asincronia-y-datos-externos'
slug: 'autoevaluacion-asincronia-y-datos-externos'
title: 'Autoevaluación: Asincronía y datos externos'
description: 'Doce preguntas sobre promesas tipadas, errores capturados, JSON como unknown, guardas de tipo, validación en ejecución y fetch.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: '¿Qué tipo tiene `r`?'
    code: |-
      async function total(): Promise<number> {
        return 50;
      }

      const r = total();
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number`'
      - id: 'b'
        text: '`Promise<number>`'
      - id: 'c'
        text: '`Promise<Promise<number>>`'
      - id: 'd'
        text: '`number | undefined`'
    correctOptionId: 'b'
    explanation: >-
      Una función `async` siempre devuelve una promesa. Con `await total()` se
      obtendría el `number`.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "MATE 3"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function esperar<T>(valor: T, ms: number): Promise<T> {
        return new Promise((ok) => setTimeout(() => ok(valor), ms));
      }

      const [nombre, stock] = await Promise.all([
        esperar("mate", 20),
        esperar(2, 1),
      ]);
      console.log(nombre.toUpperCase(), stock + 1);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`2 MATE`'
      - id: 'b'
        text: '`mate 3`'
      - id: 'c'
        text: '`MATE 3`'
      - id: 'd'
        text: '`MATE 21`'
    correctOptionId: 'c'
    explanation: >-
      `Promise.all` conserva el orden y el tipo de cada posición, aunque la
      segunda promesa termine antes. `stock` es un número, así que suma.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "7\nfalló"
    prompt: '¿Qué muestra este programa?'
    code: |-
      const resultados = await Promise.allSettled([
        Promise.resolve(7),
        Promise.reject(new Error("caído")),
      ]);

      for (const r of resultados) {
        console.log(r.status === "fulfilled" ? r.value : "falló");
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Solo `falló`.'
      - id: 'b'
        text: '`7` y `caído`'
      - id: 'c'
        text: 'Un error sin capturar.'
      - id: 'd'
        text: '`7` y `falló`'
    correctOptionId: 'd'
    explanation: >-
      `allSettled` espera todas y entrega el resultado de cada una, también las
      rechazadas. `Promise.all` habría fallado con el primer rechazo.
  - kind: 'true-false'
    id: 'q4'
    # check: error "TS18046"
    prompt: 'Con `strict`, este código compila.'
    code: |-
      try {
        JSON.parse("{mal");
      } catch (error) {
        console.log(error.message);
      }
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      Se puede lanzar cualquier cosa, así que `error` es `unknown`. Hay que
      estrecharlo, por ejemplo con `error instanceof Error`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '`JSON.parse` devuelve `any`. ¿Qué conviene hacer con el resultado?'
    options:
      - id: 'a'
        text: 'Anotarlo como `unknown` y comprobar su forma antes de usarlo.'
      - id: 'b'
        text: 'Dejarlo como `any` para no tener errores.'
      - id: 'c'
        text: 'Escribir `as` con el tipo esperado, que verifica los datos.'
      - id: 'd'
        text: 'Anotarlo con la interfaz esperada, que rechaza datos inválidos.'
    correctOptionId: 'a'
    explanation: >-
      Los tipos se borran: ni `as` ni una anotación revisan datos en ejecución.
      `unknown` obliga a comprobar.
  - kind: 'true-false'
    id: 'q6'
    # check: run
    prompt: 'Escribir `as Usuario` hace que este programa falle al convertir el JSON, porque falta `nombre`.'
    code: |-
      type Usuario = { nombre: string };

      const usuario = JSON.parse("{}") as Usuario;
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `as` no comprueba nada en ejecución: el programa sigue y el tipo miente.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué significa el retorno `x is Usuario` en una función?'
    options:
      - id: 'a'
        text: 'Que la función convierte `x` en un `Usuario`.'
      - id: 'b'
        text: 'Que, si devuelve `true`, el compilador trata a `x` como `Usuario`.'
      - id: 'c'
        text: 'Que la función devuelve el propio `Usuario`.'
      - id: 'd'
        text: 'Que el compilador genera la comprobación por su cuenta.'
    correctOptionId: 'b'
    explanation: >-
      Es una guarda de tipo: devuelve un booleano y estrecha el valor. La
      comprobación la escribes tú.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "inválido"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function tieneId(x: unknown): x is { id: number } {
        return typeof x === "object" && x !== null && "id" in x && typeof x.id === "number";
      }

      const dato: unknown = JSON.parse('{"id":"1"}');
      console.log(tieneId(dato) ? dato.id : "inválido");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`undefined`'
      - id: 'c'
        text: '`inválido`'
      - id: 'd'
        text: '`id`'
    correctOptionId: 'c'
    explanation: >-
      En el JSON, `id` es el texto `"1"`, no un número, así que la guarda
      devuelve `false`.
  - kind: 'true-false'
    id: 'q9'
    # check: output "string"
    prompt: 'Este programa compila y muestra `string`.'
    code: |-
      function esNumero(x: unknown): x is number {
        return true;
      }

      const dato: unknown = "a";
      if (esNumero(dato)) {
        console.log(typeof dato);
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      El compilador confía en la guarda, aunque esté mal escrita: dentro del `if`
      cree que es un número, pero el valor real sigue siendo un texto.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Haces `await fetch(url)` y el servidor responde 404. ¿Qué pasa?'
    options:
      - id: 'a'
        text: 'La promesa se rechaza con un `Error`.'
      - id: 'b'
        text: '`fetch` devuelve `null`.'
      - id: 'c'
        text: '`fetch` reintenta hasta obtener un 200.'
      - id: 'd'
        text: 'La promesa se resuelve y hay que revisar `ok`.'
    correctOptionId: 'd'
    explanation: >-
      Un 404 es una respuesta válida para `fetch`. Por eso se comprueba
      `respuesta.ok` antes de leer el cuerpo.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "TS2339"
    prompt: '¿Cuál es el problema de este código?'
    code: |-
      async function total(): Promise<number> {
        return 50;
      }

      const t = total();
      console.log(t.toFixed(2));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Falta `await`: `t` es una promesa y no tiene `toFixed`.'
      - id: 'b'
        text: 'Una función `async` no puede devolver un número.'
      - id: 'c'
        text: '`toFixed` no existe en `number`.'
      - id: 'd'
        text: 'Ninguno: muestra `50.00`.'
    correctOptionId: 'a'
    explanation: >-
      Sin `await` se obtiene `Promise<number>`, no el valor. El compilador lo
      detecta al usar un método de número.
  - kind: 'true-false'
    id: 'q12'
    # check: output "null"
    prompt: 'Este programa muestra `null`, porque `JSON.parse` lanza una excepción con un texto inválido.'
    code: |-
      function parsear(texto: string): unknown {
        try {
          return JSON.parse(texto);
        } catch {
          return null;
        }
      }

      console.log(parsear("{mal"));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      La excepción se captura y la función devuelve `null`. Una guarda no
      alcanza si el texto ni siquiera es JSON.
---
