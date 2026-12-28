---
course: 'typescript'
lesson: 'modulos-y-declaraciones'
slug: 'conversor-de-receta'
title: 'Kitchen measure converter'
description: 'A program that uses a library written in JavaScript through its own declaration file to convert cups to grams.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Describe a JavaScript module with a .d.ts file.'
  - 'Import values and types across files.'
  - 'Use import type for what is erased.'
requirements:
  - 'The file src/converter.js is copied from the instructions as it is, without changing it.'
  - 'src/converter.d.ts exports the Ingredient type (flour, sugar or oats) and declares GRAMS_PER_CUP and toGrams without using any.'
  - 'src/index.ts imports the values from ./converter.js and the type with import type.'
  - 'The recipe takes 2 cups of flour, 0.5 of sugar and 1.5 of oats, in that order.'
  - 'The grams are accumulated after each ingredient, and at the end show the total weight and how many ingredients the library knows.'
  - 'npx tsc --noEmit reports no errors.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  flour: 2 cup(s) = 240 g
  sugar: 0.5 cup(s) = 100 g
  oats: 1.5 cup(s) = 135 g
  Total weight: 475 g
  Known ingredients: 3
extensionChallenges:
  - 'Ask for an ingredient that does not exist and see when the error appears.'
  - 'Move the recipe to your own .ts module and import it with the .ts extension.'
deliveryTips:
  - 'The import path ends in .js because that is the file Node loads.'
  - 'The compiler does not compare the declaration with the JavaScript: read it carefully.'
---

## Context

You inherited a small JavaScript library that converts cups to grams. You do not want to rewrite it, but you do want to use it with types.

## Instructions

1. Save this library as `src/converter.js`:

   ```javascript
   export const GRAMS_PER_CUP = { flour: 120, sugar: 200, oats: 90 };

   export function toGrams(ingredient, cups) {
     return GRAMS_PER_CUP[ingredient] * cups;
   }
   ```

2. Write `src/converter.d.ts` with its declaration, and `src/index.ts` from this skeleton:

   ```typescript
   // import the library and its type

   // recipe, conversion and summary
   ```

3. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

## Evaluation criteria

- [ ] The JavaScript library was not modified.
- [ ] The declaration contains only types and does not use `any`.
- [ ] A misspelled ingredient in the recipe does not compile.
- [ ] The output matches the example exactly.
