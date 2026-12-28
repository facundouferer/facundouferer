.headers on
.mode column
.nullvalue NULL

CREATE TABLE canciones (
    id       INTEGER PRIMARY KEY,
    titulo   TEXT    NOT NULL,
    artista  TEXT    NOT NULL,
    segundos INTEGER NOT NULL,
    album    TEXT
);
INSERT INTO canciones (titulo, artista, segundos, album) VALUES
    ('Amanecer', 'Los Faros', 214, 'Costa'),
    ('Marea baja', 'Los Faros', 187, 'Costa'),
    ('Ruta 12', 'Nina Vega', 251, NULL),
    ('Papel', 'Orquídea', 163, 'Interior'),
    ('Domingo', 'Nina Vega', 198, 'Patio'),
    ('Faroles', 'Orquídea', 232, NULL);

SELECT titulo AS cancion, segundos
FROM canciones
ORDER BY segundos DESC
LIMIT 3;

SELECT DISTINCT artista
FROM canciones
ORDER BY artista;

SELECT titulo, album
FROM canciones
ORDER BY album NULLS LAST, titulo;

SELECT titulo, artista
FROM canciones
ORDER BY titulo
LIMIT 2 OFFSET 2;
