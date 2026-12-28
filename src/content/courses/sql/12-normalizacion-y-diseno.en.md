---
title: 'Normalization and design'
course: 'sql'
slug: 'normalizacion-y-diseno'
description: 'Spot anomalies caused by repeated data and apply first, second and third normal form to design clear tables starting from a spreadsheet.'
order: 12
lang: 'en'
published: true
---

In [Window functions](/en/courses/sql/funciones-de-ventana) you got more out of the data. But the quality of any query depends on how the tables are designed. The problem of this lesson is a sales spreadsheet with repeated data that ends up contradicting itself. **Normalization** is the method to sort it out.

## Objectives

- Recognize insertion, update and deletion anomalies.
- Apply 1NF, 2NF and 3NF.
- Move data from a flat table to a normalized design.
- Decide when to denormalize.

## The problematic table

This is how much data arrives. One row per order, with the books in a single column:

```text
order | customer | city    | books
------+----------+---------+---------------------------
    1 | Ana      | Córdoba | Hopscotch x1, Ficciones x2
    2 | Ana      | Córdoba | Hopscotch x1
    3 | Bruno    | Rosario | Pedro Páramo x1
```

Its problems:

- **Update:** if Ana moves, several rows must change; missing one leaves two cities.
- **Insertion:** you cannot record a book nobody bought.
- **Deletion:** deleting order 3 loses the fact that Bruno exists.

## First normal form (1NF)

Each column must hold **a single value** (atomic) and there must be no repeating groups. We split the books into rows, with a key `(order_id, book)`:

```sql
CREATE TABLE flat_sales (
    order_id INTEGER NOT NULL,
    book     TEXT    NOT NULL,
    quantity INTEGER NOT NULL,
    price    INTEGER NOT NULL,
    customer TEXT    NOT NULL,
    city     TEXT    NOT NULL,
    PRIMARY KEY (order_id, book)
);
INSERT INTO flat_sales VALUES
    (1, 'Hopscotch', 1, 15000, 'Ana', 'Córdoba'),
    (1, 'Ficciones', 2, 11000, 'Ana', 'Córdoba'),
    (2, 'Hopscotch', 1, 15000, 'Ana', 'Córdoba'),
    (3, 'Pedro Páramo', 1, 9500, 'Bruno', 'Rosario');
```

Here `price` is the catalog price of the book.

## Second normal form (2NF)

It is in 1NF and no non-key column depends on **only part** of a composite key. With the key `(order_id, book)`:

- `customer` and `city` depend only on `order_id`;
- `price` depends only on `book`;
- `quantity` depends on both.

Each partial dependency asks for its own table.

## Third normal form (3NF)

It is in 2NF and no non-key column depends on another non-key column. In our orders, `city` depends on the **customer**, not on the order. Customers go apart.

A rule to remember: every piece of data depends on the key, the whole key and nothing but the key.

## The normalized design

```sql
CREATE TABLE customers (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    city TEXT NOT NULL
);
CREATE TABLE books (
    id    INTEGER PRIMARY KEY,
    title TEXT NOT NULL UNIQUE,
    price INTEGER NOT NULL
);
CREATE TABLE orders (
    id          INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(id)
);
CREATE TABLE order_items (
    order_id   INTEGER NOT NULL REFERENCES orders(id),
    book_id    INTEGER NOT NULL REFERENCES books(id),
    quantity   INTEGER NOT NULL CHECK (quantity > 0),
    unit_price INTEGER NOT NULL,
    PRIMARY KEY (order_id, book_id)
);
```

`INSERT ... SELECT` copies the result of a query into another table, so we migrate without retyping the data:

```sql
INSERT INTO customers (name, city) SELECT DISTINCT customer, city FROM flat_sales;
INSERT INTO books (title, price) SELECT DISTINCT book, price FROM flat_sales;
INSERT INTO orders (id, customer_id)
    SELECT DISTINCT f.order_id, c.id
    FROM flat_sales AS f
    JOIN customers AS c ON c.name = f.customer;
INSERT INTO order_items (order_id, book_id, quantity, unit_price)
    SELECT f.order_id, b.id, f.quantity, f.price
    FROM flat_sales AS f
    JOIN books AS b ON b.title = f.book;
```

Names are used as matching keys because they do not repeat in this example; real data would need cleaning first.

Notice that `unit_price` repeats `books.price` **on purpose**: it is the price charged at that moment, a historical fact different from the current price. It is not redundancy.

With `JOIN` you rebuild the original view:

```sql
SELECT o.id AS order_id, c.name AS customer, b.title AS book, i.quantity
FROM order_items AS i
JOIN orders AS o ON o.id = i.order_id
JOIN customers AS c ON c.id = o.customer_id
JOIN books AS b ON b.id = i.book_id
ORDER BY o.id, book;
```

Result:

```text
order_id  customer      book      quantity
--------  --------  ------------  --------
       1  Ana       Ficciones            2
       1  Ana       Hopscotch            1
       2  Ana       Hopscotch            1
       3  Bruno     Pedro Páramo         1
```

Now moving Ana is a single change:

```sql
UPDATE customers SET city = 'Salta' WHERE name = 'Ana';
SELECT name, city FROM customers ORDER BY name;
```

Result:

```text
name    city
-----  -------
Ana    Salta
Bruno  Rosario
```

## From problem to design

1. Identify **entities** (customer, book, order) and their attributes.
2. Define the relationships and their cardinality.
3. Choose keys and constraints.
4. Check the normal forms.

**Denormalizing** (storing derived or repeated data) can speed up reads, but forces you to keep it consistent. Do it only after measuring a real problem.

## Common mistakes

- **Comma-separated lists** in a column.
- **Repeated columns** such as `book1`, `book2`, `book3`.
- **Mistaking a historical price for redundancy.**
- **Denormalizing from the start**, with no measurements.

## Summary

- Repetition produces anomalies.
- 1NF: atomic values; 2NF: no partial dependencies; 3NF: no dependencies between non-keys.
- `INSERT ... SELECT` migrates data.
- Deliberate redundancy needs a justification.

## Practice exercises

### Exercise 1: spot the violation

A table `employees(id, name, branch, branch_phone)`: which normal form does it break and how do you fix it?

<details><summary>Show solution</summary>

It breaks 3NF: `branch_phone` depends on `branch`, not on the key `id`. Split it into `branches(name, phone)` and have `employees` keep a foreign key.

```sql
CREATE TABLE branches (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL,
    phone TEXT NOT NULL
);
CREATE TABLE employees (
    id        INTEGER PRIMARY KEY,
    name      TEXT NOT NULL,
    branch_id INTEGER NOT NULL REFERENCES branches(id)
);
```

</details>

### Exercise 2: total per order

With the normalized design, compute the total of each order using the price charged.

<details><summary>Show solution</summary>

```sql
SELECT order_id, SUM(quantity * unit_price) AS total
FROM order_items
GROUP BY order_id
ORDER BY order_id;
```

Result:

```text
order_id  total
--------  -----
       1  37000
       2  15000
       3   9500
```

</details>

### Exercise 3: change a price

Raise `Hopscotch` to 17000 in `books` and show that the total of order 2 does not change.

<details><summary>Show solution</summary>

```sql
UPDATE books SET price = 17000 WHERE title = 'Hopscotch';
SELECT SUM(quantity * unit_price) AS order_2_total
FROM order_items
WHERE order_id = 2;
```

Result:

```text
order_2_total
-------------
        15000
```

The order keeps the price it was sold at.

</details>
