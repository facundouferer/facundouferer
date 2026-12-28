---
course: 'typescript'
lesson: 'arreglos-tuplas-y-literales'
slug: 'tabla-de-posiciones'
title: 'Tournament standings'
description: 'A program that computes and sorts the standings of a tournament with tuples, an as const object and read-only arrays.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Represent table rows with tuples.'
  - 'Fix values with an as const object.'
  - 'Sort without modifying the original array.'
requirements:
  - 'An as const object gives 3 points to won, 1 to drawn and 0 to lost.'
  - 'The outcomes are Pumas (won, lost, drawn), Hawks (won, won, drawn), Wolves (lost, lost, won) and Foxes (drawn, won, won), in that order.'
  - 'The function that adds the points takes a readonly array of outcomes.'
  - 'Each row is a tuple with the team name and its points.'
  - 'The table is sorted with toSorted by points from highest to lowest and, on a tie, by name.'
  - 'The last line shows the first team of the unsorted array.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  1. Foxes: 7 pts
  2. Hawks: 7 pts
  3. Pumas: 4 pts
  4. Wolves: 3 pts
  First team registered: Pumas
extensionChallenges:
  - 'Add the number of matches won to each row and use it to break ties before the name.'
  - 'Try to push onto a readonly parameter and read the error.'
deliveryTips:
  - 'localeCompare compares two strings to sort them alphabetically.'
  - 'With noUncheckedIndexedAccess, reading rows[0] may give undefined.'
---

## Context

Four teams played three matches each and the standings must be published. The points per outcome do not change, and the registration order must be kept.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   type Outcome = "won" | "drawn" | "lost";
   type Row = [team: string, points: number];

   // points per outcome, outcomes of each team and sorted table
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Check that the array of rows is still in registration order.

## Evaluation criteria

- [ ] The points come from the `as const` object, not written in the function.
- [ ] Rows are tuples and are destructured when walked.
- [ ] Sorting does not modify the original array.
- [ ] The output matches the example exactly.
