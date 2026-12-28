.headers on
.mode column
.nullvalue NULL

CREATE TABLE times (
    runner   TEXT    NOT NULL,
    category TEXT    NOT NULL,
    race_day TEXT    NOT NULL,
    seconds  INTEGER NOT NULL
);
INSERT INTO times (runner, category, race_day, seconds) VALUES
    ('Lara', 'junior', '2025-03-01', 1510),
    ('Lara', 'junior', '2025-04-01', 1475),
    ('Theo', 'junior', '2025-03-01', 1490),
    ('Theo', 'junior', '2025-04-01', 1502),
    ('Omar', 'senior', '2025-03-01', 1620),
    ('Omar', 'senior', '2025-04-01', 1580),
    ('Vera', 'senior', '2025-03-01', 1580),
    ('Vera', 'senior', '2025-04-01', 1555);

SELECT category, runner, seconds,
       RANK() OVER (PARTITION BY category ORDER BY seconds) AS place
FROM times
WHERE race_day = '2025-04-01'
ORDER BY category, place;

SELECT runner, race_day, seconds,
       seconds - LAG(seconds) OVER (PARTITION BY runner ORDER BY race_day) AS change
FROM times
ORDER BY runner, race_day;

WITH best AS (
    SELECT category, runner, seconds,
           ROW_NUMBER() OVER (PARTITION BY category ORDER BY seconds, runner) AS n
    FROM times
)
SELECT category, runner, seconds
FROM best
WHERE n = 1
ORDER BY category;

SELECT runner, seconds,
       SUM(seconds) OVER (ORDER BY runner ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM times
WHERE race_day = '2025-03-01'
ORDER BY runner;
