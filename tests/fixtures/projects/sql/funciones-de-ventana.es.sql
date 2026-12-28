.headers on
.mode column
.nullvalue NULL

CREATE TABLE tiempos (
    corredor  TEXT    NOT NULL,
    categoria TEXT    NOT NULL,
    fecha     TEXT    NOT NULL,
    segundos  INTEGER NOT NULL
);
INSERT INTO tiempos (corredor, categoria, fecha, segundos) VALUES
    ('Lara', 'juvenil', '2025-03-01', 1510),
    ('Lara', 'juvenil', '2025-04-01', 1475),
    ('Teo', 'juvenil', '2025-03-01', 1490),
    ('Teo', 'juvenil', '2025-04-01', 1502),
    ('Omar', 'mayor', '2025-03-01', 1620),
    ('Omar', 'mayor', '2025-04-01', 1580),
    ('Vera', 'mayor', '2025-03-01', 1580),
    ('Vera', 'mayor', '2025-04-01', 1555);

SELECT categoria, corredor, segundos,
       RANK() OVER (PARTITION BY categoria ORDER BY segundos) AS puesto
FROM tiempos
WHERE fecha = '2025-04-01'
ORDER BY categoria, puesto;

SELECT corredor, fecha, segundos,
       segundos - LAG(segundos) OVER (PARTITION BY corredor ORDER BY fecha) AS cambio
FROM tiempos
ORDER BY corredor, fecha;

WITH mejores AS (
    SELECT categoria, corredor, segundos,
           ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY segundos, corredor) AS n
    FROM tiempos
)
SELECT categoria, corredor, segundos
FROM mejores
WHERE n = 1
ORDER BY categoria;

SELECT corredor, segundos,
       SUM(segundos) OVER (ORDER BY corredor ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado
FROM tiempos
WHERE fecha = '2025-03-01'
ORDER BY corredor;
