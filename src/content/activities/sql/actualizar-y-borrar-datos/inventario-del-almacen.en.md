---
course: 'sql'
lesson: 'actualizar-y-borrar-datos'
slug: 'inventario-del-almacen'
title: 'Store inventory'
description: 'Script that records a sale, a price rise, a restock and a discontinued product in a store inventory.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 35
objectives:
  - 'Change only the right rows with UPDATE.'
  - 'Remove rows with DELETE.'
  - 'See the changes with RETURNING.'
requirements:
  - 'Record the sale of 5 units of Tea (`id` 1) and return `name` and `stock` with `RETURNING`.'
  - 'Add 300 to the price of every product that costs more than 4000.'
  - 'Leave Sugar (`id` 3) with `stock` 12 and `price` 1200 in a single statement.'
  - 'Delete Cookies (`id` 4) and return its `id` and `name`.'
  - 'Show `id`, `name`, `price` and `stock` of what remains, sorted by `id`.'
exampleOutput: |
  $ sqlite3 < store.sql
  name  stock
  ----  -----
  Tea      15
  id   name
  --  -------
   4  Cookies
  id   name   price  stock
  --  ------  -----  -----
   1  Tea      3200     15
   2  Coffee   5700      8
   3  Sugar    1200     12
   5  Oil      4400      6
extensionChallenges:
  - 'Before each change add a SELECT with the same WHERE and compare.'
deliveryTips:
  - 'An UPDATE without WHERE changes the whole table: check every condition.'
  - 'The price rise uses the current price of each row.'
---

## Context

A store keeps its inventory in a table and at the end of the day it must reflect what happened.

## Instructions

1. Write `store.sql` starting from this data:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE products (
       id    INTEGER PRIMARY KEY,
       name  TEXT    NOT NULL,
       price INTEGER NOT NULL CHECK (price > 0),
       stock INTEGER NOT NULL CHECK (stock >= 0)
   );
   INSERT INTO products (name, price, stock) VALUES
       ('Tea', 3200, 20),
       ('Coffee', 5400, 8),
       ('Sugar', 1100, 0),
       ('Cookies', 900, 35),
       ('Oil', 4100, 6);

   -- sale

   -- price rise

   -- restock

   -- removal

   -- final inventory
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < store.sql
   ```

## Evaluation criteria

- [ ] The output matches the example.
- [ ] Every UPDATE and DELETE has a WHERE.
- [ ] The two restock columns change in one statement.
