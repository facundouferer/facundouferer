---
course: 'sql'
lesson: 'subconsultas-y-cte'
slug: 'autoevaluacion-subconsultas-y-cte'
title: 'Self-assessment: Subqueries and CTEs'
description: 'Eleven questions on scalar and list subqueries, the NOT IN trap, EXISTS, CTEs with WITH and recursion.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this query show?'
    # check: output "c"
    code: |-
      CREATE TABLE books (title TEXT, price INTEGER);
      INSERT INTO books (title, price) VALUES ('a', 10), ('b', 20), ('c', 60);
      SELECT title FROM books
      WHERE price > (SELECT AVG(price) FROM books);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`b` and `c`'
      - id: 'b'
        text: 'Only `c`'
      - id: 'c'
        text: 'All three titles'
      - id: 'd'
        text: 'None'
    correctOptionId: 'b'
    explanation: >-
      The average is 30. Only `c`, at 60, is above it; 20 is below.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this query return?'
    # check: prints ""
    code: |-
      CREATE TABLE authors (id INTEGER, name TEXT);
      CREATE TABLE books (author_id INTEGER);
      INSERT INTO authors (id, name) VALUES (1, 'Rulfo'), (2, 'Allende');
      INSERT INTO books (author_id) VALUES (1), (NULL);
      SELECT name FROM authors
      WHERE id NOT IN (SELECT author_id FROM books);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Allende`'
      - id: 'b'
        text: '`Rulfo`'
      - id: 'c'
        text: '`Allende` and `Rulfo`'
      - id: 'd'
        text: 'No rows'
    correctOptionId: 'd'
    explanation: >-
      The subquery includes a `NULL`, and `NOT IN` with an unknown is never
      true. Exclude the `NULL`s or use `NOT EXISTS`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Which names does this query return?'
    # check: output "Allende"
    code: |-
      CREATE TABLE authors (id INTEGER, name TEXT);
      CREATE TABLE books (author_id INTEGER);
      INSERT INTO authors (id, name) VALUES (1, 'Rulfo'), (2, 'Allende');
      INSERT INTO books (author_id) VALUES (1), (NULL);
      SELECT a.name FROM authors AS a
      WHERE NOT EXISTS (
          SELECT 1 FROM books AS b WHERE b.author_id = a.id
      );
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only `Allende`'
      - id: 'b'
        text: 'Only `Rulfo`'
      - id: 'c'
        text: '`Allende` and `Rulfo`'
      - id: 'd'
        text: 'None'
    correctOptionId: 'a'
    explanation: >-
      `NOT EXISTS` is true for whoever has no related row. The `NULL` in
      `books` does not affect it.
  - kind: 'true-false'
    id: 'q4'
    prompt: '`EXISTS` is true if the subquery returns at least one row.'
    correctAnswer: true
    explanation: >-
      Only the presence of rows matters, not their values, which is why people
      write `SELECT 1`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'When is a subquery correlated?'
    options:
      - id: 'a'
        text: 'When it returns a single row and a single column.'
      - id: 'b'
        text: 'When it is written inside a CTE.'
      - id: 'c'
        text: 'When it uses columns of the outer query.'
      - id: 'd'
        text: 'When it reads the same table twice.'
    correctOptionId: 'c'
    explanation: >-
      Since it depends on the outer row, it is conceptually evaluated once per
      row. Returning a single value is what makes it scalar.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this query show?'
    # check: output "30"
    code: |-
      CREATE TABLE books (author TEXT, price INTEGER);
      INSERT INTO books (author, price) VALUES ('x', 10), ('x', 20), ('y', 5);
      WITH totals AS (
          SELECT author, SUM(price) AS total
          FROM books
          GROUP BY author
      )
      SELECT MAX(total) FROM totals;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`20`'
      - id: 'b'
        text: '`30`'
      - id: 'c'
        text: '`35`'
      - id: 'd'
        text: '`5`'
    correctOptionId: 'b'
    explanation: >-
      The CTE computes a total per author (30 and 5) and the final query takes
      the largest.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'A CTE is stored in the database and can be used in later statements.'
    correctAnswer: false
    explanation: >-
      It only exists during the statement that defines it.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this query show?'
    # check: output "1\n3\n5"
    code: |-
      WITH RECURSIVE numbers(n) AS (
          SELECT 1
          UNION ALL
          SELECT n + 2 FROM numbers WHERE n < 5
      )
      SELECT n FROM numbers;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`1`, `3`, `5` and `7`'
      - id: 'b'
        text: '`1`, `2`, `3`, `4` and `5`'
      - id: 'c'
        text: '`3` and `5`'
      - id: 'd'
        text: '`1`, `3` and `5`'
    correctOptionId: 'd'
    explanation: >-
      It starts at 1 and adds 2 while `n < 5`. From 5 no further row is
      generated, so 7 does not appear.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'In a recursive CTE, what stops the recursion in the lesson examples?'
    options:
      - id: 'a'
        text: 'The `WHERE` of the recursive step.'
      - id: 'b'
        text: 'The base case.'
      - id: 'c'
        text: '`UNION ALL`, which removes repeated rows.'
      - id: 'd'
        text: 'The word `RECURSIVE`, which sets a limit of rounds.'
    correctOptionId: 'a'
    explanation: >-
      When the step no longer produces rows because the condition is false, it
      ends. `UNION ALL` does not remove duplicates.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Rewriting a subquery as a CTE makes it faster all by itself.'
    correctAnswer: false
    explanation: >-
      A CTE usually reads better, from top to bottom, but by itself it does not
      mean more speed.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'If a scalar subquery returns several rows, SQLite takes the first one without warning.'
    correctAnswer: true
    explanation: >-
      SQLite raises no error; PostgreSQL does. So make sure it returns a single
      row.
---
