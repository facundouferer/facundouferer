---
course: 'typescript'
lesson: 'tipos-basicos-e-inferencia'
slug: 'autoevaluacion-tipos-basicos-e-inferencia'
title: 'Self-assessment: Basic types and inference'
description: 'Twelve questions on primitive types, inference, functions and simple arrays, null in strict mode, any and compiler messages.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Which list has the recommended type names for text, numbers and true or false?'
    options:
      - id: 'a'
        text: '`string`, `number`, `boolean`'
      - id: 'b'
        text: '`String`, `Number`, `Boolean`'
      - id: 'c'
        text: '`text`, `number`, `bool`'
      - id: 'd'
        text: '`string`, `int`, `boolean`'
    correctOptionId: 'a'
    explanation: >-
      Primitive types are written in lowercase. `String`, `Number` and `Boolean`
      are the wrapper objects, and `number` covers integers and decimals.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "TS2322"
    prompt: 'What happens when this code is checked?'
    code: |-
      let stock = 10;
      stock = "sold out";
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It compiles: `stock` has no type because it is not annotated.'
      - id: 'b'
        text: 'It compiles: `stock` becomes a `string`.'
      - id: 'c'
        text: 'It fails: `stock` was inferred as `number`.'
      - id: 'd'
        text: 'It fails: a variable declared with `let` cannot be reassigned.'
    correctOptionId: 'c'
    explanation: >-
      When you declare with a value, TypeScript infers the type. `stock` is a
      `number` even though it is not written, and a `string` cannot go there.
  - kind: 'true-false'
    id: 'q3'
    # check: compile
    prompt: 'In this code, the inferred type of `currency` is the exact text `"ARS"`, not `string`.'
    code: |-
      const currency = "ARS";
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      With `const` the value cannot change, so the inferred type is more precise:
      the literal `"ARS"`. With `let` it would be `string`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'In which of these cases should you write the annotation?'
    options:
      - id: 'a'
        text: 'In `const limit = 5`, because the number is not enough to infer the type.'
      - id: 'b'
        text: 'In `let city = "Salta"`, because `let` has no inference.'
      - id: 'c'
        text: 'In `const ready = true`, because booleans are not inferred.'
      - id: 'd'
        text: 'In the parameters of a function, because there is no value to infer them from.'
    correctOptionId: 'd'
    explanation: >-
      When a variable starts with an obvious value, the annotation only adds
      noise. A parameter without a default value has nothing to infer from.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "4.5\nfalse"
    prompt: 'What does this program print?'
    code: |-
      function half(n: number): number {
        return n / 2;
      }

      function isEven(n: number) {
        return n % 2 === 0;
      }

      console.log(half(9));
      console.log(isEven(9));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`4` and `false`'
      - id: 'b'
        text: '`4.5` and `false`'
      - id: 'c'
        text: '`4.5` and `true`'
      - id: 'd'
        text: '`4` and `true`'
    correctOptionId: 'b'
    explanation: >-
      `number` includes decimals, so 9 / 2 is 4.5. The return type of `isEven` is
      inferred as `boolean`, and 9 is odd.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "a - b\n30"
    prompt: 'What does this program print?'
    code: |-
      const labels: string[] = [];
      labels.push("a", "b");

      const amounts = [10, 20];
      let sum = 0;
      for (const amount of amounts) {
        sum += amount;
      }

      console.log(labels.join(" - "));
      console.log(sum);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`a - b` and `30`'
      - id: 'b'
        text: '`a - b` and `1020`'
      - id: 'c'
        text: '`ab` and `30`'
      - id: 'd'
        text: '`a, b` and `20`'
    correctOptionId: 'a'
    explanation: >-
      `join` puts the given separator between the strings. `amounts` is inferred
      as `number[]` and `sum` as `number`, so `+=` adds instead of concatenating.
  - kind: 'true-false'
    id: 'q7'
    # check: error "TS2345"
    prompt: 'The compiler rejects the last line of this code.'
    code: |-
      const prices = [120, 80];
      prices.push("10");
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `prices` is inferred as `number[]` from its values, so it does not accept a
      string even without an annotation.
  - kind: 'single-choice'
    id: 'q8'
    # check: error "TS2322"
    prompt: 'With `strict` enabled, what happens with this declaration?'
    code: |-
      const title: string = null;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It compiles, because `null` is compatible with any type.'
      - id: 'b'
        text: 'It compiles, and `title` becomes an empty string.'
      - id: 'c'
        text: 'It compiles, but always fails at run time.'
      - id: 'd'
        text: 'It does not compile: `null` cannot be assigned to `string`.'
    correctOptionId: 'd'
    explanation: >-
      Strict mode keeps `null` and `undefined` apart from the other types. That
      prevents errors such as reading a property of `null`.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "undefined"
    prompt: 'What happens with this program?'
    code: |-
      const data: any = 7;

      console.log(data.length);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It does not compile: a number has no `length`.'
      - id: 'b'
        text: 'It prints `1`, the number of digits.'
      - id: 'c'
        text: 'It compiles and prints `undefined`.'
      - id: 'd'
        text: 'It compiles, but throws a `TypeError` when run.'
    correctOptionId: 'c'
    explanation: >-
      `any` switches the checks off, so the compiler does not complain. At run
      time, reading a property that a number lacks gives `undefined`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'What you get by reading a property of an `any` value is checked again with a precise type.'
    correctAnswer: false
    explanation: >-
      `any` spreads: whatever comes out of an `any` is also `any`, and the
      compiler does not check what you do with that result either.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "TS7006"
    prompt: 'With `strict`, this code produces an error. What is the best fix if the function multiplies numbers?'
    code: |-
      function triple(value) {
        return value * 3;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Write `value: any`.'
      - id: 'b'
        text: 'Write `value: number`.'
      - id: 'c'
        text: 'Write `value: Number`.'
      - id: 'd'
        text: 'Disable `strict`.'
    correctOptionId: 'b'
    explanation: >-
      The parameter has an implicit `any` (TS7006). The fix is to declare the
      real type; `any` or removing `strict` only hide the problem, and `Number`
      is the wrapper object.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'In the message `src/index.ts(4,7): error TS2322`, 4 is the column and 7 is the line.'
    correctAnswer: false
    explanation: >-
      The format is file(line,column): the error is on line 4, column 7. The code
      and the explanation follow.
---
