.headers on
.mode column
.nullvalue NULL

CREATE TABLE products (
    id    INTEGER PRIMARY KEY,
    name  TEXT    NOT NULL,
    price INTEGER NOT NULL CHECK (price > 0),
    stock INTEGER NOT NULL CHECK (stock >= 0)
);
INSERT INTO products (name, price, stock) VALUES
    ('Tea', 3200, 20),
    ('Coffee', 5400, 8),
    ('Sugar', 1100, 0),
    ('Cookies', 900, 35),
    ('Oil', 4100, 6);

-- Sale of 5 boxes of tea
UPDATE products SET stock = stock - 5 WHERE id = 1
RETURNING name, stock;

-- Price rise for expensive products
UPDATE products SET price = price + 300 WHERE price > 4000;

-- New delivery
UPDATE products SET stock = 12, price = 1200 WHERE id = 3;

-- Discontinued product
DELETE FROM products WHERE id = 4
RETURNING id, name;

SELECT id, name, price, stock FROM products ORDER BY id;
