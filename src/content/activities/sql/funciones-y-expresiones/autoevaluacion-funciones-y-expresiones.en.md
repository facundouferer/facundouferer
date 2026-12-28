---
course: 'sql'
lesson: 'funciones-y-expresiones'
slug: 'autoevaluacion-funciones-y-expresiones'
title: 'Self-assessment: Functions and expressions'
description: 'Twelve questions on arithmetic, text and date functions, handling NULL with COALESCE and NULLIF, and the order of CASE branches.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this query show?'
    # check: prints "3|3.5|1"
    code: |-
      SELECT 7 / 2 AS a, 7 / 2.0 AS b, 7 % 2 AS c;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`a` = 3.5, `b` = 3.5 and `c` = 1'
      - id: 'b'
        text: '`a` = 4, `b` = 3.5 and `c` = 0'
      - id: 'c'
        text: '`a` = 3, `b` = 3.5 and `c` = 1'
      - id: 'd'
        text: '`a` = 3, `b` = 3 and `c` = 1'
    correctOptionId: 'c'
    explanation: >-
      Dividing two integers drops the decimals. With one decimal operand they
      are kept, and `%` gives the remainder.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does the last query show?'
    # check: output "900"
    code: |-
      CREATE TABLE books (price INTEGER, discount INTEGER);
      INSERT INTO books (price, discount) VALUES (900, NULL);
      SELECT price - price * COALESCE(discount, 0) / 100 FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`900`'
      - id: 'b'
        text: '`NULL`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`800`'
    correctOptionId: 'a'
    explanation: >-
      `COALESCE` returns the first value that is not `NULL`, here `0`. A 0 %
      discount leaves the price unchanged.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'If `discount` is `NULL`, the expression `price - discount` is `NULL` too.'
    correctAnswer: true
    explanation: >-
      A single unknown operand voids the calculation. `COALESCE` avoids it.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'A book with no stock should be shown as `sold out`. What does the query show?'
    # check: output "few"
    code: |-
      CREATE TABLE books (stock INTEGER);
      INSERT INTO books (stock) VALUES (0);
      SELECT CASE
          WHEN stock < 3 THEN 'few'
          WHEN stock = 0 THEN 'sold out'
          ELSE 'available'
      END
      FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`sold out`, since it is the more precise condition.'
      - id: 'b'
        text: '`few`, because that branch matches first.'
      - id: 'c'
        text: '`available`, because two branches are true.'
      - id: 'd'
        text: '`NULL`, because the branches contradict each other.'
    correctOptionId: 'b'
    explanation: >-
      `CASE` evaluates the branches in order and the first true one wins. The
      condition `stock = 0` must come before `stock < 3`.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'This query shows `NULL`.'
    # check: output "NULL"
    code: |-
      SELECT CASE WHEN 1 > 2 THEN 'yes' END;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      No branch matches and there is no `ELSE`, so `CASE` returns `NULL`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this query show?'
    # check: output "Hop-ABC"
    code: |-
      SELECT SUBSTR('Hopscotch', 1, 3) || '-' || UPPER('abc');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`ops-ABC`'
      - id: 'b'
        text: '`Hops-ABC`'
      - id: 'c'
        text: '`Hop-abc`'
      - id: 'd'
        text: '`Hop-ABC`'
    correctOptionId: 'd'
    explanation: >-
      `SUBSTR` starts counting at 1 and takes 3 characters. `||` joins the texts
      and `UPPER` converts to capitals.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this query show in SQLite?'
    # check: output "éCOLE"
    code: |-
      SELECT UPPER('école');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`éCOLE`'
      - id: 'b'
        text: '`ÉCOLE`'
      - id: 'c'
        text: '`École`'
      - id: 'd'
        text: '`école`'
    correctOptionId: 'a'
    explanation: >-
      In SQLite, `UPPER` and `LOWER` only convert ASCII letters, so `é` stays as
      it is. PostgreSQL does convert accented letters.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What is the purpose of writing `total / NULLIF(quantity, 0)`?'
    options:
      - id: 'a'
        text: 'To replace an unknown `quantity` with zero.'
      - id: 'b'
        text: 'To divide by `NULL` instead of dividing by zero.'
      - id: 'c'
        text: 'To keep the decimals of the division.'
      - id: 'd'
        text: 'To round the result when `quantity` is zero.'
    correctOptionId: 'b'
    explanation: >-
      `NULLIF(a, b)` returns `NULL` when both are equal. With `quantity` at 0
      the result is `NULL` and the division by zero is avoided.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this query show?'
    # check: output "03"
    code: |-
      SELECT strftime('%m', '2025-03-20');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`20`'
      - id: 'b'
        text: '`2025`'
      - id: 'c'
        text: '`03`'
      - id: 'd'
        text: '`3.20`'
    correctOptionId: 'c'
    explanation: >-
      `%m` extracts the month with two digits; `%Y` extracts the year. That is
      why you compare against `'03'`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Dates stored as `''DD/MM/YYYY''` text sort correctly and date functions understand them.'
    correctAnswer: false
    explanation: >-
      The format that sorts well and that the functions understand is
      `YYYY-MM-DD`.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'What does this query show?'
    # check: output "2025-02-14"
    code: |-
      SELECT date('2025-01-15', '+30 days');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`2025-01-45`'
      - id: 'b'
        text: '`2025-02-15`'
      - id: 'c'
        text: '`2025-04-15`'
      - id: 'd'
        text: '`2025-02-14`'
    correctOptionId: 'd'
    explanation: >-
      January has 16 days left after the 15th; the remaining 14 lead to
      February 14.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'Computing `price * 1.21` in a `SELECT` changes the price stored in the table.'
    correctAnswer: false
    explanation: >-
      An expression in `SELECT` creates a computed column in the result.
      Changing stored data needs `UPDATE`.
---
