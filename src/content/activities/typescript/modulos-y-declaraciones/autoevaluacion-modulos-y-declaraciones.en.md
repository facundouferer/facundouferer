---
course: 'typescript'
lesson: 'modulos-y-declaraciones'
slug: 'autoevaluacion-modulos-y-declaraciones'
title: 'Self-assessment: Modules and declarations'
description: 'Eleven questions on exporting and importing, import type, extensions in paths, .d.ts files, type packages and declare global.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'When is a file considered a module, with its names kept apart from those of other files?'
    options:
      - id: 'a'
        text: 'When it has an `import` or an `export`.'
      - id: 'b'
        text: 'When it is named `index.ts`.'
      - id: 'c'
        text: 'When it declares an interface.'
      - id: 'd'
        text: 'When it uses `declare`.'
    correctOptionId: 'a'
    explanation: >-
      One `import` or `export` is enough. That is why `export {}` is used when a
      file has no other reason to export.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '`src/prices.ts` sits next to `src/index.ts` and you run `node src/index.ts`. What path do you write in the import?'
    options:
      - id: 'a'
        text: '`"./prices"`'
      - id: 'b'
        text: '`"./prices.ts"`'
      - id: 'c'
        text: '`"prices.ts"`'
      - id: 'd'
        text: '`"./prices.d.ts"`'
    correctOptionId: 'b'
    explanation: >-
      Relative paths take `./` and the extension of the file that Node is going
      to run. Without an extension, `nodenext` reports an error.
  - kind: 'single-choice'
    id: 'q3'
    # check: skip "needs a second file, prices.ts, with the exported interface and function"
    prompt: '`Product` is an interface and `withVat` a function of `prices.ts`. With `verbatimModuleSyntax`, how is this line fixed?'
    code: |-
      import { withVat, Product } from "./prices.ts";
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`import type { withVat, Product } from "./prices.ts";`'
      - id: 'b'
        text: '`import { type withVat, Product } from "./prices.ts";`'
      - id: 'c'
        text: '`import { withVat, type Product } from "./prices.ts";`'
      - id: 'd'
        text: '`import { withVat, Product } from "./prices";`'
    correctOptionId: 'c'
    explanation: >-
      Only `Product` is a type and must be marked with `type`. `withVat` exists
      at run time: imported as a type, it could not be called.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'A file can have only one `export default`.'
    correctAnswer: true
    explanation: >-
      `export default` exports a single value per file. Named exports can be
      several.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does a `.d.ts` file contain?'
    options:
      - id: 'a'
        text: 'The compiled implementation of a module.'
      - id: 'b'
        text: 'The tests of a module.'
      - id: 'c'
        text: 'The compiler configuration.'
      - id: 'd'
        text: 'Only types that describe code implemented elsewhere.'
    correctOptionId: 'd'
    explanation: >-
      It describes the shape, not the logic. The configuration goes in
      `tsconfig.json`.
  - kind: 'true-false'
    id: 'q6'
    # check: compile
    prompt: 'This line of a `.d.ts` generates no code that runs.'
    code: |-
      export declare function tag(text: string): string;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `declare` means that something exists elsewhere; here only its signature is
      described.
  - kind: 'single-choice'
    id: 'q7'
    # check: compile
    prompt: '`tags.d.ts` declares the following, but the real function in `tags.js` returns a string. What happens?'
    code: |-
      export declare function tag(text: string): number;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`tsc` trusts the declaration and the problem shows up when running.'
      - id: 'b'
        text: '`tsc` compares both files and flags the difference.'
      - id: 'c'
        text: 'Node converts the string into a number.'
      - id: 'd'
        text: 'Node uses the `.d.ts` instead of the `.js`.'
    correctOptionId: 'a'
    explanation: >-
      The compiler does not check that the declaration matches the
      implementation, and Node runs the `.js` file.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "Store"
    prompt: 'What does this file print?'
    code: |-
      declare global {
        var settings: { appName: string };
      }

      globalThis.settings = { appName: "Store" };
      console.log(settings.appName);

      export {};
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`undefined`'
      - id: 'b'
        text: '`Store`'
      - id: 'c'
        text: '`appName`'
      - id: 'd'
        text: 'Nothing: `declare` prevents the assignment.'
    correctOptionId: 'b'
    explanation: >-
      `declare global` only states the type; the assignment to `globalThis` is
      what creates the value. `export {}` turns the file into a module.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'When running a file, Node loads every file in `include`, even if nobody imports it.'
    correctAnswer: false
    explanation: >-
      That is what `tsc` does when checking. Node only loads the files it reaches
      from the one you run.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'A package ships no types and has no `@types` package. What can you do to use it with types?'
    options:
      - id: 'a'
        text: 'Change the extension of its files to `.ts`.'
      - id: 'b'
        text: 'Disable `strict` in the project.'
      - id: 'c'
        text: 'Write `declare module "name"` with its signatures in your own `.d.ts`.'
      - id: 'd'
        text: 'Import it with `import type` and call its functions.'
    correctOptionId: 'c'
    explanation: >-
      Your own declaration describes the module. `import type` cannot be used to
      call functions, because that import is erased.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`@types/node` provides the implementation of the Node APIs, such as `node:fs`.'
    correctAnswer: false
    explanation: >-
      It provides only their types. The implementation already comes with Node,
      which is why it is installed as a development dependency.
---
