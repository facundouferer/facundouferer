---
title: 'Functions and expressions'
course: 'sql'
slug: 'funciones-y-expresiones'
description: 'Compute new columns with operators and text, numeric and date functions, handle NULL with COALESCE and choose values with CASE.'
order: 6
lang: 'en'
published: true
---

In [Updating and deleting data](/en/courses/sql/actualizar-y-borrar-datos) you changed stored values. Often you do not want to change anything but to **compute** something from them: the price with tax, text in capitals, the days since a date or a label based on stock. That is what this lesson is about.

## Objectives

- Write arithmetic and text expressions in `SELECT` and `WHERE`.
- Use text, numeric and date functions.
- Replace `NULL` with `COALESCE` and use `NULLIF`.
- Choose a value based on conditions with `CASE`.

## Lesson data

```sql
CREATE TABLE books (
    id       INTEGER PRIMARY KEY,
    title    TEXT    NOT NULL,
    author   TEXT    NOT NULL,
    price    INTEGER NOT NULL,
    stock    INTEGER NOT NULL,
    discount INTEGER,
    added    TEXT    NOT NULL
);
INSERT INTO books (title, author, price, stock, discount, added) VALUES
    ('Hopscotch', 'Cortázar', 15000, 5, 10, '2025-01-15'),
    ('Ficciones', 'Borges', 11000, 0, NULL, '2025-03-02'),
    ('Pedro Páramo', 'Rulfo', 9500, 8, 0, '2025-03-20'),
    ('Bestiary', 'Cortázar', 8000, 2, NULL, '2025-05-05');
```

Dates are text in `YYYY-MM-DD` format.

## Arithmetic

You can operate with `+`, `-`, `*`, `/` and `%` (remainder). Careful: in SQLite and PostgreSQL, **dividing two integers drops the decimals**:

```sql
SELECT 7 / 2 AS integer_result, 7 / 2.0 AS decimal_result, 7 % 2 AS remainder;
```

Result:

```text
integer_result  decimal_result  remainder
--------------  --------------  ---------
             3             3.5          1
```

Use a decimal operand when you want decimals. `ROUND(x, n)` rounds to `n` digits:

```sql
SELECT title, price, ROUND(price * 1.21, 0) AS with_tax
FROM books
ORDER BY id;
```

Result:

```text
   title      price  with_tax
------------  -----  --------
Hopscotch     15000   18150.0
Ficciones     11000   13310.0
Pedro Páramo   9500   11495.0
Bestiary       8000    9680.0
```

## Text

`||` concatenates. Useful functions: `UPPER`, `LOWER`, `LENGTH`, `SUBSTR(text, start, length)` (starting at 1), `TRIM` (removes surrounding spaces) and `REPLACE`.

```sql
SELECT UPPER(author) || ': ' || title AS card,
       LENGTH(title) AS letters,
       SUBSTR(title, 1, 3) AS start
FROM books
ORDER BY id;
```

Result:

```text
       card          letters  start
-------------------  -------  -----
CORTáZAR: Hopscotch        9  Hop
BORGES: Ficciones          9  Fic
RULFO: Pedro Páramo       12  Ped
CORTáZAR: Bestiary         8  Bes
```

In SQLite, `UPPER` and `LOWER` only transform ASCII letters: `'á'` stays the same (that is why the result shows `CORTáZAR`). PostgreSQL does convert accented letters.

## NULL in expressions

Any operation with `NULL` yields `NULL`. `COALESCE(a, b, ...)` returns the first value that is not `NULL`:

```sql
SELECT title,
       price - price * discount / 100 AS without_coalesce,
       price - price * COALESCE(discount, 0) / 100 AS with_coalesce
FROM books
ORDER BY id;
```

Result:

```text
   title      without_coalesce  with_coalesce
------------  ----------------  -------------
Hopscotch                13500          13500
Ficciones     NULL                      11000
Pedro Páramo              9500           9500
Bestiary      NULL                       8000
```

`NULLIF(a, b)` does the opposite: it returns `NULL` when both are equal. It helps avoid division by zero, as in `total / NULLIF(quantity, 0)`.

## CASE

`CASE` is the conditional of SQL. It evaluates the branches in order and returns the first true one; without `ELSE` it returns `NULL`:

```sql
SELECT title,
       CASE
           WHEN stock = 0 THEN 'sold out'
           WHEN stock < 3 THEN 'few left'
           ELSE 'available'
       END AS status
FROM books
ORDER BY id;
```

Result:

```text
   title       status
------------  ---------
Hopscotch     available
Ficciones     sold out
Pedro Páramo  available
Bestiary      few left
```

## Dates

SQLite treats dates as text and handles them with functions: `date()`, `strftime()` and `julianday()`, which turns a date into a number of days, useful for subtraction.

```sql
SELECT title,
       strftime('%Y', added) AS year,
       date(added, '+30 days') AS review,
       CAST(julianday('2025-06-01') - julianday(added) AS INTEGER) AS days
FROM books
ORDER BY id;
```

Result:

```text
   title      year    review    days
------------  ----  ----------  ----
Hopscotch     2025  2025-02-14   137
Ficciones     2025  2025-04-01    91
Pedro Páramo  2025  2025-04-19    73
Bestiary      2025  2025-06-04    27
```

`CAST(x AS type)` converts a value to another type. `date('now')` gives the current date (in UTC), so its result changes every day. PostgreSQL uses real types: `added + INTERVAL '30 days'`, `EXTRACT(YEAR FROM added)` or subtracting two `DATE` values directly.

The functions in this lesson act on **each row** separately. You can also use them in `WHERE`, for example `WHERE LENGTH(title) > 8`.

## Common mistakes

- **Dividing integers** while expecting decimals.
- **Forgetting `NULL`**: a single unknown operand voids the calculation.
- **Ordering `CASE` branches wrong**: the first one that holds wins.
- **Storing dates as `'15/01/2025'`**: they do not sort properly and the functions do not understand them.

## Summary

- Expressions create computed columns without changing the table.
- `||`, `UPPER`, `LENGTH` and `SUBSTR` work with text.
- `COALESCE` and `NULLIF` control `NULL`s.
- `CASE` chooses values; `date`, `strftime` and `julianday` handle dates.

## Practice exercises

### Exercise 1: inventory value

Show the title and `price * stock` as `value`, from largest to smallest.

<details><summary>Show solution</summary>

```sql
SELECT title, price * stock AS value
FROM books
ORDER BY value DESC;
```

Result:

```text
   title      value
------------  -----
Pedro Páramo  76000
Hopscotch     75000
Bestiary      16000
Ficciones         0
```

</details>

### Exercise 2: price label

Label each book as `expensive` (10000 or more) or `cheap`.

<details><summary>Show solution</summary>

```sql
SELECT title,
       CASE WHEN price >= 10000 THEN 'expensive' ELSE 'cheap' END AS price_range
FROM books
ORDER BY id;
```

Result:

```text
   title      price_range
------------  -----------
Hopscotch     expensive
Ficciones     expensive
Pedro Páramo  cheap
Bestiary      cheap
```

</details>

### Exercise 3: March arrivals

List the title and date of the books added in March, using `strftime`.

<details><summary>Show solution</summary>

```sql
SELECT title, added
FROM books
WHERE strftime('%m', added) = '03'
ORDER BY added;
```

Result:

```text
   title        added
------------  ----------
Ficciones     2025-03-02
Pedro Páramo  2025-03-20
```

</details>
