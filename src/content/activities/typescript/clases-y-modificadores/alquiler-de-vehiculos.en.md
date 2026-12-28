---
course: 'typescript'
lesson: 'clases-y-modificadores'
slug: 'alquiler-de-vehiculos'
title: 'Bike and scooter rental'
description: 'A program with an interface, an abstract class and two subclasses that records rentals and what each vehicle has earned.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Satisfy an interface with implements.'
  - 'Share code in an abstract class and fill in what is missing in the subclasses.'
  - 'Protect data with private and readonly, and count with static.'
requirements:
  - 'The Rentable interface asks for rent(hours), which returns the cost, and describe().'
  - 'The abstract class Vehicle has a readonly code, the amount earned as a private field, a static rental counter and the abstract method pricePerHour.'
  - 'Bicycle costs 800 per hour and Scooter 1200; Scooter redefines describe with override and adds (electric).'
  - 'Rent the bicycle B-01 for 3 hours, the scooter S-07 for 2 and the bicycle B-01 for 1.'
  - 'Then describe each vehicle by walking an array of Rentable and show the total number of rentals.'
  - 'Parameter properties are not used and npx tsc --noEmit reports no errors.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Rental B-01: $2400
  Rental S-07: $2400
  Rental B-01: $800
  B-01: $3200 earned
  S-07: $2400 earned (electric)
  Rentals today: 3
extensionChallenges:
  - 'Add a third vehicle without modifying the final loop.'
  - 'Reject rentals of 0 hours or less without adding to the counter.'
deliveryTips:
  - 'super.describe() calls the version of the base class.'
  - 'A static field is used through the class name.'
---

## Context

A stand rents bicycles and scooters. Both are rented by the hour and keep track of what they earned, which must not be modifiable from outside.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   interface Rentable {
     rent(hours: number): number;
     describe(): string;
   }

   abstract class Vehicle implements Rentable {
     // fields, constructor and methods
   }

   // subclasses, rentals and summary
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Try to create a `Vehicle` with `new` and read the error.

## Evaluation criteria

- [ ] The logic of `rent` is written only once, in the base class.
- [ ] The amount earned is not accessible from outside `Vehicle`.
- [ ] The final loop uses the `Rentable` type.
- [ ] The output matches the example exactly.
