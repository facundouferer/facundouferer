---
course: 'sql'
lesson: 'subconsultas-y-cte'
slug: 'boletin-de-notas'
title: 'School report card'
description: 'School report with subqueries, NOT EXISTS, CTEs and a recursive series of grades.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Compare against an average with a subquery.'
  - 'Find absences with NOT EXISTS.'
  - 'Organize steps with CTEs, including a recursive one.'
requirements:
  - 'Grades above the overall average: `student_id`, `subject` and `grade`, from highest to lowest and then by `student_id`.'
  - '`name` of those with no grade at all, using `NOT EXISTS`.'
  - 'With a CTE, `name` and `average` of every student with grades, from highest to lowest average and then by name.'
  - 'With a recursive CTE that generates the numbers 5 to 10, `grade` and the `total` of times it was given, including unused ones, sorted by grade.'
exampleOutput: |
  $ sqlite3 < report.sql
  student_id  subject  grade
  ----------  -------  -----
           3  history     10
           1  history      9
           1  physics      8
   name
  ------
  Daphne
    name    average
  --------  -------
  Alma          8.5
  Cyrus         8.5
  Benjamin      5.5
  grade  total
  -----  -----
      5      1
      6      1
      7      1
      8      1
      9      1
     10      1
extensionChallenges:
  - 'Show who has an average above the average of the averages.'
deliveryTips:
  - 'For unused grades to appear, the series goes on the left of the LEFT JOIN.'
  - 'Count a column of `grades`, not the rows.'
---

## Context

A school office wants a report card with facts that a simple query cannot give.

## Instructions

1. Write `report.sql` starting from this data and add the four queries:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE students (
       id   INTEGER PRIMARY KEY,
       name TEXT NOT NULL
   );
   CREATE TABLE grades (
       student_id INTEGER NOT NULL REFERENCES students(id),
       subject    TEXT    NOT NULL,
       grade      INTEGER NOT NULL,
       PRIMARY KEY (student_id, subject)
   );
   INSERT INTO students (id, name) VALUES
       (1, 'Alma'), (2, 'Benjamin'), (3, 'Cyrus'), (4, 'Daphne');
   INSERT INTO grades (student_id, subject, grade) VALUES
       (1, 'history', 9), (1, 'physics', 8),
       (2, 'history', 6), (2, 'physics', 5),
       (3, 'history', 10), (3, 'physics', 7);

   -- 1. above average

   -- 2. no grades

   -- 3. averages

   -- 4. distribution
   ```

2. Run it with this command: with no file name, the database lives in memory and every run starts from scratch. Compare with the example output.

   ```bash
   sqlite3 < report.sql
   ```

## Evaluation criteria

- [ ] The four outputs match the example.
- [ ] The overall average is computed, not typed.
- [ ] The recursion has a stop condition.
