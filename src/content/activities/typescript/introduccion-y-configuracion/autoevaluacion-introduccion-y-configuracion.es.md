---
course: 'typescript'
lesson: 'introduccion-y-configuracion'
slug: 'autoevaluacion-introduccion-y-configuracion'
title: 'Autoevaluación: Introducción y configuración'
description: 'Once preguntas sobre qué aportan los tipos, el borrado de tipos, la instalación del compilador, tsconfig.json y la diferencia entre revisar y ejecutar.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué problema principal resuelve TypeScript respecto de JavaScript?'
    options:
      - id: 'a'
        text: 'Hace que el programa se ejecute más rápido.'
      - id: 'b'
        text: 'Detecta muchos errores antes de ejecutar el programa.'
      - id: 'c'
        text: 'Valida en ejecución los datos que llegan de la red.'
      - id: 'd'
        text: 'Convierte solo cada valor al tipo anotado.'
    correctOptionId: 'b'
    explanation: >-
      JavaScript descubre muchos errores solo cuando el programa está
      corriendo. TypeScript revisa los tipos antes; como después se borran, no
      validan datos, no convierten valores ni aceleran el programa.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "TS2345"
    prompt: '¿Qué pasa al revisar este archivo con `npx tsc --noEmit`?'
    code: |-
      function total(precio: number, cantidad: number): number {
        return precio * cantidad;
      }

      console.log(total("diez", 3));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'No informa nada y muestra `NaN`.'
      - id: 'b'
        text: 'Convierte `"diez"` en el número 10 y muestra `30`.'
      - id: 'c'
        text: 'Informa que un `string` no puede usarse donde se espera un `number`.'
      - id: 'd'
        text: 'Informa que la función no puede devolver un `number`.'
    correctOptionId: 'c'
    explanation: >-
      El primer argumento es un texto y el parámetro `precio` es `number`, así
      que el compilador rechaza la llamada (error TS2345) sin ejecutar nada.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "71\nstring"
    prompt: 'Si este archivo se ejecuta, ¿qué muestra?'
    code: |-
      // @ts-expect-error: el texto no es un número
      const cantidad: number = "7";

      console.log(cantidad + 1);
      console.log(typeof cantidad);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`71` y `string`'
      - id: 'b'
        text: '`8` y `number`'
      - id: 'c'
        text: '`8` y `string`'
      - id: 'd'
        text: '`71` y `number`'
    correctOptionId: 'a'
    explanation: >-
      La anotación se borra y el valor real sigue siendo el texto `"7"`, así que
      `+` concatena y `typeof` informa `string`. Una anotación no convierte
      valores.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Si un parámetro está anotado como `number` y en ejecución le llega un texto, TypeScript lo convierte a número.'
    correctAnswer: false
    explanation: >-
      Los tipos se eliminan antes de ejecutar: no queda nada que pueda convertir
      o comprobar el valor. La anotación es una promesa que el compilador revisa.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué comando instala el compilador de modo que cada proyecto fije su propia versión?'
    options:
      - id: 'a'
        text: '`npm install -g typescript@5.9`'
      - id: 'b'
        text: '`npm init -y typescript@5.9`'
      - id: 'c'
        text: '`npm pkg set typescript@5.9`'
      - id: 'd'
        text: '`npm install --save-dev typescript@5.9`'
    correctOptionId: 'd'
    explanation: >-
      `--save-dev` lo registra como dependencia de desarrollo del proyecto. La
      instalación global comparte una sola versión entre todos los proyectos.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué opción de `tsconfig.json` rechaza la sintaxis que no se puede simplemente borrar?'
    options:
      - id: 'a'
        text: '`strict`'
      - id: 'b'
        text: '`erasableSyntaxOnly`'
      - id: 'c'
        text: '`noEmit`'
      - id: 'd'
        text: '`target`'
    correctOptionId: 'b'
    explanation: >-
      `erasableSyntaxOnly` detecta construcciones como `enum`, que exigen generar
      código nuevo y Node no admite al borrar tipos.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Con `noEmit` en `true`, `tsc` revisa los tipos sin generar archivos `.js`.'
    correctAnswer: true
    explanation: >-
      Con `noEmit` el compilador solo revisa. La ejecución queda a cargo de Node,
      que quita las anotaciones del archivo `.ts`.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "12\n43"
    prompt: 'Ejecutas este archivo con `node` sin pasar antes por `tsc`. ¿Qué muestra?'
    code: |-
      // @ts-expect-error: falta un número
      const total: number = "4";

      console.log(total * 3);
      console.log(total + 3);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`12` y `7`'
      - id: 'b'
        text: '`444` y `43`'
      - id: 'c'
        text: 'Nada: Node se detiene por el tipo.'
      - id: 'd'
        text: '`12` y `43`'
    correctOptionId: 'd'
    explanation: >-
      Node borra la anotación y se aplican las reglas de JavaScript: `*` convierte
      el texto a número y `+` concatena.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Node revisa los tipos de un archivo `.ts` antes de ejecutarlo.'
    correctAnswer: false
    explanation: >-
      Node solo quita las anotaciones y ejecuta lo que queda. La revisión la hace
      `tsc`, así que son dos pasos separados.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué ocurre si ejecutas `npx tsc src/index.ts`, indicando el archivo?'
    options:
      - id: 'a'
        text: '`tsc` ignora `tsconfig.json`.'
      - id: 'b'
        text: '`tsc` usa `tsconfig.json` y revisa solo ese archivo.'
      - id: 'c'
        text: '`tsc` ejecuta el archivo después de revisarlo.'
      - id: 'd'
        text: '`tsc` borra los tipos del archivo original.'
    correctOptionId: 'a'
    explanation: >-
      Al pasar un archivo se pierde la configuración del proyecto, incluido el
      modo estricto. Usa `npx tsc --noEmit` sin nombres.
  - kind: 'true-false'
    id: 'q11'
    # check: output "Hola, Ana"
    prompt: 'Este archivo pasa la revisión de tipos y al ejecutarlo muestra `Hola, Ana`.'
    code: |-
      function saludar(nombre: string): string {
        return `Hola, ${nombre}`;
      }

      console.log(saludar("Ana"));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      El argumento es un `string`, como pide el parámetro, y la función devuelve
      un `string`. No hay nada que el compilador rechace.
---
