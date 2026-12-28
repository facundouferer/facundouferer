.headers on
.mode column
.nullvalue NULL

CREATE TABLE peliculas (
    id      INTEGER PRIMARY KEY,
    titulo  TEXT    NOT NULL,
    genero  TEXT    NOT NULL,
    minutos INTEGER NOT NULL,
    sala    INTEGER
);
INSERT INTO peliculas (titulo, genero, minutos, sala) VALUES
    ('El faro', 'drama', 118, 1),
    ('Cometas', 'animación', 87, 2),
    ('La última curva', 'acción', 132, 1),
    ('Cartas de invierno', 'drama', 104, NULL),
    ('Ciudad de papel', 'comedia', 95, 3),
    ('El mapa', 'aventura', 141, NULL);

SELECT titulo, minutos FROM peliculas
WHERE minutos < 100
ORDER BY minutos;

SELECT titulo, genero FROM peliculas
WHERE genero IN ('drama', 'comedia') AND sala IS NOT NULL
ORDER BY titulo;

SELECT titulo, minutos FROM peliculas
WHERE minutos BETWEEN 100 AND 135
ORDER BY titulo;

SELECT titulo FROM peliculas
WHERE titulo LIKE 'c%' OR titulo LIKE '%a'
ORDER BY titulo;

SELECT titulo, sala FROM peliculas
WHERE sala IS NULL OR sala <> 1
ORDER BY titulo;
