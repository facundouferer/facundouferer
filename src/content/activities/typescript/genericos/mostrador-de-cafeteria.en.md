---
course: 'typescript'
lesson: 'genericos'
slug: 'mostrador-de-cafeteria'
title: 'Coffee shop counter'
description: 'A program with a generic order queue, a generic result and a function that counts elements with a Map.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Write a generic class with a constraint.'
  - 'Use a generic discriminated union to report success or failure.'
  - 'Write a generic function that takes a callback.'
requirements:
  - 'The Result<T> type is a success with a value or a failure with an error.'
  - 'The Queue<T> class requires T to have a numeric id and offers add, serve and the pending getter.'
  - 'serve delivers in arrival order and returns the error no orders left when it is empty.'
  - 'countBy<T> takes a list and a function that gives the key, and returns a Map<string, number>.'
  - 'The orders are 1 coffee, 2 tea and 3 coffee; show how many are pending and serve four times.'
  - 'At the end show how many orders there were of each drink.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Pending: 3
  Served #1: coffee
  Served #2: tea
  Served #3: coffee
  Notice: no orders left
  coffee: 2
  tea: 1
extensionChallenges:
  - 'Use the same Queue with another element type, such as complaints with id and text.'
  - 'Add a peek method that returns the next order without removing it.'
deliveryTips:
  - 'shift removes and returns the first element, or undefined if there is none.'
  - 'A Map is walked with for...of and gives key and value tuples.'
---

## Context

A coffee shop serves orders as they arrive and at closing time wants to know how much it sold of each drink. Neither the queue nor the count depends on the elements being drinks, so they should be generic.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   type Result<T> = { ok: true; value: T } | { ok: false; error: string };

   interface WithId {
     id: number;
   }

   class Queue<T extends WithId> {
     // elements, add, serve and pending
   }

   // countBy, orders and serving
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Try to create a `Queue<string>` and read the error.

## Evaluation criteria

- [ ] `Queue` and `countBy` do not mention drinks.
- [ ] The empty queue case is reported with `Result`, without throwing exceptions.
- [ ] Neither `any` nor `as` is used.
- [ ] The output matches the example exactly.
