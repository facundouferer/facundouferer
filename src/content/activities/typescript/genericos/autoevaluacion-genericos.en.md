---
course: 'typescript'
lesson: 'genericos'
slug: 'autoevaluacion-genericos'
title: 'Self-assessment: Generics'
description: 'Eleven questions on type parameters, inference, constraints with extends, generic types and classes, default types and when to use a generic.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What advantage does `last<T>(list: T[])` have over `last(list: any[])`?'
    options:
      - id: 'a'
        text: 'It runs faster.'
      - id: 'b'
        text: 'The result keeps the type of the elements.'
      - id: 'c'
        text: 'It checks at run time that all elements are equal.'
      - id: 'd'
        text: 'It allows mixing the array with any other value.'
    correctOptionId: 'b'
    explanation: >-
      `T` links the input with the output, so the compiler still knows what is
      returned. With `any` the checks are lost, and type parameters do not exist
      at run time.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "6.0\nB"
    prompt: 'What does this program print?'
    code: |-
      function last<T>(list: T[]): T | undefined {
        return list[list.length - 1];
      }

      console.log(last([4, 5, 6])?.toFixed(1));
      console.log(last(["a", "b"])?.toUpperCase());
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`6.0` and `B`'
      - id: 'b'
        text: '`4.0` and `A`'
      - id: 'c'
        text: '`6` and `B`'
      - id: 'd'
        text: '`6.0` and `b`'
    correctOptionId: 'a'
    explanation: >-
      `T` is inferred as `number` in the first call and as `string` in the
      second, so each result accepts its own methods.
  - kind: 'true-false'
    id: 'q3'
    # check: error "TS2345"
    prompt: 'The last line is a type error.'
    code: |-
      function createList<T>(): T[] {
        return [];
      }

      const names = createList<string>();
      names.push(3);
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `<string>` sets `T` by hand, because there are no arguments to infer it
      from. The array is `string[]` and does not accept a number.
  - kind: 'single-choice'
    id: 'q4'
    # check: run
    prompt: 'What is the type of `r`?'
    code: |-
      function transform<I, O>(list: I[], change: (x: I) => O): O[] {
        return list.map(change);
      }

      const r = transform([1, 2], (n) => String(n));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number[]`'
      - id: 'b'
        text: '`string`'
      - id: 'c'
        text: '`any[]`'
      - id: 'd'
        text: '`string[]`'
    correctOptionId: 'd'
    explanation: >-
      `I` is deduced as `number` from the array and `O` as `string` from what the
      callback returns. The result is `O[]`.
  - kind: 'single-choice'
    id: 'q5'
    # check: error "TS2345"
    prompt: 'What happens with the call on the last line?'
    code: |-
      function longest<T extends { length: number }>(a: T, b: T): T {
        return a.length >= b.length ? a : b;
      }

      longest(10, 20);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It returns `20`.'
      - id: 'b'
        text: 'It returns `10`.'
      - id: 'c'
        text: 'It does not compile: a `number` has no `length`.'
      - id: 'd'
        text: 'It does not compile: `extends` is only used in interfaces.'
    correctOptionId: 'c'
    explanation: >-
      The constraint requires the argument to have `length`. Strings and arrays
      satisfy it; numbers do not.
  - kind: 'true-false'
    id: 'q6'
    prompt: '`T extends WithLength` requires the argument to have no properties other than those of `WithLength`.'
    correctAnswer: false
    explanation: >-
      A constraint is a minimum, not an equality: `T` may have additional
      properties and the result keeps them.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "division by zero"
    prompt: 'What does this program print?'
    code: |-
      type Result<T> =
        | { ok: true; value: T }
        | { ok: false; error: string };

      function divide(a: number, b: number): Result<number> {
        return b === 0
          ? { ok: false, error: "division by zero" }
          : { ok: true, value: a / b };
      }

      const r = divide(1, 0);
      console.log(r.ok ? r.value : r.error);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`Infinity`'
      - id: 'b'
        text: '`division by zero`'
      - id: 'c'
        text: '`false`'
      - id: 'd'
        text: '`undefined`'
    correctOptionId: 'b'
    explanation: >-
      Since `b` is 0, the `ok: false` case is returned. The `ok` discriminant
      lets you read `error` in that branch.
  - kind: 'single-choice'
    id: 'q8'
    # check: error "TS2345"
    prompt: 'What happens with the last line?'
    code: |-
      class Stack<T = string> {
        private items: T[] = [];
        push(item: T): void {
          this.items.push(item);
        }
      }

      new Stack().push(5);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It does not compile: with no type argument, `T` is `string`.'
      - id: 'b'
        text: 'It compiles: `T` is inferred as `number` when `push` is called.'
      - id: 'c'
        text: 'It compiles: with no type argument, `T` is `any`.'
      - id: 'd'
        text: 'It does not compile: `new Stack` always requires writing the type.'
    correctOptionId: 'a'
    explanation: >-
      `T = string` is the default type. It is fixed when the stack is created, so
      `push` expects a string.
  - kind: 'true-false'
    id: 'q9'
    # check: compile
    prompt: 'In this code, the type of `quantity` includes `undefined`.'
    code: |-
      const stock = new Map<string, number>();
      const quantity = stock.get("yerba");
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `Map<K, V>.get` returns `V | undefined`, because the key may be missing.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'In which of these signatures does the generic add nothing?'
    options:
      - id: 'a'
        text: '`function first<T>(list: T[]): T | undefined`'
      - id: 'b'
        text: '`function copy<T>(list: T[]): T[]`'
      - id: 'c'
        text: '`function pair<T>(a: T, b: T): T[]`'
      - id: 'd'
        text: '`function log<T>(x: T): void`'
    correctOptionId: 'd'
    explanation: >-
      In `log`, `T` appears only once and links nothing: `unknown` is enough. In
      the others it connects input with output or the arguments with each other.
  - kind: 'true-false'
    id: 'q11'
    # check: error "TS2339"
    prompt: 'This code compiles, because a string was passed to the function.'
    code: |-
      function pick(a: string | number): string | number {
        return a;
      }

      pick("mate").toUpperCase();
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      With the union, the result is `string | number` whatever the argument is. A
      generic `<T>(a: T): T` would keep the fact that it is a string.
---
