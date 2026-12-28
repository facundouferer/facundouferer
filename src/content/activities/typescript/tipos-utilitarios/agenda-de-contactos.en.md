---
course: 'typescript'
lesson: 'tipos-utilitarios'
slug: 'agenda-de-contactos'
title: 'Contact book'
description: 'A program that derives from a single interface the types to create, edit and summarize contacts with Omit, Partial, Pick and Record.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Derive new types from a single interface.'
  - 'Update an object without modifying the original.'
  - 'Require every key of a union with Record and satisfies.'
requirements:
  - 'The Contact interface has id, name, phone and group (family or work).'
  - 'The types to create, edit and summarize are derived with Omit, Partial and Pick, without repeating properties.'
  - 'The titles of each group are validated with satisfies Record over Contact["group"].'
  - 'The contacts are Ana (555-0101, family), Beto (555-0202, work) and Carla (555-0303, work), with id 1, 2 and 3.'
  - 'The phone of Beto changes to 555-0999 by creating a new object.'
  - 'For each contact show a summary with only name and phone, and then the count per group.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  { name: 'Ana', phone: '555-0101' }
  { name: 'Beto', phone: '555-0999' }
  { name: 'Carla', phone: '555-0303' }
  Family: 1
  Work: 2
extensionChallenges:
  - 'Add the study group and see which objects become incomplete.'
  - 'Write a function with keyof that returns one property of each contact.'
deliveryTips:
  - 'Pick changes the type, not the object: build a new object for the summary.'
  - 'Spreading with ... copies properties and later ones overwrite earlier ones.'
---

## Context

A contact book uses the same data in several shapes: when creating a contact there is no `id` yet, when editing only some fields arrive and the listing shows two. Copying interfaces by hand lets them drift apart.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   interface Contact {
     id: number;
     name: string;
     phone: string;
     group: "family" | "work";
   }

   // derived types, create, edit, summarize and listing
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Add `id` when creating a contact and check what `tsc` says.

## Evaluation criteria

- [ ] There is a single interface and the other types are derived from it.
- [ ] Editing does not modify the original object.
- [ ] The summary has neither `id` nor `group`.
- [ ] The output matches the example exactly.
