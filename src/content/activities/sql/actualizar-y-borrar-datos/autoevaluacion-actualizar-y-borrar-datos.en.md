---
course: 'sql'
lesson: 'actualizar-y-borrar-datos'
slug: 'autoevaluacion-actualizar-y-borrar-datos'
title: 'Self-assessment: Updating and deleting data'
description: 'Eleven questions on UPDATE, DELETE, the risk of omitting WHERE, RETURNING, constraints and soft delete.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does the last query show?'
    # check: output "15"
    code: |-
      CREATE TABLE books (id INTEGER PRIMARY KEY, stock INTEGER);
      INSERT INTO books (id, stock) VALUES (1, 5);
      UPDATE books SET stock = stock + 10 WHERE id = 1;
      SELECT stock FROM books WHERE id = 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`15`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`510`'
    correctOptionId: 'b'
    explanation: >-
      The new value is computed from the one the row had before the change:
      `5 + 10`.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'An `UPDATE` without `WHERE` changes every row in the table.'
    correctAnswer: true
    explanation: >-
      With no condition, the change applies to the whole table. The same happens
      with a `DELETE` without `WHERE`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Which titles remain in the table?'
    # check: output "Bestiario\nHopscotch"
    code: |-
      CREATE TABLE books (title TEXT, stock INTEGER);
      INSERT INTO books (title, stock) VALUES
          ('Hopscotch', 5), ('Ficciones', 0), ('Bestiario', 2);
      DELETE FROM books WHERE stock = 0;
      SELECT title FROM books ORDER BY title;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only `Ficciones`'
      - id: 'b'
        text: '`Bestiario`, `Ficciones` and `Hopscotch`'
      - id: 'c'
        text: '`Bestiario` and `Hopscotch`'
      - id: 'd'
        text: 'None'
    correctOptionId: 'c'
    explanation: >-
      `DELETE` removes the whole rows that meet the condition: only `Ficciones`,
      which has 0 stock.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'You are about to run a `DELETE` with a new condition. What should you do first?'
    options:
      - id: 'a'
        text: 'Run a `SELECT` with the same `WHERE` and review the rows.'
      - id: 'b'
        text: 'Run the `DELETE` without `WHERE` to test the syntax.'
      - id: 'c'
        text: 'Run `DROP TABLE` and create the empty table again.'
      - id: 'd'
        text: 'Add `NOT NULL` to the columns in the condition.'
    correctOptionId: 'a'
    explanation: >-
      A `SELECT` with the same condition shows exactly which rows will be
      affected, without changing anything.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'The goal is to set the price to 100 and the stock to 2. What is the fix?'
    # check: run
    code: |-
      CREATE TABLE books (id INTEGER, price INTEGER, stock INTEGER);
      INSERT INTO books (id, price, stock) VALUES (1, 50, 5);
      UPDATE books SET price = 100 AND stock = 2 WHERE id = 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Replace `AND` with `OR`.'
      - id: 'b'
        text: 'Put `WHERE id = 1` before `SET`.'
      - id: 'c'
        text: 'Repeat `SET` before `stock = 2`, keeping the `AND`.'
      - id: 'd'
        text: 'Separate the two assignments with a comma instead of `AND`.'
    correctOptionId: 'd'
    explanation: >-
      The statement does not fail, but it does not make two changes:
      `100 AND stock = 2` is a single expression stored in `price`. Assignments
      are separated by commas.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'After `DELETE FROM books;` the `books` table no longer exists.'
    correctAnswer: false
    explanation: >-
      `DELETE` without `WHERE` empties the table but keeps it. `DROP TABLE` is
      what removes its structure too.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this statement show?'
    # check: output "9000"
    code: |-
      CREATE TABLE books (title TEXT, price INTEGER);
      INSERT INTO books (title, price) VALUES ('Bestiario', 8000);
      UPDATE books SET price = price + 1000
      WHERE title = 'Bestiario'
      RETURNING price;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`8000`, the previous price.'
      - id: 'b'
        text: '`9000`, the new price.'
      - id: 'c'
        text: '`1000`, the difference.'
      - id: 'd'
        text: 'Nothing: `UPDATE` never returns rows.'
    correctOptionId: 'b'
    explanation: >-
      `RETURNING` gives back the modified rows with their new values.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What happens with the `UPDATE`?'
    # check: error "CHECK constraint failed"
    code: |-
      CREATE TABLE books (
          title TEXT,
          stock INTEGER CHECK (stock >= 0)
      );
      INSERT INTO books (title, stock) VALUES ('Hopscotch', 5), ('Bestiario', 2);
      UPDATE books SET stock = stock - 4;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'It changes `Hopscotch` and leaves `Bestiario` alone.'
      - id: 'b'
        text: 'It changes both rows and `Bestiario` ends at `-2`.'
      - id: 'c'
        text: 'It is cancelled entirely: no row changes.'
      - id: 'd'
        text: 'It changes both rows and `Bestiario` ends at `0`.'
    correctOptionId: 'c'
    explanation: >-
      `Bestiario` would get negative stock. If one row violates a constraint,
      the whole statement is cancelled and nothing is left half done.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'A discontinued book must still appear in old sales. Which approach fits?'
    options:
      - id: 'a'
        text: 'Mark it inactive with an `UPDATE` on an `active` column.'
      - id: 'b'
        text: 'Delete it with `DELETE` using its primary key.'
      - id: 'c'
        text: 'Remove the table with `DROP TABLE` and load the others.'
      - id: 'd'
        text: 'Delete it with `DELETE ... RETURNING` to keep it.'
    correctOptionId: 'a'
    explanation: >-
      This is a soft delete: the row stays and queries filter with
      `WHERE active = 1`. `RETURNING` only shows the rows, it does not keep
      them.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'To change a single row, filtering by the primary key is safer than filtering by the title.'
    correctAnswer: true
    explanation: >-
      A title can be repeated; the primary key identifies exactly one row.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Which `id` values does the last query show?'
    # check: output "1\n2"
    code: |-
      CREATE TABLE books (id INTEGER PRIMARY KEY, genre TEXT);
      INSERT INTO books (id, genre) VALUES (1, 'novel'), (2, NULL);
      DELETE FROM books WHERE genre = NULL;
      SELECT id FROM books ORDER BY id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only `1`.'
      - id: 'b'
        text: 'Only `2`.'
      - id: 'c'
        text: 'None.'
      - id: 'd'
        text: '`1` and `2`.'
    correctOptionId: 'd'
    explanation: >-
      `genre = NULL` is never true, so the `DELETE` removes no row. To delete the
      one with no genre, use `IS NULL`.
---
