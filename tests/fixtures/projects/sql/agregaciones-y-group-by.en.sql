.headers on
.mode column
.nullvalue NULL

CREATE TABLE orders (
    id       INTEGER PRIMARY KEY,
    waiter   TEXT    NOT NULL,
    category TEXT    NOT NULL,
    quantity INTEGER NOT NULL,
    price    INTEGER NOT NULL,
    tip      INTEGER
);
INSERT INTO orders (waiter, category, quantity, price, tip) VALUES
    ('Julia', 'coffee', 2, 1800, 300),
    ('Julia', 'food', 1, 6500, NULL),
    ('Paul', 'coffee', 1, 1800, NULL),
    ('Paul', 'juice', 3, 2500, 500),
    ('Julia', 'coffee', 4, 1800, 700),
    ('Rita', 'food', 2, 6500, 1000),
    ('Rita', 'juice', 1, 2500, NULL);

SELECT COUNT(*) AS orders,
       COUNT(tip) AS with_tip,
       SUM(quantity * price) AS billed,
       MAX(tip) AS top_tip
FROM orders;

SELECT waiter,
       COUNT(*) AS orders,
       SUM(quantity * price) AS billed,
       COALESCE(SUM(tip), 0) AS tips
FROM orders
GROUP BY waiter
ORDER BY billed DESC, waiter;

SELECT category,
       SUM(quantity) AS units,
       ROUND(AVG(price), 1) AS average_price
FROM orders
GROUP BY category
HAVING SUM(quantity) >= 4
ORDER BY units DESC, category;
