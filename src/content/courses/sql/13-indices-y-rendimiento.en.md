---
title: 'Indexes and performance'
course: 'sql'
slug: 'indices-y-rendimiento'
description: 'Understand how an index speeds up queries, read it with EXPLAIN QUERY PLAN and avoid the mistakes that stop it from being used or slow down writes.'
order: 13
lang: 'en'
published: true
---

In [Normalization and design](/en/courses/sql/normalizacion-y-diseno) you organized the tables. With few rows everything answers instantly, but with millions a query can take seconds. The problem of this lesson is finding rows **without checking the whole table**.

## Objectives

- Explain what an index is and what it costs.
- Read a query plan with `EXPLAIN QUERY PLAN`.
- Create simple, composite, partial and expression indexes.
- Recognize when an index is not used.

## Lesson data

We generate 5000 orders with a recursive CTE:

```sql
CREATE TABLE orders (
    id          INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    order_date  TEXT    NOT NULL,
    status      TEXT    NOT NULL,
    total       INTEGER NOT NULL
);
INSERT INTO orders (id, customer_id, order_date, status, total)
WITH RECURSIVE n(i) AS (
    SELECT 1
    UNION ALL
    SELECT i + 1 FROM n WHERE i < 5000
)
SELECT i,
       i % 500 + 1,
       date('2025-01-01', '+' || (i % 365) || ' days'),
       CASE WHEN i % 20 = 0 THEN 'pending' ELSE 'shipped' END,
       1000 + (i % 97) * 100
FROM n;
SELECT COUNT(*) AS orders FROM orders;
```

Result:

```text
orders
------
  5000
```

## Reading the plan

`EXPLAIN QUERY PLAN` does not run the query: it shows how SQLite intends to solve it. The exact text varies between versions, so look at the keywords:

```sql
EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 42;
```

Result:

```text
QUERY PLAN
`--SCAN orders
```

`SCAN` means the whole table is read. PostgreSQL uses `EXPLAIN` and `EXPLAIN ANALYZE` (the latter does run the query), and shows `Seq Scan` or `Index Scan`.

## Creating an index

An **index** is a sorted structure (usually a B-tree) with the values of one or more columns and a reference to each row, like the index of a book:

```sql
CREATE INDEX idx_orders_customer ON orders (customer_id);
EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 42;
```

Result:

```text
QUERY PLAN
`--SEARCH orders USING INDEX idx_orders_customer (customer_id=?)
```

Now it says `SEARCH ... USING INDEX`: it jumps straight to the rows. The primary key already has its index (in SQLite, an `INTEGER PRIMARY KEY` is the table itself) and so do `UNIQUE` columns. Foreign keys are **not** indexed automatically, and it is usually worth indexing them.

## Composite and covering indexes

An index over several columns is sorted by the first one before anything else. It serves filtering by `customer_id`, or by `customer_id` and `order_date`, but not by `order_date` alone (the **leftmost prefix** rule):

```sql
CREATE INDEX idx_orders_customer_date ON orders (customer_id, order_date);
EXPLAIN QUERY PLAN
SELECT order_date FROM orders
WHERE customer_id = 42 AND order_date >= '2025-06-01'
ORDER BY order_date;
```

Result:

```text
QUERY PLAN
`--SEARCH orders USING COVERING INDEX idx_orders_customer_date (customer_id=? AND order_date>?)
```

`COVERING INDEX` means everything needed is in the index and the table does not have to be read. The index is already sorted, so no sort is needed either. Since the composite one starts with `customer_id`, the simple index is redundant and you can remove it:

```sql
DROP INDEX idx_orders_customer;
```

## Partial and expression indexes

A **partial** index includes only some rows and is smaller:

```sql
CREATE INDEX idx_pending ON orders (order_date) WHERE status = 'pending';
EXPLAIN QUERY PLAN
SELECT id, order_date FROM orders WHERE status = 'pending' ORDER BY order_date;
```

Result:

```text
QUERY PLAN
`--SCAN orders USING COVERING INDEX idx_pending
```

Here `SCAN` walks the partial index, which already holds only the pending orders in order, not the whole table.

A function applied to the column prevents using an ordinary index. Instead of `strftime('%Y-%m', order_date) = '2025-03'`, write a range:

```sql
CREATE INDEX idx_orders_date ON orders (order_date);
EXPLAIN QUERY PLAN
SELECT * FROM orders
WHERE order_date >= '2025-03-01' AND order_date < '2025-04-01';
```

Result:

```text
QUERY PLAN
`--SEARCH orders USING INDEX idx_orders_date (order_date>? AND order_date<?)
```

You can also index the expression itself: `CREATE INDEX ... ON orders (strftime('%Y-%m', order_date))`; the query must write it the same way. In SQLite, `LIKE 'abc%'` uses an index only under specific conditions, for example a column declared `COLLATE NOCASE`.

## The cost of indexes

Every `INSERT`, `UPDATE` or `DELETE` also updates the indexes, and they take space. Besides, if the condition selects a large part of the table, scanning it may be cheaper. Index according to your real queries and measure. The `ANALYZE` command collects statistics so the planner can choose better.

## Common mistakes

- **Indexing everything**: slow writes with no benefit.
- **Ordering the columns of a composite index badly.**
- **Applying functions** to the filtered column.
- **Assuming it is used** without checking the plan.
- **Starting a pattern with a wildcard** (`LIKE '%ana'`): it cannot use the index.

## Summary

- An index avoids reading the whole table.
- `EXPLAIN QUERY PLAN` tells `SCAN` from `SEARCH`.
- Column order matters in a composite index.
- Partial and expression indexes target specific cases, and all of them cost on writes.

## Practice exercises

### Exercise 1: search by total

Show the plan of `SELECT * FROM orders WHERE total = 1500`, create an index for `total` and show it again.

<details><summary>Show solution</summary>

```sql
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE total = 1500;
CREATE INDEX idx_orders_total ON orders (total);
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE total = 1500;
```

Result:

```text
QUERY PLAN
`--SCAN orders
QUERY PLAN
`--SEARCH orders USING INDEX idx_orders_total (total=?)
```

</details>

### Exercise 2: leftmost prefix

Does a query filtering only by `status` use `idx_orders_customer_date`? Check it.

<details><summary>Show solution</summary>

```sql
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE status = 'shipped';
```

Result:

```text
QUERY PLAN
`--SCAN orders
```

No: `status` is not part of the prefix, and besides, most rows are shipped.

</details>

### Exercise 3: count per customer

Show the plan for counting the orders of customer 7 and identify whether it is covering.

<details><summary>Show solution</summary>

```sql
EXPLAIN QUERY PLAN SELECT COUNT(*) FROM orders WHERE customer_id = 7;
```

Result:

```text
QUERY PLAN
`--SEARCH orders USING COVERING INDEX idx_orders_customer_date (customer_id=?)
```

Yes, the index is enough to count.

</details>
