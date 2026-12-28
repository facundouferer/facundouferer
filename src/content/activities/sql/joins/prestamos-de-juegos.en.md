---
course: 'sql'
lesson: 'joins'
slug: 'prestamos-de-juegos'
title: 'Board game loans'
description: 'Reports for a game club combining members, games and loans with INNER JOIN and LEFT JOIN.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Combine three tables.'
  - 'Find rows with no match.'
  - 'Choose between filtering in ON or in WHERE.'
requirements:
  - 'Loans not yet returned: member `name`, game `title` and `loaned`, from oldest to newest.'
  - 'Games never lent, by title.'
  - 'Number of loans per member, including those with none: `name` and `loans`, from most to fewest and then by name.'
  - 'Every game with the dates of its loans since 2025-05-01 (`NULL` if none), sorted by title and date.'
exampleOutput: |
  $ sqlite3 < games.sql
  name     title       loaned
  ----  -----------  ----------
  Ivan  Dixit        2025-05-03
  Noah  Carcassonne  2025-05-20
  title
  -----
  Azul
  name  loans
  ----  -----
  Noah      3
  Ivan      1
  Mara      0
     title       loaned
  -----------  ----------
  Azul         NULL
  Carcassonne  2025-05-20
  Catan        2025-05-02
  Dixit        2025-05-03
extensionChallenges:
  - 'Show the pairs of members who borrowed the same game.'
deliveryTips:
  - 'To count loans, count a column of the loans table, not the rows.'
  - 'In the last query, the date filter belongs in the join condition.'
---

## Context

A club lends board games and needs to know what is out, what nobody asks for and who uses the service most.

## Instructions

1. Write `games.sql` starting from this data and add the four queries:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE members (
       id   INTEGER PRIMARY KEY,
       name TEXT NOT NULL
   );
   CREATE TABLE games (
       id    INTEGER PRIMARY KEY,
       title TEXT NOT NULL
   );
   CREATE TABLE loans (
       id        INTEGER PRIMARY KEY,
       member_id INTEGER NOT NULL REFERENCES members(id),
       game_id   INTEGER NOT NULL REFERENCES games(id),
       loaned    TEXT    NOT NULL,
       returned  TEXT
   );
   INSERT INTO members (id, name) VALUES (1, 'Noah'), (2, 'Ivan'), (3, 'Mara');
   INSERT INTO games (id, title) VALUES
       (1, 'Catan'), (2, 'Carcassonne'), (3, 'Dixit'), (4, 'Azul');
   INSERT INTO loans (member_id, game_id, loaned, returned) VALUES
       (1, 1, '2025-05-02', '2025-05-09'),
       (2, 3, '2025-05-03', NULL),
       (1, 3, '2025-04-11', '2025-04-18'),
       (1, 2, '2025-05-20', NULL);

   -- 1. not returned

   -- 2. never lent

   -- 3. loans per member

   -- 4. loans since May
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < games.sql
   ```

## Evaluation criteria

- [ ] The four outputs match the example.
- [ ] Members and games without loans appear where requested.
- [ ] Ambiguous columns are qualified.
