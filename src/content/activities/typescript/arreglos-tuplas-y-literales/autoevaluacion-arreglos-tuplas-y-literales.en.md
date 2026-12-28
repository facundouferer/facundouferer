---
course: 'typescript'
lesson: 'arreglos-tuplas-y-literales'
slug: 'autoevaluacion-arreglos-tuplas-y-literales'
title: 'Self-assessment: Arrays, tuples and literals'
description: 'Twelve questions on array methods, readonly, tuples, literal widening, as const and the alternatives to enum.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "[ 7, 10 ]\nnone"
    prompt: 'What does this program print?'
    code: |-
      const grades = [3, 7, 10];

      console.log(grades.filter((n) => n >= 6));
      console.log(grades.find((n) => n < 2) ?? "none");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`[ 7, 10 ]` and `3`'
      - id: 'b'
        text: '`[ 7, 10 ]` and `none`'
      - id: 'c'
        text: '`[ false, true, true ]` and `none`'
      - id: 'd'
        text: '`7` and `none`'
    correctOptionId: 'b'
    explanation: >-
      `filter` returns an array with all the matches. No value is below 2, so
      `find` gives `undefined` and `??` supplies the text.
  - kind: 'single-choice'
    id: 'q2'
    # check: compile
    prompt: 'What is the type of `low`?'
    code: |-
      const grades: number[] = [8, 5];
      const low = grades.find((n) => n < 6);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number`'
      - id: 'b'
        text: '`number[]`'
      - id: 'c'
        text: '`number | undefined`'
      - id: 'd'
        text: '`boolean`'
    correctOptionId: 'c'
    explanation: >-
      `find` returns an element or, if none matches, `undefined`. The type makes
      you handle that case.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "TS2339"
    prompt: 'What happens with this code?'
    code: |-
      function register(days: readonly string[]) {
        days.push("sunday");
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It does not compile: `push` does not exist on `readonly string[]`.'
      - id: 'b'
        text: 'It compiles, but `push` throws an exception.'
      - id: 'c'
        text: 'It compiles and adds the text to a copy.'
      - id: 'd'
        text: 'It does not compile: a parameter cannot be `readonly`.'
    correctOptionId: 'a'
    explanation: >-
      Through a `readonly` reference the methods that modify the array do not
      exist. The function promises not to change what it receives.
  - kind: 'true-false'
    id: 'q4'
    # check: output "[ 'ana', 'beto' ] [ 'beto', 'ana' ]"
    prompt: 'This program prints `[ ''ana'', ''beto'' ] [ ''beto'', ''ana'' ]`: the original array does not change.'
    code: |-
      const original: readonly string[] = ["beto", "ana"];

      console.log(original.toSorted(), original);
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `toSorted` returns a sorted copy without mutating the array, which is why
      it is also available on read-only arrays.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "5 3"
    prompt: 'What does this program print?'
    code: |-
      function divide(total: number, by: number): [quotient: number, remainder: number] {
        return [Math.floor(total / by), total % by];
      }

      const [q, r] = divide(23, 4);
      console.log(q, r);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`3 5`'
      - id: 'b'
        text: '`5.75 3`'
      - id: 'c'
        text: '`6 3`'
      - id: 'd'
        text: '`5 3`'
    correctOptionId: 'd'
    explanation: >-
      The tuple has one value per position: first the whole quotient (5), then
      the remainder (3). Destructuring takes them in that order.
  - kind: 'true-false'
    id: 'q6'
    # check: error "TS2322"
    prompt: 'The type `[number, number]` accepts the value `[1, 2, 3]`.'
    code: |-
      const point: [number, number] = [1, 2, 3];
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      A tuple has a fixed length: three values do not fit in a two-position one.
  - kind: 'single-choice'
    id: 'q7'
    # check: compile
    prompt: 'Which of these has the literal type `"ARS"`?'
    code: |-
      const fixed = "ARS";
      let variable = "ARS";
      const config = { currency: "ARS" };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Only `fixed`.'
      - id: 'b'
        text: '`fixed` and `config.currency`.'
      - id: 'c'
        text: '`fixed` and `variable`.'
      - id: 'd'
        text: 'All three.'
    correctOptionId: 'a'
    explanation: >-
      `variable` and `config.currency` can be reassigned, so they are widened to
      `string`. `const` only prevents reassigning the name, not the properties.
  - kind: 'single-choice'
    id: 'q8'
    # check: compile
    prompt: 'What is the type `Role`?'
    code: |-
      const ROLES = ["admin", "reader"] as const;

      type Role = (typeof ROLES)[number];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number`'
      - id: 'b'
        text: '`"admin" | "reader"`'
      - id: 'c'
        text: '`string`'
      - id: 'd'
        text: '`readonly ["admin", "reader"]`'
    correctOptionId: 'b'
    explanation: >-
      `typeof ROLES` is the read-only tuple and `[number]` takes the type of its
      elements. That way the list is written only once.
  - kind: 'true-false'
    id: 'q9'
    # check: error "TS1294"
    prompt: 'With `erasableSyntaxOnly` enabled, this declaration is an error.'
    code: |-
      enum Color {
        Red,
        Green,
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `enum` generates run-time code, so it cannot simply be erased. Node does
      not support it either.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'You need names for a set of statuses without using `enum`. What does this course use?'
    options:
      - id: 'a'
        text: 'One `let` variable per status.'
      - id: 'b'
        text: 'An `any[]` array with the names.'
      - id: 'c'
        text: 'An `as const` object and the union of its values.'
      - id: 'd'
        text: 'The `string` type for every status.'
    correctOptionId: 'c'
    explanation: >-
      The object gives the names at run time and the union limits the values, all
      with erasable syntax. `string` would accept any text.
  - kind: 'single-choice'
    id: 'q11'
    # check: compile
    prompt: '`as const` is missing here. What is the type `Color`?'
    code: |-
      const COLORS = ["red", "green"];

      type Color = (typeof COLORS)[number];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`"red" | "green"`'
      - id: 'b'
        text: '`"red"`'
      - id: 'c'
        text: '`never`'
      - id: 'd'
        text: '`string`'
    correctOptionId: 'd'
    explanation: >-
      Without `as const` the literals are widened and the array is `string[]`, so
      its elements are `string`.
  - kind: 'true-false'
    id: 'q12'
    prompt: '`readonly` also prevents modifying the array while the program runs.'
    correctAnswer: false
    explanation: >-
      Only the compiler watches it: once types are erased, an ordinary array is
      left at run time.
---
