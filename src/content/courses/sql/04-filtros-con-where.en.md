---
title: 'Filtering with WHERE'
course: 'sql'
slug: 'filtros-con-where'
description: 'Filter rows with comparisons, AND, OR, NOT, IN, BETWEEN and LIKE, and avoid the traps of the three-valued logic that NULL produces.'
order: 4
lang: 'en'
published: true
---

In [Inserting and querying data](/en/courses/sql/insertar-y-consultar-datos) you chose columns and sorted rows, but you always got all of them. The problem now is keeping only the rows that meet a condition: cheap books, books by one author or books in stock.

## Objectives

- Filter with `WHERE` and comparison operators.
- Combine conditions with `AND`, `OR` and `NOT`, using parentheses.
- Use `IN`, `BETWEEN` and `LIKE`.
- Understand three-valued logic and the `NOT IN` with `NULL` trap.

## Lesson data

```sql
CREATE TABLE books (
    id     INTEGER PRIMARY KEY,
    title  TEXT    NOT NULL,
    author TEXT    NOT NULL,
    year   INTEGER NOT NULL,
    price  INTEGER NOT NULL,
    stock  INTEGER NOT NULL,
    genre  TEXT
);
INSERT INTO books (title, author, year, price, stock, genre) VALUES
    ('Hopscotch', 'Cortázar', 1963, 15000, 5, 'novel'),
    ('Ficciones', 'Borges', 1944, 11000, 0, 'stories'),
    ('Pedro Páramo', 'Rulfo', 1955, 9500, 8, 'novel'),
    ('One Hundred Years of Solitude', 'García Márquez', 1967, 18000, 3, 'novel'),
    ('The House of the Spirits', 'Allende', 1982, 16500, 0, NULL),
    ('Bestiary', 'Cortázar', 1951, 8000, 2, 'stories');
```

## WHERE and comparisons

`WHERE` goes after `FROM` and before `ORDER BY`. Each row is evaluated and only those that come out true pass. The operators are `=`, `<>` (not equal, also `!=`), `<`, `<=`, `>` and `>=`.

```sql
SELECT title, price
FROM books
WHERE price < 11000
ORDER BY price;
```

Result:

```text
   title      price
------------  -----
Bestiary       8000
Pedro Páramo   9500
```

Text is compared between single quotes and in SQLite it is case sensitive: `'cortázar'` is not equal to `'Cortázar'`.

## AND, OR and NOT

`AND` requires both conditions; `OR`, at least one; `NOT` negates it. `AND` is evaluated before `OR`, so use parentheses to say what you mean:

```sql
SELECT title, genre, stock
FROM books
WHERE (genre = 'stories' OR author = 'Rulfo') AND stock > 0
ORDER BY title;
```

Result:

```text
   title       genre   stock
------------  -------  -----
Bestiary      stories      2
Pedro Páramo  novel        8
```

Without parentheses, the query would have meant "stories, or else Rulfo books in stock", and would include `Ficciones`, which has none.

## IN and BETWEEN

`IN` checks membership in a list. `BETWEEN a AND b` includes **both ends**:

```sql
SELECT title, year
FROM books
WHERE author IN ('Borges', 'Allende') OR year BETWEEN 1951 AND 1955
ORDER BY year;
```

Result:

```text
         title            year
------------------------  ----
Ficciones                 1944
Bestiary                  1951
Pedro Páramo              1955
The House of the Spirits  1982
```

## LIKE: text patterns

`LIKE` compares against a pattern: `%` stands for any number of characters and `_` for exactly one.

```sql
SELECT title
FROM books
WHERE title LIKE 'o%' OR title LIKE '%ary'
ORDER BY title;
```

Result:

```text
            title
-----------------------------
Bestiary
One Hundred Years of Solitude
```

In SQLite, `LIKE` ignores case only for unaccented (ASCII) letters. In PostgreSQL it is case sensitive; to ignore case there is `ILIKE`.

## NULL and three-valued logic

`NULL` means "unknown". Comparing something with an unknown is neither true nor false but **unknown**, and `WHERE` discards those rows. That is why this query returns no book, even though one has no genre:

```sql
SELECT title FROM books WHERE genre = NULL;
```

Nothing is printed. The correct form is `IS NULL` or `IS NOT NULL`:

```sql
SELECT title FROM books WHERE genre IS NULL;
```

Result:

```text
         title
------------------------
The House of the Spirits
```

`genre <> 'novel'` also excludes the `NULL` rows: nobody knows whether the unknown genre is different. To include them:

```sql
SELECT title, genre
FROM books
WHERE genre <> 'novel' OR genre IS NULL
ORDER BY title;
```

Result:

```text
         title             genre
------------------------  -------
Bestiary                  stories
Ficciones                 stories
The House of the Spirits  NULL
```

`NOT` of unknown is still unknown. `AND` is false if either side is false and `OR` is true if either side is true; in the other cases with `NULL` the result is unknown.

### The NOT IN trap

`x NOT IN ('a', NULL)` is equivalent to `x <> 'a' AND x <> NULL`. The second part is unknown, so it is **never** true:

```sql
SELECT title FROM books WHERE author NOT IN ('Borges', NULL);
```

It returns no rows. Check that `NOT IN` lists contain no `NULL`.

## Common mistakes

- **Writing `= NULL`.** Use `IS NULL`.
- **Mixing `AND` and `OR` without parentheses.** The result may be a different one.
- **Forgetting that `BETWEEN` includes the ends** or putting the larger value first: then it returns nothing.
- **Using `NOT IN` with `NULL` in the list.** It returns no rows.

## Summary

- `WHERE` keeps the rows whose condition is true.
- `AND` binds tighter than `OR`.
- `IN`, `BETWEEN` and `LIKE` simplify lists, ranges and patterns.
- `NULL` produces unknown; test for it with `IS NULL`.

## Practice exercises

### Exercise 1: available and affordable

Show the title and price of books in stock priced between 9000 and 16000, cheapest first.

<details><summary>Show solution</summary>

```sql
SELECT title, price
FROM books
WHERE stock > 0 AND price BETWEEN 9000 AND 16000
ORDER BY price;
```

Result:

```text
   title      price
------------  -----
Pedro Páramo   9500
Hopscotch     15000
```

</details>

### Exercise 2: title pattern

List the titles whose second letter is `i`.

<details><summary>Show solution</summary>

```sql
SELECT title
FROM books
WHERE title LIKE '_i%'
ORDER BY title;
```

Result:

```text
  title
---------
Ficciones
```

</details>

### Exercise 3: everything but stories

Show the books that are not of genre `stories`, including those with no genre.

<details><summary>Show solution</summary>

```sql
SELECT title, genre
FROM books
WHERE genre IS NULL OR genre <> 'stories'
ORDER BY title;
```

Result:

```text
            title              genre
-----------------------------  -----
Hopscotch                      novel
One Hundred Years of Solitude  novel
Pedro Páramo                   novel
The House of the Spirits       NULL
```

</details>
