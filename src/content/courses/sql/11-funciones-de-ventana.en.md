---
title: 'Window functions'
course: 'sql'
slug: 'funciones-de-ventana'
description: 'Compute rankings, running totals and comparisons with the previous row without losing detail, using OVER, PARTITION BY, RANK and LAG.'
order: 11
lang: 'en'
published: true
---

In [Subqueries and CTEs](/en/courses/sql/subconsultas-y-cte) you solved questions with intermediate steps. With `GROUP BY`, however, each group collapses into one row and the detail is lost. What if you want to see each sale **together with** the total of its genre, or its position in a ranking? **Window functions** compute over a set of rows without grouping them.

## Objectives

- Use `OVER` with `PARTITION BY` and `ORDER BY`.
- Number and rank with `ROW_NUMBER`, `RANK` and `DENSE_RANK`.
- Compute running totals and moving averages with frames.
- Compare rows with `LAG` and `LEAD`.

## Lesson data

```sql
CREATE TABLE sales (
    id    INTEGER PRIMARY KEY,
    book  TEXT    NOT NULL,
    genre TEXT    NOT NULL,
    month TEXT    NOT NULL,
    units INTEGER NOT NULL
);
INSERT INTO sales (book, genre, month, units) VALUES
    ('Hopscotch', 'novel', '2025-01', 8),
    ('Pedro Páramo', 'novel', '2025-01', 8),
    ('Ficciones', 'stories', '2025-01', 6),
    ('Hopscotch', 'novel', '2025-02', 4),
    ('Bestiary', 'stories', '2025-02', 9),
    ('Pedro Páramo', 'novel', '2025-03', 7),
    ('Ficciones', 'stories', '2025-03', 3);
```

## OVER and PARTITION BY

An aggregate followed by `OVER` acts as a window: each row keeps its detail and receives the result. `PARTITION BY` defines the groups; an empty `OVER ()` uses all rows:

```sql
SELECT book, genre, units,
       SUM(units) OVER (PARTITION BY genre) AS genre_total,
       SUM(units) OVER () AS total
FROM sales
ORDER BY genre, month, book;
```

Result:

```text
    book       genre   units  genre_total  total
------------  -------  -----  -----------  -----
Hopscotch     novel        8           27     45
Pedro Páramo  novel        8           27     45
Hopscotch     novel        4           27     45
Pedro Páramo  novel        7           27     45
Ficciones     stories      6           18     45
Bestiary      stories      9           18     45
Ficciones     stories      3           18     45
```

## Rankings

Inside `OVER`, `ORDER BY` defines the order of the window. The three functions differ on ties:

```sql
SELECT book, units,
       ROW_NUMBER() OVER (ORDER BY units DESC, book) AS row_num,
       RANK()       OVER (ORDER BY units DESC) AS position,
       DENSE_RANK() OVER (ORDER BY units DESC) AS dense_position
FROM sales
ORDER BY units DESC, book;
```

Result:

```text
    book      units  row_num  position  dense_position
------------  -----  -------  --------  --------------
Bestiary          9        1         1               1
Hopscotch         8        2         2               2
Pedro Páramo      8        3         2               2
Pedro Páramo      7        4         4               3
Ficciones         6        5         5               4
Hopscotch         4        6         6               5
Ficciones         3        7         7               6
```

`ROW_NUMBER` never repeats; `RANK` repeats on ties and leaves gaps; `DENSE_RANK` repeats without gaps.

## Top N per group

You cannot filter by a window function in `WHERE`, because it is computed later. Wrap it in a CTE:

```sql
WITH ranking AS (
    SELECT genre, book, month, units,
           ROW_NUMBER() OVER (PARTITION BY genre ORDER BY units DESC, month, book) AS n
    FROM sales
)
SELECT genre, book, month, units
FROM ranking
WHERE n <= 2
ORDER BY genre, n;
```

Result:

```text
 genre       book       month   units
-------  ------------  -------  -----
novel    Hopscotch     2025-01      8
novel    Pedro Páramo  2025-01      8
stories  Bestiary      2025-02      9
stories  Ficciones     2025-01      6
```

## Running totals and frames

With `ORDER BY` in the window, an aggregate becomes **cumulative**. To be explicit, give the **frame**, that is, which rows enter. First we group by month and then apply the window:

```sql
WITH by_month AS (
    SELECT month, SUM(units) AS units
    FROM sales
    GROUP BY month
)
SELECT month, units,
       SUM(units) OVER (ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       ROUND(AVG(units) OVER (ORDER BY month ROWS BETWEEN 1 PRECEDING AND CURRENT ROW), 1) AS moving_average
FROM by_month
ORDER BY month;
```

Result:

```text
 month   units  running_total  moving_average
-------  -----  -------------  --------------
2025-01     22             22            22.0
2025-02     13             35            17.5
2025-03     10             45            11.5
```

Without an explicit frame, the default is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, which treats rows tied in the order as a single block. That is why you should write `ROWS` when ties are possible.

## LAG and LEAD

`LAG(col)` brings the value of the previous row of the window and `LEAD(col)` that of the next one. At the ends they return `NULL`:

```sql
WITH by_month AS (
    SELECT month, SUM(units) AS units
    FROM sales
    GROUP BY month
)
SELECT month, units,
       LAG(units) OVER (ORDER BY month) AS previous,
       units - LAG(units) OVER (ORDER BY month) AS change
FROM by_month
ORDER BY month;
```

Result:

```text
 month   units  previous  change
-------  -----  --------  ------
2025-01     22  NULL      NULL
2025-02     13        22      -9
2025-03     10        13      -3
```

## Common mistakes

- **Believing the `ORDER BY` of `OVER` sorts the result.** It only orders the window; add a final `ORDER BY`.
- **Filtering a window in `WHERE`.** Use a CTE or subquery.
- **Forgetting the frame with ties** in a running total.
- **Using `ROW_NUMBER` without a tiebreaker**: numbering may vary between runs.

## Summary

- `OVER` computes without collapsing rows; `PARTITION BY` separates groups.
- `ROW_NUMBER`, `RANK` and `DENSE_RANK` differ on ties.
- Frames define running totals and moving averages.
- `LAG` and `LEAD` compare with neighboring rows.

## Practice exercises

### Exercise 1: share of the genre

Show each sale with the percentage it represents within its genre, rounded to one decimal.

<details><summary>Show solution</summary>

```sql
SELECT book, genre, units,
       ROUND(100.0 * units / SUM(units) OVER (PARTITION BY genre), 1) AS percentage
FROM sales
ORDER BY genre, percentage DESC, book;
```

Result:

```text
    book       genre   units  percentage
------------  -------  -----  ----------
Hopscotch     novel        8        29.6
Pedro Páramo  novel        8        29.6
Pedro Páramo  novel        7        25.9
Hopscotch     novel        4        14.8
Bestiary      stories      9        50.0
Ficciones     stories      6        33.3
Ficciones     stories      3        16.7
```

</details>

### Exercise 2: book ranking

Add up the units per book and show the position of each with `RANK`.

<details><summary>Show solution</summary>

```sql
WITH totals AS (
    SELECT book, SUM(units) AS units
    FROM sales
    GROUP BY book
)
SELECT book, units, RANK() OVER (ORDER BY units DESC) AS position
FROM totals
ORDER BY position, book;
```

Result:

```text
    book      units  position
------------  -----  --------
Pedro Páramo     15         1
Hopscotch        12         2
Bestiary          9         3
Ficciones         9         3
```

</details>

### Exercise 3: the next sale

For `Hopscotch`, show each month and the units of the next sale of the same book.

<details><summary>Show solution</summary>

```sql
SELECT month, units,
       LEAD(units) OVER (ORDER BY month) AS next_units
FROM sales
WHERE book = 'Hopscotch'
ORDER BY month;
```

Result:

```text
 month   units  next_units
-------  -----  ----------
2025-01      8           4
2025-02      4  NULL
```

</details>
