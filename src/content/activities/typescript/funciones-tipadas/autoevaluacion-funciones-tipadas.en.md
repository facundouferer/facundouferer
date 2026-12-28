---
course: 'typescript'
lesson: 'funciones-tipadas'
slug: 'autoevaluacion-funciones-tipadas'
title: 'Self-assessment: Typed functions'
description: 'Eleven questions on optional, default and rest parameters, function types, callbacks, void, never, overloads and annotating the return type.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: 'Given this function, which of these calls does not compile?'
    code: |-
      function greet(name: string, title?: string): string {
        return title === undefined ? name : `${title} ${name}`;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`greet("Ana")`'
      - id: 'b'
        text: '`greet("Ana", "Dr.")`'
      - id: 'c'
        text: '`greet()`'
      - id: 'd'
        text: '`greet("Ana", undefined)`'
    correctOptionId: 'c'
    explanation: >-
      `name` is required. `title` has `?`, so it can be left out or receive
      `undefined`, but the call without arguments does not compile.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "7.00\n7.0"
    prompt: 'What does this program print?'
    code: |-
      function round(value: number, decimals = 2): string {
        return value.toFixed(decimals);
      }

      console.log(round(7));
      console.log(round(7, 1));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`7.00` and `7.0`'
      - id: 'b'
        text: '`7` and `7.0`'
      - id: 'c'
        text: '`7.00` and `7.00`'
      - id: 'd'
        text: '`7` and `7.1`'
    correctOptionId: 'a'
    explanation: >-
      The first call uses the default value, 2 decimals. In the second, the
      argument `1` replaces it.
  - kind: 'true-false'
    id: 'q3'
    # check: output "0"
    prompt: 'This program compiles and prints `0`.'
    code: |-
      function sum(...numbers: number[]): number {
        return numbers.reduce((total, n) => total + n, 0);
      }

      console.log(sum());
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      A rest parameter gathers the remaining arguments into an array, which may
      be empty. `reduce` then returns the initial value.
  - kind: 'single-choice'
    id: 'q4'
    # check: compile
    prompt: 'Why do `a` and `b` need no annotation on the second line?'
    code: |-
      type Operation = (a: number, b: number) => number;
      const subtract: Operation = (a, b) => a - b;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Because they become `any` and are not checked.'
      - id: 'b'
        text: 'Because the `-` operator converts any value.'
      - id: 'c'
        text: 'Because types are not checked in arrow functions.'
      - id: 'd'
        text: 'Because their types are inferred from the `Operation` type expected there.'
    correctOptionId: 'd'
    explanation: >-
      This is contextual typing: when a function is written where a function type
      is already expected, TypeScript infers its parameters.
  - kind: 'true-false'
    id: 'q5'
    # check: run
    prompt: 'The last line is a type error, because the callback is `void` and here it returns a number.'
    code: |-
      function repeat(times: number, action: (i: number) => void): void {
        for (let i = 1; i <= times; i++) action(i);
      }

      const seen: number[] = [];
      repeat(3, (i) => seen.push(i));
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `void` means that the caller ignores the result. That is why a callback
      that returns something is accepted, such as the number returned by `push`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does the `never` return type describe?'
    options:
      - id: 'a'
        text: 'A function whose result is ignored.'
      - id: 'b'
        text: 'A function that never gets to return, for example because it always throws.'
      - id: 'c'
        text: 'A function that returns `undefined`.'
      - id: 'd'
        text: 'A function that has not been called yet.'
    correctOptionId: 'b'
    explanation: >-
      `never` marks what cannot happen. Ignoring the result is `void`, and
      `undefined` is a concrete value.
  - kind: 'single-choice'
    id: 'q7'
    # check: error "TS2345"
    prompt: '`"EUR"` was added to `Currency` without touching the `switch`. What happens when types are checked?'
    code: |-
      type Currency = "ARS" | "USD" | "EUR";

      function impossible(value: never): never {
        throw new Error(`Case: ${value}`);
      }

      function symbol(currency: Currency): string {
        switch (currency) {
          case "ARS":
            return "$";
          case "USD":
            return "US$";
          default:
            return impossible(currency);
        }
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It compiles, and `"EUR"` returns an empty string.'
      - id: 'b'
        text: 'It compiles, because `default` covers any value.'
      - id: 'c'
        text: 'It fails in `default`: `currency` is no longer `never`.'
      - id: 'd'
        text: 'It fails in `impossible`, because a function cannot return `never`.'
    correctOptionId: 'c'
    explanation: >-
      In `default`, `"EUR"` remains, and it cannot be passed to a `never`
      parameter. That way the compiler requires the whole union to be covered.
  - kind: 'single-choice'
    id: 'q8'
    # check: run
    prompt: 'What is the type of `r`?'
    code: |-
      function reverse(value: string): string;
      function reverse(value: number[]): number[];
      function reverse(value: string | number[]): string | number[] {
        return typeof value === "string"
          ? [...value].reverse().join("")
          : [...value].reverse();
      }

      const r = reverse("live");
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
      The call uses the signature that takes a `string` and returns a `string`.
      The implementation signature, with the union, is not visible from outside.
  - kind: 'true-false'
    id: 'q9'
    # check: error "TS2322"
    prompt: 'Thanks to the `: number` annotation, the compiler flags the second `return` inside the function.'
    code: |-
      function findPrice(code: string): number {
        if (code === "A1") {
          return 100;
        }
        return "no price";
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      With the return type annotated, the error shows up where it is made.
      Without it, the problem would appear later, when the result is used.
  - kind: 'single-choice'
    id: 'q10'
    # check: error "TS1016"
    prompt: 'What happens with this declaration?'
    code: |-
      function label(prefix?: string, amount: number) {
        return `${prefix ?? ""}${amount}`;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It compiles: the order of parameters does not matter.'
      - id: 'b'
        text: 'It does not compile: a required parameter cannot follow an optional one.'
      - id: 'c'
        text: 'It does not compile: `??` cannot be used with an optional parameter.'
      - id: 'd'
        text: 'It compiles, and `amount` becomes optional.'
    correctOptionId: 'b'
    explanation: >-
      Optional parameters go after the required ones (error TS1016).
  - kind: 'true-false'
    id: 'q11'
    prompt: 'The `Function` type says which arguments the function takes and what it returns.'
    correctAnswer: false
    explanation: >-
      `Function` says neither of the two. Write the signature instead, for
      example `(a: number) => string`.
---
