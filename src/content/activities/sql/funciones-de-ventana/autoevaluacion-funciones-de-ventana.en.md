---
course: 'sql'
lesson: 'funciones-de-ventana'
slug: 'autoevaluacion-funciones-de-ventana'
title: 'Self-assessment: Window functions'
description: 'Eleven questions on OVER and PARTITION BY, rankings and ties, filtering with a CTE, frames, LAG and LEAD.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'How does `SUM(units) OVER (PARTITION BY genre)` differ from a `SUM` with `GROUP BY genre`?'
    options:
      - id: 'a'
        text: 'The window keeps every row and adds its genre total to it.'
      - id: 'b'
        text: 'The window adds up all rows without telling genres apart.'
      - id: 'c'
        text: 'The window returns a single row for each genre.'
      - id: 'd'
        text: 'The window sorts the final result by genre.'
    correctOptionId: 'a'
    explanation: >-
      A window function computes without collapsing rows. `PARTITION BY` only
      defines which rows it computes over.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this query show?'
    # check: prints "1|3\n2|3"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (1), (2);
      SELECT n, SUM(n) OVER () AS total FROM t
      ORDER BY n;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'A single row with the total `3`.'
      - id: 'b'
        text: 'Two rows: `1` with total `1` and `2` with total `3`.'
      - id: 'c'
        text: 'Two rows: `1` and `2`, both with total `3`.'
      - id: 'd'
        text: 'Two rows: `1` with total `1` and `2` with total `2`.'
    correctOptionId: 'c'
    explanation: >-
      `OVER ()` with no partition or order uses all the rows for each one.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'With the scores 9, 8, 8 and 7, what place does 7 get with `RANK()` ordered from highest to lowest?'
    options:
      - id: 'a'
        text: '`3`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`4`'
    correctOptionId: 'd'
    explanation: >-
      `RANK` repeats on ties and leaves gaps: 1, 2, 2 and 4. `DENSE_RANK` would
      give 3.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Which values does this query show?'
    # check: output "1\n2\n2\n3"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (9), (8), (8), (7);
      SELECT DENSE_RANK() OVER (ORDER BY n DESC) AS place FROM t
      ORDER BY place;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`1`, `2`, `3`, `4`'
      - id: 'b'
        text: '`1`, `2`, `2`, `3`'
      - id: 'c'
        text: '`1`, `2`, `2`, `4`'
      - id: 'd'
        text: '`1`, `3`, `3`, `4`'
    correctOptionId: 'b'
    explanation: >-
      `DENSE_RANK` repeats the number on ties and leaves no gaps.
  - kind: 'true-false'
    id: 'q5'
    prompt: '`ROW_NUMBER` gives tied rows the same number.'
    correctAnswer: false
    explanation: >-
      `ROW_NUMBER` never repeats. Without a tiebreaker, the numbering of tied
      rows may vary.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'This query fails. How do you filter by the row number?'
    # check: error "misuse of window function"
    code: |-
      CREATE TABLE t (n INTEGER);
      SELECT n FROM t
      WHERE ROW_NUMBER() OVER (ORDER BY n) <= 2;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Compute the number in a CTE and filter in the outer query.'
      - id: 'b'
        text: 'Move the condition to `HAVING` without grouping.'
      - id: 'c'
        text: 'Add `PARTITION BY n` inside `OVER`.'
      - id: 'd'
        text: 'Replace `ROW_NUMBER` with `RANK` in the `WHERE`.'
    correctOptionId: 'a'
    explanation: >-
      The window is computed after `WHERE`. Wrap it in a CTE or subquery and
      filter outside.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does the `running` column show, from top to bottom?'
    # check: prints "1|10\n2|15\n3|35"
    code: |-
      CREATE TABLE t (month INTEGER, n INTEGER);
      INSERT INTO t (month, n) VALUES (1, 10), (2, 5), (3, 20);
      SELECT month,
             SUM(n) OVER (ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running
      FROM t ORDER BY month;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`35`, `35`, `35`'
      - id: 'b'
        text: '`10`, `5`, `20`'
      - id: 'c'
        text: '`10`, `15`, `35`'
      - id: 'd'
        text: '`10`, `15`, `25`'
    correctOptionId: 'c'
    explanation: >-
      The frame goes from the first row to the current one: 10, 10 + 5 and
      10 + 5 + 20.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'The value of `LAG` in the first row of the window is `NULL`.'
    # check: output "NULL\n10"
    code: |-
      CREATE TABLE t (month INTEGER, n INTEGER);
      INSERT INTO t (month, n) VALUES (1, 10), (2, 5);
      SELECT LAG(n) OVER (ORDER BY month) FROM t
      ORDER BY month;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      The first row has no previous one. The second gets 10, the value of the
      first.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does `LEAD(units) OVER (ORDER BY month)` do?'
    options:
      - id: 'a'
        text: 'It brings the value of the previous row.'
      - id: 'b'
        text: 'It brings the value of the first row.'
      - id: 'c'
        text: 'It adds up the values up to the current row.'
      - id: 'd'
        text: 'It brings the value of the next row.'
    correctOptionId: 'd'
    explanation: >-
      `LEAD` looks ahead and `LAG` looks back. On the last row `LEAD` returns
      `NULL`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'The `ORDER BY` written inside `OVER` guarantees the order of the result rows.'
    correctAnswer: false
    explanation: >-
      It only orders the window. To fix the order of the result, add an
      `ORDER BY` at the end of the query.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'With no explicit frame and an `ORDER BY` in the window, rows tied in that order get the same running total.'
    correctAnswer: true
    explanation: >-
      The default frame is `RANGE`, which treats tied rows as a block. With
      `ROWS` they are counted one by one.
---
