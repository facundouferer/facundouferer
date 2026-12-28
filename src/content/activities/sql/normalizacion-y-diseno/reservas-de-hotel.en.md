---
course: 'sql'
lesson: 'normalizacion-y-diseno'
slug: 'reservas-de-hotel'
title: 'Hotel bookings'
description: 'Normalizing a bookings sheet into three tables and migrating it with INSERT ... SELECT.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Spot repeated data.'
  - 'Split it into tables in third normal form.'
  - 'Migrate with INSERT ... SELECT.'
requirements:
  - 'Turn foreign keys on.'
  - 'Create `guests` (`id`, mandatory and unique `name`, mandatory `phone`), `rooms` (`number` as primary key, mandatory `type`) and `bookings` (`id`, `guest_id` and `room` as mandatory foreign keys, mandatory `nights` greater than 0).'
  - 'Fill the three tables from `sheet` with `INSERT ... SELECT`; insert guests in alphabetical order without repeats, and use the booking number as `id`.'
  - 'Show the guests by `id` and the rooms by `number`.'
  - 'Change the phone of Irene to 999 with a single UPDATE.'
  - 'Show, by booking number: `booking`, `name`, `phone`, `type` and `nights`.'
exampleOutput: |
  $ sqlite3 < hotel.sql
  id  name   phone
  --  -----  -----
   1  Hugo   222
   2  Irene  111
   3  Sara   333
  number   type
  ------  ------
     101  single
     205  double
  booking  name   phone   type   nights
  -------  -----  -----  ------  ------
        1  Irene  999    single       2
        2  Hugo   222    double       3
        3  Irene  999    double       1
        4  Sara   333    single       4
extensionChallenges:
  - 'Add a room with no bookings, something the sheet could not hold.'
deliveryTips:
  - 'The room type depends on the room, not on the booking.'
  - 'To get each guest `id`, join the sheet with the new table by name.'
---

## Context

A hotel writes bookings in a sheet that repeats the guest phone and the room type on every row.

## Instructions

1. Write `hotel.sql` starting from the sheet:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   PRAGMA foreign_keys = ON;

   CREATE TABLE sheet (
       booking INTEGER NOT NULL,
       guest   TEXT    NOT NULL,
       phone   TEXT    NOT NULL,
       room    INTEGER NOT NULL,
       type    TEXT    NOT NULL,
       nights  INTEGER NOT NULL
   );
   INSERT INTO sheet VALUES
       (1, 'Irene', '111', 101, 'single', 2),
       (2, 'Hugo', '222', 205, 'double', 3),
       (3, 'Irene', '111', 205, 'double', 1),
       (4, 'Sara', '333', 101, 'single', 4);

   -- create the three tables

   -- migrate the data

   -- query, update and rebuild
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < hotel.sql
   ```

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The new phone shows in both of Irene's bookings after one change.
- [ ] No data is typed again by hand.
