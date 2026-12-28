.headers on
.mode column
.nullvalue NULL

CREATE TABLE envios (
    id        INTEGER PRIMARY KEY,
    cliente   TEXT    NOT NULL,
    ciudad    TEXT    NOT NULL,
    gramos    INTEGER NOT NULL,
    descuento INTEGER,
    despacho  TEXT    NOT NULL
);
INSERT INTO envios (cliente, ciudad, gramos, descuento, despacho) VALUES
    ('  Ana Ruiz ', 'rosario', 750, NULL, '2025-03-10'),
    ('Bruno Sosa', 'salta', 2400, 10, '2025-03-28'),
    ('Carla Díaz', 'mendoza', 5200, NULL, '2025-04-02'),
    ('Dario Luna', 'rosario', 1500, 25, '2025-04-15');

SELECT 'ENV-' || id AS codigo,
       TRIM(cliente) AS cliente,
       UPPER(SUBSTR(ciudad, 1, 3)) AS destino
FROM envios
ORDER BY id;

SELECT id,
       gramos / 1000.0 AS kilos,
       CASE
           WHEN gramos < 1000 THEN 'chico'
           WHEN gramos < 3000 THEN 'mediano'
           ELSE 'grande'
       END AS tamanio,
       COALESCE(descuento, 0) AS descuento
FROM envios
ORDER BY id;

SELECT id,
       date(despacho, '+5 days') AS entrega,
       strftime('%m', despacho) AS mes,
       CAST(julianday('2025-05-01') - julianday(despacho) AS INTEGER) AS dias_al_cierre
FROM envios
ORDER BY id;
