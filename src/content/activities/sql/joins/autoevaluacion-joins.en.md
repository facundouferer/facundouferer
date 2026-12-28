---
course: 'sql'
lesson: 'joins'
slug: 'autoevaluacion-joins'
title: 'Self-assessment: Joins'
description: 'Eleven questions on INNER JOIN and LEFT JOIN, the difference between ON and WHERE, CROSS JOIN, self joins and inflated totals.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Which titles does this query return?'
    # check: output "Hopscotch"
    code: |-
      CREATE TABLE authors (id INTEGER, name TEXT);
      CREATE TABLE books (title TEXT, author_id INTEGER);
      INSERT INTO authors (id, name) VALUES (1, 'Cortázar');
      INSERT INTO books (title, author_id) VALUES ('Hopscotch', 1), ('Lazarillo', NULL);
      SELECT b.title FROM books AS b
      INNER JOIN authors AS a ON a.id = b.author_id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Hopscotch` and `Lazarillo`'
      - id: 'b'
        text: 'Only `Lazarillo`'
      - id: 'c'
        text: 'Only `Hopscotch`'
      - id: 'd'
        text: 'None'
    correctOptionId: 'c'
    explanation: >-
      `INNER JOIN` returns only the pairs that satisfy `ON`. The book with no
      author has no match.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this query show?'
    # check: prints "Allende|NULL\nRulfo|Pedro Páramo"
    code: |-
      CREATE TABLE authors (id INTEGER, name TEXT);
      CREATE TABLE books (title TEXT, author_id INTEGER);
      INSERT INTO authors (id, name) VALUES (1, 'Rulfo'), (2, 'Allende');
      INSERT INTO books (title, author_id) VALUES ('Pedro Páramo', 1);
      SELECT a.name, b.title FROM authors AS a
      LEFT JOIN books AS b ON b.author_id = a.id
      ORDER BY a.name;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Both authors; Allende with a `NULL` title.'
      - id: 'b'
        text: 'Only Rulfo, with `Pedro Páramo`.'
      - id: 'c'
        text: 'Only Allende, with a `NULL` title.'
      - id: 'd'
        text: 'Both authors; both with `Pedro Páramo`.'
    correctOptionId: 'a'
    explanation: >-
      `LEFT JOIN` keeps every row of the left table and fills with `NULL` when
      there is no match.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'In a `LEFT JOIN`, a filter on the right table placed in `WHERE` can remove the rows filled with `NULL`.'
    correctAnswer: true
    explanation: >-
      A condition on a `NULL` is not true, so those rows are discarded and the
      result behaves like an `INNER JOIN`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this query show?'
    # check: prints "Bestiario|NULL\nHopscotch|3"
    code: |-
      CREATE TABLE books (id INTEGER, title TEXT);
      CREATE TABLE sales (book_id INTEGER, year INTEGER, quantity INTEGER);
      INSERT INTO books (id, title) VALUES (1, 'Hopscotch'), (2, 'Bestiario');
      INSERT INTO sales (book_id, year, quantity) VALUES (1, 2024, 3), (2, 2025, 1);
      SELECT b.title, s.quantity FROM books AS b
      LEFT JOIN sales AS s ON s.book_id = b.id AND s.year = 2024
      ORDER BY b.title;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only `Hopscotch`, with quantity `3`.'
      - id: 'b'
        text: '`Bestiario` with `NULL` and `Hopscotch` with `3`.'
      - id: 'c'
        text: '`Bestiario` with `1` and `Hopscotch` with `3`.'
      - id: 'd'
        text: '`Bestiario` with `0` and `Hopscotch` with `3`.'
    correctOptionId: 'b'
    explanation: >-
      Since the year is in `ON`, all books are kept; `Bestiario` has no 2024
      sale and gets `NULL`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'With `books AS b LEFT JOIN sales AS s ON s.book_id = b.id`, which condition leaves only the books without sales?'
    options:
      - id: 'a'
        text: '`WHERE s.id = NULL`'
      - id: 'b'
        text: '`WHERE b.id IS NULL`'
      - id: 'c'
        text: '`WHERE s.quantity = 0`'
      - id: 'd'
        text: '`WHERE s.id IS NULL`'
    correctOptionId: 'd'
    explanation: >-
      Books without sales get `NULL` in the `sales` columns, and you test that
      with `IS NULL`.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'This query returns 6 rows.'
    # check: output "6"
    code: |-
      CREATE TABLE a (x INTEGER);
      CREATE TABLE b (y INTEGER);
      INSERT INTO a (x) VALUES (1), (2);
      INSERT INTO b (y) VALUES (1), (2), (3);
      SELECT COUNT(*) FROM a CROSS JOIN b;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `CROSS JOIN` combines every row of `a` with every row of `b`: 2 times 3.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'In a self join of `authors AS a1` with `authors AS a2`, what is `a1.id < a2.id` for?'
    options:
      - id: 'a'
        text: 'To sort the pairs by identifier.'
      - id: 'b'
        text: 'To avoid pairing someone with themselves or repeating the reversed pair.'
      - id: 'c'
        text: 'To keep the rows that have no match.'
      - id: 'd'
        text: 'To make the two aliases read different tables.'
    correctOptionId: 'b'
    explanation: >-
      Without that condition you would get rows such as (1, 1) and both (1, 2)
      and (2, 1).
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'This query fails. What is the fix?'
    # check: error "ambiguous column name: id"
    code: |-
      CREATE TABLE authors (id INTEGER, name TEXT);
      CREATE TABLE books (id INTEGER, author_id INTEGER);
      SELECT id, name FROM books AS b
      JOIN authors AS a ON a.id = b.author_id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Change `JOIN` to `LEFT JOIN`.'
      - id: 'b'
        text: 'Remove the aliases `b` and `a`.'
      - id: 'c'
        text: 'Name the table of the column, for example `b.id`.'
      - id: 'd'
        text: 'Move the condition from `ON` to `WHERE`.'
    correctOptionId: 'c'
    explanation: >-
      Both tables have an `id` column, so you must qualify it to say which one
      you mean.
  - kind: 'true-false'
    id: 'q9'
    prompt: '`INNER JOIN` and a plain `JOIN` mean the same.'
    correctAnswer: true
    explanation: >-
      The word `INNER` is optional.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'The book costs 100. What does the query show?'
    # check: output "200"
    code: |-
      CREATE TABLE books (id INTEGER, price INTEGER);
      CREATE TABLE sales (book_id INTEGER);
      INSERT INTO books (id, price) VALUES (1, 100);
      INSERT INTO sales (book_id) VALUES (1), (1);
      SELECT SUM(b.price) FROM books AS b
      JOIN sales AS s ON s.book_id = b.id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`100`'
      - id: 'b'
        text: '`200`'
      - id: 'c'
        text: '`2`'
      - id: 'd'
        text: '`NULL`'
    correctOptionId: 'b'
    explanation: >-
      The join produces one row per sale, so the book price appears twice.
      Adding after joining can inflate totals.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`a RIGHT JOIN b` keeps every row of `a`, the table written on the left.'
    correctAnswer: false
    explanation: >-
      `RIGHT JOIN` keeps the rows of the right table: it is a `LEFT JOIN` with
      the tables swapped.
---
