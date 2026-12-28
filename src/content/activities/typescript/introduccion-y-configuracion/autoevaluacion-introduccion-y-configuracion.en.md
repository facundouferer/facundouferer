---
course: 'typescript'
lesson: 'introduccion-y-configuracion'
slug: 'autoevaluacion-introduccion-y-configuracion'
title: 'Self-assessment: Introduction and setup'
description: 'Eleven questions on what types add, type erasure, installing the compiler, tsconfig.json and the difference between checking and running.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What main problem does TypeScript solve compared with JavaScript?'
    options:
      - id: 'a'
        text: 'It makes the program run faster.'
      - id: 'b'
        text: 'It finds many errors before the program runs.'
      - id: 'c'
        text: 'It validates at run time the data coming from the network.'
      - id: 'd'
        text: 'It converts every value to the annotated type by itself.'
    correctOptionId: 'b'
    explanation: >-
      JavaScript only discovers many errors while the program is running.
      TypeScript checks types beforehand; since they are erased afterwards, they
      do not validate data, convert values or speed up the program.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "TS2345"
    prompt: 'What happens when you check this file with `npx tsc --noEmit`?'
    code: |-
      function total(price: number, quantity: number): number {
        return price * quantity;
      }

      console.log(total("ten", 3));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It reports nothing and prints `NaN`.'
      - id: 'b'
        text: 'It converts `"ten"` into the number 10 and prints `30`.'
      - id: 'c'
        text: 'It reports that a `string` cannot be used where a `number` is expected.'
      - id: 'd'
        text: 'It reports that the function cannot return a `number`.'
    correctOptionId: 'c'
    explanation: >-
      The first argument is a string and the `price` parameter is a `number`, so
      the compiler rejects the call (error TS2345) without running anything.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "71\nstring"
    prompt: 'If this file is run, what does it print?'
    code: |-
      // @ts-expect-error: the text is not a number
      const quantity: number = "7";

      console.log(quantity + 1);
      console.log(typeof quantity);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`71` and `string`'
      - id: 'b'
        text: '`8` and `number`'
      - id: 'c'
        text: '`8` and `string`'
      - id: 'd'
        text: '`71` and `number`'
    correctOptionId: 'a'
    explanation: >-
      The annotation is erased and the real value is still the string `"7"`, so
      `+` concatenates and `typeof` reports `string`. An annotation does not
      convert values.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'If a parameter is annotated as `number` and receives a string at run time, TypeScript converts it to a number.'
    correctAnswer: false
    explanation: >-
      Types are removed before running: nothing is left to convert or check the
      value. The annotation is a promise that the compiler verifies.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Which command installs the compiler so that each project pins its own version?'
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
      `--save-dev` records it as a development dependency of the project. A
      global installation shares one version among all projects.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Which `tsconfig.json` option rejects syntax that cannot simply be erased?'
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
      `erasableSyntaxOnly` detects constructs such as `enum`, which require
      generating new code and are not supported by Node when it strips types.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'With `noEmit` set to `true`, `tsc` checks types without generating `.js` files.'
    correctAnswer: true
    explanation: >-
      With `noEmit` the compiler only checks. Running is Node's job, which strips
      the annotations from the `.ts` file.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "12\n43"
    prompt: 'You run this file with `node` without running `tsc` first. What does it print?'
    code: |-
      // @ts-expect-error: a number is missing
      const total: number = "4";

      console.log(total * 3);
      console.log(total + 3);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`12` and `7`'
      - id: 'b'
        text: '`444` and `43`'
      - id: 'c'
        text: 'Nothing: Node stops because of the type.'
      - id: 'd'
        text: '`12` and `43`'
    correctOptionId: 'd'
    explanation: >-
      Node erases the annotation and JavaScript rules apply: `*` converts the
      string to a number and `+` concatenates.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Node checks the types of a `.ts` file before running it.'
    correctAnswer: false
    explanation: >-
      Node only strips the annotations and runs what is left. `tsc` does the
      checking, so these are two separate steps.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What happens if you run `npx tsc src/index.ts`, naming the file?'
    options:
      - id: 'a'
        text: '`tsc` ignores `tsconfig.json`.'
      - id: 'b'
        text: '`tsc` uses `tsconfig.json` and checks only that file.'
      - id: 'c'
        text: '`tsc` runs the file after checking it.'
      - id: 'd'
        text: '`tsc` erases the types from the original file.'
    correctOptionId: 'a'
    explanation: >-
      Naming a file loses the project configuration, including strict mode. Use
      `npx tsc --noEmit` without file names.
  - kind: 'true-false'
    id: 'q11'
    # check: output "Hello, Ana"
    prompt: 'This file passes type checking and prints `Hello, Ana` when run.'
    code: |-
      function greet(name: string): string {
        return `Hello, ${name}`;
      }

      console.log(greet("Ana"));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      The argument is a `string`, as the parameter requires, and the function
      returns a `string`. There is nothing for the compiler to reject.
---
