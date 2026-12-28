.headers on
.mode column
.nullvalue NULL

CREATE TABLE pedidos (
    id        INTEGER PRIMARY KEY,
    mozo      TEXT    NOT NULL,
    categoria TEXT    NOT NULL,
    cantidad  INTEGER NOT NULL,
    precio    INTEGER NOT NULL,
    propina   INTEGER
);
INSERT INTO pedidos (mozo, categoria, cantidad, precio, propina) VALUES
    ('Julia', 'café', 2, 1800, 300),
    ('Julia', 'comida', 1, 6500, NULL),
    ('Pablo', 'café', 1, 1800, NULL),
    ('Pablo', 'jugo', 3, 2500, 500),
    ('Julia', 'café', 4, 1800, 700),
    ('Rita', 'comida', 2, 6500, 1000),
    ('Rita', 'jugo', 1, 2500, NULL);

SELECT COUNT(*) AS pedidos,
       COUNT(propina) AS con_propina,
       SUM(cantidad * precio) AS facturado,
       MAX(propina) AS mayor_propina
FROM pedidos;

SELECT mozo,
       COUNT(*) AS pedidos,
       SUM(cantidad * precio) AS facturado,
       COALESCE(SUM(propina), 0) AS propinas
FROM pedidos
GROUP BY mozo
ORDER BY facturado DESC, mozo;

SELECT categoria,
       SUM(cantidad) AS unidades,
       ROUND(AVG(precio), 1) AS precio_medio
FROM pedidos
GROUP BY categoria
HAVING SUM(cantidad) >= 4
ORDER BY unidades DESC, categoria;
