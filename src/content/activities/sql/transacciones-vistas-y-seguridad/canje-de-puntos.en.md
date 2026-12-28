---
course: 'sql'
lesson: 'transacciones-vistas-y-seguridad'
slug: 'canje-de-puntos'
title: 'Points redemption'
description: 'Redemptions and transfers of a points programme with transactions, a savepoint and a view.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 55
objectives:
  - 'Group changes into transactions.'
  - 'Undo with ROLLBACK and ROLLBACK TO.'
  - 'Check the state with a view.'
requirements:
  - 'Create the view `summary` with `holder`, `points` and `redemptions` (number of redemptions of each account, 0 included).'
  - 'First redemption, confirmed: Gina (account 1) redeems a mug for 200 points; record it and subtract the points.'
  - 'Second redemption, cancelled: Ralph (account 2) asks for a backpack for 250 points; make both changes and undo them.'
  - 'Transfer: in one transaction move 100 points from Gina to Ralph, set a savepoint, add 1000 points to Ralph, roll back to the savepoint and confirm.'
  - 'Show the view sorted by holder after each of the three steps.'
exampleOutput: |
  $ sqlite3 < points.sql
  holder  points  redemptions
  ------  ------  -----------
  Gina       300            1
  Ralph      300            0
  holder  points  redemptions
  ------  ------  -----------
  Gina       300            1
  Ralph      300            0
  holder  points  redemptions
  ------  ------  -----------
  Gina       200            1
  Ralph      400            0
extensionChallenges:
  - 'Replace the concatenation of a name with a parameterized query in pseudocode and explain the difference.'
deliveryTips:
  - 'Both statements of a redemption go in the same transaction.'
  - '`ROLLBACK TO` does not end the transaction: you still have to commit.'
---

## Context

A loyalty programme subtracts points when prizes are redeemed: a failure halfway must not leave the data uneven.

## Instructions

1. Write `points.sql` starting from these tables:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   PRAGMA foreign_keys = ON;

   CREATE TABLE accounts (
       id     INTEGER PRIMARY KEY,
       holder TEXT    NOT NULL,
       points INTEGER NOT NULL CHECK (points >= 0)
   );
   CREATE TABLE redemptions (
       id         INTEGER PRIMARY KEY,
       account_id INTEGER NOT NULL REFERENCES accounts(id),
       prize      TEXT    NOT NULL,
       cost       INTEGER NOT NULL CHECK (cost > 0)
   );
   INSERT INTO accounts (id, holder, points) VALUES (1, 'Gina', 500), (2, 'Ralph', 300);

   -- create the view

   -- confirmed redemption

   -- cancelled redemption

   -- transfer
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < points.sql
   ```

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The cancelled redemption leaves no trace.
- [ ] The undone bonus does not show in the final total.
