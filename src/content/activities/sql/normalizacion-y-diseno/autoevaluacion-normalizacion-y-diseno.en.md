---
course: 'sql'
lesson: 'normalizacion-y-diseno'
slug: 'autoevaluacion-normalizacion-y-diseno'
title: 'Self-assessment: Normalization and design'
description: 'Eleven questions on the anomalies of repeated data, the three normal forms, INSERT ... SELECT and when to denormalize.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'In a sheet with one row per order, you delete the only order of Bruno and no record remains that Bruno exists. Which anomaly is it?'
    options:
      - id: 'a'
        text: 'Insertion.'
      - id: 'b'
        text: 'Update.'
      - id: 'c'
        text: 'Deletion.'
      - id: 'd'
        text: 'Recursion.'
    correctOptionId: 'c'
    explanation: >-
      A deletion anomaly loses data you did not want to remove, because it lived
      in the same row.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Which one breaks the first normal form?'
    options:
      - id: 'a'
        text: 'A `books` column with `''Hopscotch x1, Ficciones x2''`.'
      - id: 'b'
        text: 'A primary key made of two columns.'
      - id: 'c'
        text: 'A `city` column with the same value in several rows.'
      - id: 'd'
        text: 'A foreign key pointing to another table.'
    correctOptionId: 'a'
    explanation: >-
      In 1NF each column holds a single value, with no lists or repeating
      groups.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'In a table with key `(order_id, book)`, the catalogue `price` column depends only on `book`. Which normal form is broken first?'
    # check: run
    code: |-
      CREATE TABLE sales (
          order_id INTEGER, book TEXT, quantity INTEGER, price INTEGER,
          PRIMARY KEY (order_id, book)
      );
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'The first (1NF).'
      - id: 'b'
        text: 'The second (2NF).'
      - id: 'c'
        text: 'The third (3NF).'
      - id: 'd'
        text: 'None.'
    correctOptionId: 'b'
    explanation: >-
      It is a partial dependency: it depends on part of the composite key. That
      is what 2NF forbids.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'The table `orders(id, customer, city)` has key `id`, and `city` depends on `customer`. What should you do?'
    # check: run
    code: |-
      CREATE TABLE orders (
          id INTEGER PRIMARY KEY,
          customer TEXT,
          city TEXT
      );
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Add `city` to the primary key.'
      - id: 'b'
        text: 'Merge `customer` and `city` into one column.'
      - id: 'c'
        text: 'Repeat `city` in the books table as well.'
      - id: 'd'
        text: 'Move `customer` and `city` to a customers table.'
    correctOptionId: 'd'
    explanation: >-
      A non-key column depends on another non-key column, against 3NF. The city
      is a fact about the customer.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Keeping `unit_price` in the order items is redundancy, even though it records the price charged at that moment.'
    correctAnswer: false
    explanation: >-
      It is historical data, different from the current price of the book, so it
      is stored on purpose.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does the last query show?'
    # check: output "2"
    code: |-
      CREATE TABLE flat (order_id INTEGER, customer TEXT);
      CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
      INSERT INTO flat (order_id, customer) VALUES (1, 'Ana'), (2, 'Ana'), (3, 'Bruno');
      INSERT INTO customers (name) SELECT DISTINCT customer FROM flat;
      SELECT COUNT(*) FROM customers;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`2`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'a'
    explanation: >-
      `INSERT ... SELECT` copies the result of the query, and `DISTINCT` keeps
      Ana only once.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'In the normalized design, changing the city of a customer with several orders requires updating a single row.'
    # check: output "Salta\nSalta"
    code: |-
      CREATE TABLE customers (id INTEGER PRIMARY KEY, city TEXT);
      CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER);
      INSERT INTO customers (id, city) VALUES (1, 'Córdoba');
      INSERT INTO orders (id, customer_id) VALUES (1, 1), (2, 1);
      UPDATE customers SET city = 'Salta' WHERE id = 1;
      SELECT c.city FROM orders AS o
      JOIN customers AS c ON c.id = o.customer_id
      ORDER BY o.id;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      The city lives in one place; orders get it through the `JOIN`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Which of these designs is a common mistake according to the lesson?'
    options:
      - id: 'a'
        text: 'An `order_items` table with one row per book in the order.'
      - id: 'b'
        text: 'Columns `book1`, `book2` and `book3` in `orders`.'
      - id: 'c'
        text: 'A `customers` table separate from `orders`.'
      - id: 'd'
        text: 'A composite primary key in the junction table.'
    correctOptionId: 'b'
    explanation: >-
      Repeated columns limit the number and complicate queries. Each book
      belongs in its own row.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'When does it make sense to denormalize?'
    options:
      - id: 'a'
        text: 'Always, at the start of the design, to avoid joins.'
      - id: 'b'
        text: 'When the design has foreign keys.'
      - id: 'c'
        text: 'After measuring a real performance problem.'
      - id: 'd'
        text: 'When a table has few rows.'
    correctOptionId: 'c'
    explanation: >-
      Storing repeated data can speed up reads, but you must keep it consistent;
      it is only justified by measurements.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'In a sheet that only records sales, being unable to note a book nobody bought is an insertion anomaly.'
    correctAnswer: true
    explanation: >-
      There is nowhere to keep the data without making up the rest of the row.
  - kind: 'true-false'
    id: 'q11'
    prompt: '3NF allows a non-key column to depend on another non-key column.'
    correctAnswer: false
    explanation: >-
      That is exactly what it forbids: every fact depends on the key, the whole
      key and nothing but the key.
---
