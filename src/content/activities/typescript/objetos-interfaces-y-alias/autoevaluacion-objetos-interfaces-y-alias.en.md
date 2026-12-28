---
course: 'typescript'
lesson: 'objetos-interfaces-y-alias'
slug: 'autoevaluacion-objetos-interfaces-y-alias'
title: 'Self-assessment: Objects, interfaces and aliases'
description: 'Twelve questions on type and interface, optional and readonly properties, extending types, structural typing and excess properties.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What is a difference between `type` and `interface`?'
    options:
      - id: 'a'
        text: 'Only `type` can describe the properties of an object.'
      - id: 'b'
        text: '`type` can name any type, as in `type Id = number`.'
      - id: 'c'
        text: '`interface` exists at run time and `type` does not.'
      - id: 'd'
        text: 'Only `type` allows optional properties.'
    correctOptionId: 'b'
    explanation: >-
      For objects they are almost interchangeable, and both are erased when
      running. An alias can name any type; an `interface` only describes object
      shapes and can be extended by declaring it again.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Yerba: $4200"
    prompt: 'What does this program print?'
    code: |-
      function describe(p: { name: string; price: number }): string {
        return `${p.name}: $${p.price}`;
      }

      console.log(describe({ name: "Yerba", price: 4200 }));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`Yerba: $4200`'
      - id: 'b'
        text: '`Yerba: 4200`'
      - id: 'c'
        text: '`name: $price`'
      - id: 'd'
        text: '`Yerba: $$4200`'
    correctOptionId: 'a'
    explanation: >-
      In the template, the first `$` is an ordinary character and `${p.price}`
      inserts the value, so only one sign appears before the number.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "TS2551"
    prompt: 'What happens with this code?'
    code: |-
      type Product = { name: string; price: number };

      const mate: Product = { name: "Mate", price: 9500 };

      console.log(mate.pirce);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It compiles and prints `undefined`.'
      - id: 'b'
        text: 'It compiles and prints `9500`.'
      - id: 'c'
        text: 'It compiles, but throws an exception when run.'
      - id: 'd'
        text: 'It does not compile: `pirce` does not exist in `Product`.'
    correctOptionId: 'd'
    explanation: >-
      In JavaScript the typo would silently give `undefined`. Because the shape
      of the object is described, the compiler detects the missing property.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'A `readonly` property is also protected at run time: JavaScript prevents modifying it.'
    correctAnswer: false
    explanation: >-
      `readonly` is a compiler protection. Since types are erased, the object can
      still be modified at run time.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "undefined\nno nickname"
    prompt: 'What does this program print?'
    code: |-
      interface User {
        name: string;
        nickname?: string;
      }

      const user: User = { name: "Sofia" };

      console.log(user.nickname?.toUpperCase());
      console.log(user.nickname ?? "no nickname");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`no nickname` and `no nickname`'
      - id: 'b'
        text: '`null` and `no nickname`'
      - id: 'c'
        text: '`undefined` and `no nickname`'
      - id: 'd'
        text: '`undefined` and `undefined`'
    correctOptionId: 'c'
    explanation: >-
      `?.` stops and returns `undefined` when the property is missing. `??`
      replaces that `undefined` with the text on the right.
  - kind: 'single-choice'
    id: 'q6'
    # check: error "TS2540"
    prompt: 'Which line does the compiler reject?'
    code: |-
      interface Account {
        readonly id: number;
        owner: string;
      }

      const account: Account = { id: 1, owner: "Ana" };
      account.owner = "Ana Paz";
      account.id = 2;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`account.id = 2;`, because `id` is read-only.'
      - id: 'b'
        text: '`account.owner = "Ana Paz";`, because `account` is a `const`.'
      - id: 'c'
        text: 'The declaration of `account`, because `id` cannot be initialized.'
      - id: 'd'
        text: 'None: `readonly` is only documentation.'
    correctOptionId: 'a'
    explanation: >-
      `readonly` prevents reassigning the property after the object is created
      (error TS2540). `const` prevents reassigning the variable, not its
      properties.
  - kind: 'true-false'
    id: 'q7'
    # check: run
    prompt: 'This code compiles.'
    code: |-
      interface Group {
        readonly names: string[];
      }

      const group: Group = { names: ["Ana"] };
      group.names.push("Beto");
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `readonly` prevents assigning another array to `names`, but not modifying
      the array with `push`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Which alias achieves something similar to `interface Admin extends Person { level: number }`?'
    options:
      - id: 'a'
        text: '`type Admin = { Person; level: number };`'
      - id: 'b'
        text: '`type Admin = Person & { level: number };`'
      - id: 'c'
        text: '`type Admin extends Person = { level: number };`'
      - id: 'd'
        text: '`type Admin = Person, { level: number };`'
    correctOptionId: 'b'
    explanation: >-
      `&` (intersection) combines both types: the result has the properties of
      `Person` plus `level`. `extends` is used with interfaces, not in an alias
      declaration.
  - kind: 'true-false'
    id: 'q9'
    # check: output "Michi"
    prompt: 'This program compiles and prints `Michi`, even though `cat` has a property that `Named` does not declare.'
    code: |-
      interface Named {
        name: string;
      }

      function introduce(x: Named): string {
        return x.name;
      }

      const cat = { name: "Michi", lives: 7 };

      console.log(introduce(cat));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      Typing is structural: it is enough for the object to have at least what is
      asked for. The excess property check applies to literals written in place.
  - kind: 'single-choice'
    id: 'q10'
    # check: error "TS2353"
    prompt: 'Why does this code not compile?'
    code: |-
      interface Point {
        x: number;
        y: number;
      }

      const p: Point = { x: 1, y: 2, z: 3 };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Because a required property is missing.'
      - id: 'b'
        text: 'Because `p` should be declared with `let`.'
      - id: 'c'
        text: 'Because the properties of the interface must be separated by commas.'
      - id: 'd'
        text: 'Because the literal has a property that `Point` does not know.'
    correctOptionId: 'd'
    explanation: >-
      A literal written in place is checked more strictly to catch typos: it does
      not accept extra properties (TS2353). In a type, separating with `;` or `,`
      is valid.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "TS2741"
    prompt: 'What does the compiler report?'
    code: |-
      interface Book {
        title: string;
        pages: number;
      }

      const book: Book = { title: "Ficciones" };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Nothing: `pages` becomes `0`.'
      - id: 'b'
        text: 'Nothing: `pages` becomes `undefined`.'
      - id: 'c'
        text: 'That the `pages` property, required by `Book`, is missing.'
      - id: 'd'
        text: 'That `title` does not exist in the `Book` type.'
    correctOptionId: 'c'
    explanation: >-
      Every property without `?` is required; message TS2741 names the missing
      one.
  - kind: 'true-false'
    id: 'q12'
    # check: error "TS2693"
    prompt: 'This code compiles and logs the shape of the `Product` type to the console.'
    code: |-
      type Product = { name: string };

      console.log(Product);
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      A type is not a value: it does not exist at run time, so it cannot be
      passed to `console.log`.
---
