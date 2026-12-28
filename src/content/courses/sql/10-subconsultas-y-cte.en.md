---
title: 'Subqueries and CTEs'
course: 'sql'
slug: 'subconsultas-y-cte'
description: 'Use queries inside queries, EXISTS and NOT EXISTS, and organize your reasoning with common table expressions, including recursive ones.'
order: 10
lang: 'en'
published: true
---

In [Joins](/en/courses/sql/joins) you combined tables. Some questions also need an intermediate result: "books more expensive than average" requires computing the average first. That is what **subqueries** and **CTEs** (common table expressions) are for.

## Objectives

- Use scalar and list subqueries.
- Test for existence with `EXISTS` and `NOT EXISTS`.
- Avoid the `NOT IN` with `NULL` trap.
- Write readable queries with `WITH`, including recursive CTEs.

## Lesson data

```sql
CREATE TABLE authors (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
CREATE TABLE books (
    id        INTEGER PRIMARY KEY,
    title     TEXT    NOT NULL,
    author_id INTEGER REFERENCES authors(id),
    price     INTEGER NOT NULL
);
INSERT INTO authors (id, name) VALUES
    (1, 'Cortázar'), (2, 'Rulfo'), (3, 'Borges'), (4, 'Allende');
INSERT INTO books (id, title, author_id, price) VALUES
    (1, 'Hopscotch', 1, 15000),
    (2, 'Bestiary', 1, 8000),
    (3, 'Pedro Páramo', 2, 9500),
    (4, 'Ficciones', 3, 11000),
    (5, 'Lazarillo de Tormes', NULL, 7000);
```

## Scalar subqueries

A subquery that returns **a single row and column** is used as a value:

```sql
SELECT title, price
FROM books
WHERE price > (SELECT AVG(price) FROM books)
ORDER BY price DESC;
```

Result:

```text
  title    price
---------  -----
Hopscotch  15000
Ficciones  11000
```

If a scalar subquery returned several rows, PostgreSQL would raise an error and SQLite would take the first one without warning.

## IN and the NOT IN trap

`IN` compares against the list returned by a subquery:

```sql
SELECT name
FROM authors
WHERE id IN (SELECT author_id FROM books WHERE price < 10000)
ORDER BY name;
```

Result:

```text
  name
--------
Cortázar
Rulfo
```

Now the authors **without** books. This query looks right and returns nothing:

```sql
SELECT name FROM authors
WHERE id NOT IN (SELECT author_id FROM books);
```

The subquery includes a `NULL` (the anonymous book). As you saw in `Filtering with WHERE`, `NOT IN` with an unknown is never true. You must exclude the `NULL`s:

```sql
SELECT name FROM authors
WHERE id NOT IN (SELECT author_id FROM books WHERE author_id IS NOT NULL);
```

Result:

```text
 name
-------
Allende
```

## EXISTS and correlated subqueries

`EXISTS` is true if the subquery returns at least one row. It is **correlated** when it uses columns from the outer query, and conceptually it is evaluated once per row:

```sql
SELECT a.name
FROM authors AS a
WHERE NOT EXISTS (
    SELECT 1 FROM books AS b WHERE b.author_id = a.id
);
```

Result:

```text
 name
-------
Allende
```

`NOT EXISTS` does not suffer the `NULL` trap and is usually the best choice for "the ones that have none".

## CTEs with WITH

A CTE names an intermediate result that exists only during the statement. You can define several, and each one can use the previous ones. It also works as a table in `FROM`, just like a subquery:

```sql
WITH totals AS (
    SELECT author_id, SUM(price) AS total
    FROM books
    WHERE author_id IS NOT NULL
    GROUP BY author_id
),
average AS (
    SELECT AVG(total) AS value FROM totals
)
SELECT a.name, t.total
FROM totals AS t
JOIN authors AS a ON a.id = t.author_id
WHERE t.total > (SELECT value FROM average)
ORDER BY t.total DESC;
```

Result:

```text
  name    total
--------  -----
Cortázar  23000
```

Compared with nested subqueries, a CTE reads top to bottom. By itself it does not imply more speed.

## Recursive CTEs

`WITH RECURSIVE` combines a base case and a step that refers to the CTE itself, joined with `UNION ALL` (which stacks two results without removing duplicates). The `WHERE` is what stops the recursion:

```sql
WITH RECURSIVE numbers(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM numbers WHERE n < 5
)
SELECT n, n * n AS square FROM numbers;
```

Result:

```text
n  square
-  ------
1       1
2       4
3       9
4      16
5      25
```

It is useful for generating series and walking hierarchies, such as categories inside categories.

## Common mistakes

- **`NOT IN` over a column with `NULL`.**
- **A scalar subquery that returns several rows.**
- **Recursion without a stop condition**, which never ends.
- **Nesting many subqueries** when a CTE with clear names reads better.

## Summary

- Subqueries can give a value, a list or a table.
- `EXISTS` tests existence; `NOT EXISTS` is safe with `NULL`.
- `WITH` names intermediate steps.
- `WITH RECURSIVE` needs a base case and a stop condition.

## Practice exercises

### Exercise 1: the cheapest book

Show the title and price of the cheapest book, using a subquery.

<details><summary>Show solution</summary>

```sql
SELECT title, price
FROM books
WHERE price = (SELECT MIN(price) FROM books);
```

Result:

```text
       title         price
-------------------  -----
Lazarillo de Tormes   7000
```

</details>

### Exercise 2: authors with expensive books

With `EXISTS`, list the authors with some book priced above 10000.

<details><summary>Show solution</summary>

```sql
SELECT a.name
FROM authors AS a
WHERE EXISTS (
    SELECT 1 FROM books AS b
    WHERE b.author_id = a.id AND b.price > 10000
)
ORDER BY a.name;
```

Result:

```text
  name
--------
Borges
Cortázar
```

</details>

### Exercise 3: counting with a CTE

Use a CTE to count books per author and show those who have more than one.

<details><summary>Show solution</summary>

```sql
WITH counts AS (
    SELECT author_id, COUNT(*) AS books
    FROM books
    GROUP BY author_id
)
SELECT a.name, c.books
FROM counts AS c
JOIN authors AS a ON a.id = c.author_id
WHERE c.books > 1;
```

Result:

```text
  name    books
--------  -----
Cortázar      2
```

</details>
