---
title: 'Joins'
course: 'sql'
slug: 'joins'
description: 'Combine tables with INNER JOIN, LEFT JOIN, CROSS JOIN and self joins, and avoid the mistake of filtering in WHERE what belongs in the ON condition.'
order: 9
lang: 'en'
published: true
---

In [Keys and relationships](/en/courses/sql/claves-y-relaciones) you split the data into tables linked by keys. Now the business asks again: "I want to see the title **and** the name of the author in the same list". For that, tables are **joined** with a `JOIN`.

## Objectives

- Combine tables with `INNER JOIN` and `LEFT JOIN`.
- Join several tables and use aliases.
- Find rows without a match.
- Tell the `ON` condition apart from the `WHERE` condition.

## Lesson data

```sql
CREATE TABLE authors (
    id      INTEGER PRIMARY KEY,
    name    TEXT NOT NULL,
    country TEXT NOT NULL
);
CREATE TABLE books (
    id        INTEGER PRIMARY KEY,
    title     TEXT    NOT NULL,
    author_id INTEGER REFERENCES authors(id),
    price     INTEGER NOT NULL
);
CREATE TABLE sales (
    id       INTEGER PRIMARY KEY,
    book_id  INTEGER NOT NULL REFERENCES books(id),
    year     INTEGER NOT NULL,
    quantity INTEGER NOT NULL
);
INSERT INTO authors (id, name, country) VALUES
    (1, 'Cortázar', 'Argentina'),
    (2, 'Rulfo', 'Mexico'),
    (3, 'Borges', 'Argentina'),
    (4, 'Allende', 'Chile');
INSERT INTO books (id, title, author_id, price) VALUES
    (1, 'Hopscotch', 1, 15000),
    (2, 'Bestiary', 1, 8000),
    (3, 'Pedro Páramo', 2, 9500),
    (4, 'Ficciones', 3, 11000),
    (5, 'Lazarillo de Tormes', NULL, 7000);
INSERT INTO sales (book_id, year, quantity) VALUES
    (1, 2024, 3), (1, 2025, 2), (3, 2024, 5), (4, 2025, 1);
```

There is one author with no books (Allende) and one anonymous book (`author_id` is `NULL`).

## INNER JOIN

`INNER JOIN` returns only the pairs that meet the `ON` condition. The aliases `b` and `a` shorten the names:

```sql
SELECT b.title, a.name AS author
FROM books AS b
INNER JOIN authors AS a ON a.id = b.author_id
ORDER BY b.id;
```

Result:

```text
   title       author
------------  --------
Hopscotch     Cortázar
Bestiary      Cortázar
Pedro Páramo  Rulfo
Ficciones     Borges
```

The anonymous book and Allende disappear: they have no partner. The word `INNER` is optional.

## LEFT JOIN

`LEFT JOIN` keeps **all** rows of the left table; when there is no match, it fills the right columns with `NULL`:

```sql
SELECT a.name, b.title
FROM authors AS a
LEFT JOIN books AS b ON b.author_id = a.id
ORDER BY a.name, b.title;
```

Result:

```text
  name       title
--------  ------------
Allende   NULL
Borges    Ficciones
Cortázar  Bestiary
Cortázar  Hopscotch
Rulfo     Pedro Páramo
```

Combined with `IS NULL` it finds what is **missing**, for example books with no sales:

```sql
SELECT b.title
FROM books AS b
LEFT JOIN sales AS s ON s.book_id = b.id
WHERE s.id IS NULL
ORDER BY b.title;
```

Result:

```text
       title
-------------------
Bestiary
Lazarillo de Tormes
```

There are also `RIGHT JOIN` and `FULL JOIN` (SQLite 3.39 or later and PostgreSQL). `RIGHT` is a `LEFT` with the tables swapped.

## The condition: ON or WHERE

With `LEFT JOIN`, putting a filter on the right table in `WHERE` removes the rows padded with `NULL` and turns it, in practice, into an `INNER JOIN`. This is the misplaced filter:

```sql
SELECT b.title, s.quantity
FROM books AS b
LEFT JOIN sales AS s ON s.book_id = b.id
WHERE s.year = 2024
ORDER BY b.title;
```

Result:

```text
   title      quantity
------------  --------
Hopscotch            3
Pedro Páramo         5
```

If what you want is every book with its 2024 sales, the filter goes in `ON`:

```sql
SELECT b.title, s.quantity
FROM books AS b
LEFT JOIN sales AS s ON s.book_id = b.id AND s.year = 2024
ORDER BY b.title;
```

Result:

```text
       title         quantity
-------------------  --------
Bestiary             NULL
Ficciones            NULL
Hopscotch                   3
Lazarillo de Tormes  NULL
Pedro Páramo                5
```

## Several tables and aggregation

You chain the `JOIN`s and can then group:

```sql
SELECT a.name, SUM(s.quantity) AS units
FROM authors AS a
JOIN books AS b ON b.author_id = a.id
JOIN sales AS s ON s.book_id = b.id
GROUP BY a.id, a.name
ORDER BY units DESC, a.name;
```

Result:

```text
  name    units
--------  -----
Cortázar      5
Rulfo         5
Borges        1
```

## CROSS JOIN and self joins

`CROSS JOIN` combines every row of one table with every row of the other: 4 authors by 5 books are 20 rows. Use it when you really need it; forgetting the condition of a `JOIN` usually produces it by accident.

A **self join** joins a table with itself, using two aliases. Here, pairs of authors from the same country:

```sql
SELECT a1.name AS first_author, a2.name AS second_author, a1.country
FROM authors AS a1
JOIN authors AS a2 ON a2.country = a1.country AND a1.id < a2.id;
```

Result:

```text
first_author  second_author   country
------------  -------------  ---------
Cortázar      Borges         Argentina
```

The condition `a1.id < a2.id` avoids pairing someone with themselves and repeating the pair reversed.

## Common mistakes

- **Joining without a condition** and getting a Cartesian product.
- **Filtering the right table in `WHERE`** with a `LEFT JOIN`.
- **Not qualifying** ambiguous columns such as `id`.
- **Summing after joining two "many" relationships**: rows multiply and totals come out inflated.

## Summary

- `INNER JOIN` gives only matches; `LEFT JOIN` keeps the left side.
- `IS NULL` after a `LEFT JOIN` finds absences.
- `ON` defines the pairs; `WHERE` filters the result.
- Aliases keep multi-table queries readable.

## Practice exercises

### Exercise 1: detailed sales

Show the title, author, year and quantity of each sale.

<details><summary>Show solution</summary>

```sql
SELECT b.title, a.name, s.year, s.quantity
FROM sales AS s
JOIN books AS b ON b.id = s.book_id
JOIN authors AS a ON a.id = b.author_id
ORDER BY s.year, b.title;
```

Result:

```text
   title        name    year  quantity
------------  --------  ----  --------
Hopscotch     Cortázar  2024         3
Pedro Páramo  Rulfo     2024         5
Ficciones     Borges    2025         1
Hopscotch     Cortázar  2025         2
```

</details>

### Exercise 2: books per author, including zero

Count the books of each author, including those who have none.

<details><summary>Show solution</summary>

```sql
SELECT a.name, COUNT(b.id) AS books
FROM authors AS a
LEFT JOIN books AS b ON b.author_id = a.id
GROUP BY a.id, a.name
ORDER BY books DESC, a.name;
```

Result:

```text
  name    books
--------  -----
Cortázar      2
Borges        1
Rulfo         1
Allende       0
```

`b.id` is counted rather than `*`: the `NULL`-padded row of Allende must count 0.

</details>

### Exercise 3: everyone with an author

List all books with their author, showing `anonymous` when there is none.

<details><summary>Show solution</summary>

```sql
SELECT b.title, COALESCE(a.name, 'anonymous') AS author
FROM books AS b
LEFT JOIN authors AS a ON a.id = b.author_id
ORDER BY b.title;
```

Result:

```text
       title          author
-------------------  ---------
Bestiary             Cortázar
Ficciones            Borges
Hopscotch            Cortázar
Lazarillo de Tormes  anonymous
Pedro Páramo         Rulfo
```

</details>
