---
course: 'typescript'
lesson: 'tipos-avanzados'
slug: 'autoevaluacion-tipos-avanzados'
title: 'Self-assessment: Advanced types'
description: 'Eleven questions on mapped types, conditional types, distribution, infer, template literals and the limits of computed types.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: 'What shape does `Flags<Settings>` have?'
    code: |-
      interface Settings {
        theme: string;
        volume: number;
      }

      type Flags<T> = {
        [K in keyof T]: boolean;
      };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`{ theme: string; volume: number }`'
      - id: 'b'
        text: '`{ theme: boolean; volume: boolean }`'
      - id: 'c'
        text: '`"theme" | "volume"`'
      - id: 'd'
        text: '`boolean`'
    correctOptionId: 'b'
    explanation: >-
      The mapped type walks the keys of `T` and produces one property for each;
      here all of them with a `boolean` value.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does the `-?` modifier do in `[K in keyof T]-?: T[K]`?'
    options:
      - id: 'a'
        text: 'It removes the optional properties.'
      - id: 'b'
        text: 'It removes `readonly` from each property.'
      - id: 'c'
        text: 'It makes optional properties required.'
      - id: 'd'
        text: 'It makes every property optional.'
    correctOptionId: 'c'
    explanation: >-
      `-?` removes the optional mark: the property stays and becomes required. To
      remove `readonly`, use `-readonly`.
  - kind: 'single-choice'
    id: 'q3'
    # check: compile
    prompt: 'What type is `R`?'
    code: |-
      type Kind<T> = T extends string ? "text" : "other";

      type R = Kind<"hello" | 42>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`"text" | "other"`'
      - id: 'b'
        text: '`"other"`'
      - id: 'c'
        text: '`"text"`'
      - id: 'd'
        text: '`never`'
    correctOptionId: 'a'
    explanation: >-
      Over a union, the condition applies to each member and the results are
      joined: `"hello"` gives `"text"` and `42` gives `"other"`.
  - kind: 'true-false'
    id: 'q4'
    # check: compile
    prompt: 'In this code, `Clean` is `string | number`.'
    code: |-
      type NoNulls<T> = T extends null | undefined ? never : T;

      type Clean = NoNulls<string | null | number>;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      The condition distributes: `null` becomes `never`, which disappears from
      the union. It is the idea behind `Exclude`.
  - kind: 'single-choice'
    id: 'q5'
    # check: compile
    prompt: 'What type is `R`?'
    code: |-
      type Element<T> = T extends (infer E)[] ? E : T;

      type R = Element<number[]>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number[]`'
      - id: 'b'
        text: '`E`'
      - id: 'c'
        text: '`never`'
      - id: 'd'
        text: '`number`'
    correctOptionId: 'd'
    explanation: >-
      `infer E` names the element type of the array being compared; here it is
      `number`.
  - kind: 'single-choice'
    id: 'q6'
    # check: compile
    prompt: 'How many different strings does `Position` accept?'
    code: |-
      type Side = "top" | "bottom";
      type Align = "left" | "right";

      type Position = `${Side}-${Align}`;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Two.'
      - id: 'b'
        text: 'Four.'
      - id: 'c'
        text: 'One.'
      - id: 'd'
        text: 'Any string with a hyphen.'
    correctOptionId: 'b'
    explanation: >-
      The template combines each member of one union with each member of the
      other: 2 × 2.
  - kind: 'true-false'
    id: 'q7'
    # check: compile
    prompt: 'In this code, `R` is `string`.'
    code: |-
      type Element<T> = T extends (infer E)[] ? E : T;

      type R = Element<string>;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `string` is not an array, so the condition fails and the second branch is
      returned, which is `T` itself.
  - kind: 'single-choice'
    id: 'q8'
    # check: compile
    prompt: 'What is the name of the key generated from `age`?'
    code: |-
      type Handlers<T> = {
        [K in keyof T as `on${Capitalize<string & K>}`]: (value: T[K]) => void;
      };

      type R = Handlers<{ age: number }>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`onage`'
      - id: 'b'
        text: '`OnAge`'
      - id: 'c'
        text: '`onAge`'
      - id: 'd'
        text: '`age`'
    correctOptionId: 'c'
    explanation: >-
      `Capitalize` uppercases the first letter of the key, the template puts `on`
      in front and `as` renames the property.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "[ 'title', 'author' ]"
    prompt: 'What does this program print?'
    code: |-
      type Article = { id: number; title: string; author: string };

      type OnlyTexts<T> = {
        [K in keyof T as T[K] extends string ? K : never]: T[K];
      };

      const data: OnlyTexts<Article> = { title: "Types", author: "Ana" };
      console.log(Object.keys(data));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`[ ''id'', ''title'', ''author'' ]`'
      - id: 'b'
        text: '`[ ''id'' ]`'
      - id: 'c'
        text: '`[ ''Types'', ''Ana'' ]`'
      - id: 'd'
        text: '`[ ''title'', ''author'' ]`'
    correctOptionId: 'd'
    explanation: >-
      Renaming a key to `never` removes it from the type, so `id` is not part of
      it. `Object.keys` shows the property names of the object.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'A type computed with mapped or conditional types validates data while the program runs.'
    correctAnswer: false
    explanation: >-
      Like any type, it is erased before running. Only the compiler uses it.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Wrapping both sides, as in `[T] extends [U]`, makes the condition apply to each member of a union.'
    correctAnswer: false
    explanation: >-
      It is the other way round: the brackets prevent distribution, and the union
      is compared as a whole.
---
