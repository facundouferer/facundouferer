---
title: 'Keys and relationships'
course: 'sql'
slug: 'claves-y-relaciones'
description: 'Relate tables with primary and foreign keys, model one-to-many and many-to-many links, and decide what happens when a referenced row is deleted.'
order: 8
lang: 'en'
published: true
---

In [Aggregations and GROUP BY](/en/courses/sql/agregaciones-y-group-by) you summarized a single table. In it, every book repeated the name of its author. If the author is misspelled in one row, it becomes "another author", and there is nowhere to keep their country. The solution is to split the data into tables and **relate** them with keys.

## Objectives

- Tell apart primary, natural, surrogate and composite keys.
- Declare foreign keys and enable their enforcement in SQLite.
- Model one-to-many and many-to-many relationships.
- Choose what happens when a referenced row is deleted or changed.

## Primary keys

A **primary key** identifies each row: it is unique and cannot be `NULL`. Each table has at most one, made of one or several columns.

- **Natural:** a real-world value, such as the ISBN. It may change or be missing.
- **Surrogate:** a number with no meaning, such as `id`. It is the usual choice.

In SQLite, an `INTEGER PRIMARY KEY` column is the internal identifier of the row and numbers itself; it may reuse the numbers of rows deleted at the end. Adding `AUTOINCREMENT` prevents reuse, at an extra cost. In PostgreSQL the standard form is `GENERATED ALWAYS AS IDENTITY`.

Watch out for a SQLite quirk: in ordinary tables, a primary key that is not `INTEGER` accepts `NULL`. Declare `NOT NULL` in that case.

## Foreign keys

A **foreign key** is a column whose values must exist in the primary key (or a unique column) of another table. This guarantees there are no broken references.

SQLite **does not check them by default**. You must enable it on every connection:

```sql
PRAGMA foreign_keys = ON;
```

PostgreSQL always checks them.

## One-to-many

An author writes many books; each book, in our model, has one author. The foreign key goes on the **many** side:

```sql
CREATE TABLE authors (
    id      INTEGER PRIMARY KEY,
    name    TEXT NOT NULL UNIQUE,
    country TEXT NOT NULL
);
CREATE TABLE books (
    id        INTEGER PRIMARY KEY,
    title     TEXT    NOT NULL,
    author_id INTEGER NOT NULL REFERENCES authors(id) ON DELETE RESTRICT,
    price     INTEGER NOT NULL
);
INSERT INTO authors (id, name, country) VALUES
    (1, 'Julio Cortázar', 'Argentina'),
    (2, 'Juan Rulfo', 'Mexico');
INSERT INTO books (title, author_id, price) VALUES
    ('Hopscotch', 1, 15000),
    ('Bestiary', 1, 8000),
    ('Pedro Páramo', 2, 9500);
SELECT * FROM books;
```

Result:

```text
id     title      author_id  price
--  ------------  ---------  -----
 1  Hopscotch             1  15000
 2  Bestiary              1   8000
 3  Pedro Páramo          2   9500
```

Each book stores only the number of its author. The country lives in a single place. In the next lesson you will see how to bring both tables together in one result.

This insert fails because there is no author 99:

<!-- check: skip -->
```sql
INSERT INTO books (title, author_id, price) VALUES ('Ghost', 99, 1000);
```

```text
Error: FOREIGN KEY constraint failed
```

## ON DELETE and ON UPDATE

The action decides what happens to the child rows when the parent row changes or is deleted:

| Action | Effect on child rows |
| --- | --- |
| `RESTRICT` / `NO ACTION` | blocks the delete while children exist (the default is `NO ACTION`) |
| `CASCADE` | deletes or updates them too |
| `SET NULL` | sets the foreign key to `NULL` |

Because of `RESTRICT`, deleting Cortázar fails while he has books:

<!-- check: skip -->
```sql
DELETE FROM authors WHERE id = 1;
```

```text
Error: FOREIGN KEY constraint failed
```

## Many-to-many

An order contains several books and each book appears in many orders. One foreign key is not enough: you need a **junction table** with one row per pair. Its primary key is **composite**:

```sql
CREATE TABLE orders (
    id         INTEGER PRIMARY KEY,
    customer   TEXT NOT NULL,
    order_date TEXT NOT NULL
);
CREATE TABLE order_items (
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    book_id  INTEGER NOT NULL REFERENCES books(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, book_id)
);
INSERT INTO orders (id, customer, order_date) VALUES (1, 'Ana', '2025-06-01'), (2, 'Bruno', '2025-06-02');
INSERT INTO order_items (order_id, book_id, quantity) VALUES (1, 1, 1), (1, 3, 2), (2, 1, 1);
SELECT * FROM order_items ORDER BY order_id, book_id;
```

Result:

```text
order_id  book_id  quantity
--------  -------  --------
       1        1         1
       1        3         2
       2        1         1
```

The composite key prevents repeating the same book in the same order. With `ON DELETE CASCADE`, deleting an order removes its items:

```sql
DELETE FROM orders WHERE id = 1;
SELECT * FROM order_items ORDER BY order_id, book_id;
```

Result:

```text
order_id  book_id  quantity
--------  -------  --------
       2        1         1
```

A **one-to-one** relationship is achieved with a foreign key that is also `UNIQUE`.

## Common mistakes

- **Forgetting `PRAGMA foreign_keys = ON`** in SQLite: broken references are accepted.
- **Putting the foreign key on the "one" side.**
- **Storing lists in a column** such as `'1,3'` instead of using a junction table.
- **Using `CASCADE` without thinking**: one delete can take much data with it.

## Summary

- A primary key identifies; a foreign key references.
- In SQLite foreign keys must be enabled.
- One-to-many: key on the many side. Many-to-many: junction table.
- `ON DELETE` defines whether to block, propagate or nullify.

## Practice exercises

### Exercise 1: reviews

Create `reviews` with a foreign key to `books` (with `ON DELETE CASCADE`) and a score from 1 to 5. Add one and show it.

<details><summary>Show solution</summary>

```sql
CREATE TABLE reviews (
    id      INTEGER PRIMARY KEY,
    book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    score   INTEGER NOT NULL CHECK (score BETWEEN 1 AND 5)
);
INSERT INTO reviews (book_id, score) VALUES (2, 4);
SELECT * FROM reviews;
```

Result:

```text
id  book_id  score
--  -------  -----
 1        2      4
```

</details>

### Exercise 2: delete a reviewed book

Delete book 2 and check that its review is gone.

<details><summary>Show solution</summary>

```sql
DELETE FROM books WHERE id = 2;
SELECT COUNT(*) AS remaining_reviews FROM reviews;
```

Result:

```text
remaining_reviews
-----------------
                0
```

Book 2 was in no order; if it had been, the foreign key of `order_items` would have blocked the delete.

</details>

### Exercise 3: units per book

On `order_items`, show how many units of each `book_id` were ordered.

<details><summary>Show solution</summary>

```sql
SELECT book_id, SUM(quantity) AS units
FROM order_items
GROUP BY book_id
ORDER BY book_id;
```

Result:

```text
book_id  units
-------  -----
      1      1
```

</details>
