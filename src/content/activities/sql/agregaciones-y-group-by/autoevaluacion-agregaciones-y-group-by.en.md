---
course: 'sql'
lesson: 'agregaciones-y-group-by'
slug: 'autoevaluacion-agregaciones-y-group-by'
title: 'Self-assessment: Aggregations and GROUP BY'
description: 'Eleven questions on COUNT, SUM and AVG, how NULLs are treated, grouping with GROUP BY and the difference between WHERE and HAVING.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this query show?'
    # check: prints "3|2|1"
    code: |-
      CREATE TABLE books (genre TEXT);
      INSERT INTO books (genre) VALUES ('novel'), (NULL), ('novel');
      SELECT COUNT(*) AS a, COUNT(genre) AS b, COUNT(DISTINCT genre) AS c
      FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`a` = 3, `b` = 3 and `c` = 2'
      - id: 'b'
        text: '`a` = 2, `b` = 2 and `c` = 1'
      - id: 'c'
        text: '`a` = 3, `b` = 2 and `c` = 2'
      - id: 'd'
        text: '`a` = 3, `b` = 2 and `c` = 1'
    correctOptionId: 'd'
    explanation: >-
      `COUNT(*)` counts rows, `COUNT(genre)` only the values that are not
      `NULL` and `COUNT(DISTINCT genre)` the different values.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this query show?'
    # check: output "15.0"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (10), (NULL), (20);
      SELECT AVG(n) FROM t;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`15.0`'
      - id: 'b'
        text: '`10.0`'
      - id: 'c'
        text: '`NULL`'
      - id: 'd'
        text: '`30.0`'
    correctOptionId: 'a'
    explanation: >-
      `AVG` ignores `NULL`s: it averages only 10 and 20. It neither counts the
      unknown as zero nor voids the result.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'If no row satisfies the `WHERE`, `SUM` returns `0`.'
    correctAnswer: false
    explanation: >-
      Over an empty set `COUNT` gives 0 but `SUM` gives `NULL`. Use
      `COALESCE(SUM(...), 0)` to get 0.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this query return?'
    # check: prints "Borges|7\nRulfo|8"
    code: |-
      CREATE TABLE books (author TEXT, stock INTEGER);
      INSERT INTO books (author, stock) VALUES
          ('Rulfo', 8), ('Borges', 3), ('Borges', 4);
      SELECT author, SUM(stock) FROM books
      GROUP BY author
      ORDER BY author;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'A single row with the total `15`.'
      - id: 'b'
        text: 'Borges with `7` and Rulfo with `8`.'
      - id: 'c'
        text: 'Borges with `2` and Rulfo with `1`.'
      - id: 'd'
        text: 'Three rows: Borges with `3`, Borges with `4` and Rulfo with `8`.'
    correctOptionId: 'b'
    explanation: >-
      `GROUP BY` makes one group per author and `SUM` adds up the stock of each
      group.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'This query fails. How do you fix it?'
    # check: error "misuse of aggregate"
    code: |-
      CREATE TABLE books (author TEXT);
      INSERT INTO books (author) VALUES ('Borges'), ('Borges'), ('Rulfo');
      SELECT author FROM books
      WHERE COUNT(*) > 1
      GROUP BY author;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Write `GROUP BY` before `WHERE` and keep the condition in `WHERE`.'
      - id: 'b'
        text: 'Replace `COUNT(*)` with `COUNT(author)` inside `WHERE`.'
      - id: 'c'
        text: 'Move the condition to `HAVING`, after `GROUP BY`.'
      - id: 'd'
        text: 'Add `ORDER BY author` before `WHERE`.'
    correctOptionId: 'c'
    explanation: >-
      `WHERE` filters rows before grouping and cannot use aggregates. `HAVING`
      is the one that filters groups.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Which authors does this query return?'
    # check: output "Borges"
    code: |-
      CREATE TABLE books (author TEXT, price INTEGER);
      INSERT INTO books (author, price) VALUES
          ('Cortázar', 15000), ('Cortázar', 8000),
          ('Borges', 11000), ('Borges', 12000);
      SELECT author FROM books
      WHERE price > 9000
      GROUP BY author
      HAVING COUNT(*) >= 2;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Borges` and `Cortázar`'
      - id: 'b'
        text: 'Only `Cortázar`'
      - id: 'c'
        text: 'None'
      - id: 'd'
        text: 'Only `Borges`'
    correctOptionId: 'd'
    explanation: >-
      First `WHERE` discards the 8000 book, so Cortázar is left with just one.
      Then `HAVING` keeps the groups with two or more rows.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'When grouping, rows with `NULL` in the grouped column form a group of their own.'
    correctAnswer: true
    explanation: >-
      `NULL`s are not discarded when grouping: they stay together in one group.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'In the logical order of evaluation, what happens right after `GROUP BY`?'
    options:
      - id: 'a'
        text: '`HAVING`'
      - id: 'b'
        text: '`WHERE`'
      - id: 'c'
        text: '`ORDER BY`'
      - id: 'd'
        text: '`FROM`'
    correctOptionId: 'a'
    explanation: >-
      The order is `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`
      and `LIMIT`.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'SQLite rejects a grouped query that selects a column which is neither in `GROUP BY` nor inside an aggregate.'
    correctAnswer: false
    explanation: >-
      SQLite allows bare columns and takes the value from any row of the group, a
      silent mistake. PostgreSQL does reject it, except when you group by the
      primary key.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'How many rows does this query return?'
    # check: prints "Borges|story|2\nCortázar|novel|1\nCortázar|story|1"
    code: |-
      CREATE TABLE books (author TEXT, genre TEXT);
      INSERT INTO books (author, genre) VALUES
          ('Borges', 'story'), ('Cortázar', 'novel'),
          ('Borges', 'story'), ('Cortázar', 'story');
      SELECT author, genre, COUNT(*) FROM books
      GROUP BY author, genre
      ORDER BY author, genre;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Two, one per author.'
      - id: 'b'
        text: 'Three, one per different combination.'
      - id: 'c'
        text: 'Four, one per book.'
      - id: 'd'
        text: 'One, with the total number of books.'
    correctOptionId: 'b'
    explanation: >-
      When grouping by several columns, each different combination forms a
      group. Only Borges with story is repeated.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'A condition that does not depend on an aggregate is better placed in `WHERE` than in `HAVING`.'
    correctAnswer: true
    explanation: >-
      Filtering before grouping is clearer and faster; `HAVING` is for
      conditions on the groups.
---
