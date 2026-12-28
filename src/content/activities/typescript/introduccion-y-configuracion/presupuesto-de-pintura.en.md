---
course: 'typescript'
lesson: 'introduccion-y-configuracion'
slug: 'presupuesto-de-pintura'
title: 'Paint estimate'
description: 'A program with annotated functions that computes the surface of three walls, the liters needed and the cost of the paint.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 30
objectives:
  - 'Annotate parameters and return types with number and string.'
  - 'Reuse typed functions to build a report.'
  - 'Check types with tsc before running with Node.'
requirements:
  - 'A function area takes width and height (number) and returns the surface (number).'
  - 'A function litersNeeded takes the square meters and returns one liter per 10 m2.'
  - 'A function line takes the wall name, its width and its height, and returns a string with the liters to one decimal.'
  - 'The walls are North wall (4 x 3), East wall (5 x 3) and South wall (4 x 2), in that order.'
  - 'The cost is computed at 4200 per liter over the total surface and shown without decimals.'
  - 'npx tsc --noEmit reports no errors and the output matches the example exactly.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Paint estimate
  North wall: 12 m2, 1.2 liters
  East wall: 15 m2, 1.5 liters
  South wall: 8 m2, 0.8 liters
  Total surface: 35 m2
  Estimated cost: $14700
extensionChallenges:
  - 'Add a parameter with the number of coats of paint and multiply the liters by it.'
  - 'Write a call with a string instead of the width on purpose and read the error that tsc reports.'
deliveryTips:
  - 'To show one decimal use toFixed(1); remember that it returns a string.'
  - 'Node does not check types: run tsc before considering the program finished.'
---

## Context

You are going to paint three walls and need to know how much paint to buy. With types, each function makes clear what it takes and what it returns, and the compiler warns you when you pass the wrong value.

## Instructions

1. In a project configured as in the lesson, write `src/index.ts` from this skeleton:

   ```typescript
   function area(width: number, height: number): number {
     // return the surface
   }

   // litersNeeded and line

   console.log("Paint estimate");
   // show each wall, the total surface and the cost
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Compare the output with the example, character by character.

## Evaluation criteria

- [ ] All parameters and return types are annotated.
- [ ] The total surface is computed with `area`, without writing `35` by hand.
- [ ] `npx tsc --noEmit` reports no errors.
- [ ] The output matches the example exactly.
