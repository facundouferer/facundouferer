---
course: 'typescript'
lesson: 'objetos-interfaces-y-alias'
slug: 'inventario-de-vivero'
title: 'Plant nursery inventory'
description: 'A program that describes the plants of a nursery with an interface, shows their cards, flags what to restock and computes the inventory value.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Describe an object with an interface that has optional and readonly properties.'
  - 'Walk an array of typed objects.'
  - 'Handle a missing property with the ?? operator.'
requirements:
  - 'The Plant interface has a readonly code, name, price, stock and optional care.'
  - 'The plants are P1 Lavender (3500, stock 8, full sun), P2 Fern (4800, stock 3, no care) and P3 Cactus (1900, stock 0, little water).'
  - 'Each card is shown as in the example, with no notes when there is no care.'
  - 'After the cards, each plant with stock 0 is announced with Restock: and its name.'
  - 'The inventory value is the sum of price times stock.'
  - 'npx tsc --noEmit reports no errors.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  P1 Lavender: $3500 x 8 (full sun)
  P2 Fern: $4800 x 3 (no notes)
  P3 Cactus: $1900 x 0 (little water)
  Restock: Cactus
  Inventory value: $42400
extensionChallenges:
  - 'Create a PottedPlant interface that extends Plant and adds the pot diameter.'
  - 'Try to reassign the code of a plant and read the tsc error.'
deliveryTips:
  - 'In a template, $${plant.price} shows a $ sign followed by the value.'
  - 'An optional property may be undefined when you read it.'
---

## Context

A nursery wants to list its plants and know how much money it holds in goods. Not all of them have care notes, and the code of each one must not change.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   interface Plant {
     // properties
   }

   const nursery: Plant[] = [
     // three plants
   ];

   // cards, restock notices and total value
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Add a plant without `price` and check that `tsc` rejects it; then remove it.

## Evaluation criteria

- [ ] The interface marks `code` as `readonly` and `care` as optional.
- [ ] The text `no notes` comes from the `??` operator.
- [ ] The total value is computed by walking the array.
- [ ] The output matches the example exactly.
