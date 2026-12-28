---
course: 'sql'
lesson: 'transacciones-vistas-y-seguridad'
slug: 'autoevaluacion-transacciones-vistas-y-seguridad'
title: 'Self-assessment: Transactions, views and security'
description: 'Twelve questions on COMMIT, ROLLBACK and SAVEPOINT, the ACID properties, views, SQL injection and permissions.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does the last query show?'
    # check: output "5"
    code: |-
      CREATE TABLE books (stock INTEGER);
      INSERT INTO books (stock) VALUES (5);
      BEGIN;
      UPDATE books SET stock = 0;
      ROLLBACK;
      SELECT stock FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`NULL`'
      - id: 'd'
        text: 'No rows'
    correctOptionId: 'b'
    explanation: >-
      `ROLLBACK` discards all the changes of the transaction. It does not remove
      rows that existed before `BEGIN` either.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Which price remains at the end?'
    # check: output "200"
    code: |-
      CREATE TABLE books (price INTEGER);
      INSERT INTO books (price) VALUES (100);
      BEGIN;
      UPDATE books SET price = 200;
      SAVEPOINT before_sale;
      UPDATE books SET price = 1;
      ROLLBACK TO before_sale;
      COMMIT;
      SELECT price FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`100`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: '`200`'
      - id: 'd'
        text: '`NULL`'
    correctOptionId: 'c'
    explanation: >-
      `ROLLBACK TO` undoes only what came after the marked point. The change to
      200 is earlier and `COMMIT` confirms it.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'Atomicity means that a transaction is applied completely or not at all.'
    correctAnswer: true
    explanation: >-
      It is the all-or-nothing property.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Which ACID property guarantees that committed data survives a restart?'
    options:
      - id: 'a'
        text: 'Atomicity.'
      - id: 'b'
        text: 'Consistency.'
      - id: 'c'
        text: 'Isolation.'
      - id: 'd'
        text: 'Durability.'
    correctOptionId: 'd'
    explanation: >-
      Durability: once you `COMMIT`, the change stays.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'A view keeps a copy of the data, which does not change when the table changes.'
    # check: output "20"
    code: |-
      CREATE TABLE books (price INTEGER);
      INSERT INTO books (price) VALUES (10);
      CREATE VIEW prices AS SELECT price FROM books;
      UPDATE books SET price = 20;
      SELECT price FROM prices;
    codeLanguage: 'sql'
    correctAnswer: false
    explanation: >-
      A view is a saved query: it is evaluated every time it is used, so it
      shows 20.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What happens with the `UPDATE` on the view in SQLite, without triggers?'
    # check: error "because it is a view"
    code: |-
      CREATE TABLE books (price INTEGER);
      CREATE VIEW prices AS SELECT price FROM books;
      UPDATE prices SET price = 20;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'It fails: views are read-only.'
      - id: 'b'
        text: 'It updates the `books` table.'
      - id: 'c'
        text: 'It updates the view and leaves the table alone.'
      - id: 'd'
        text: 'It turns the view into a table.'
    correctOptionId: 'a'
    explanation: >-
      In SQLite a view cannot be modified directly.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What is the right defence against SQL injection when searching by a name typed by the user?'
    options:
      - id: 'a'
        text: 'Wrap the user text in double quotes when concatenating.'
      - id: 'b'
        text: 'Escape the quotes by hand before concatenating.'
      - id: 'c'
        text: 'Use a parameterized query and pass the value separately.'
      - id: 'd'
        text: 'Save the concatenated query as a view.'
    correctOptionId: 'c'
    explanation: >-
      With parameters, the value travels separately and is never read as SQL.
      Escaping by hand is not a good alternative.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Query parameters can also be used to choose the table name.'
    correctAnswer: false
    explanation: >-
      They work for values. A table or column name is checked against an allowed
      list.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'If an input is `x'' OR ''1''=''1` and the program concatenates it into `WHERE name = ''...''`, what does the query return?'
    # check-setup: "CREATE TABLE users (name TEXT); INSERT INTO users VALUES ('ana'), ('bruno');"
    # check: prints "ana\nbruno"
    code: |-
      SELECT name FROM users
      WHERE name = 'x' OR '1'='1'
      ORDER BY name;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Only a user called `x`.'
      - id: 'b'
        text: 'Every user.'
      - id: 'c'
        text: 'No user.'
      - id: 'd'
        text: 'A syntax error.'
    correctOptionId: 'b'
    explanation: >-
      `'1'='1'` is always true, so the `OR` lets every row through. The user
      text became part of the statement.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does the principle of least privilege ask for?'
    options:
      - id: 'a'
        text: 'That the application use the administration account.'
      - id: 'b'
        text: 'That every user can read every table.'
      - id: 'c'
        text: 'That passwords be as short as possible.'
      - id: 'd'
        text: 'That each user has only the permissions they need.'
    correctOptionId: 'd'
    explanation: >-
      That way, if the account is compromised, the possible damage is smaller.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'SQLite has no users or `GRANT`: access is controlled by file permissions.'
    correctAnswer: true
    explanation: >-
      PostgreSQL does offer roles and `GRANT`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'Outside an explicit transaction, a change stays pending until you write `COMMIT`.'
    correctAnswer: false
    explanation: >-
      Without `BEGIN`, each statement is committed on its own: this is
      *autocommit* mode.
---
