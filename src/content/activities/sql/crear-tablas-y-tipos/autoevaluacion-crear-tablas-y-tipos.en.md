---
course: 'sql'
lesson: 'crear-tablas-y-tipos'
slug: 'autoevaluacion-crear-tablas-y-tipos'
title: 'Self-assessment: Creating tables and data types'
description: 'Twelve questions on types and affinity, STRICT tables, constraints, automatic numbering and removing tables.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Which of these is NOT a SQLite storage class?'
    options:
      - id: 'a'
        text: '`REAL`'
      - id: 'b'
        text: '`BLOB`'
      - id: 'c'
        text: '`BOOLEAN`'
      - id: 'd'
        text: '`NULL`'
    correctOptionId: 'c'
    explanation: >-
      The five classes are `NULL`, `INTEGER`, `REAL`, `TEXT` and `BLOB`.
      Booleans are stored as `0` and `1`; PostgreSQL does have `BOOLEAN`.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'SQLite has a dedicated storage class for dates.'
    correctAnswer: false
    explanation: >-
      SQLite has no date type: dates are usually stored as `'YYYY-MM-DD'` text.
      PostgreSQL does have `DATE`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What happens when this program runs?'
    # check: output "many"
    code: |-
      CREATE TABLE test (quantity INTEGER);
      INSERT INTO test (quantity) VALUES ('many');
      SELECT quantity FROM test;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'It shows `many`: the text is stored anyway.'
      - id: 'b'
        text: 'It shows `0`: the text is turned into a number.'
      - id: 'c'
        text: 'It shows `NULL`: the value is discarded.'
      - id: 'd'
        text: 'It fails: the column only accepts integers.'
    correctOptionId: 'a'
    explanation: >-
      Without `STRICT`, the declared type is a preference: SQLite tries to
      convert the value and, if it cannot, stores it as it is.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What happens with the last statement?'
    # check: error "cannot store TEXT value"
    code: |-
      CREATE TABLE test (quantity INTEGER) STRICT;
      INSERT INTO test (quantity) VALUES ('ten');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'It stores the text `ten` in the column.'
      - id: 'b'
        text: 'It stores the number `10`.'
      - id: 'c'
        text: 'It stores `NULL` instead of the text.'
      - id: 'd'
        text: 'It fails, because `ten` cannot be converted to an integer.'
    correctOptionId: 'd'
    explanation: >-
      A `STRICT` table enforces the type. Text such as `'25'` converts without
      losing information and is accepted; `'ten'` does not, so the row is
      rejected.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Both inserts are accepted, even though `isbn` is `UNIQUE`.'
    # check: run
    code: |-
      CREATE TABLE books (title TEXT, isbn TEXT UNIQUE);
      INSERT INTO books (title) VALUES ('Hopscotch');
      INSERT INTO books (title) VALUES ('Ficciones');
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      Both rows get `NULL` in `isbn`, and `UNIQUE` allows several `NULL`s
      because two unknown values are not considered equal.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does the last query show?'
    # check: output "0"
    code: |-
      CREATE TABLE books (
          title TEXT NOT NULL,
          stock INTEGER NOT NULL DEFAULT 0
      );
      INSERT INTO books (title) VALUES ('Hopscotch');
      SELECT stock FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`NULL`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: 'Nothing: the insert fails.'
    correctOptionId: 'b'
    explanation: >-
      The insert does not name `stock`, so its `DEFAULT` value is used. That is
      why `NOT NULL` is not violated.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What happens with the insert?'
    # check: error "CHECK constraint failed"
    code: |-
      CREATE TABLE books (
          title TEXT,
          price INTEGER CHECK (price > 0)
      );
      INSERT INTO books (title, price) VALUES ('Hopscotch', 0);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'The row is stored with `price` equal to `0`.'
      - id: 'b'
        text: 'The row is stored with `price` equal to `NULL`.'
      - id: 'c'
        text: 'It fails: `0` does not satisfy `price > 0` and nothing is stored.'
      - id: 'd'
        text: 'It fails: `CHECK` is only tested when the table is created.'
    correctOptionId: 'c'
    explanation: >-
      `0 > 0` is false, so the constraint rejects the row. Constraints are
      checked on every change.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'You want no book to be left without a title. Which constraint do you need?'
    options:
      - id: 'a'
        text: '`NOT NULL`'
      - id: 'b'
        text: '`UNIQUE`'
      - id: 'c'
        text: '`DEFAULT`'
      - id: 'd'
        text: '`STRICT`'
    correctOptionId: 'a'
    explanation: >-
      `NOT NULL` makes the value mandatory. `UNIQUE` prevents repeated values
      but lets several `NULL`s through; `STRICT` controls types.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Before removing a table that has data, `DROP TABLE` asks for confirmation.'
    correctAnswer: false
    explanation: >-
      `DROP TABLE` removes the table and all its data without asking. Keep a
      backup.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What happens when this program runs?'
    # check: error "no column named name"
    code: |-
      CREATE TABLE authors (id INTEGER);
      CREATE TABLE IF NOT EXISTS authors (id INTEGER, name TEXT);
      INSERT INTO authors (name) VALUES ('Borges');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'The second statement fails: the table already exists.'
      - id: 'b'
        text: 'The table is replaced and the row is stored.'
      - id: 'c'
        text: 'The `name` column is added and the row is stored.'
      - id: 'd'
        text: 'The insert fails: the table has no `name`.'
    correctOptionId: 'd'
    explanation: >-
      `IF NOT EXISTS` silently skips the creation, even if the structure
      differs. The table is still the original one, with only the `id` column.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'What does the last query show?'
    # check: prints "1|Hopscotch"
    code: |-
      CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT);
      INSERT INTO books (title) VALUES ('Hopscotch');
      SELECT id, title FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`id` equal to `NULL` and the title `Hopscotch`.'
      - id: 'b'
        text: '`id` equal to `1` and the title `Hopscotch`.'
      - id: 'c'
        text: '`id` equal to `0` and the title `Hopscotch`.'
      - id: 'd'
        text: 'No row, because the `id` was missing.'
    correctOptionId: 'b'
    explanation: >-
      In SQLite, an `INTEGER PRIMARY KEY` column takes a free number by itself
      when you give none. PostgreSQL uses `GENERATED ALWAYS AS IDENTITY`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'In SQLite, storing money as an integer avoids the rounding errors that `REAL` can accumulate.'
    correctAnswer: true
    explanation: >-
      `REAL` is an approximate decimal. An integer in the smallest unit, or in
      whole currency units, is exact; PostgreSQL uses `NUMERIC`.
---
