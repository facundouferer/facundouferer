---
course: 'typescript'
lesson: 'tipos-basicos-e-inferencia'
slug: 'bitacora-de-ciclismo'
title: 'Cycling log'
description: 'A program that summarizes a week of bike rides with number arrays, typed functions and inferred types.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 35
objectives:
  - 'Annotate parameters and empty arrays, and let the rest be inferred.'
  - 'Walk a number array with for...of to accumulate and count.'
  - 'Return number and boolean from functions.'
requirements:
  - 'The kilometers of the seven days are [12, 0, 25, 18, 0, 40, 7].'
  - 'A function sum takes a number[] and returns the total.'
  - 'A function meetsGoal takes the total and the goal, and returns a boolean.'
  - 'Days with 0 km count as rest.'
  - 'Rides of 18 km or more are stored in an array that starts empty and shown separated by a comma and a space.'
  - 'The average divides the total by the days with a ride and is shown to one decimal.'
  - 'any is not used and npx tsc --noEmit reports no errors.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Total: 102 km
  Rest days: 2
  Long rides: 25, 18, 40
  Average per ride: 20.4 km
  100 km goal: true
extensionChallenges:
  - 'Find the longest ride of the week by walking the array.'
  - 'Add a function that returns how many rides exceed a minimum received as a parameter.'
deliveryTips:
  - 'An empty array needs an annotation: without it the compiler does not know what you will store.'
  - 'join puts the separator you pass between the elements.'
---

## Context

You wrote down the kilometers of each day of the week and want a summary. The data is simple: numbers, some text and a couple of yes or no answers, ideal to practice when to annotate and when to let TypeScript infer.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   function sum(values: number[]): number {
     // accumulate and return the total
   }

   const rides = [12, 0, 25, 18, 0, 40, 7];
   // array of long rides, rest counter and summary
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Change one distance and check that every result is recalculated.

## Evaluation criteria

- [ ] The total, rest days and long rides are computed by walking the array.
- [ ] There are annotations where needed and inferred ones are not repeated.
- [ ] `npx tsc --noEmit` reports no errors.
- [ ] The output matches the example exactly.
