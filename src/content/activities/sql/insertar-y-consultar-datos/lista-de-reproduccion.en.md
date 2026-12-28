---
course: 'sql'
lesson: 'insertar-y-consultar-datos'
slug: 'lista-de-reproduccion'
title: 'Playlist'
description: 'Queries over a song collection: the longest ones, artists without repeats, ordering by album and pagination.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 35
objectives:
  - 'Sort and limit results.'
  - 'Remove duplicates with DISTINCT.'
  - 'Decide where NULLs go and paginate.'
requirements:
  - 'The three longest songs: the title under the heading `song`, and `seconds`, from longest to shortest.'
  - 'The artists without repeats, in alphabetical order.'
  - '`title` and `album` of all songs, sorted by album with `NULL`s last and, within each album, by title.'
  - 'The second page of a list with 2 songs per page, sorted by title: show `title` and `artist`.'
exampleOutput: |
  $ sqlite3 < music.sql
    song    seconds
  --------  -------
  Route 12      251
  Lanterns      232
  Sunrise       214
    artist
  -----------
  Nina Vega
  Orchid
  The Beacons
   title    album
  --------  ------
  Low tide  Coast
  Sunrise   Coast
  Paper     Inside
  Sunday    Yard
  Lanterns  NULL
  Route 12  NULL
   title     artist
  --------  ---------
  Paper     Orchid
  Route 12  Nina Vega
extensionChallenges:
  - 'Show the different combinations of artist and album.'
deliveryTips:
  - 'For the second page you have to skip the rows of the first one.'
  - '`NULLS LAST` goes next to the sorting column.'
---

## Context

You put together a song collection and want to show it in different ways in a music app.

## Instructions

1. Write `music.sql` starting from this data and add the four queries in order:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE songs (
       id      INTEGER PRIMARY KEY,
       title   TEXT    NOT NULL,
       artist  TEXT    NOT NULL,
       seconds INTEGER NOT NULL,
       album   TEXT
   );
   INSERT INTO songs (title, artist, seconds, album) VALUES
       ('Sunrise', 'The Beacons', 214, 'Coast'),
       ('Low tide', 'The Beacons', 187, 'Coast'),
       ('Route 12', 'Nina Vega', 251, NULL),
       ('Paper', 'Orchid', 163, 'Inside'),
       ('Sunday', 'Nina Vega', 198, 'Yard'),
       ('Lanterns', 'Orchid', 232, NULL);

   -- 1. the three longest

   -- 2. artists

   -- 3. by album

   -- 4. second page
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < music.sql
   ```

## Evaluation criteria

- [ ] The four outputs match the example.
- [ ] No query depends on the loading order.
- [ ] Pagination uses LIMIT and OFFSET.
