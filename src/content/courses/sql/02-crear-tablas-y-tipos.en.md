---
title: 'Creating tables and data types'
course: 'sql'
slug: 'crear-tablas-y-tipos'
description: 'Define tables with types, primary keys and constraints, understand type affinity in SQLite and use STRICT tables when you want rigor.'
order: 2
lang: 'en'
published: true
---

In [Introduction to databases](/en/courses/sql/introduccion-a-bases-de-datos) you created a minimal table and loaded rows into it. The open problem is that nothing stopped you from storing nonsense: a book with no title, two books with the same identifier or a negative price. Here you will see how the table definition protects the data.

## Objectives

- Choose a type for each column and understand type affinity in SQLite.
- Declare constraints: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `DEFAULT` and `CHECK`.
- Use `STRICT` tables.
- Remove a table with `DROP TABLE`.

## Data types

SQLite stores each value in one of five **storage classes**: `NULL` (missing data), `INTEGER` (whole number), `REAL` (approximate decimal), `TEXT` (text) and `BLOB` (bytes, for example an image).

There is no type for dates or for true/false. Dates are usually stored as `'YYYY-MM-DD'` text, which sorts the same way real dates do. Booleans are stored as `0` and `1`.

PostgreSQL has its own types such as `DATE`, `BOOLEAN`, `VARCHAR(n)` and `NUMERIC(10, 2)`. For money use `NUMERIC` in PostgreSQL; in SQLite, an integer in the smallest unit (cents, or whole currency units as in our examples) avoids the rounding errors of `REAL`.

## Type affinity

In almost every system, the declared type is mandatory. In SQLite, by default, it is a **preference** called affinity: it tries to convert the value, and if it cannot, it stores it anyway.

```sql
CREATE TABLE test (
    quantity INTEGER
);
INSERT INTO test (quantity) VALUES (10);
INSERT INTO test (quantity) VALUES ('25');
INSERT INTO test (quantity) VALUES ('many');
SELECT * FROM test;
```

Result:

```text
quantity
--------
      10
      25
many
```

The text `'25'` became the number 25, but `'many'` stayed as text inside an "integer" column. PostgreSQL would have rejected that row.

## STRICT tables

Since SQLite 3.37 you can enforce types by adding `STRICT` at the end. Only `INTEGER`, `REAL`, `TEXT`, `BLOB` and `ANY` are allowed:

```sql
CREATE TABLE strict_test (
    quantity INTEGER
) STRICT;
INSERT INTO strict_test (quantity) VALUES ('25');
SELECT * FROM strict_test;
```

Result:

```text
quantity
--------
      25
```

The text `'25'` can be converted without losing information, so it is accepted. The next statement, on the other hand, fails on purpose:

<!-- check: skip -->
```sql
INSERT INTO strict_test (quantity) VALUES ('many');
```

```text
Error: cannot store TEXT value in INTEGER column strict_test.quantity
```

## Constraints

**Constraints** are rules the DBMS checks on every change. This is the books table we will use as a base:

```sql
CREATE TABLE books (
    id    INTEGER PRIMARY KEY,
    title TEXT    NOT NULL,
    isbn  TEXT    UNIQUE,
    price INTEGER NOT NULL CHECK (price > 0),
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);
INSERT INTO books (title, isbn, price) VALUES ('Hopscotch', 'A-1', 15000);
INSERT INTO books (title, price, stock) VALUES ('Ficciones', 11000, 4);
SELECT * FROM books;
```

Result:

```text
id    title    isbn  price  stock
--  ---------  ----  -----  -----
 1  Hopscotch  A-1   15000      0
 2  Ficciones  NULL  11000      4
```

Notice what happened without you asking:

- `id` numbered itself (1, 2). In SQLite, an `INTEGER PRIMARY KEY` column automatically takes a free number when you give none.
- `stock` used its `DEFAULT` value in the first row.
- `isbn` stayed `NULL` in the second one. `UNIQUE` allows several `NULL`s, because two unknown values are not considered equal.

Each constraint does the following:

| Constraint | Guarantees |
| --- | --- |
| `PRIMARY KEY` | identifies each row without repeating |
| `NOT NULL` | the value is required |
| `UNIQUE` | values do not repeat |
| `CHECK (condition)` | the condition must hold |
| `DEFAULT value` | value used when you give none |

In PostgreSQL, automatic numbering is declared as `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY`, the form of the SQL standard. In SQLite, `INTEGER PRIMARY KEY` is enough.

This row violates `CHECK`, so it is not stored:

<!-- check: skip -->
```sql
INSERT INTO books (title, price) VALUES ('No price', -100);
```

```text
Error: CHECK constraint failed: price > 0
```

## Removing and recreating

`DROP TABLE` removes the table **and all its data**. `IF EXISTS` avoids the error when it does not exist:

```sql
DROP TABLE IF EXISTS test;
DROP TABLE IF EXISTS strict_test;
```

If you try to create a table that already exists you get an error; with `CREATE TABLE IF NOT EXISTS` it is silently skipped, even if the existing table has a different structure.

## Common mistakes

- **Believing `INTEGER` prevents storing text.** Without `STRICT`, SQLite allows it.
- **Thinking `UNIQUE` prevents several `NULL`s.** It does not; add `NOT NULL` if the value is required.
- **Using `REAL` for money.** Binary decimals accumulate errors; use integers in SQLite or `NUMERIC` in PostgreSQL.
- **Running `DROP TABLE` without a backup.** It asks for no confirmation.

## Summary

- Every column has a type, but in SQLite it is an affinity except in `STRICT` tables.
- Constraints make the database reject invalid data.
- `INTEGER PRIMARY KEY` numbers itself in SQLite; PostgreSQL uses `GENERATED ALWAYS AS IDENTITY`.
- Dates are stored as `YYYY-MM-DD` text.

## Practice exercises

### Exercise 1: customers table

Create `customers` with an auto-numbered `id`, a required `name` and a unique `email`. Add Ana and Bruno (with no email) and show them.

<details><summary>Show solution</summary>

```sql
CREATE TABLE customers (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL,
    email TEXT UNIQUE
);
INSERT INTO customers (name, email) VALUES ('Ana Ruiz', 'ana@example.com');
INSERT INTO customers (name) VALUES ('Bruno Díaz');
SELECT * FROM customers;
```

Result:

```text
id     name          email
--  ----------  ---------------
 1  Ana Ruiz    ana@example.com
 2  Bruno Díaz  NULL
```

</details>

### Exercise 2: default value and CHECK

Create `offers` with a required `book` and an integer `discount` between 0 and 100, defaulting to 10. Use two `CHECK` conditions. Load an offer without giving a discount.

<details><summary>Show solution</summary>

```sql
CREATE TABLE offers (
    book     TEXT NOT NULL,
    discount INTEGER NOT NULL DEFAULT 10
        CHECK (discount >= 0)
        CHECK (discount <= 100)
);
INSERT INTO offers (book) VALUES ('Hopscotch');
SELECT * FROM offers;
```

Result:

```text
  book     discount
---------  --------
Hopscotch        10
```

</details>

### Exercise 3: strict table

Create `reviews` as a `STRICT` table, with `book` (text) and `stars` (integer from 1 to 5), and add a 5-star review.

<details><summary>Show solution</summary>

```sql
CREATE TABLE reviews (
    book  TEXT NOT NULL,
    stars INTEGER NOT NULL CHECK (stars >= 1) CHECK (stars <= 5)
) STRICT;
INSERT INTO reviews (book, stars) VALUES ('Ficciones', 5);
SELECT * FROM reviews;
```

Result:

```text
  book     stars
---------  -----
Ficciones      5
```

</details>
