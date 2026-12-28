---
course: 'sql'
lesson: 'indices-y-rendimiento'
slug: 'lecturas-de-sensores'
title: 'Sensor readings'
description: 'Comparing execution plans before and after creating composite and partial indexes.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Read a plan with EXPLAIN QUERY PLAN.'
  - 'Create a composite index and a partial one.'
  - 'Recognize a covering index.'
requirements:
  - 'Show `readings` (number of rows) and `sensors` (different sensors).'
  - 'Ask for the plan of fetching every column of sensor 7.'
  - 'Create `idx_sensor_day` on (`sensor`, `day`) and ask for that plan again.'
  - 'Ask for the plan of the query that shows `day` of sensor 7 sorted by `day`.'
  - 'Ask for the plan of fetching every column where `value = 49`.'
  - 'Create the partial index `idx_alerts` on `day` only for `value = 49`, and ask for the plan of `id` and `day` of those rows sorted by `day`.'
  - 'Show `alerts`: how many rows have `value = 49`.'
exampleOutput: |
  $ sqlite3 < sensors.sql
  readings  sensors
  --------  -------
      2000       20
  QUERY PLAN
  `--SCAN readings
  QUERY PLAN
  `--SEARCH readings USING INDEX idx_sensor_day (sensor=?)
  QUERY PLAN
  `--SEARCH readings USING COVERING INDEX idx_sensor_day (sensor=?)
  QUERY PLAN
  `--SCAN readings
  QUERY PLAN
  `--SCAN readings USING COVERING INDEX idx_alerts
  alerts
  ------
      40
extensionChallenges:
  - 'Ask for the plan filtering only by `day` and explain what it does.'
deliveryTips:
  - 'The exact plan text may vary a little between SQLite versions: compare `SCAN`, `SEARCH` and the index name.'
  - 'The plan does not run the query.'
---

## Context

A monitoring system piles up readings and wants to know which indexes help before the table grows further.

## Instructions

1. Write `sensors.sql` starting from this data:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE readings (
       id     INTEGER PRIMARY KEY,
       sensor INTEGER NOT NULL,
       day    INTEGER NOT NULL,
       value  INTEGER NOT NULL
   );
   INSERT INTO readings (id, sensor, day, value)
   WITH RECURSIVE n(i) AS (
       SELECT 1
       UNION ALL
       SELECT i + 1 FROM n WHERE i < 2000
   )
   SELECT i, i % 20 + 1, i % 30 + 1, i % 50 FROM n;

   -- counts

   -- plans without indexes and with idx_sensor_day

   -- alert plans

   -- number of alerts
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < sensors.sql
   ```

## Evaluation criteria

- [ ] The output matches the example (version details in the plans aside).
- [ ] The change from SCAN to SEARCH is visible.
- [ ] The partial index has its own WHERE.
