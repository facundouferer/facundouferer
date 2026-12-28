---
course: 'sql'
lesson: 'introduccion-a-bases-de-datos'
slug: 'autoevaluacion-introduccion-a-bases-de-datos'
title: 'Self-assessment: Introduction to databases'
description: 'Eleven questions on tables, rows and columns, the role of SQL and of the management system, the SQLite tool and your first statements.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What is a database management system (DBMS)?'
    options:
      - id: 'a'
        text: 'The language used to write queries.'
      - id: 'b'
        text: 'The program that stores the database, protects it and answers queries.'
      - id: 'c'
        text: 'The set of related data you want to keep.'
      - id: 'd'
        text: 'A special table that describes the other tables.'
    correctOptionId: 'b'
    explanation: >-
      The DBMS is the program: SQLite or PostgreSQL, for example. The language
      is SQL, and the set of related data is the database.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'SQL is declarative: you describe what you want and the DBMS decides how to get it.'
    correctAnswer: true
    explanation: >-
      A query states the result you are after. The management system decides the
      steps to read the file and build that result.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does the last query show?'
    # check: prints "9500|Hopscotch"
    code: |-
      CREATE TABLE books (id INTEGER, title TEXT, price INTEGER);
      INSERT INTO books (id, title, price) VALUES (1, 'Hopscotch', 9500);
      SELECT price, title FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'One row with `Hopscotch` and then `9500`.'
      - id: 'b'
        text: 'One row with `1`, `Hopscotch` and `9500`.'
      - id: 'c'
        text: 'One row with `9500` and then `Hopscotch`.'
      - id: 'd'
        text: 'Two rows: one with `9500` and one with `Hopscotch`.'
    correctOptionId: 'c'
    explanation: >-
      Columns come out in the order you ask for them, not the order they were
      declared. The table has one row, so the result has one row.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Inside the `sqlite3` program, which of these lines is a tool command rather than an SQL statement?'
    options:
      - id: 'a'
        text: '`.mode column`'
      - id: 'b'
        text: '`SELECT title FROM books;`'
      - id: 'c'
        text: '`CREATE TABLE customers (id INTEGER);`'
      - id: 'd'
        text: '`INSERT INTO customers (id) VALUES (1);`'
    correctOptionId: 'a'
    explanation: >-
      Tool commands start with a dot and take no semicolon. The other lines are
      SQL statements and end with `;`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'The last statement fails. How do you fix it?'
    # check: error "no such column: Hopscotch"
    code: |-
      CREATE TABLE books (id INTEGER, title TEXT);
      INSERT INTO books (id, title) VALUES (1, Hopscotch);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Put the number `1` between single quotes.'
      - id: 'b'
        text: 'Write `INSERT` in lowercase.'
      - id: 'c'
        text: 'Remove the column list `(id, title)`.'
      - id: 'd'
        text: 'Write the text between single quotes: `''Hopscotch''`.'
    correctOptionId: 'd'
    explanation: >-
      Without quotes, SQLite reads `Hopscotch` as a column name, and there is no
      such column. Text goes between single quotes; numbers have no quotes.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'If this statement runs without errors, the tool shows no message at all.'
    # check: output ""
    code: |-
      CREATE TABLE customers (
          id   INTEGER,
          name TEXT
      );
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      In SQLite, silence means everything went well. Line breaks do not matter:
      the statement ends at the `;`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'In a `books` table of a relational database, what does a row represent?'
    options:
      - id: 'a'
        text: 'A named piece of data that every book has, such as the price.'
      - id: 'b'
        text: 'The kind of thing the whole table describes.'
      - id: 'c'
        text: 'A concrete case: one particular book.'
      - id: 'd'
        text: 'A separate file holding the database.'
    correctOptionId: 'c'
    explanation: >-
      Each row is a concrete case. The named piece of data shared by all rows is
      a column.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'A table guarantees that its rows are always returned in the order they were loaded.'
    correctAnswer: false
    explanation: >-
      A table has no guaranteed order. Rows coming out the way you loaded them
      is not a promise.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program show?'
    # check: output "9500"
    code: |-
      CREATE TABLE books (title TEXT, price INTEGER);
      INSERT INTO books (title, price) VALUES ('Hopscotch', 9500);
      -- SELECT title FROM books;
      SELECT price FROM books;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Hopscotch` and `9500`, on two lines.'
      - id: 'b'
        text: 'Only `9500`.'
      - id: 'c'
        text: 'Only `Hopscotch`.'
      - id: 'd'
        text: 'An error, because of the line starting with `--`.'
    correctOptionId: 'b'
    explanation: >-
      Two hyphens start a comment: SQLite ignores that line, so only the price
      query runs.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'You open the tool by typing just `sqlite3`, create tables and exit. What happens to that data?'
    options:
      - id: 'a'
        text: 'It disappears, because the database lived only in memory.'
      - id: 'b'
        text: 'It is saved in a file called `bookshop.db`.'
      - id: 'c'
        text: 'It stays on a server that SQLite starts in the background.'
      - id: 'd'
        text: 'It is saved as a text file in the current folder.'
    correctOptionId: 'a'
    explanation: >-
      Without a file name the database lives in memory. To keep it, open it with
      a file, as in `sqlite3 bookshop.db`. SQLite uses no server.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'The last statement fails because the keywords are in lowercase.'
    # check: output "Hopscotch"
    code: |-
      CREATE TABLE books (title TEXT);
      INSERT INTO books (title) VALUES ('Hopscotch');
      select title from books;
    codeLanguage: 'sql'
    correctAnswer: false
    explanation: >-
      Keywords are not case sensitive. Writing them in capitals is only a
      reading convention.
---
