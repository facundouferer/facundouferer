---
course: 'typescript'
lesson: 'clases-y-modificadores'
slug: 'autoevaluacion-clases-y-modificadores'
title: 'Self-assessment: Classes and modifiers'
description: 'Twelve questions on fields, visibility, JavaScript private fields, implements, abstract classes, override, static and structural compatibility.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "A2 Honey (3)"
    prompt: 'What does this program print?'
    code: |-
      class Product {
        readonly code: string;
        name: string;
        stock = 0;
        constructor(code: string, name: string) {
          this.code = code;
          this.name = name;
        }
      }

      const p = new Product("A2", "Honey");
      p.stock += 3;
      console.log(`${p.code} ${p.name} (${p.stock})`);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`A2 Honey (3)`'
      - id: 'b'
        text: '`A2 Honey (0)`'
      - id: 'c'
        text: '`Honey A2 (3)`'
      - id: 'd'
        text: '`A2 Honey (03)`'
    correctOptionId: 'a'
    explanation: >-
      `stock` starts at 0 because the field has that initial value, and `+=` adds
      3. `code` and `name` are assigned in the constructor.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "TS2564"
    prompt: 'With `strict`, what is wrong with this class?'
    code: |-
      class Account {
        owner: string;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Every class needs a method.'
      - id: 'b'
        text: '`owner` must have `public` in front.'
      - id: 'c'
        text: '`owner` has no initial value and is not assigned in a constructor.'
      - id: 'd'
        text: 'Class fields are not annotated.'
    correctOptionId: 'c'
    explanation: >-
      Every field must be assigned when the object is built (error TS2564).
      `public` is the default visibility.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "TS1294"
    prompt: 'Why is this class rejected in a project with `erasableSyntaxOnly`?'
    code: |-
      class Account {
        constructor(private balance: number) {}
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Because `private` does not exist in TypeScript.'
      - id: 'b'
        text: 'Because the parameter property generates code and cannot be erased.'
      - id: 'c'
        text: 'Because a constructor cannot have an empty body.'
      - id: 'd'
        text: 'Because `balance` needs a default value.'
    correctOptionId: 'b'
    explanation: >-
      The shortcut declares and assigns the field at once, so code has to be
      generated. The alternative is to declare the field and assign it in the
      constructor.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'A field marked `private` is also inaccessible from outside at run time.'
    correctAnswer: false
    explanation: >-
      `private` is a compiler check and is erased. For real privacy use
      JavaScript `#` fields.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "50"
    prompt: 'This file is run with Node. What does it print?'
    code: |-
      class Account {
        private balance = 50;
      }

      const a = new Account();
      // @ts-expect-error: balance is private
      console.log(a.balance);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`undefined`'
      - id: 'b'
        text: 'An error because the field is private.'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`50`'
    correctOptionId: 'd'
    explanation: >-
      The comment silences the type error, and since `private` is erased the
      property is read like any other.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'You need a value to be truly hidden at run time. What do you declare?'
    options:
      - id: 'a'
        text: 'A `#code` field.'
      - id: 'b'
        text: 'A `private code` field.'
      - id: 'c'
        text: 'A `protected code` field.'
      - id: 'd'
        text: 'A `readonly code` field.'
    correctOptionId: 'a'
    explanation: >-
      `#` fields belong to JavaScript and stay private when running. `private`,
      `protected` and `readonly` are compiler checks.
  - kind: 'true-false'
    id: 'q7'
    # check: run
    prompt: 'This code compiles: a `readonly` field can be assigned inside the constructor.'
    code: |-
      class Book {
        readonly isbn: string;

        constructor(isbn: string) {
          this.isbn = isbn;
        }
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `readonly` allows assigning in the declaration or in the constructor, and
      nowhere else.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does `class Mail implements Notifier` do?'
    options:
      - id: 'a'
        text: 'It copies the code of the `Notifier` methods into `Mail`.'
      - id: 'b'
        text: 'It checks that `Mail` has what the interface asks for, inheriting nothing.'
      - id: 'c'
        text: 'It prevents `Mail` from having methods that are not in the interface.'
      - id: 'd'
        text: 'It makes `Notifier` the base class of `Mail`.'
    correctOptionId: 'b'
    explanation: >-
      `implements` only verifies the contract. The class can have more members,
      and code is inherited with `extends` between classes.
  - kind: 'single-choice'
    id: 'q9'
    # check: error "TS2511"
    prompt: 'What happens with the last line?'
    code: |-
      abstract class Shape {
        abstract area(): number;
      }

      const s = new Shape();
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'It creates a shape whose area is `0`.'
      - id: 'b'
        text: 'It creates a shape whose area is `undefined`.'
      - id: 'c'
        text: 'It does not compile: an abstract class cannot be instantiated.'
      - id: 'd'
        text: 'It does not compile: the constructor is missing.'
    correctOptionId: 'c'
    explanation: >-
      An `abstract` class shares code and forces subclasses to fill in what is
      missing; only they are instantiated (error TS2511).
  - kind: 'true-false'
    id: 'q10'
    # check: error "TS4113"
    prompt: 'This code compiles, even though `Base` has no `greet` method.'
    code: |-
      class Base {}

      class Child extends Base {
        override greet(): string {
          return "hello";
        }
      }
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `override` declares that a method of the base class is replaced. If there
      is none, the compiler warns, which catches typos and renames.
  - kind: 'single-choice'
    id: 'q11'
    # check: output "2"
    prompt: 'What does this program print?'
    code: |-
      class Room {
        static created = 0;

        constructor() {
          Room.created++;
        }
      }

      new Room();
      new Room();
      console.log(Room.created);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: '`undefined`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'd'
    explanation: >-
      `static` belongs to the class, not to each object, so both constructions
      increment the same counter.
  - kind: 'true-false'
    id: 'q12'
    # check: output "10"
    prompt: 'This program compiles and prints `10`, even though the argument was not created with `new Point`.'
    code: |-
      class Point {
        x = 0;
        y = 0;
      }

      function distance(p: Point): number {
        return Math.hypot(p.x, p.y);
      }

      console.log(distance({ x: 6, y: 8 }));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      The comparison is structural: an object with the same shape is accepted,
      although `instanceof Point` would give `false`.
---
