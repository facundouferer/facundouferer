---
course: 'sql'
lesson: 'filtros-con-where'
slug: 'autoevaluacion-filtros-con-where'
title: 'Self-assessment: Filtering with WHERE'
description: 'Eleven questions on comparisons, AND and OR precedence, IN, BETWEEN, LIKE and three-valued logic with NULL.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this query return?'
    # check: output "Bestiario"
    code: |-
      CREATE TABLE books (title TEXT, price INTEGER);
      INSERT INTO books (title, price) VALUES
          ('Bestiario', 8000), ('Ficciones', 11000), ('Hopscotch', 15000);
      SELECT title FROM books
      WHERE price < 11000
      ORDER BY title;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Bestiario` and `Ficciones`'
      - id: 'b'
        text: 'Only `Bestiario`'
      - id: 'c'
        text: '`Ficciones` and `Hopscotch`'
      - id: 'd'
        text: 'Only `Ficciones`'
    correctOptionId: 'b'
    explanation: >-
      `<` does not include the value compared against: `11000 < 11000` is false.
      Only the 8000 book meets the condition.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Which names does this query return?'
    # check: output "a\nb"
    code: |-
      CREATE TABLE t (name TEXT, type TEXT, stock INTEGER);
      INSERT INTO t (name, type, stock) VALUES
          ('a', 'x', 0), ('b', 'y', 5), ('c', 'y', 0);
      SELECT name FROM t
      WHERE type = 'x' OR type = 'y' AND stock > 0
      ORDER BY name;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only `b`'
      - id: 'b'
        text: '`a`, `b` and `c`'
      - id: 'c'
        text: '`a` and `b`'
      - id: 'd'
        text: '`b` and `c`'
    correctOptionId: 'c'
    explanation: >-
      `AND` is evaluated before `OR`: rows of type `x` pass, plus rows of type
      `y` that have stock. With parentheses around the `OR`, only `b` would come
      out.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`price BETWEEN 1000 AND 2000` is true for a price of 1000 and also for one of 2000.'
    correctAnswer: true
    explanation: >-
      `BETWEEN` includes both ends.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does the last query show?'
    # check: prints ""
    code: |-
      CREATE TABLE books (title TEXT, genre TEXT);
      INSERT INTO books (title, genre) VALUES
          ('Hopscotch', 'novel'), ('Bestiario', NULL);
      SELECT title FROM books WHERE genre = NULL;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Nothing: it returns no rows.'
      - id: 'b'
        text: '`Bestiario`, which has no genre.'
      - id: 'c'
        text: '`Hopscotch` and `Bestiario`.'
      - id: 'd'
        text: 'A syntax error at `= NULL`.'
    correctOptionId: 'a'
    explanation: >-
      Comparing with `NULL` gives unknown, and `WHERE` discards those rows. It
      is not an error, so it goes unnoticed: use `IS NULL`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Which `LIKE` pattern selects the texts whose second letter is `i`?'
    options:
      - id: 'a'
        text: '`''%i''`'
      - id: 'b'
        text: '`''i_%''`'
      - id: 'c'
        text: '`''%i_''`'
      - id: 'd'
        text: '`''_i%''`'
    correctOptionId: 'd'
    explanation: >-
      `_` stands for exactly one character and `%` for any number: one
      character, then `i`, then anything.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'This query returns `Hopscotch`, because its author is not in the list.'
    # check: prints ""
    code: |-
      CREATE TABLE books (title TEXT, author TEXT);
      INSERT INTO books (title, author) VALUES ('Hopscotch', 'Cortázar');
      SELECT title FROM books WHERE author NOT IN ('Borges', NULL);
    codeLanguage: 'sql'
    correctAnswer: false
    explanation: >-
      The condition is equivalent to `author <> 'Borges' AND author <> NULL`.
      The second part is unknown, so it is never true and there are no rows.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'You want the books whose genre is not `novel`, including those with no genre. Which condition do you use?'
    options:
      - id: 'a'
        text: '`genre <> ''novel''`'
      - id: 'b'
        text: '`genre <> ''novel'' OR genre IS NULL`'
      - id: 'c'
        text: '`genre <> ''novel'' AND genre IS NULL`'
      - id: 'd'
        text: '`NOT genre = ''novel''`'
    correctOptionId: 'b'
    explanation: >-
      Neither `<>` nor `NOT` selects the rows with `NULL`, because the result is
      unknown. You have to add them with `OR genre IS NULL`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'This query returns no rows.'
    # check: prints ""
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (10), (15), (20);
      SELECT n FROM t WHERE n BETWEEN 20 AND 10;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `BETWEEN a AND b` takes `a` as the lower limit. With the larger one first,
      no number can meet both comparisons.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this query show?'
    # check: output "Ficciones\nHopscotch"
    code: |-
      CREATE TABLE books (title TEXT, author TEXT);
      INSERT INTO books (title, author) VALUES
          ('Hopscotch', 'Cortázar'), ('Ficciones', 'Borges'), ('Pedro Páramo', 'Rulfo');
      SELECT title FROM books
      WHERE author IN ('Borges', 'Cortázar')
      ORDER BY title;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only `Hopscotch`'
      - id: 'b'
        text: 'Only `Pedro Páramo`'
      - id: 'c'
        text: '`Ficciones` and `Hopscotch`'
      - id: 'd'
        text: 'All three titles'
    correctOptionId: 'c'
    explanation: >-
      `IN` is true when the author matches any of the values in the list.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Which of these expressions is true even though one of its parts is unknown?'
    options:
      - id: 'a'
        text: 'A true one `AND` an unknown one.'
      - id: 'b'
        text: '`NOT` applied to an unknown one.'
      - id: 'c'
        text: 'A false one `OR` an unknown one.'
      - id: 'd'
        text: 'A true one `OR` an unknown one.'
    correctOptionId: 'd'
    explanation: >-
      With `OR`, one true part is enough. The other three give unknown.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'In SQLite, the condition `author = ''cortázar''` matches the value `''Cortázar''`.'
    correctAnswer: false
    explanation: >-
      Comparing text with `=` is case sensitive.
---
