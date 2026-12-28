---
course: 'typescript'
lesson: 'tipos-utilitarios'
slug: 'autoevaluacion-tipos-utilitarios'
title: 'Self-assessment: Utility types'
description: 'Twelve questions on keyof and indexed access, Partial, Readonly, Pick, Omit, Record, union filters, ReturnType and satisfies.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: 'What type is `Key`?'
    code: |-
      interface Product {
        name: string;
        price: number;
      }

      type Key = keyof Product;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`string | number`'
      - id: 'b'
        text: '`Product`'
      - id: 'c'
        text: '`"name" | "price"`'
      - id: 'd'
        text: '`string[]`'
    correctOptionId: 'c'
    explanation: >-
      `keyof` gives the union of the property names, not the types of their
      values.
  - kind: 'single-choice'
    id: 'q2'
    # check: compile
    prompt: 'What type is `Price`?'
    code: |-
      interface Product {
        name: string;
        price: number;
      }

      type Price = Product["price"];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number`'
      - id: 'b'
        text: '`"price"`'
      - id: 'c'
        text: '`{ price: number }`'
      - id: 'd'
        text: '`string | number`'
    correctOptionId: 'a'
    explanation: >-
      Indexed access `T["prop"]` is the type of that property. The object with a
      single property would come from `Pick`.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "{ id: 1, name: 'Ana Paz' }"
    prompt: 'What does this program print?'
    code: |-
      interface User {
        id: number;
        name: string;
      }

      function update(u: User, changes: Partial<User>): User {
        return { ...u, ...changes };
      }

      console.log(update({ id: 1, name: "Ana" }, { name: "Ana Paz" }));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`{ name: ''Ana Paz'' }`'
      - id: 'b'
        text: '`{ id: 1, name: ''Ana'' }`'
      - id: 'c'
        text: '`{ id: undefined, name: ''Ana Paz'' }`'
      - id: 'd'
        text: '`{ id: 1, name: ''Ana Paz'' }`'
    correctOptionId: 'd'
    explanation: >-
      `Partial` allows passing only some properties. The spread copies the user
      and then overwrites `name`; `id` is kept.
  - kind: 'true-false'
    id: 'q4'
    # check: run
    prompt: 'This code compiles, because `Readonly` only protects the first level.'
    code: |-
      type Card = { data: { points: number } };

      const card: Readonly<Card> = { data: { points: 1 } };
      card.data.points = 2;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `card.data` cannot be reassigned, but the nested object did not become
      read-only.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "{ id: 1, password: 'x' }"
    prompt: 'What does this program print?'
    code: |-
      const account = { id: 1, password: "x" };

      const view: Omit<typeof account, "password"> = account;
      console.log(view);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`{ id: 1 }`'
      - id: 'b'
        text: '`{ id: 1, password: ''x'' }`'
      - id: 'c'
        text: '`{ id: 1, password: undefined }`'
      - id: 'd'
        text: 'Nothing: it does not compile.'
    correctOptionId: 'b'
    explanation: >-
      `Omit` changes the type, not the object. To remove the data you have to
      create another object, for example with destructuring and rest.
  - kind: 'single-choice'
    id: 'q6'
    # check: error "TS2741"
    prompt: 'Why does this code not compile?'
    code: |-
      const visits: Record<"home" | "blog", number> = { home: 10 };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Because `Record` only accepts keys of type `string`.'
      - id: 'b'
        text: 'Because the values of a `Record` must be strings.'
      - id: 'c'
        text: 'Because the `blog` key is missing.'
      - id: 'd'
        text: 'Because a `Record` cannot be declared with `const`.'
    correctOptionId: 'c'
    explanation: >-
      A `Record` with a union of keys requires all of them.
  - kind: 'true-false'
    id: 'q7'
    # check: error "TS2322"
    prompt: '`Editable` accepts the value `"deleted"`, so this code compiles.'
    code: |-
      type State = "draft" | "published";

      type Editable = Extract<State, "draft" | "deleted">;

      const e: Editable = "deleted";
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `Extract` keeps only the members of `State` that match: `"draft"` remains.
      It does not add values that `State` did not have.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What is the result of `NonNullable<string | null | undefined>`?'
    options:
      - id: 'a'
        text: '`string`'
      - id: 'b'
        text: '`string | undefined`'
      - id: 'c'
        text: '`null | undefined`'
      - id: 'd'
        text: '`never`'
    correctOptionId: 'a'
    explanation: >-
      `NonNullable` removes both `null` and `undefined` from the union.
  - kind: 'single-choice'
    id: 'q9'
    # check: compile
    prompt: 'What is the type `Order`?'
    code: |-
      function createOrder(customer: string, total: number) {
        return { customer, total };
      }

      type Order = ReturnType<typeof createOrder>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'The tuple of the parameters, `[string, number]`.'
      - id: 'b'
        text: 'The type of the whole function.'
      - id: 'c'
        text: '`"createOrder"`'
      - id: 'd'
        text: '`{ customer: string; total: number }`'
    correctOptionId: 'd'
    explanation: >-
      `ReturnType` takes what the function returns. The parameter tuple comes
      from `Parameters`, and `typeof` gets the type of the function from its
      value.
  - kind: 'true-false'
    id: 'q10'
    # check: output "A"
    prompt: 'This program compiles, because `satisfies` keeps the fact that `home` is a string.'
    code: |-
      const pages = {
        home: "a",
        total: 3,
      } satisfies Record<string, string | number>;

      console.log(pages.home.toUpperCase());
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `satisfies` checks the value against the type without changing the inferred
      one. With a `Record<string, string | number>` annotation, every read would
      be a union.
  - kind: 'single-choice'
    id: 'q11'
    # check: compile
    prompt: 'Which properties does `Login` have?'
    code: |-
      interface Account {
        id: number;
        email: string;
        password: string;
      }

      type Login = Pick<Account, "email" | "password">;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Only `id`.'
      - id: 'b'
        text: '`email` and `password`.'
      - id: 'c'
        text: '`id`, `email` and `password`, all optional.'
      - id: 'd'
        text: '`email` and `password`, both optional.'
    correctOptionId: 'b'
    explanation: >-
      `Pick` keeps the chosen properties as they are. `Omit` would do the
      opposite, and `Partial` is what makes them optional.
  - kind: 'true-false'
    id: 'q12'
    # check: error "TS2345"
    prompt: 'The last line compiles and returns `undefined`.'
    code: |-
      interface Product {
        name: string;
      }

      function read<K extends keyof Product>(p: Product, key: K): Product[K] {
        return p[key];
      }

      read({ name: "Mate" }, "stock");
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `K` is constrained to the keys of `Product`, so `"stock"` is a compile
      error.
---
