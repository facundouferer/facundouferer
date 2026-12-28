---
course: 'typescript'
lesson: 'tipos-avanzados'
slug: 'validador-de-registros'
title: 'Sign-up validator'
description: 'A program that validates sign-up requests with a mapped type that generates the validators from the fields.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 55
objectives:
  - 'Write a mapped type that renames keys with a template literal.'
  - 'Compute with a condition which fields are strings.'
  - 'Restrict error messages with a template literal type.'
requirements:
  - 'The SignUp interface has username (string), age (number) and accepts (boolean).'
  - 'The Validators<T> type generates, for each field, a function named check plus the capitalized field that takes the field type and returns boolean.'
  - 'A valid username has at least 3 characters ignoring surrounding spaces, the minimum age is 13 and accepts must be true.'
  - 'The TextFields<T> type computes the keys whose value is a string and is used to print the name.'
  - 'Errors have the template type error- plus the key, in the order username, age, accepts.'
  - 'The requests are marta (30, true), jo (15, true) and leo (11, false); at the end show the names of the validators.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  marta: accepted
  jo: error-username
  leo: error-age, error-accepts
  Validators: checkUsername checkAge checkAccepts
extensionChallenges:
  - 'Add the email field to SignUp and see which errors appear.'
  - 'Write a mapped type that generates a text message for each field.'
deliveryTips:
  - 'Capitalize uppercases the first letter of a literal.'
  - 'Object.keys keeps the order in which you wrote the properties.'
---

## Context

A sign-up form has one rule per field. If a new field appears tomorrow, the compiler must require its validator without you having to remember.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   interface SignUp {
     username: string;
     age: number;
     accepts: boolean;
   }

   // Validators, TextFields, validators, review and requests
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Remove one validator and read the error that `tsc` reports.

## Evaluation criteria

- [ ] Validator names come from the mapped type, not from a hand-written interface.
- [ ] Each validator receives the type of its field without annotating it.
- [ ] A message such as `"error-key"` does not compile.
- [ ] The output matches the example exactly.
