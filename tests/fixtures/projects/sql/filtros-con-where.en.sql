.headers on
.mode column
.nullvalue NULL

CREATE TABLE films (
    id      INTEGER PRIMARY KEY,
    title   TEXT    NOT NULL,
    genre   TEXT    NOT NULL,
    minutes INTEGER NOT NULL,
    room    INTEGER
);
INSERT INTO films (title, genre, minutes, room) VALUES
    ('The lighthouse', 'drama', 118, 1),
    ('Comets', 'animation', 87, 2),
    ('The last bend', 'action', 132, 1),
    ('Winter letters', 'drama', 104, NULL),
    ('Paper city', 'comedy', 95, 3),
    ('The atlas', 'adventure', 141, NULL);

SELECT title, minutes FROM films
WHERE minutes < 100
ORDER BY minutes;

SELECT title, genre FROM films
WHERE genre IN ('drama', 'comedy') AND room IS NOT NULL
ORDER BY title;

SELECT title, minutes FROM films
WHERE minutes BETWEEN 100 AND 135
ORDER BY title;

SELECT title FROM films
WHERE title LIKE 'c%' OR title LIKE '%s'
ORDER BY title;

SELECT title, room FROM films
WHERE room IS NULL OR room <> 1
ORDER BY title;
