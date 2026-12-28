.headers on
.mode column
.nullvalue NULL

CREATE TABLE shipments (
    id       INTEGER PRIMARY KEY,
    customer TEXT    NOT NULL,
    city     TEXT    NOT NULL,
    grams    INTEGER NOT NULL,
    discount INTEGER,
    sent     TEXT    NOT NULL
);
INSERT INTO shipments (customer, city, grams, discount, sent) VALUES
    ('  Ann Reed ', 'bristol', 750, NULL, '2025-03-10'),
    ('Ben Stone', 'leeds', 2400, 10, '2025-03-28'),
    ('Carol Hart', 'york', 5200, NULL, '2025-04-02'),
    ('David Moon', 'bristol', 1500, 25, '2025-04-15');

SELECT 'PKG-' || id AS code,
       TRIM(customer) AS customer,
       UPPER(SUBSTR(city, 1, 3)) AS destination
FROM shipments
ORDER BY id;

SELECT id,
       grams / 1000.0 AS kilos,
       CASE
           WHEN grams < 1000 THEN 'small'
           WHEN grams < 3000 THEN 'medium'
           ELSE 'large'
       END AS size,
       COALESCE(discount, 0) AS discount
FROM shipments
ORDER BY id;

SELECT id,
       date(sent, '+5 days') AS delivery,
       strftime('%m', sent) AS month,
       CAST(julianday('2025-05-01') - julianday(sent) AS INTEGER) AS days_to_close
FROM shipments
ORDER BY id;
