.headers on
.mode column
.nullvalue NULL

CREATE TABLE readings (
    id     INTEGER PRIMARY KEY,
    sensor INTEGER NOT NULL,
    day    INTEGER NOT NULL,
    value  INTEGER NOT NULL
);
INSERT INTO readings (id, sensor, day, value)
WITH RECURSIVE n(i) AS (
    SELECT 1
    UNION ALL
    SELECT i + 1 FROM n WHERE i < 2000
)
SELECT i, i % 20 + 1, i % 30 + 1, i % 50 FROM n;

SELECT COUNT(*) AS readings, COUNT(DISTINCT sensor) AS sensors FROM readings;

EXPLAIN QUERY PLAN
SELECT * FROM readings WHERE sensor = 7;

CREATE INDEX idx_sensor_day ON readings (sensor, day);

EXPLAIN QUERY PLAN
SELECT * FROM readings WHERE sensor = 7;

EXPLAIN QUERY PLAN
SELECT day FROM readings WHERE sensor = 7 ORDER BY day;

EXPLAIN QUERY PLAN
SELECT * FROM readings WHERE value = 49;

CREATE INDEX idx_alerts ON readings (day) WHERE value = 49;

EXPLAIN QUERY PLAN
SELECT id, day FROM readings WHERE value = 49 ORDER BY day;

SELECT COUNT(*) AS alerts FROM readings WHERE value = 49;
