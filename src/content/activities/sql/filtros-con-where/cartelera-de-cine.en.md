---
course: 'sql'
lesson: 'filtros-con-where'
slug: 'cartelera-de-cine'
title: 'Cinema listings'
description: 'Filters over a cinema programme: running time, genre, title patterns and films with no room yet.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 35
objectives:
  - 'Filter with comparisons, IN, BETWEEN and LIKE.'
  - 'Combine conditions with AND and OR.'
  - 'Handle NULLs correctly.'
requirements:
  - 'Films shorter than 100 minutes: `title` and `minutes`, from shortest to longest.'
  - 'Dramas and comedies that already have a room: `title` and `genre`, by title.'
  - 'Films from 100 to 135 minutes, ends included: `title` and `minutes`, by title.'
  - 'Titles that start with `c` (ignoring case) or end with `s`, by title.'
  - 'Films that are not in room 1, including those with no room: `title` and `room`, by title.'
exampleOutput: |
  $ sqlite3 < listings.sql
    title     minutes
  ----------  -------
  Comets           87
  Paper city       95
      title       genre
  --------------  ------
  Paper city      comedy
  The lighthouse  drama
      title       minutes
  --------------  -------
  The last bend       132
  The lighthouse      118
  Winter letters      104
      title
  --------------
  Comets
  The atlas
  Winter letters
      title       room
  --------------  ----
  Comets             2
  Paper city         3
  The atlas       NULL
  Winter letters  NULL
extensionChallenges:
  - 'Show the films whose second title letter is `h`.'
deliveryTips:
  - 'For films with no room, `room <> 1` is not enough.'
  - 'Use `.nullvalue NULL` to spot the empty rooms.'
---

## Context

The local cinema publishes its programme and the box office staff need to answer quickly which films meet each condition.

## Instructions

1. Write `listings.sql` starting from this data and add the five queries in order:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE films (
       id      INTEGER PRIMARY KEY,
       title   TEXT    NOT NULL,
       genre   TEXT    NOT NULL,
       minutes INTEGER NOT NULL,
       room    INTEGER
   );
   INSERT INTO films (title, genre, minutes, room) VALUES
       ('The lighthouse', 'drama', 118, 1),
       ('Comets', 'animation', 87, 2),
       ('The last bend', 'action', 132, 1),
       ('Winter letters', 'drama', 104, NULL),
       ('Paper city', 'comedy', 95, 3),
       ('The atlas', 'adventure', 141, NULL);

   -- 1. short ones

   -- 2. dramas and comedies with a room

   -- 3. medium length

   -- 4. title patterns

   -- 5. outside room 1
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < listings.sql
   ```

## Evaluation criteria

- [ ] The five outputs match the example.
- [ ] NULLs are tested with IS NULL or IS NOT NULL.
- [ ] Every query has ORDER BY.
