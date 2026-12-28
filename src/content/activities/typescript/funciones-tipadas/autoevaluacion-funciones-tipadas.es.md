---
course: 'typescript'
lesson: 'funciones-tipadas'
slug: 'autoevaluacion-funciones-tipadas'
title: 'Autoevaluación: Funciones tipadas'
description: 'Once preguntas sobre parámetros opcionales, por defecto y rest, tipos de función, callbacks, void, never, sobrecargas y la anotación del retorno.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: 'Dada esta función, ¿cuál de estas llamadas no compila?'
    code: |-
      function saludar(nombre: string, titulo?: string): string {
        return titulo === undefined ? nombre : `${titulo} ${nombre}`;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`saludar("Ana")`'
      - id: 'b'
        text: '`saludar("Ana", "Dra.")`'
      - id: 'c'
        text: '`saludar()`'
      - id: 'd'
        text: '`saludar("Ana", undefined)`'
    correctOptionId: 'c'
    explanation: >-
      `nombre` es obligatorio. `titulo` lleva `?`, así que puede omitirse o
      recibir `undefined`, pero la llamada sin argumentos no compila.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "7.00\n7.0"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function redondear(valor: number, decimales = 2): string {
        return valor.toFixed(decimales);
      }

      console.log(redondear(7));
      console.log(redondear(7, 1));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`7.00` y `7.0`'
      - id: 'b'
        text: '`7` y `7.0`'
      - id: 'c'
        text: '`7.00` y `7.00`'
      - id: 'd'
        text: '`7` y `7.1`'
    correctOptionId: 'a'
    explanation: >-
      En la primera llamada se usa el valor por defecto, 2 decimales. En la
      segunda, el argumento `1` lo reemplaza.
  - kind: 'true-false'
    id: 'q3'
    # check: output "0"
    prompt: 'Este programa compila y muestra `0`.'
    code: |-
      function sumar(...numeros: number[]): number {
        return numeros.reduce((total, n) => total + n, 0);
      }

      console.log(sumar());
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      Un parámetro rest reúne los argumentos restantes en un arreglo, que puede
      quedar vacío. `reduce` devuelve entonces el valor inicial.
  - kind: 'single-choice'
    id: 'q4'
    # check: compile
    prompt: '¿Por qué `a` y `b` no necesitan anotación en la segunda línea?'
    code: |-
      type Operacion = (a: number, b: number) => number;
      const restar: Operacion = (a, b) => a - b;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Porque quedan como `any` y no se revisan.'
      - id: 'b'
        text: 'Porque el operador `-` convierte cualquier valor.'
      - id: 'c'
        text: 'Porque en las funciones flecha los tipos no se revisan.'
      - id: 'd'
        text: 'Porque sus tipos se infieren del tipo `Operacion` que se espera allí.'
    correctOptionId: 'd'
    explanation: >-
      Es el tipado contextual: cuando una función se escribe donde ya se espera
      un tipo de función, TypeScript infiere sus parámetros.
  - kind: 'true-false'
    id: 'q5'
    # check: run
    prompt: 'La última línea es un error de tipos, porque el callback es `void` y aquí devuelve un número.'
    code: |-
      function repetir(veces: number, accion: (i: number) => void): void {
        for (let i = 1; i <= veces; i++) accion(i);
      }

      const vistos: number[] = [];
      repetir(3, (i) => vistos.push(i));
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `void` significa que quien llama ignora el resultado. Por eso se admite un
      callback que devuelve algo, como el número que retorna `push`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué describe el tipo de retorno `never`?'
    options:
      - id: 'a'
        text: 'Una función cuyo resultado se ignora.'
      - id: 'b'
        text: 'Una función que no llega a retornar, por ejemplo porque siempre lanza.'
      - id: 'c'
        text: 'Una función que devuelve `undefined`.'
      - id: 'd'
        text: 'Una función que todavía no fue llamada.'
    correctOptionId: 'b'
    explanation: >-
      `never` marca lo que no puede ocurrir. Ignorar el resultado es `void`, y
      `undefined` es un valor concreto.
  - kind: 'single-choice'
    id: 'q7'
    # check: error "TS2345"
    prompt: 'Se agregó `"EUR"` a `Moneda` sin tocar el `switch`. ¿Qué pasa al revisar los tipos?'
    code: |-
      type Moneda = "ARS" | "USD" | "EUR";

      function imposible(valor: never): never {
        throw new Error(`Caso: ${valor}`);
      }

      function simbolo(moneda: Moneda): string {
        switch (moneda) {
          case "ARS":
            return "$";
          case "USD":
            return "US$";
          default:
            return imposible(moneda);
        }
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Compila, y `"EUR"` devuelve un texto vacío.'
      - id: 'b'
        text: 'Compila, porque el `default` cubre cualquier valor.'
      - id: 'c'
        text: 'Falla en el `default`: `moneda` ya no es `never`.'
      - id: 'd'
        text: 'Falla en `imposible`, porque una función no puede devolver `never`.'
    correctOptionId: 'c'
    explanation: >-
      En el `default` queda `"EUR"`, que no se puede pasar a un parámetro
      `never`. Así el compilador exige cubrir toda la unión.
  - kind: 'single-choice'
    id: 'q8'
    # check: run
    prompt: '¿Qué tipo tiene `r`?'
    code: |-
      function invertir(valor: string): string;
      function invertir(valor: number[]): number[];
      function invertir(valor: string | number[]): string | number[] {
        return typeof valor === "string"
          ? [...valor].reverse().join("")
          : [...valor].reverse();
      }

      const r = invertir("roma");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`string | number[]`'
      - id: 'b'
        text: '`number[]`'
      - id: 'c'
        text: '`any`'
      - id: 'd'
        text: '`string`'
    correctOptionId: 'd'
    explanation: >-
      La llamada usa la firma que recibe `string` y devuelve `string`. La firma
      de implementación, con la unión, no es visible desde afuera.
  - kind: 'true-false'
    id: 'q9'
    # check: error "TS2322"
    prompt: 'Gracias a la anotación `: number`, el compilador señala el segundo `return` dentro de la función.'
    code: |-
      function buscarPrecio(codigo: string): number {
        if (codigo === "A1") {
          return 100;
        }
        return "sin precio";
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      Con el retorno anotado, el error aparece donde se comete. Sin la anotación,
      el problema aparecería más tarde, al usar el resultado.
  - kind: 'single-choice'
    id: 'q10'
    # check: error "TS1016"
    prompt: '¿Qué ocurre con esta declaración?'
    code: |-
      function etiqueta(prefijo?: string, numero: number) {
        return `${prefijo ?? ""}${numero}`;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Compila: el orden de los parámetros no importa.'
      - id: 'b'
        text: 'No compila: un parámetro obligatorio no puede ir después de uno opcional.'
      - id: 'c'
        text: 'No compila: `??` no puede usarse con un parámetro opcional.'
      - id: 'd'
        text: 'Compila, y `numero` pasa a ser opcional.'
    correctOptionId: 'b'
    explanation: >-
      Los parámetros opcionales van después de los obligatorios (error TS1016).
  - kind: 'true-false'
    id: 'q11'
    prompt: 'El tipo `Function` indica qué argumentos recibe la función y qué devuelve.'
    correctAnswer: false
    explanation: >-
      `Function` no dice ninguna de las dos cosas. Conviene escribir la firma,
      por ejemplo `(a: number) => string`.
---
