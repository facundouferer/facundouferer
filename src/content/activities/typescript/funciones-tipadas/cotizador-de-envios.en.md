---
course: 'typescript'
lesson: 'funciones-tipadas'
slug: 'cotizador-de-envios'
title: 'Shipping quotes'
description: 'A program that quotes shipments by zone with function types, rest, default and optional parameters, and an exhaustive switch with never.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Define a function type and return functions of that type.'
  - 'Combine rest, default and optional parameters.'
  - 'Require with never that the switch covers every zone.'
requirements:
  - 'The Zone type is local or national and the Rate type is a function from kilos to cost.'
  - 'rateFor returns 1500 plus 200 per kilo for local and 3000 plus 450 per kilo for national, and its default calls a function that takes never.'
  - 'totalWeight takes any number of weights and returns their sum.'
  - 'quote takes destination, zone, kilos, a surcharge that defaults to 0 and an optional note.'
  - 'Quote Corrientes (local, parcels 2 and 3), Salta (national, 4, surcharge 800), Ushuaia (national, 1, 1 and 6, no surcharge, note fragile) and Resistencia (local, no parcels).'
  - 'npx tsc --noEmit reports no errors.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Corrientes (local, 5 kg): $2500
  Salta (national, 4 kg): $5600
  Ushuaia (national, 8 kg): $6600 - fragile
  Resistencia (local, 0 kg): $1500
extensionChallenges:
  - 'Add the international zone to Zone without touching the switch and see where tsc reports the error.'
  - 'Write a function that takes several quotes as a rest parameter and returns the longest one.'
deliveryTips:
  - 'Optional parameters go after the required ones.'
  - 'reduce with an initial value of 0 also works with an empty list.'
---

## Context

A courier needs to quote shipments. The rate depends on the zone, there may be several parcels, some shipments have a surcharge and others a note.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   type Zone = "local" | "national";
   type Rate = (kilos: number) => number;

   function impossible(value: never): never {
     throw new Error(`Unhandled zone: ${value}`);
   }

   // rateFor, totalWeight, quote and the four quotes
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Call `quote` without the kilos and read the error before fixing it.

## Evaluation criteria

- [ ] `rateFor` returns functions of the `Rate` type.
- [ ] `totalWeight` uses a rest parameter.
- [ ] The `switch` is exhaustive thanks to `never`.
- [ ] The output matches the example exactly.
