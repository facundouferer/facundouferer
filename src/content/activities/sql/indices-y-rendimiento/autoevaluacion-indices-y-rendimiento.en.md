---
course: 'sql'
lesson: 'indices-y-rendimiento'
slug: 'autoevaluacion-indices-y-rendimiento'
title: 'Self-assessment: Indexes and performance'
description: 'Eleven questions on what an index is, reading EXPLAIN QUERY PLAN, composite, partial and expression indexes, and their cost.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this plan say about the query?'
    # check: prints "QUERY PLAN\n`--SCAN orders"
    code: |-
      CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER);
      EXPLAIN QUERY PLAN
      SELECT * FROM orders WHERE customer_id = 42;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'That it uses an index on `customer_id`.'
      - id: 'b'
        text: 'That the whole table is read.'
      - id: 'c'
        text: 'That it searches straight by the primary key.'
      - id: 'd'
        text: 'That it will return no rows.'
    correctOptionId: 'b'
    explanation: >-
      `SCAN` means walking through the table. There is no index on
      `customer_id`, and the plan neither runs the query nor tells how many rows
      there will be.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Which word appears in the plan of the last query?'
    # check: prints "QUERY PLAN\n`--SEARCH orders USING INDEX idx_customer (customer_id=?)"
    code: |-
      CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER);
      CREATE INDEX idx_customer ON orders (customer_id);
      EXPLAIN QUERY PLAN
      SELECT * FROM orders WHERE customer_id = 42;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`SCAN`, with no index mentioned.'
      - id: 'b'
        text: '`SEARCH` using the primary key.'
      - id: 'c'
        text: '`SEARCH` using the index `idx_customer`.'
      - id: 'd'
        text: '`SCAN` using a covering index.'
    correctOptionId: 'c'
    explanation: >-
      With the index, SQLite jumps straight to the rows. It is not covering
      because `SELECT *` asks for `total`, which is not in the index.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`EXPLAIN QUERY PLAN` runs the query and shows its rows.'
    correctAnswer: false
    explanation: >-
      It only shows how it plans to solve it. In PostgreSQL, `EXPLAIN ANALYZE`
      does run the query.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'With an index on `(customer_id, order_date)`, which filter can NOT use it to search, following the leftmost prefix rule?'
    # check: run
    code: |-
      CREATE TABLE orders (id INTEGER, customer_id INTEGER, order_date TEXT);
      CREATE INDEX idx_customer_date ON orders (customer_id, order_date);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only `order_date >= ''2025-06-01''`.'
      - id: 'b'
        text: 'Only `customer_id = 42`.'
      - id: 'c'
        text: '`customer_id = 42 AND order_date >= ''2025-06-01''`.'
      - id: 'd'
        text: '`order_date >= ''2025-06-01'' AND customer_id = 42`.'
    correctOptionId: 'a'
    explanation: >-
      The index is sorted by `customer_id` first. The order in which you write
      the conditions does not matter; what matters is that the first column is
      there.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does `COVERING INDEX` mean in a plan?'
    options:
      - id: 'a'
        text: 'That the index includes every row of the table.'
      - id: 'b'
        text: 'That there are two indexes on the same columns.'
      - id: 'c'
        text: 'That the index prevents repeated values.'
      - id: 'd'
        text: 'That what is needed is in the index, so the table is not read.'
    correctOptionId: 'd'
    explanation: >-
      Every column the query uses comes from the index.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'In SQLite, declaring a foreign key creates an index on it automatically.'
    correctAnswer: false
    explanation: >-
      Foreign keys are not indexed by themselves, and it is worth indexing
      them. `UNIQUE` columns do get an index.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this index contain?'
    # check: run
    code: |-
      CREATE TABLE orders (id INTEGER, order_date TEXT, status TEXT);
      CREATE INDEX idx_pending ON orders (order_date) WHERE status = 'pending';
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'The dates of every row in the table.'
      - id: 'b'
        text: 'Only the dates of the pending orders.'
      - id: 'c'
        text: 'Every column of the pending orders.'
      - id: 'd'
        text: 'Only the text `pending` of each row.'
    correctOptionId: 'b'
    explanation: >-
      It is a partial index: its `WHERE` limits the indexed rows, so it is
      smaller. The indexed column is `order_date`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'There is a plain index on `order_date`. Which condition lets it search for the March 2025 orders?'
    options:
      - id: 'a'
        text: '`strftime(''%Y-%m'', order_date) = ''2025-03''`'
      - id: 'b'
        text: '`order_date LIKE ''%-03-%''`'
      - id: 'c'
        text: '`order_date >= ''2025-03-01'' AND order_date < ''2025-04-01''`'
      - id: 'd'
        text: '`SUBSTR(order_date, 1, 7) = ''2025-03''`'
    correctOptionId: 'c'
    explanation: >-
      A function applied to the column, or a pattern that starts with a
      wildcard, stops a plain index from being used. A range on the column does
      use it.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Every `INSERT` into a table with indexes must also update those indexes.'
    correctAnswer: true
    explanation: >-
      That is their cost, besides the space. That is why you should not index
      everything.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'If the index `(customer_id, order_date)` already exists, another index on `customer_id` alone is redundant.'
    correctAnswer: true
    explanation: >-
      The composite one starts with `customer_id`, so it serves the same
      searches.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'The condition selects a large share of the table. What is true?'
    options:
      - id: 'a'
        text: 'Reading the table can be cheaper than using an index.'
      - id: 'b'
        text: 'An index is always the fastest option.'
      - id: 'c'
        text: 'The query fails if there is no index.'
      - id: 'd'
        text: 'The index makes the query return fewer rows.'
    correctOptionId: 'a'
    explanation: >-
      An index helps mostly when it rules out many rows. Measure and check the
      plan.
---
