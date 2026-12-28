.headers on
.mode column
.nullvalue NULL

CREATE TABLE productos (
    id     INTEGER PRIMARY KEY,
    nombre TEXT    NOT NULL,
    precio INTEGER NOT NULL CHECK (precio > 0),
    stock  INTEGER NOT NULL CHECK (stock >= 0)
);
INSERT INTO productos (nombre, precio, stock) VALUES
    ('Yerba', 3200, 20),
    ('Café', 5400, 8),
    ('Azúcar', 1100, 0),
    ('Galletitas', 900, 35),
    ('Aceite', 4100, 6);

-- Venta de 5 paquetes de yerba
UPDATE productos SET stock = stock - 5 WHERE id = 1
RETURNING nombre, stock;

-- Aumento de los productos caros
UPDATE productos SET precio = precio + 300 WHERE precio > 4000;

-- Llegada de mercadería
UPDATE productos SET stock = 12, precio = 1200 WHERE id = 3;

-- Producto descontinuado
DELETE FROM productos WHERE id = 4
RETURNING id, nombre;

SELECT id, nombre, precio, stock FROM productos ORDER BY id;
