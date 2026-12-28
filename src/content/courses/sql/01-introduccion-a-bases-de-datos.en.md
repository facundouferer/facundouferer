---
title: 'Introduction to databases'
course: 'sql'
slug: 'introduccion-a-bases-de-datos'
description: 'What a relational database is, what role SQL plays and how to write your first statements with SQLite without setting up any server.'
order: 1
lang: 'en'
published: true
---

This is the start of the course, so there is no previous lesson: we begin from zero. The problem is very common: a bookshop needs to keep its books and customers, find them quickly and neither lose nor duplicate data. A spreadsheet or a text file works at first, but becomes fragile when the data grows, when pieces of it relate to each other or when several people use it at once.

## Objectives

- Explain what a database, a database management system, a table, a row and a column are.
- Know what SQL is and how it differs from the program that runs it.
- Open SQLite and configure how it shows results.
- Create a small table, add data to it and read it back.

## Databases and management systems

A **database** is an organized collection of related data. The program that stores it, protects it and answers queries is the **database management system** (DBMS). PostgreSQL, MySQL, SQL Server, Oracle and SQLite are examples.

In **relational** databases the information is organized in **tables**:

- A **table** describes one kind of thing: books, customers, orders.
- Each **column** is one piece of data about that thing, with a name: title, price.
- Each **row** is a concrete case: one particular book.

```text
books
id | title       | price
---+-------------+------
 1 | Hopscotch   | 15000
 2 | Ficciones   | 11000
```

## SQL: the language

**SQL** (*Structured Query Language*) is the language you use to ask a relational database for things. It is **declarative**: you describe *what* you want and the DBMS decides *how* to get it.

SQL has an international standard, but every system has its own **dialect**, with extensions and gaps. In this course we use **SQLite**, which keeps the whole database in a single file and needs no server. When PostgreSQL behaves differently, we point it out.

## Setting up SQLite

SQLite comes preinstalled on macOS and on many Linux distributions; on Windows you can download the tools from its official site. From a terminal, this command opens (or creates) a database file:

```bash
sqlite3 bookshop.db
```

Inside the program, lines that start with a dot are **commands of the tool**, not SQL, and take no semicolon. These three give you the same result format you will see in the course:

```text
.headers on
.mode column
.nullvalue NULL
```

`.headers on` shows the column names, `.mode column` aligns them and `.nullvalue NULL` writes `NULL` where data is missing. The exact alignment may vary between versions: recent ones align numbers to the right. To exit, use `.quit`.

## Your first table

Every SQL statement ends with a semicolon. First we create a table called `books` with three columns, giving the type of each:

```sql
CREATE TABLE books (
    id    INTEGER,
    title TEXT,
    price INTEGER
);
```

Nothing is printed: in SQLite, silence means everything went well. `INTEGER` is a whole number and `TEXT` is text. The next lessons cover types in detail.

Now we add three rows. Text goes between **single quotes**; numbers have no quotes:

```sql
INSERT INTO books (id, title, price) VALUES (1, 'Hopscotch', 15000);
INSERT INTO books (id, title, price) VALUES (2, 'Ficciones', 11000);
INSERT INTO books (id, title, price) VALUES (3, 'Pedro Páramo', 9500);
```

To read the data we use `SELECT`. The asterisk means "all columns":

```sql
SELECT * FROM books;
```

Result:

```text
id     title      price
--  ------------  -----
 1  Hopscotch     15000
 2  Ficciones     11000
 3  Pedro Páramo   9500
```

You can also ask for only some columns, in whatever order you like:

```sql
SELECT title, price FROM books;
```

Result:

```text
   title      price
------------  -----
Hopscotch     15000
Ficciones     11000
Pedro Páramo   9500
```

The result of a query is another table: it has columns and rows, even though it is not stored anywhere.

## Row order and letter case

A table has no guaranteed order. Here the rows come out in the order you loaded them, but that is not a promise. Later you will use `ORDER BY` to ask for a specific order.

Keywords (`SELECT`, `FROM`) are not case sensitive. Writing them in capitals is a convention that helps reading. Line breaks do not matter either: the statement ends at the `;`.

To annotate your statements, use comments with two hyphens:

```sql
-- This is a comment: SQLite ignores it
SELECT title FROM books;
```

Result:

```text
   title
------------
Hopscotch
Ficciones
Pedro Páramo
```

## Common mistakes

- **Forgetting the semicolon.** The tool shows `...>` and waits for you to finish the statement. Type `;` and press Enter.
- **Using double quotes for text.** In standard SQL, double quotes delimit **names** (of tables or columns). Text goes between single quotes.
- **Typing a semicolon after `.headers on`.** Dot commands are not SQL.
- **Not noticing which file you are in.** If you run `sqlite3` with no file name, the database lives in memory and disappears when you exit.

## Summary

- A relational database stores data in tables of rows and columns.
- SQL is the language; the DBMS is the program that runs it.
- SQLite uses one file and requires no server.
- `CREATE TABLE` defines the table, `INSERT` adds rows and `SELECT` reads them.

## Practice exercises

### Exercise 1: choose columns

Show only the price and the title of the books, in that order.

<details><summary>Show solution</summary>

```sql
SELECT price, title FROM books;
```

Result:

```text
price     title
-----  ------------
15000  Hopscotch
11000  Ficciones
 9500  Pedro Páramo
```

</details>

### Exercise 2: add a book

Add `Bestiary`, with `id` 4 and price 8000, and show the whole table.

<details><summary>Show solution</summary>

```sql
INSERT INTO books (id, title, price) VALUES (4, 'Bestiary', 8000);
SELECT * FROM books;
```

Result:

```text
id     title      price
--  ------------  -----
 1  Hopscotch     15000
 2  Ficciones     11000
 3  Pedro Páramo   9500
 4  Bestiary       8000
```

</details>

### Exercise 3: a customers table

Create a `customers` table with the columns `id` (integer) and `name` (text). Add `Ana Ruiz` and `Bruno Díaz` and read them.

<details><summary>Show solution</summary>

```sql
CREATE TABLE customers (
    id   INTEGER,
    name TEXT
);
INSERT INTO customers (id, name) VALUES (1, 'Ana Ruiz');
INSERT INTO customers (id, name) VALUES (2, 'Bruno Díaz');
SELECT * FROM customers;
```

Result:

```text
id     name
--  ----------
 1  Ana Ruiz
 2  Bruno Díaz
```

</details>
