---
title: 'Aggregations and GROUP BY'
course: 'sql'
slug: 'agregaciones-y-group-by'
description: 'Summarize many rows into totals, averages and counts, group them with GROUP BY and filter groups with HAVING without confusing it with WHERE.'
order: 7
lang: 'en'
published: true
---

In [Functions and expressions](/en/courses/sql/funciones-y-expresiones) you computed one value per row. Business questions are usually different: how many books are there, how much is the inventory worth, which author has the most copies. Answering them means **summarizing** many rows into one.

## Objectives

- Use `COUNT`, `SUM`, `AVG`, `MIN` and `MAX`.
- Group rows with `GROUP BY`.
- Filter groups with `HAVING` and tell it apart from `WHERE`.
- Understand how aggregates treat `NULL`.

## Lesson data

```sql
CREATE TABLE books (
    id     INTEGER PRIMARY KEY,
    title  TEXT    NOT NULL,
    author TEXT    NOT NULL,
    genre  TEXT,
    price  INTEGER NOT NULL,
    stock  INTEGER NOT NULL
);
INSERT INTO books (title, author, genre, price, stock) VALUES
    ('Hopscotch', 'Cortázar', 'novel', 15000, 5),
    ('Bestiary', 'Cortázar', 'stories', 8000, 2),
    ('Ficciones', 'Borges', 'stories', 11000, 0),
    ('The Aleph', 'Borges', 'stories', 12000, 4),
    ('Pedro Páramo', 'Rulfo', 'novel', 9500, 8),
    ('One Hundred Years of Solitude', 'García Márquez', 'novel', 18000, 3),
    ('The House of the Spirits', 'Allende', NULL, 16500, 6);
```

## Aggregate functions

An **aggregate** takes many rows and returns a single value:

```sql
SELECT COUNT(*) AS books,
       SUM(stock) AS copies,
       ROUND(AVG(price), 1) AS average_price,
       MIN(price) AS lowest,
       MAX(price) AS highest
FROM books;
```

Result:

```text
books  copies  average_price  lowest  highest
-----  ------  -------------  ------  -------
    7      28        12857.1    8000    18000
```

### Three ways to count

```sql
SELECT COUNT(*) AS row_count,
       COUNT(genre) AS with_genre,
       COUNT(DISTINCT genre) AS genres
FROM books;
```

Result:

```text
row_count  with_genre  genres
---------  ----------  ------
        7           6       2
```

`COUNT(*)` counts rows. `COUNT(column)` counts the values that are **not** `NULL`. `COUNT(DISTINCT column)` counts different values.

The other aggregates also ignore `NULL`: `AVG` averages only the known values. And over an empty set, `COUNT` gives 0 but `SUM` gives `NULL`:

```sql
SELECT COUNT(*) AS row_count, SUM(price) AS total, COALESCE(SUM(price), 0) AS total_zero
FROM books
WHERE author = 'Nobody';
```

Result:

```text
row_count  total  total_zero
---------  -----  ----------
        0  NULL            0
```

## GROUP BY

`GROUP BY` splits the rows into groups by the values of a column and computes the aggregates **per group**:

```sql
SELECT author, COUNT(*) AS titles, SUM(stock) AS copies
FROM books
GROUP BY author
ORDER BY author;
```

Result:

```text
    author      titles  copies
--------------  ------  ------
Allende              1       6
Borges               2       4
Cortázar             2       7
García Márquez       1       3
Rulfo                1       8
```

Rows with `NULL` in the grouped column form their own group. You can also group by an expression.

You can also group by several columns: each distinct combination forms a group.

```sql
SELECT author, genre, COUNT(*) AS titles
FROM books
GROUP BY author, genre
ORDER BY author, genre;
```

Result:

```text
    author       genre   titles
--------------  -------  ------
Allende         NULL          1
Borges          stories       2
Cortázar        novel         1
Cortázar        stories       1
García Márquez  novel         1
Rulfo           novel         1
```

Important rule: in the `SELECT` of a grouped query, every column must be in `GROUP BY` or inside an aggregate. PostgreSQL requires it (except when you group by the primary key of the table). SQLite allows "bare" columns and takes the value from an arbitrary row of the group, which is usually a silent bug.

## WHERE versus HAVING

- `WHERE` filters **rows** before grouping. It cannot use aggregates.
- `HAVING` filters **groups** after aggregating.

```sql
SELECT author, COUNT(*) AS titles, SUM(stock) AS copies
FROM books
WHERE price > 9000
GROUP BY author
HAVING SUM(stock) >= 4
ORDER BY copies DESC, author;
```

Result:

```text
 author   titles  copies
--------  ------  ------
Rulfo          1       8
Allende        1       6
Cortázar       1       5
Borges         2       4
```

First `WHERE` discarded Bestiary because of its price. Then grouping happened. Finally, `HAVING` removed the authors with fewer than 4 copies.

The logical evaluation order is: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. That is why a `SELECT` alias can be used in `ORDER BY`, but by the standard it is not available in `WHERE`.

## Common mistakes

- **Putting an aggregate in `WHERE`.** `WHERE COUNT(*) > 1` fails; it goes in `HAVING`.
- **Filtering rows in `HAVING`.** If it does not depend on an aggregate, put it in `WHERE`: clearer and faster.
- **Selecting columns outside the group** and trusting the value SQLite returns.
- **Believing `SUM` of nothing is 0.** It is `NULL`; use `COALESCE`.

## Summary

- Aggregates summarize many rows into one value.
- `COUNT(*)`, `COUNT(col)` and `COUNT(DISTINCT col)` count different things.
- `GROUP BY` computes per group; `HAVING` filters groups and `WHERE` filters rows.
- Aggregates ignore `NULL`.

## Practice exercises

### Exercise 1: summary by genre

Show each genre with the number of books and the highest price.

<details><summary>Show solution</summary>

```sql
SELECT COALESCE(genre, 'no genre') AS category,
       COUNT(*) AS books,
       MAX(price) AS highest
FROM books
GROUP BY category
ORDER BY category;
```

Result:

```text
category  books  highest
--------  -----  -------
no genre      1    16500
novel         3    18000
stories       3    12000
```

</details>

### Exercise 2: authors with more than one book

List the authors who have at least two titles.

<details><summary>Show solution</summary>

```sql
SELECT author, COUNT(*) AS titles
FROM books
GROUP BY author
HAVING COUNT(*) >= 2
ORDER BY author;
```

Result:

```text
 author   titles
--------  ------
Borges         2
Cortázar       2
```

</details>

### Exercise 3: inventory value by author

Compute `price * stock` summed per author and show the top three.

<details><summary>Show solution</summary>

```sql
SELECT author, SUM(price * stock) AS value
FROM books
GROUP BY author
ORDER BY value DESC, author
LIMIT 3;
```

Result:

```text
 author   value
--------  -----
Allende   99000
Cortázar  91000
Rulfo     76000
```

</details>
