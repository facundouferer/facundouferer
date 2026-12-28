---
course: 'sql'
lesson: 'funciones-de-ventana'
slug: 'resultados-de-carreras'
title: 'Race results'
description: 'Places per category, improvement between dates, best time and running total with window functions.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Rank within each group.'
  - 'Compare with the previous row.'
  - 'Compute running totals with an explicit frame.'
requirements:
  - 'Race of 2025-04-01: `category`, `runner`, `seconds` and `place` within the category (fewer seconds is better), using `RANK`; sort by category and place.'
  - 'For all races: `runner`, `race_day`, `seconds` and `change` from their previous race, sorted by runner and date.'
  - 'The best time of each category: `category`, `runner` and `seconds`, with a CTE and `ROW_NUMBER` (break ties by runner).'
  - 'Race of 2025-03-01: `runner`, `seconds` and `running_total` of seconds in runner order, with a `ROWS` frame.'
exampleOutput: |
  $ sqlite3 < races.sql
  category  runner  seconds  place
  --------  ------  -------  -----
  junior    Lara       1475      1
  junior    Theo       1502      2
  senior    Vera       1555      1
  senior    Omar       1580      2
  runner   race_day   seconds  change
  ------  ----------  -------  ------
  Lara    2025-03-01     1510  NULL
  Lara    2025-04-01     1475     -35
  Omar    2025-03-01     1620  NULL
  Omar    2025-04-01     1580     -40
  Theo    2025-03-01     1490  NULL
  Theo    2025-04-01     1502      12
  Vera    2025-03-01     1580  NULL
  Vera    2025-04-01     1555     -25
  category  runner  seconds
  --------  ------  -------
  junior    Lara       1475
  senior    Vera       1555
  runner  seconds  running_total
  ------  -------  -------------
  Lara       1510           1510
  Omar       1620           3130
  Theo       1490           4620
  Vera       1580           6200
extensionChallenges:
  - 'Add the two-race moving average for each runner.'
deliveryTips:
  - '`PARTITION BY` restarts the calculation in each group.'
  - 'The ORDER BY inside OVER does not sort the result: add your own at the end.'
---

## Context

An athletics team records the times of two races and wants a report that keeps every mark.

## Instructions

1. Write `races.sql` starting from this data and add the four queries:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE times (
       runner   TEXT    NOT NULL,
       category TEXT    NOT NULL,
       race_day TEXT    NOT NULL,
       seconds  INTEGER NOT NULL
   );
   INSERT INTO times (runner, category, race_day, seconds) VALUES
       ('Lara', 'junior', '2025-03-01', 1510),
       ('Lara', 'junior', '2025-04-01', 1475),
       ('Theo', 'junior', '2025-03-01', 1490),
       ('Theo', 'junior', '2025-04-01', 1502),
       ('Omar', 'senior', '2025-03-01', 1620),
       ('Omar', 'senior', '2025-04-01', 1580),
       ('Vera', 'senior', '2025-03-01', 1580),
       ('Vera', 'senior', '2025-04-01', 1555);

   -- 1. April places

   -- 2. change between dates

   -- 3. best per category

   -- 4. March running total
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < races.sql
   ```

## Evaluation criteria

- [ ] The four outputs match the example.
- [ ] Filtering by row number happens outside the CTE.
- [ ] Every query ends with ORDER BY.
