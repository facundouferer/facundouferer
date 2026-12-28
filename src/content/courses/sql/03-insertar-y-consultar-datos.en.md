---
title: 'Inserting and querying data'
course: 'sql'
slug: 'insertar-y-consultar-datos'
description: 'Load several rows at once and query columns with aliases, without duplicates, sorted and limited, understanding where NULL values show up.'
order: 3
lang: 'en'
published: true
---

In [Creating tables and data types](/en/courses/sql/crear-tablas-y-tipos) you defined tables that reject invalid data. Now it is time to fill them and get exactly what you need out of them: certain columns, in a certain order and only the first rows. That is the problem of this lesson.

## Objectives

- Insert several rows with a single statement.
- Choose columns and rename them with aliases.
- Sort with `ORDER BY` and limit with `LIMIT` and `OFFSET`.
- Remove duplicates with `DISTINCT`.

## Lesson data

Each lesson creates its own data. Run this in a new database:

```sql
CREATE TABLE books (
    id     INTEGER PRIMARY KEY,
    title  TEXT    NOT NULL,
    author TEXT    NOT NULL,
    year   INTEGER NOT NULL,
    price  INTEGER NOT NULL CHECK (price > 0),
    stock  INTEGER NOT NULL DEFAULT 0,
    genre  TEXT
);
INSERT INTO books (title, author, year, price, stock, genre) VALUES
    ('Hopscotch', 'Cortázar', 1963, 15000, 5, 'novel'),
    ('Ficciones', 'Borges', 1944, 11000, 0, 'stories'),
    ('Pedro Páramo', 'Rulfo', 1955, 9500, 8, 'novel'),
    ('One Hundred Years of Solitude', 'García Márquez', 1967, 18000, 3, 'novel');
INSERT INTO books (title, author, year, price) VALUES
    ('The House of the Spirits', 'Allende', 1982, 16500),
    ('Bestiary', 'Cortázar', 1951, 8000);
```

A single `INSERT` statement accepts several rows separated by commas. It is faster and shorter than repeating it.

Always give the column list. If you omit it (`INSERT INTO books VALUES (...)`), you must supply every value in the exact order of the table, and the day the table gains a column the statement breaks. Columns you do not name receive their `DEFAULT`, or `NULL` if they have none: the last two rows end up with `stock` 0 and no genre.

## Choosing columns and giving them aliases

`SELECT *` is handy for exploring, but in programs it is better to name the columns. With `AS` you change the name shown in the result:

```sql
SELECT title AS book, price AS list_price
FROM books;
```

Result:

```text
            book               list_price
-----------------------------  ----------
Hopscotch                           15000
Ficciones                           11000
Pedro Páramo                         9500
One Hundred Years of Solitude       18000
The House of the Spirits            16500
Bestiary                             8000
```

The alias only changes the output: the table keeps its names. The word `AS` is optional, but it reads better with it.

## Sorting

Without `ORDER BY` no order is guaranteed. `ASC` (ascending) is the default and `DESC` reverses it:

```sql
SELECT title, price
FROM books
ORDER BY price DESC;
```

Result:

```text
            title              price
-----------------------------  -----
One Hundred Years of Solitude  18000
The House of the Spirits       16500
Hopscotch                      15000
Ficciones                      11000
Pedro Páramo                    9500
Bestiary                        8000
```

You can sort by several columns. Each has its own direction and the second only breaks ties in the first:

```sql
SELECT author, title, year
FROM books
ORDER BY author, year DESC;
```

Result:

```text
    author                  title              year
--------------  -----------------------------  ----
Allende         The House of the Spirits       1982
Borges          Ficciones                      1944
Cortázar        Hopscotch                      1963
Cortázar        Bestiary                       1951
García Márquez  One Hundred Years of Solitude  1967
Rulfo           Pedro Páramo                   1955
```

### Where NULLs end up

When sorting by a column with `NULL`, SQLite puts them first in ascending order; PostgreSQL puts them last. You can decide with `NULLS FIRST` or `NULLS LAST`, which both support:

```sql
SELECT title, genre
FROM books
ORDER BY genre NULLS LAST, title;
```

Result:

```text
            title               genre
-----------------------------  -------
Hopscotch                      novel
One Hundred Years of Solitude  novel
Pedro Páramo                   novel
Ficciones                      stories
Bestiary                       NULL
The House of the Spirits       NULL
```

## Limiting the result

`LIMIT n` returns at most `n` rows and `OFFSET m` skips the first `m`. Together they allow paging:

```sql
SELECT title, price
FROM books
ORDER BY price
LIMIT 2 OFFSET 2;
```

Result:

```text
  title    price
---------  -----
Ficciones  11000
Hopscotch  15000
```

Without `ORDER BY`, `LIMIT` returns arbitrary rows and pages can repeat. The standard writes this as `OFFSET 2 ROWS FETCH FIRST 2 ROWS ONLY`; PostgreSQL accepts both forms and SQLite only `LIMIT`.

## Without duplicates

`DISTINCT` removes repeated rows from the result, considering all selected columns:

```sql
SELECT DISTINCT genre
FROM books
ORDER BY genre;
```

Result:

```text
 genre
-------
NULL
novel
stories
```

`NULL` appears only once: for `DISTINCT`, unknown values form a single group.

## Common mistakes

- **Trusting the order without `ORDER BY`.** It can change at any time.
- **Omitting the column list in `INSERT`.** It breaks when the table changes.
- **Believing `DISTINCT` acts on a single column.** It acts on the whole selected row.
- **Forgetting the comma between columns.** `SELECT title price` does not fail: it takes `price` as an alias of `title`.

## Summary

- `INSERT` accepts several rows; always name the columns.
- `AS` renames columns in the result.
- `ORDER BY` fixes the order; for `NULL` use `NULLS FIRST` or `NULLS LAST`.
- `LIMIT` and `OFFSET` trim the result; `DISTINCT` removes repeats.

## Practice exercises

### Exercise 1: the newest ones

Show the title and year of the three most recent books.

<details><summary>Show solution</summary>

```sql
SELECT title, year
FROM books
ORDER BY year DESC
LIMIT 3;
```

Result:

```text
            title              year
-----------------------------  ----
The House of the Spirits       1982
One Hundred Years of Solitude  1967
Hopscotch                      1963
```

</details>

### Exercise 2: authors without repeats

List the authors without duplicates, alphabetically, with the header `writer`.

<details><summary>Show solution</summary>

```sql
SELECT DISTINCT author AS writer
FROM books
ORDER BY writer;
```

Result:

```text
    writer
--------------
Allende
Borges
Cortázar
García Márquez
Rulfo
```

</details>

### Exercise 3: second page

If each page shows 2 books sorted by title, show the second page (title and price).

<details><summary>Show solution</summary>

```sql
SELECT title, price
FROM books
ORDER BY title
LIMIT 2 OFFSET 2;
```

Result:

```text
            title              price
-----------------------------  -----
Hopscotch                      15000
One Hundred Years of Solitude  18000
```

The first page has `OFFSET 0`; page `p` skips `(p - 1) * 2` rows.

</details>
