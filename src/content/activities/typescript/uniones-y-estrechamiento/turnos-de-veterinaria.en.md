---
course: 'typescript'
lesson: 'uniones-y-estrechamiento'
slug: 'turnos-de-veterinaria'
title: 'Vet clinic appointments'
description: 'A program that models the appointments of a vet clinic with a discriminated union and narrows record ids that may be numbers or strings.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Model states with a discriminated union.'
  - 'Narrow a string or number value with typeof.'
  - 'Access the properties of each state only after narrowing.'
requirements:
  - 'Each appointment has status (waiting, seen or cancelled), pet and record (string or number); seen adds cost and cancelled adds reason.'
  - 'The appointments are Luna (seen, record 7, 9000), Rocco (waiting, record "ab12"), Mishi (cancelled, record 153, did not show up) and Toby (seen, record "cd7", 12500), in that order.'
  - 'A string record is shown in uppercase and a numeric one padded with zeros on the left up to four digits.'
  - 'A function with a switch on status returns the detail of each appointment as in the example.'
  - 'At the end the sum of the costs of the seen appointments is shown.'
  - 'Neither any nor as is used, and npx tsc --noEmit reports no errors.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  [0007] Luna - seen, $9000
  [AB12] Rocco - waiting
  [0153] Mishi - cancelled: did not show up
  [CD7] Toby - seen, $12500
  Collected: $21500
extensionChallenges:
  - 'Add a referred status, with the name of another professional, and see what the compiler requires.'
  - 'Write a function that takes an unknown and returns true only if it is a valid record id.'
deliveryTips:
  - 'padStart fills a string up to the given length.'
  - 'Inside each case, the compiler knows which properties exist.'
---

## Context

A vet clinic records appointments in different states, and each state carries different data: a seen appointment has a cost, a cancelled one has a reason. A discriminated union prevents mixing them.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   type Appointment =
     | { status: "waiting"; pet: string; record: string | number }
     // the other two states are missing

   function codeOf(record: string | number): string {
     // narrow with typeof
   }

   // detail, list of appointments and amount collected
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Try reading `cost` without checking the status and read the error before fixing it.

## Evaluation criteria

- [ ] The three states form a union discriminated by `status`.
- [ ] The record is formatted by narrowing with `typeof`.
- [ ] Only seen appointments are added to the amount collected.
- [ ] The output matches the example exactly.
