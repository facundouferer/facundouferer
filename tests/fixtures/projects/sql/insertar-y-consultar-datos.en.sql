.headers on
.mode column
.nullvalue NULL

CREATE TABLE songs (
    id      INTEGER PRIMARY KEY,
    title   TEXT    NOT NULL,
    artist  TEXT    NOT NULL,
    seconds INTEGER NOT NULL,
    album   TEXT
);
INSERT INTO songs (title, artist, seconds, album) VALUES
    ('Sunrise', 'The Beacons', 214, 'Coast'),
    ('Low tide', 'The Beacons', 187, 'Coast'),
    ('Route 12', 'Nina Vega', 251, NULL),
    ('Paper', 'Orchid', 163, 'Inside'),
    ('Sunday', 'Nina Vega', 198, 'Yard'),
    ('Lanterns', 'Orchid', 232, NULL);

SELECT title AS song, seconds
FROM songs
ORDER BY seconds DESC
LIMIT 3;

SELECT DISTINCT artist
FROM songs
ORDER BY artist;

SELECT title, album
FROM songs
ORDER BY album NULLS LAST, title;

SELECT title, artist
FROM songs
ORDER BY title
LIMIT 2 OFFSET 2;
