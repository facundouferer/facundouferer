---
course: 'typescript'
lesson: 'tipos-avanzados'
slug: 'autoevaluacion-tipos-avanzados'
title: 'Autoevaluación: Tipos avanzados'
description: 'Once preguntas sobre tipos mapeados, condicionales, distribución, infer, plantillas literales y los límites de los tipos calculados.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: '¿Qué forma tiene `Banderas<Ajustes>`?'
    code: |-
      interface Ajustes {
        tema: string;
        volumen: number;
      }

      type Banderas<T> = {
        [K in keyof T]: boolean;
      };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`{ tema: string; volumen: number }`'
      - id: 'b'
        text: '`{ tema: boolean; volumen: boolean }`'
      - id: 'c'
        text: '`"tema" | "volumen"`'
      - id: 'd'
        text: '`boolean`'
    correctOptionId: 'b'
    explanation: >-
      El tipo mapeado recorre las claves de `T` y produce una propiedad por cada
      una; aquí todas con valor `boolean`.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué hace el modificador `-?` en `[K in keyof T]-?: T[K]`?'
    options:
      - id: 'a'
        text: 'Elimina las propiedades opcionales.'
      - id: 'b'
        text: 'Quita `readonly` de cada propiedad.'
      - id: 'c'
        text: 'Vuelve obligatorias las propiedades opcionales.'
      - id: 'd'
        text: 'Vuelve opcionales todas las propiedades.'
    correctOptionId: 'c'
    explanation: >-
      `-?` quita la marca de opcional: la propiedad se conserva y pasa a ser
      obligatoria. Para quitar `readonly` se usa `-readonly`.
  - kind: 'single-choice'
    id: 'q3'
    # check: compile
    prompt: '¿Qué tipo es `R`?'
    code: |-
      type Clase<T> = T extends string ? "texto" : "otro";

      type R = Clase<"hola" | 42>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`"texto" | "otro"`'
      - id: 'b'
        text: '`"otro"`'
      - id: 'c'
        text: '`"texto"`'
      - id: 'd'
        text: '`never`'
    correctOptionId: 'a'
    explanation: >-
      Sobre una unión, la condición se aplica a cada miembro y se unen los
      resultados: `"hola"` da `"texto"` y `42` da `"otro"`.
  - kind: 'true-false'
    id: 'q4'
    # check: compile
    prompt: 'En este código, `Limpio` es `string | number`.'
    code: |-
      type SinNulos<T> = T extends null | undefined ? never : T;

      type Limpio = SinNulos<string | null | number>;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      La condición se distribuye: `null` se convierte en `never`, que desaparece
      de la unión. Es la idea detrás de `Exclude`.
  - kind: 'single-choice'
    id: 'q5'
    # check: compile
    prompt: '¿Qué tipo es `R`?'
    code: |-
      type Elemento<T> = T extends (infer E)[] ? E : T;

      type R = Elemento<number[]>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number[]`'
      - id: 'b'
        text: '`E`'
      - id: 'c'
        text: '`never`'
      - id: 'd'
        text: '`number`'
    correctOptionId: 'd'
    explanation: >-
      `infer E` nombra el tipo de los elementos del arreglo con el que se
      compara; en este caso es `number`.
  - kind: 'single-choice'
    id: 'q6'
    # check: compile
    prompt: '¿Cuántos textos distintos admite `Posicion`?'
    code: |-
      type Lado = "arriba" | "abajo";
      type Alineacion = "izq" | "der";

      type Posicion = `${Lado}-${Alineacion}`;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Dos.'
      - id: 'b'
        text: 'Cuatro.'
      - id: 'c'
        text: 'Uno.'
      - id: 'd'
        text: 'Cualquier texto con un guion.'
    correctOptionId: 'b'
    explanation: >-
      La plantilla combina cada miembro de una unión con cada miembro de la otra:
      2 × 2.
  - kind: 'true-false'
    id: 'q7'
    # check: compile
    prompt: 'En este código, `R` es `string`.'
    code: |-
      type Elemento<T> = T extends (infer E)[] ? E : T;

      type R = Elemento<string>;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `string` no es un arreglo, así que la condición falla y se devuelve la
      segunda rama, que es el propio `T`.
  - kind: 'single-choice'
    id: 'q8'
    # check: compile
    prompt: '¿Cuál es el nombre de la clave que se genera a partir de `edad`?'
    code: |-
      type Manejadores<T> = {
        [K in keyof T as `al${Capitalize<string & K>}`]: (valor: T[K]) => void;
      };

      type R = Manejadores<{ edad: number }>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`aledad`'
      - id: 'b'
        text: '`AlEdad`'
      - id: 'c'
        text: '`alEdad`'
      - id: 'd'
        text: '`edad`'
    correctOptionId: 'c'
    explanation: >-
      `Capitalize` pone en mayúscula la primera letra de la clave, la plantilla
      antepone `al` y `as` renombra la propiedad.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "[ 'titulo', 'autor' ]"
    prompt: '¿Qué muestra este programa?'
    code: |-
      type Articulo = { id: number; titulo: string; autor: string };

      type SoloTextos<T> = {
        [K in keyof T as T[K] extends string ? K : never]: T[K];
      };

      const datos: SoloTextos<Articulo> = { titulo: "Tipos", autor: "Ana" };
      console.log(Object.keys(datos));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`[ ''id'', ''titulo'', ''autor'' ]`'
      - id: 'b'
        text: '`[ ''id'' ]`'
      - id: 'c'
        text: '`[ ''Tipos'', ''Ana'' ]`'
      - id: 'd'
        text: '`[ ''titulo'', ''autor'' ]`'
    correctOptionId: 'd'
    explanation: >-
      Renombrar una clave a `never` la elimina del tipo, así que `id` no forma
      parte. `Object.keys` muestra los nombres de las propiedades del objeto.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Un tipo calculado con tipos mapeados o condicionales valida los datos mientras el programa se ejecuta.'
    correctAnswer: false
    explanation: >-
      Como cualquier tipo, se borra antes de ejecutar. Solo lo usa el
      compilador.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Envolver los dos lados, como en `[T] extends [U]`, hace que la condición se aplique a cada miembro de una unión.'
    correctAnswer: false
    explanation: >-
      Es al revés: los corchetes evitan la distribución, y la unión se compara
      como un todo.
---
