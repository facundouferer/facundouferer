---
course: 'typescript'
lesson: 'asincronia-y-datos-externos'
slug: 'autoevaluacion-asincronia-y-datos-externos'
title: 'Self-assessment: Async code and external data'
description: 'Twelve questions on typed promises, caught errors, JSON as unknown, type guards, run-time validation and fetch.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: 'What is the type of `r`?'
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
      An `async` function always returns a promise. With `await total()` you
      would get the `number`.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "MATE 3"
    prompt: 'What does this program print?'
    code: |-
      function delay<T>(value: T, ms: number): Promise<T> {
        return new Promise((done) => setTimeout(() => done(value), ms));
      }

      const [name, stock] = await Promise.all([
        delay("mate", 20),
        delay(2, 1),
      ]);
      console.log(name.toUpperCase(), stock + 1);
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
      `Promise.all` keeps the order and type of each position, even though the
      second promise finishes first. `stock` is a number, so it adds.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "7\nfailed"
    prompt: 'What does this program print?'
    code: |-
      const results = await Promise.allSettled([
        Promise.resolve(7),
        Promise.reject(new Error("down")),
      ]);

      for (const r of results) {
        console.log(r.status === "fulfilled" ? r.value : "failed");
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Only `failed`.'
      - id: 'b'
        text: '`7` and `down`'
      - id: 'c'
        text: 'An uncaught error.'
      - id: 'd'
        text: '`7` and `failed`'
    correctOptionId: 'd'
    explanation: >-
      `allSettled` waits for all of them and gives the result of each, including
      the rejected ones. `Promise.all` would have failed on the first rejection.
  - kind: 'true-false'
    id: 'q4'
    # check: error "TS18046"
    prompt: 'With `strict`, this code compiles.'
    code: |-
      try {
        JSON.parse("{bad");
      } catch (error) {
        console.log(error.message);
      }
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      Anything can be thrown, so `error` is `unknown`. It must be narrowed, for
      example with `error instanceof Error`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '`JSON.parse` returns `any`. What should you do with the result?'
    options:
      - id: 'a'
        text: 'Annotate it as `unknown` and check its shape before using it.'
      - id: 'b'
        text: 'Leave it as `any` to avoid errors.'
      - id: 'c'
        text: 'Write `as` with the expected type, which verifies the data.'
      - id: 'd'
        text: 'Annotate it with the expected interface, which rejects invalid data.'
    correctOptionId: 'a'
    explanation: >-
      Types are erased: neither `as` nor an annotation checks data at run time.
      `unknown` forces you to check.
  - kind: 'true-false'
    id: 'q6'
    # check: run
    prompt: 'Writing `as User` makes this program fail when converting the JSON, because `name` is missing.'
    code: |-
      type User = { name: string };

      const user = JSON.parse("{}") as User;
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `as` checks nothing at run time: the program goes on and the type lies.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does the return type `x is User` mean in a function?'
    options:
      - id: 'a'
        text: 'That the function converts `x` into a `User`.'
      - id: 'b'
        text: 'That, if it returns `true`, the compiler treats `x` as a `User`.'
      - id: 'c'
        text: 'That the function returns the `User` itself.'
      - id: 'd'
        text: 'That the compiler generates the check on its own.'
    correctOptionId: 'b'
    explanation: >-
      It is a type guard: it returns a boolean and narrows the value. You write
      the check.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "invalid"
    prompt: 'What does this program print?'
    code: |-
      function hasId(x: unknown): x is { id: number } {
        return typeof x === "object" && x !== null && "id" in x && typeof x.id === "number";
      }

      const data: unknown = JSON.parse('{"id":"1"}');
      console.log(hasId(data) ? data.id : "invalid");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`undefined`'
      - id: 'c'
        text: '`invalid`'
      - id: 'd'
        text: '`id`'
    correctOptionId: 'c'
    explanation: >-
      In the JSON, `id` is the string `"1"`, not a number, so the guard returns
      `false`.
  - kind: 'true-false'
    id: 'q9'
    # check: output "string"
    prompt: 'This program compiles and prints `string`.'
    code: |-
      function isNumber(x: unknown): x is number {
        return true;
      }

      const data: unknown = "a";
      if (isNumber(data)) {
        console.log(typeof data);
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      The compiler trusts the guard even if it is wrong: inside the `if` it
      believes the value is a number, but the real value is still a string.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'You run `await fetch(url)` and the server answers 404. What happens?'
    options:
      - id: 'a'
        text: 'The promise is rejected with an `Error`.'
      - id: 'b'
        text: '`fetch` returns `null`.'
      - id: 'c'
        text: '`fetch` retries until it gets a 200.'
      - id: 'd'
        text: 'The promise resolves and you have to check `ok`.'
    correctOptionId: 'd'
    explanation: >-
      A 404 is a valid response for `fetch`. That is why `response.ok` is checked
      before reading the body.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "TS2339"
    prompt: 'What is the problem with this code?'
    code: |-
      async function total(): Promise<number> {
        return 50;
      }

      const t = total();
      console.log(t.toFixed(2));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`await` is missing: `t` is a promise and has no `toFixed`.'
      - id: 'b'
        text: 'An `async` function cannot return a number.'
      - id: 'c'
        text: '`toFixed` does not exist on `number`.'
      - id: 'd'
        text: 'None: it prints `50.00`.'
    correctOptionId: 'a'
    explanation: >-
      Without `await` you get a `Promise<number>`, not the value. The compiler
      detects it when a number method is used.
  - kind: 'true-false'
    id: 'q12'
    # check: output "null"
    prompt: 'This program prints `null`, because `JSON.parse` throws an exception on invalid text.'
    code: |-
      function parse(text: string): unknown {
        try {
          return JSON.parse(text);
        } catch {
          return null;
        }
      }

      console.log(parse("{bad"));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      The exception is caught and the function returns `null`. A guard is not
      enough if the text is not even JSON.
---
