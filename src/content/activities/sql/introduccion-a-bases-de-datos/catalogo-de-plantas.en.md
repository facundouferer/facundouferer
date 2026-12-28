---
course: 'sql'
lesson: 'introduccion-a-bases-de-datos'
slug: 'catalogo-de-plantas'
title: 'House plant catalogue'
description: 'SQL script that creates a plants table, loads four records and queries them by choosing columns.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 25
objectives:
  - 'Create a table with CREATE TABLE.'
  - 'Load rows with INSERT, using single quotes for text.'
  - 'Choose which columns to show, and in which order, with SELECT.'
requirements:
  - 'Create the table `plants` with the columns `id` (INTEGER), `name` (TEXT), `place` (TEXT) and `water_days` (INTEGER), in that order.'
  - 'Add these rows, one statement per plant: 1, Pothos, living room, 7; 2, Aloe, balcony, 15; 3, Fern, bathroom, 3; 4, Basil, kitchen, 2.'
  - 'First query: every column of every plant.'
  - 'Second query: only `name` and `water_days`.'
  - 'Third query: `place` and then `name`.'
exampleOutput: |
  $ sqlite3 < plants.sql
  id   name      place     water_days
  --  ------  -----------  ----------
   1  Pothos  living room           7
   2  Aloe    balcony              15
   3  Fern    bathroom              3
   4  Basil   kitchen               2
   name   water_days
  ------  ----------
  Pothos           7
  Aloe            15
  Fern             3
  Basil            2
     place      name
  -----------  ------
  living room  Pothos
  balcony      Aloe
  bathroom     Fern
  kitchen      Basil
extensionChallenges:
  - 'Add a fifth plant and check in which queries it shows up.'
deliveryTips:
  - 'If you see `...>` while trying it in the tool, a semicolon is missing.'
  - 'The three lines starting with a dot are tool commands and take no semicolon.'
---

## Context

You have several plants and each one is watered at a different pace. You will keep them in a database so you can look them up without rereading loose notes.

## Instructions

1. Write `plants.sql` from this skeleton:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   -- create the plants table

   -- load the four plants

   -- show the three queries
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < plants.sql
   ```

## Evaluation criteria

- [ ] The output matches the example.
- [ ] Text is in single quotes and numbers have no quotes.
- [ ] Every statement ends with a semicolon.
