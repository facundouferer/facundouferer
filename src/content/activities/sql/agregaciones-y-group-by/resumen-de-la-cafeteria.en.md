---
course: 'sql'
lesson: 'agregaciones-y-group-by'
slug: 'resumen-de-la-cafeteria'
title: 'Coffee shop summary'
description: 'Daily totals, sales per waiter and most ordered categories of a coffee shop.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Summarize with COUNT, SUM, MAX and AVG.'
  - 'Group with GROUP BY.'
  - 'Filter groups with HAVING.'
requirements:
  - 'Daily totals: `orders`, `with_tip` (orders that have a tip), `billed` (sum of quantity times price) and `top_tip`.'
  - 'Per waiter: `waiter`, `orders`, `billed` and `tips` (0 if none), from highest to lowest billing and, on a tie, by name.'
  - 'Per category: `category`, `units` and `average_price` (average of the price column rounded to 1 decimal), only categories with 4 units or more, from most to fewest units and, on a tie, by category.'
exampleOutput: |
  $ sqlite3 < cafe.sql
  orders  with_tip  billed  top_tip
  ------  --------  ------  -------
       7         4   42100     1000
  waiter  orders  billed  tips
  ------  ------  ------  ----
  Julia        3   17300  1000
  Rita         2   15500  1000
  Paul         2    9300   500
  category  units  average_price
  --------  -----  -------------
  coffee        7         1800.0
  juice         4         2500.0
extensionChallenges:
  - 'Show how many orders there are for each waiter and category pair.'
deliveryTips:
  - '`COUNT(column)` does not count NULLs.'
  - 'The condition on the sum of units goes after grouping.'
---

## Context

At closing time the coffee shop wants to know how much was sold, who served the most and what was ordered most.

## Instructions

1. Write `cafe.sql` starting from this data and add the three queries:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE orders (
       id       INTEGER PRIMARY KEY,
       waiter   TEXT    NOT NULL,
       category TEXT    NOT NULL,
       quantity INTEGER NOT NULL,
       price    INTEGER NOT NULL,
       tip      INTEGER
   );
   INSERT INTO orders (waiter, category, quantity, price, tip) VALUES
       ('Julia', 'coffee', 2, 1800, 300),
       ('Julia', 'food', 1, 6500, NULL),
       ('Paul', 'coffee', 1, 1800, NULL),
       ('Paul', 'juice', 3, 2500, 500),
       ('Julia', 'coffee', 4, 1800, 700),
       ('Rita', 'food', 2, 6500, 1000),
       ('Rita', 'juice', 1, 2500, NULL);

   -- 1. totals

   -- 2. per waiter

   -- 3. per category
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < cafe.sql
   ```

## Evaluation criteria

- [ ] The three outputs match the example.
- [ ] Every SELECT column is in GROUP BY or inside an aggregate.
- [ ] Groups are filtered with HAVING.
