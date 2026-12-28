---
course: 'sql'
lesson: 'claves-y-relaciones'
slug: 'autoevaluacion-claves-y-relaciones'
title: 'Self-assessment: Keys and relationships'
description: 'Eleven questions on primary and foreign keys, one-to-many, many-to-many and one-to-one relationships, and ON DELETE actions.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Which one is an example of a surrogate key?'
    options:
      - id: 'a'
        text: 'The ISBN of a book.'
      - id: 'b'
        text: 'An `id` number with no meaning of its own.'
      - id: 'c'
        text: 'The full name of an author.'
      - id: 'd'
        text: 'The pair made of title and publication year.'
    correctOptionId: 'b'
    explanation: >-
      A surrogate key has no meaning in the real world. The others are natural
      keys: data that can change or be missing.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What happens with the last insert?'
    # check: error "FOREIGN KEY constraint failed"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE authors (id INTEGER PRIMARY KEY);
      CREATE TABLE books (author_id INTEGER REFERENCES authors(id));
      INSERT INTO authors (id) VALUES (1);
      INSERT INTO books (author_id) VALUES (99);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'The book is stored and author 99 is created.'
      - id: 'b'
        text: 'The book is stored with `author_id` set to `NULL`.'
      - id: 'c'
        text: 'It fails, because author 99 does not exist.'
      - id: 'd'
        text: 'The book is stored with a broken reference.'
    correctOptionId: 'c'
    explanation: >-
      With foreign keys turned on, the referenced value must exist in the parent
      table.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'SQLite checks foreign keys by default, without turning anything on.'
    correctAnswer: false
    explanation: >-
      You have to run `PRAGMA foreign_keys = ON` on each connection. PostgreSQL
      always checks them.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Each author writes many books and each book has one author. Where does the foreign key go?'
    options:
      - id: 'a'
        text: 'In `books`, with the identifier of its author.'
      - id: 'b'
        text: 'In `authors`, with the list of identifiers of their books.'
      - id: 'c'
        text: 'In `authors`, with the identifier of a single book.'
      - id: 'd'
        text: 'In a third table with no keys.'
    correctOptionId: 'a'
    explanation: >-
      The foreign key goes on the "many" side. Storing lists in one column is a
      mistake.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does the last query show?'
    # check: output "0"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE orders (id INTEGER PRIMARY KEY);
      CREATE TABLE order_items (
          order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE
      );
      INSERT INTO orders (id) VALUES (1);
      INSERT INTO order_items (order_id) VALUES (1), (1);
      DELETE FROM orders WHERE id = 1;
      SELECT COUNT(*) FROM order_items;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`2`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: 'Nothing: the `DELETE` fails.'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'd'
    explanation: >-
      `ON DELETE CASCADE` deletes the child rows along with the parent row.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What happens with the `DELETE`?'
    # check: error "FOREIGN KEY constraint failed"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE authors (id INTEGER PRIMARY KEY);
      CREATE TABLE books (
          author_id INTEGER REFERENCES authors(id) ON DELETE RESTRICT
      );
      INSERT INTO authors (id) VALUES (1);
      INSERT INTO books (author_id) VALUES (1);
      DELETE FROM authors WHERE id = 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'The author and their book are both deleted.'
      - id: 'b'
        text: 'It fails, because the author still has a book.'
      - id: 'c'
        text: 'The author is deleted and `author_id` becomes `NULL`.'
      - id: 'd'
        text: 'The author is deleted and `author_id` stays at `1`.'
    correctOptionId: 'b'
    explanation: >-
      `RESTRICT` does not allow deleting a parent row while children exist.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'The last query shows `NULL`.'
    # check: output "NULL"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE authors (id INTEGER PRIMARY KEY);
      CREATE TABLE books (
          author_id INTEGER REFERENCES authors(id) ON DELETE SET NULL
      );
      INSERT INTO authors (id) VALUES (1);
      INSERT INTO books (author_id) VALUES (1);
      DELETE FROM authors WHERE id = 1;
      SELECT author_id FROM books;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `SET NULL` keeps the child row and sets its foreign key to `NULL`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'An order has several books and a book appears in several orders. How do you model it?'
    options:
      - id: 'a'
        text: 'With a `books` column in `orders` that stores `''1,3''`.'
      - id: 'b'
        text: 'With an `order_id` foreign key in the `books` table.'
      - id: 'c'
        text: 'With a junction table that has one row per pair.'
      - id: 'd'
        text: 'With a `UNIQUE` foreign key in the `orders` table.'
    correctOptionId: 'c'
    explanation: >-
      Many-to-many needs a junction table, usually with a composite primary key
      made of the two foreign keys.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'The second insert fails, because it repeats the same pair of `order_id` and `book_id`.'
    # check: error "UNIQUE constraint failed"
    code: |-
      CREATE TABLE order_items (
          order_id INTEGER, book_id INTEGER, quantity INTEGER,
          PRIMARY KEY (order_id, book_id)
      );
      INSERT INTO order_items (order_id, book_id, quantity) VALUES (1, 3, 1);
      INSERT INTO order_items (order_id, book_id, quantity) VALUES (1, 3, 2);
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      A composite primary key requires the pair to be unique, even if the
      quantity differs.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'How do you get a one-to-one relationship?'
    options:
      - id: 'a'
        text: 'With a foreign key that is also `UNIQUE`.'
      - id: 'b'
        text: 'With a foreign key that also has `ON DELETE CASCADE`.'
      - id: 'c'
        text: 'With a junction table that has a composite key.'
      - id: 'd'
        text: 'With two primary keys in the same table.'
    correctOptionId: 'a'
    explanation: >-
      `UNIQUE` stops two rows from pointing at the same parent row. Besides, a
      table has at most one primary key.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'In SQLite, `AUTOINCREMENT` prevents reusing the numbers of rows that were deleted.'
    correctAnswer: true
    explanation: >-
      Without `AUTOINCREMENT`, an `INTEGER PRIMARY KEY` column may reuse numbers
      of rows deleted at the end; adding it prevents that, at an extra cost.
---
