.headers on
.mode column
.nullvalue NULL

CREATE TABLE lecturas (
    id     INTEGER PRIMARY KEY,
    sensor INTEGER NOT NULL,
    dia    INTEGER NOT NULL,
    valor  INTEGER NOT NULL
);
INSERT INTO lecturas (id, sensor, dia, valor)
WITH RECURSIVE n(i) AS (
    SELECT 1
    UNION ALL
    SELECT i + 1 FROM n WHERE i < 2000
)
SELECT i, i % 20 + 1, i % 30 + 1, i % 50 FROM n;

SELECT COUNT(*) AS lecturas, COUNT(DISTINCT sensor) AS sensores FROM lecturas;

EXPLAIN QUERY PLAN
SELECT * FROM lecturas WHERE sensor = 7;

CREATE INDEX idx_sensor_dia ON lecturas (sensor, dia);

EXPLAIN QUERY PLAN
SELECT * FROM lecturas WHERE sensor = 7;

EXPLAIN QUERY PLAN
SELECT dia FROM lecturas WHERE sensor = 7 ORDER BY dia;

EXPLAIN QUERY PLAN
SELECT * FROM lecturas WHERE valor = 49;

CREATE INDEX idx_alertas ON lecturas (dia) WHERE valor = 49;

EXPLAIN QUERY PLAN
SELECT id, dia FROM lecturas WHERE valor = 49 ORDER BY dia;

SELECT COUNT(*) AS alertas FROM lecturas WHERE valor = 49;
