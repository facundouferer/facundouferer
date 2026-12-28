---
course: 'sql'
lesson: 'funciones-y-expresiones'
slug: 'etiquetas-de-envio'
title: 'Shipping labels'
description: 'Report that builds codes, classifies packages by weight and works out delivery dates.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Build texts with functions and concatenation.'
  - 'Classify with CASE and replace NULL with COALESCE.'
  - 'Calculate with dates.'
requirements:
  - 'First query, by `id`: `code` (`PKG-` followed by the `id`), `customer` without surrounding spaces and `destination` (the first three letters of the city in capitals).'
  - 'Second query, by `id`: `id`, `kilos` (grams divided by 1000 with decimals), `size` (`small` under 1000 grams, `medium` under 3000, `large` otherwise) and `discount` (0 if there is none).'
  - 'Third query, by `id`: `id`, `delivery` (5 days after sending), `month` (two digits of the sending month) and `days_to_close` (whole days from sending to 2025-05-01).'
exampleOutput: |
  $ sqlite3 < shipments.sql
  code    customer   destination
  -----  ----------  -----------
  PKG-1  Ann Reed    BRI
  PKG-2  Ben Stone   LEE
  PKG-3  Carol Hart  YOR
  PKG-4  David Moon  BRI
  id  kilos   size   discount
  --  -----  ------  --------
   1   0.75  small          0
   2    2.4  medium        10
   3    5.2  large          0
   4    1.5  medium        25
  id   delivery   month  days_to_close
  --  ----------  -----  -------------
   1  2025-03-15  03                52
   2  2025-04-02  03                34
   3  2025-04-07  04                29
   4  2025-04-20  04                16
extensionChallenges:
  - 'Add a column that says `discounted` or `full price`.'
deliveryTips:
  - 'To get decimals, one operand of the division must be decimal.'
  - '`julianday` returns a number with decimals; `CAST` makes it whole.'
---

## Context

A shop ships packages and needs to produce the labels and a summary without changing the original data.

## Instructions

1. Write `shipments.sql` starting from this data and add the three queries:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE shipments (
       id       INTEGER PRIMARY KEY,
       customer TEXT    NOT NULL,
       city     TEXT    NOT NULL,
       grams    INTEGER NOT NULL,
       discount INTEGER,
       sent     TEXT    NOT NULL
   );
   INSERT INTO shipments (customer, city, grams, discount, sent) VALUES
       ('  Ann Reed ', 'bristol', 750, NULL, '2025-03-10'),
       ('Ben Stone', 'leeds', 2400, 10, '2025-03-28'),
       ('Carol Hart', 'york', 5200, NULL, '2025-04-02'),
       ('David Moon', 'bristol', 1500, 25, '2025-04-15');

   -- 1. labels

   -- 2. size and discount

   -- 3. dates
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < shipments.sql
   ```

## Evaluation criteria

- [ ] The three outputs match the example.
- [ ] No UPDATE is used: everything is computed in the SELECT.
- [ ] Columns are named as requested.
