---
course: 'typescript'
lesson: 'uniones-y-estrechamiento'
slug: 'autoevaluacion-uniones-y-estrechamiento'
title: 'Self-assessment: Unions and narrowing'
description: 'Twelve questions on unions, narrowing with typeof, in and instanceof, literals, discriminated unions and unknown.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: error "TS2339"
    prompt: 'This code does not compile. Why?'
    code: |-
      function uppercase(id: string | number) {
        return id.toUpperCase();
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Because a union cannot be used as the type of a parameter.'
      - id: 'b'
        text: 'Because the return type is not annotated.'
      - id: 'c'
        text: 'Because `toUpperCase` does not exist on every member of the union.'
      - id: 'd'
        text: 'Because `toUpperCase` does not exist on `string`.'
    correctOptionId: 'c'
    explanation: >-
      Without narrowing, you can only use what all members share. `id` could be a
      `number`, which has no `toUpperCase`.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "007\nXY"
    prompt: 'What does this program print?'
    code: |-
      function format(id: string | number): string {
        if (typeof id === "string") {
          return id.toUpperCase();
        }
        return id.toFixed(0).padStart(3, "0");
      }

      console.log(format(7));
      console.log(format("xy"));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`7` and `XY`'
      - id: 'b'
        text: '`007` and `XY`'
      - id: 'c'
        text: '`700` and `XY`'
      - id: 'd'
        text: '`007` and `xy`'
    correctOptionId: 'b'
    explanation: >-
      The number does not enter the `if`, so it is padded with zeros on the left
      up to three characters. The string is converted to uppercase.
  - kind: 'single-choice'
    id: 'q3'
    # check: compile
    prompt: 'With `noUncheckedIndexedAccess`, what is the type of `first`?'
    code: |-
      const names: string[] = ["ana"];
      const first = names[0];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`string`'
      - id: 'b'
        text: '`"ana"`'
      - id: 'c'
        text: '`unknown`'
      - id: 'd'
        text: '`string | undefined`'
    correctOptionId: 'd'
    explanation: >-
      The option reminds you that reading a position may return nothing. Before
      using `first` as a string you must rule out `undefined`.
  - kind: 'true-false'
    id: 'q4'
    # check: output "no data"
    prompt: 'This program prints `no data`.'
    code: |-
      function report(quantity: number | undefined): string {
        if (quantity) {
          return "has data";
        }
        return "no data";
      }

      console.log(report(0));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `0` is a valid value, but a truthiness check discards it just like
      `undefined`. To tell them apart, compare with `undefined`.
  - kind: 'single-choice'
    id: 'q5'
    # check: error "TS2345"
    prompt: 'What happens with the call on the last line?'
    code: |-
      type Size = "small" | "large";

      function price(size: Size): number {
        return size === "small" ? 1000 : 2000;
      }

      price("huge");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It is a compile error: `"huge"` does not belong to `Size`.'
      - id: 'b'
        text: 'It compiles and returns `2000`.'
      - id: 'c'
        text: 'It compiles and returns `undefined`.'
      - id: 'd'
        text: 'It compiles, but throws an exception when run.'
    correctOptionId: 'a'
    explanation: >-
      A union of literals limits the possible values. The compiler rejects any
      other string before running.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Given `c: Email | Phone`, where only `Email` has `address` and both are object types, which condition narrows `c` to `Email`?'
    options:
      - id: 'a'
        text: '`typeof c === "Email"`'
      - id: 'b'
        text: '`"address" in c`'
      - id: 'c'
        text: '`c instanceof Email`'
      - id: 'd'
        text: '`c === Email`'
    correctOptionId: 'b'
    explanation: >-
      `in` asks whether the object has the property. `typeof` would return
      `"object"`, and `Email` is only a type: it does not exist at run time.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`typeof null` returns `"null"`.'
    correctAnswer: false
    explanation: >-
      It returns `"object"`. To rule out `null`, compare with `=== null`.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "On its way from Salta"
    prompt: 'What does this program print?'
    code: |-
      type Shipment =
        | { status: "preparing" }
        | { status: "sent"; origin: string };

      function report(shipment: Shipment): string {
        switch (shipment.status) {
          case "preparing":
            return "Being prepared";
          case "sent":
            return `On its way from ${shipment.origin}`;
        }
      }

      console.log(report({ status: "sent", origin: "Salta" }));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`Being prepared`'
      - id: 'b'
        text: '`sent`'
      - id: 'c'
        text: '`On its way from undefined`'
      - id: 'd'
        text: '`On its way from Salta`'
    correctOptionId: 'd'
    explanation: >-
      The `status` discriminant leads to `case "sent"`, where the compiler knows
      that `origin` exists.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does a union of objects need to be a discriminated union?'
    options:
      - id: 'a'
        text: 'A shared property with a different literal in each member.'
      - id: 'b'
        text: 'A shared property of type `string` in each member.'
      - id: 'c'
        text: 'All members having exactly the same properties.'
      - id: 'd'
        text: 'Each member being a different class.'
    correctOptionId: 'a'
    explanation: >-
      The discriminant must be an exact value. If it were a `string`, comparing
      it would not tell you which member you have.
  - kind: 'true-false'
    id: 'q10'
    # check: error "TS18046"
    prompt: 'This code compiles without errors.'
    code: |-
      function measure(value: unknown): number {
        return value.length;
      }
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `unknown` accepts any value, but does not let you use it until you narrow
      it, for example with `typeof` or `Array.isArray`.
  - kind: 'single-choice'
    id: 'q11'
    # check: output "array of 2\nsomething else"
    prompt: 'What does this program print?'
    code: |-
      function measure(value: unknown): string {
        if (typeof value === "string") return "text";
        if (Array.isArray(value)) return `array of ${value.length}`;
        return "something else";
      }

      console.log(measure([4, 5]));
      console.log(measure(null));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`something else` and `something else`'
      - id: 'b'
        text: '`array of 2` and `text`'
      - id: 'c'
        text: '`array of 2` and `something else`'
      - id: 'd'
        text: '`array of 9` and `something else`'
    correctOptionId: 'c'
    explanation: >-
      The array has two elements and matches `Array.isArray`. `null` is neither a
      string nor an array, so it reaches the last `return`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'For a value of type `Date | string`, `value instanceof Date` can be used to narrow between the two cases.'
    correctAnswer: true
    explanation: >-
      `instanceof` checks at run time whether the value is a `Date` instance, and
      the compiler uses that information in each branch.
---
