---
course: 'sql'
lesson: 'insertar-y-consultar-datos'
slug: 'autoevaluacion-insertar-y-consultar-datos'
title: 'Self-assessment: Inserting and querying data'
description: 'Eleven questions on multi-row inserts, aliases, sorting, where NULLs go, LIMIT with OFFSET and DISTINCT.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does the last query show?'
    # check: prints "0|NULL"
    code: |-
      CREATE TABLE books (
          title TEXT,
          stock INTEGER NOT NULL DEFAULT 0,
          genre TEXT
      );
      INSERT INTO books (title) VALUES ('Bestiario');
      SELECT stock, genre FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`NULL` in `stock` and `NULL` in `genre`.'
      - id: 'b'
        text: '`0` in `stock` and `NULL` in `genre`.'
      - id: 'c'
        text: '`0` in `stock` and `0` in `genre`.'
      - id: 'd'
        text: 'Nothing: the insert fails because of the omitted columns.'
    correctOptionId: 'b'
    explanation: >-
      Columns you do not name get their `DEFAULT`, or `NULL` if they have none.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'It is good practice to omit the column list in `INSERT`, because the statement then keeps working if the table gains a column.'
    correctAnswer: false
    explanation: >-
      It is the other way round. Without the list you must give every value in
      the exact table order, and the statement breaks when the table changes.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Which title does this query return?'
    # check: output "Hopscotch"
    code: |-
      CREATE TABLE books (title TEXT, price INTEGER);
      INSERT INTO books (title, price) VALUES
          ('Bestiario', 8000), ('Hopscotch', 15000), ('Ficciones', 11000);
      SELECT title FROM books
      ORDER BY price DESC
      LIMIT 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Bestiario`'
      - id: 'b'
        text: '`Ficciones`'
      - id: 'c'
        text: '`Hopscotch`'
      - id: 'd'
        text: 'All three titles'
    correctOptionId: 'c'
    explanation: >-
      `DESC` sorts from the highest price to the lowest and `LIMIT 1` keeps the
      first row: the one at 15000.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this query show?'
    # check: output "20\n30"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (40), (10), (30), (20);
      SELECT n FROM t
      ORDER BY n
      LIMIT 2 OFFSET 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`20` and `30`'
      - id: 'b'
        text: '`10` and `20`'
      - id: 'c'
        text: '`30` and `40`'
      - id: 'd'
        text: '`10` and `30`'
    correctOptionId: 'a'
    explanation: >-
      First the rows are sorted: 10, 20, 30, 40. `OFFSET 1` skips one row and
      `LIMIT 2` returns the next two.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'How many rows does this query return?'
    # check: prints "Borges|story\nCortázar|novel\nCortázar|story"
    code: |-
      CREATE TABLE books (author TEXT, genre TEXT);
      INSERT INTO books (author, genre) VALUES
          ('Cortázar', 'novel'), ('Cortázar', 'story'),
          ('Cortázar', 'novel'), ('Borges', 'story');
      SELECT DISTINCT author, genre FROM books
      ORDER BY author, genre;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Four rows.'
      - id: 'b'
        text: 'Two rows, one per author.'
      - id: 'c'
        text: 'Two rows, one per genre.'
      - id: 'd'
        text: 'Three rows.'
    correctOptionId: 'd'
    explanation: >-
      `DISTINCT` works on the whole selected row. Only the Cortázar and novel
      pair is repeated, so three different combinations remain.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'This query does not fail: it returns a single column, with the titles under the heading `price`.'
    # check: prints "Hopscotch"
    code: |-
      CREATE TABLE books (title TEXT, price INTEGER);
      INSERT INTO books (title, price) VALUES ('Hopscotch', 15000);
      SELECT title price FROM books;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      With the comma missing, `price` is taken as an alias of `title`, because
      `AS` is optional. It is a common and silent mistake.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'In SQLite, when sorting in ascending order by a column with `NULL` values, where do they go if you say nothing?'
    options:
      - id: 'a'
        text: 'At the end of the result.'
      - id: 'b'
        text: 'At the start of the result.'
      - id: 'c'
        text: 'They are left out of the result.'
      - id: 'd'
        text: 'In the order the rows were inserted.'
    correctOptionId: 'b'
    explanation: >-
      SQLite puts `NULL`s first in ascending order and PostgreSQL puts them
      last. `NULLS FIRST` or `NULLS LAST` lets you decide.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'In what order do the titles come out?'
    # check: output "c\nb\na"
    code: |-
      CREATE TABLE books (author TEXT, title TEXT, year INTEGER);
      INSERT INTO books (author, title, year) VALUES
          ('Cortázar', 'a', 1951), ('Borges', 'c', 1944), ('Cortázar', 'b', 1963);
      SELECT title FROM books
      ORDER BY author, year DESC;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`b`, `a`, `c`'
      - id: 'b'
        text: '`c`, `a`, `b`'
      - id: 'c'
        text: '`c`, `b`, `a`'
      - id: 'd'
        text: '`a`, `b`, `c`'
    correctOptionId: 'c'
    explanation: >-
      The author comes first, in ascending order: Borges before Cortázar.
      `DESC` only affects `year`, which breaks the tie: 1963 before 1951.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Using `AS` in a `SELECT` renames the column in the table.'
    correctAnswer: false
    explanation: >-
      An alias only changes the heading of the result. The table keeps its
      names.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Each page shows 5 books sorted by title. Which query ending brings the third page?'
    options:
      - id: 'a'
        text: '`LIMIT 5 OFFSET 10`'
      - id: 'b'
        text: '`LIMIT 5 OFFSET 15`'
      - id: 'c'
        text: '`LIMIT 5 OFFSET 3`'
      - id: 'd'
        text: '`LIMIT 15 OFFSET 5`'
    correctOptionId: 'a'
    explanation: >-
      For page `p` you skip `(p - 1) * 5` rows: for the third one, the 10 rows
      of the first two pages.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'This query returns `novel` first and the row with no genre last.'
    # check: output "novel\nNULL"
    code: |-
      CREATE TABLE books (genre TEXT);
      INSERT INTO books (genre) VALUES (NULL), ('novel');
      SELECT genre FROM books
      ORDER BY genre NULLS LAST;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `NULLS LAST` sends unknown values to the end, instead of the start, where
      SQLite would put them by default.
---
