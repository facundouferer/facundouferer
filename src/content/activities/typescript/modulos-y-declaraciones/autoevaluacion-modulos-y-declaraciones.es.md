---
course: 'typescript'
lesson: 'modulos-y-declaraciones'
slug: 'autoevaluacion-modulos-y-declaraciones'
title: 'Autoevaluación: Módulos y declaraciones'
description: 'Once preguntas sobre exportar e importar, import type, extensiones en las rutas, archivos .d.ts, paquetes de tipos y declare global.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuándo un archivo se considera un módulo, con sus nombres separados de los de otros archivos?'
    options:
      - id: 'a'
        text: 'Cuando tiene algún `import` o `export`.'
      - id: 'b'
        text: 'Cuando su nombre es `index.ts`.'
      - id: 'c'
        text: 'Cuando declara alguna interfaz.'
      - id: 'd'
        text: 'Cuando usa `declare`.'
    correctOptionId: 'a'
    explanation: >-
      Basta un `import` o un `export`. Por eso se usa `export {}` cuando un
      archivo no tiene otra razón para exportar.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '`src/precios.ts` está junto a `src/index.ts` y ejecutas `node src/index.ts`. ¿Qué ruta escribes en la importación?'
    options:
      - id: 'a'
        text: '`"./precios"`'
      - id: 'b'
        text: '`"./precios.ts"`'
      - id: 'c'
        text: '`"precios.ts"`'
      - id: 'd'
        text: '`"./precios.d.ts"`'
    correctOptionId: 'b'
    explanation: >-
      Las rutas relativas llevan `./` y la extensión del archivo que Node va a
      ejecutar. Sin extensión, con `nodenext` hay un error.
  - kind: 'single-choice'
    id: 'q3'
    # check: skip "needs a second file, precios.ts, with the exported interface and function"
    prompt: '`Producto` es una interfaz y `conIva` una función de `precios.ts`. Con `verbatimModuleSyntax`, ¿cómo se corrige esta línea?'
    code: |-
      import { conIva, Producto } from "./precios.ts";
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`import type { conIva, Producto } from "./precios.ts";`'
      - id: 'b'
        text: '`import { type conIva, Producto } from "./precios.ts";`'
      - id: 'c'
        text: '`import { conIva, type Producto } from "./precios.ts";`'
      - id: 'd'
        text: '`import { conIva, Producto } from "./precios";`'
    correctOptionId: 'c'
    explanation: >-
      Solo `Producto` es un tipo y debe marcarse con `type`. `conIva` existe en
      ejecución: si se importara como tipo, no podría llamarse.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Un archivo puede tener un solo `export default`.'
    correctAnswer: true
    explanation: >-
      `export default` exporta un único valor por archivo. Las exportaciones con
      nombre pueden ser varias.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué contiene un archivo `.d.ts`?'
    options:
      - id: 'a'
        text: 'La implementación compilada de un módulo.'
      - id: 'b'
        text: 'Las pruebas de un módulo.'
      - id: 'c'
        text: 'La configuración del compilador.'
      - id: 'd'
        text: 'Solo tipos que describen código implementado en otro lado.'
    correctOptionId: 'd'
    explanation: >-
      Describe la forma, no la lógica. La configuración va en `tsconfig.json`.
  - kind: 'true-false'
    id: 'q6'
    # check: compile
    prompt: 'Esta línea de un `.d.ts` no genera código que se ejecute.'
    code: |-
      export declare function etiqueta(texto: string): string;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `declare` significa que algo existe en otra parte; aquí solo se describe su
      firma.
  - kind: 'single-choice'
    id: 'q7'
    # check: compile
    prompt: '`etiquetas.d.ts` declara lo siguiente, pero la función real de `etiquetas.js` devuelve un texto. ¿Qué ocurre?'
    code: |-
      export declare function etiqueta(texto: string): number;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`tsc` confía en la declaración y el problema aparece al ejecutar.'
      - id: 'b'
        text: '`tsc` compara ambos archivos y marca la diferencia.'
      - id: 'c'
        text: 'Node convierte el texto a número.'
      - id: 'd'
        text: 'Node usa el `.d.ts` en lugar del `.js`.'
    correctOptionId: 'a'
    explanation: >-
      El compilador no comprueba que la declaración coincida con la
      implementación, y Node ejecuta el archivo `.js`.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "Tienda"
    prompt: '¿Qué muestra este archivo?'
    code: |-
      declare global {
        var ajustes: { nombreApp: string };
      }

      globalThis.ajustes = { nombreApp: "Tienda" };
      console.log(ajustes.nombreApp);

      export {};
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`undefined`'
      - id: 'b'
        text: '`Tienda`'
      - id: 'c'
        text: '`nombreApp`'
      - id: 'd'
        text: 'Nada: `declare` impide la asignación.'
    correctOptionId: 'b'
    explanation: >-
      `declare global` solo informa el tipo; la asignación a `globalThis` es la
      que crea el valor. `export {}` convierte el archivo en módulo.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Al ejecutar un archivo, Node carga todos los archivos de `include`, aunque nadie los importe.'
    correctAnswer: false
    explanation: >-
      Eso es lo que hace `tsc` al revisar. Node solo carga los que alcanza desde
      el archivo que ejecutas.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Un paquete no incluye tipos y no existe su paquete `@types`. ¿Qué puedes hacer para usarlo con tipos?'
    options:
      - id: 'a'
        text: 'Cambiar la extensión de sus archivos a `.ts`.'
      - id: 'b'
        text: 'Desactivar `strict` en el proyecto.'
      - id: 'c'
        text: 'Escribir `declare module "nombre"` con sus firmas en un `.d.ts` propio.'
      - id: 'd'
        text: 'Importarlo con `import type` y llamar sus funciones.'
    correctOptionId: 'c'
    explanation: >-
      La declaración propia describe el módulo. `import type` no sirve para
      llamar funciones, porque esa importación se borra.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`@types/node` aporta la implementación de las API de Node, como `node:fs`.'
    correctAnswer: false
    explanation: >-
      Aporta solo sus tipos. La implementación ya viene con Node, y por eso se
      instala como dependencia de desarrollo.
---
