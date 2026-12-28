---
course: 'sql'
lesson: 'crear-tablas-y-tipos'
slug: 'registro-de-socios'
title: 'Club member register'
description: 'Script that defines a STRICT table with constraints and default values, and loads the members of a club.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 30
objectives:
  - 'Choose constraints that protect the data.'
  - 'Rely on DEFAULT and automatic numbering.'
  - 'Declare a STRICT table.'
requirements:
  - 'Create `members` as a `STRICT` table with `id` (INTEGER PRIMARY KEY), `name` (mandatory TEXT), `email` (TEXT with no repeats), `fee` (mandatory INTEGER, 5000 by default and greater than 0) and `active` (mandatory INTEGER, 1 by default, between 0 and 1).'
  - 'Use `CHECK` for the conditions on `fee` and `active`.'
  - 'Do not give the `id` in any insert.'
  - 'Load in this order: Lucy Perry with email lucy@example.com; Mark Gill with fee 3500; Sophie Moon with email sophie@example.com and inactive (`active` 0); James Stone with just the name.'
  - 'Show every column of the table.'
exampleOutput: |
  $ sqlite3 < members.sql
  id     name            email         fee   active
  --  -----------  ------------------  ----  ------
   1  Lucy Perry   lucy@example.com    5000       1
   2  Mark Gill    NULL                3500       1
   3  Sophie Moon  sophie@example.com  5000       0
   4  James Stone  NULL                5000       1
extensionChallenges:
  - 'Try to load a member with fee 0 and read the error message; then remove that statement.'
deliveryTips:
  - 'In each INSERT name only the columns you know: the rest get their default or NULL.'
  - 'With `.nullvalue NULL` you will see which emails are missing.'
---

## Context

A neighbourhood club writes its members down on paper and ends up with blank fees and repeated emails. The table has to reject those mistakes.

## Instructions

1. Write `members.sql` from this skeleton:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   -- define the members table

   -- load the four members

   -- show them
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < members.sql
   ```

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The constraints live in the table definition, not in the inserts.
- [ ] Default values are not typed by hand in the INSERTs.
