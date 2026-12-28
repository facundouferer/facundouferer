---
title: 'Updating and deleting data'
course: 'sql'
slug: 'actualizar-y-borrar-datos'
description: 'Change and remove rows with UPDATE and DELETE without accidents: test the condition first, use RETURNING and know the risk of forgetting WHERE.'
order: 5
lang: 'en'
published: true
---

In [Filtering with WHERE](/en/courses/sql/filtros-con-where) you learned to pick exactly the rows you care about. That skill now becomes critical: prices rise, copies are sold and some books leave the catalog. The problem is changing or deleting **only** what you should.

## Objectives

- Change data with `UPDATE ... SET`.
- Remove rows with `DELETE FROM`.
- Test the condition before modifying.
- See the affected rows with `RETURNING`.

## Lesson data

```sql
CREATE TABLE books (
    id     INTEGER PRIMARY KEY,
    title  TEXT    NOT NULL,
    author TEXT    NOT NULL,
    price  INTEGER NOT NULL CHECK (price > 0),
    stock  INTEGER NOT NULL CHECK (stock >= 0)
);
INSERT INTO books (title, author, price, stock) VALUES
    ('Hopscotch', 'Cortázar', 15000, 5),
    ('Ficciones', 'Borges', 11000, 0),
    ('Pedro Páramo', 'Rulfo', 9500, 8),
    ('One Hundred Years of Solitude', 'García Márquez', 18000, 3),
    ('Bestiary', 'Cortázar', 8000, 2);
```

## UPDATE

The form is `UPDATE table SET column = value WHERE condition`. The value may use the current value of the column. You can change several columns, separating them with commas:

```sql
UPDATE books
SET price = 16000, stock = stock + 10
WHERE id = 1;

SELECT title, price, stock FROM books WHERE id = 1;
```

Result:

```text
  title    price  stock
---------  -----  -----
Hopscotch  16000     15
```

`stock + 10` is computed with the value the row had before the change. The next lesson covers expressions in detail.

Identifying the row by its primary key (`id`) is the safest way: titles can repeat, the key cannot.

### Look before you change

Before an `UPDATE` or `DELETE`, run a `SELECT` with the same `WHERE` and check which rows come out:

```sql
SELECT title, price FROM books WHERE author = 'Cortázar' ORDER BY title;
```

Result:

```text
  title    price
---------  -----
Bestiary    8000
Hopscotch  16000
```

If they are the ones you expected, make the change. With `RETURNING` the statement itself returns the modified rows, already with their new values:

```sql
UPDATE books
SET price = price + 1000
WHERE author = 'Cortázar'
RETURNING title, price;
```

Result:

```text
  title    price
---------  -----
Hopscotch  17000
Bestiary    9000
```

`RETURNING` exists in SQLite 3.35 or later and in PostgreSQL, but it is not part of the standard. The order in which it returns rows is not guaranteed.

### Without WHERE everything changes

An `UPDATE` without `WHERE` modifies **every** row. This one, which the course does not run, would set stock to zero across the whole catalog:

<!-- check: skip -->
```sql
UPDATE books SET stock = 0;
```

Constraints apply here too. If a change violates them, the whole statement is canceled and no row is left half done. This one fails on purpose, because it would leave negative stock:

<!-- check: skip -->
```sql
UPDATE books SET stock = stock - 4;
```

```text
Error: CHECK constraint failed: stock >= 0
```

## DELETE

`DELETE FROM table WHERE condition` removes whole rows. There are no columns to list:

```sql
DELETE FROM books
WHERE stock = 0
RETURNING id, title;
```

Result:

```text
id    title
--  ---------
 2  Ficciones
```

Check the final result:

```sql
SELECT id, title, stock FROM books ORDER BY id;
```

Result:

```text
id              title              stock
--  -----------------------------  -----
 1  Hopscotch                         15
 3  Pedro Páramo                       8
 4  One Hundred Years of Solitude      3
 5  Bestiary                           2
```

Ficciones is gone. `DELETE` without `WHERE` empties the table but keeps it; `DROP TABLE` also removes its structure. PostgreSQL also offers `TRUNCATE` to empty large tables; SQLite does not have it.

A delete does not undo itself. Keep backups and, as you will see in the lesson `Transactions, views and security`, you can group changes and roll them back before committing them.

### Soft deletion

Sometimes it is better not to delete for real: a discontinued book may still appear in old sales. Then you add an `active` column and "delete" with `UPDATE ... SET active = 0`, filtering later with `WHERE active = 1`.

## Common mistakes

- **Forgetting `WHERE`.** It changes or deletes everything.
- **Using `=` with `NULL` in the condition.** It matches nothing; use `IS NULL`.
- **Filtering by repeatable data** such as the title when you want a single row: use the primary key.
- **Writing `AND` between assignments.** `SET price = 1 AND stock = 2` does not make two changes; separate them with commas.

## Summary

- `UPDATE ... SET ... WHERE` modifies rows; `DELETE FROM ... WHERE` removes them.
- Without `WHERE` the entire table is affected.
- Test the condition with `SELECT` and use `RETURNING` to see the result.
- Constraints cancel the whole statement if any row violates them.

## Practice exercises

### Exercise 1: record a sale

Two copies of `Pedro Páramo` were sold. Subtract them from the stock and show the result.

<details><summary>Show solution</summary>

```sql
UPDATE books
SET stock = stock - 2
WHERE title = 'Pedro Páramo'
RETURNING title, stock;
```

Result:

```text
   title      stock
------------  -----
Pedro Páramo      6
```

</details>

### Exercise 2: selective discount

Subtract 500 from the price of books above 10000 and show the prices sorted by `id`.

<details><summary>Show solution</summary>

```sql
UPDATE books SET price = price - 500 WHERE price > 10000;
SELECT title, price FROM books ORDER BY id;
```

Result:

```text
            title              price
-----------------------------  -----
Hopscotch                      16500
Pedro Páramo                    9500
One Hundred Years of Solitude  17500
Bestiary                        9000
```

</details>

### Exercise 3: withdraw a book

Delete the book with `id` 5 and show which one it was.

<details><summary>Show solution</summary>

```sql
DELETE FROM books WHERE id = 5 RETURNING title;
```

Result:

```text
 title
--------
Bestiary
```

</details>
