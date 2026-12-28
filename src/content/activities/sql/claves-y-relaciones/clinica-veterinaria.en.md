---
course: 'sql'
lesson: 'claves-y-relaciones'
slug: 'clinica-veterinaria'
title: 'Veterinary clinic'
description: 'Model with foreign keys, a many-to-many relationship and cascading deletes for a veterinary clinic.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Model one-to-many and many-to-many relationships.'
  - 'Declare foreign keys and turn them on.'
  - 'Choose the ON DELETE action of each relationship.'
requirements:
  - 'Turn foreign key checks on.'
  - 'Create `owners` (`id`, mandatory `name`), `pets` (`id`, mandatory `name`, mandatory `owner_id` referencing the owner and deleted with them), `vaccines` (`id`, mandatory and unique `name`) and `shots` (`pet_id`, `vaccine_id`, `shot_date`, all mandatory, with a primary key made of the first two; deleted with the pet, and a used vaccine cannot be deleted).'
  - 'Load owners 1 Helen and 2 Frank; pets 1 Toby and 2 Misty (of Helen) and 3 Rocky (of Frank); vaccines 1 rabies and 2 combined.'
  - 'Load the shots: Toby rabies 2025-02-10 and combined 2025-03-05; Misty combined 2025-03-05; Rocky rabies 2025-04-18.'
  - 'Show the shots sorted by pet and vaccine.'
  - 'Delete Helen and show, sorted by their keys, the pets, the shots and the vaccines.'
exampleOutput: |
  $ sqlite3 < clinic.sql
  pet_id  vaccine_id  shot_date
  ------  ----------  ----------
       1           1  2025-02-10
       1           2  2025-03-05
       2           2  2025-03-05
       3           1  2025-04-18
  id  name   owner_id
  --  -----  --------
   3  Rocky         2
  pet_id  vaccine_id  shot_date
  ------  ----------  ----------
       3           1  2025-04-18
  id    name
  --  --------
   1  rabies
   2  combined
extensionChallenges:
  - 'Try to delete the rabies vaccine and read the error; then remove that statement.'
deliveryTips:
  - 'Without `PRAGMA foreign_keys = ON`, the cascade does not happen.'
  - 'Create first the tables that others reference.'
---

## Context

A clinic wants to record who is responsible for each pet and which vaccines it received, with no orphan data left behind.

## Instructions

1. Write `clinic.sql` from this skeleton:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   -- turn foreign keys on

   -- create the four tables

   -- load the data

   -- query, delete Helen and query again
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < clinic.sql
   ```

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The shots of Helen's pets disappear without deleting them by hand.
- [ ] The junction table has a composite key.
