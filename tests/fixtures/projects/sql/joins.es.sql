.headers on
.mode column
.nullvalue NULL

CREATE TABLE socios (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL
);
CREATE TABLE juegos (
    id     INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL
);
CREATE TABLE prestamos (
    id       INTEGER PRIMARY KEY,
    socio_id INTEGER NOT NULL REFERENCES socios(id),
    juego_id INTEGER NOT NULL REFERENCES juegos(id),
    fecha    TEXT    NOT NULL,
    devuelto TEXT
);
INSERT INTO socios (id, nombre) VALUES (1, 'Noa'), (2, 'Iván'), (3, 'Mara');
INSERT INTO juegos (id, titulo) VALUES
    (1, 'Catán'), (2, 'Carcassonne'), (3, 'Dixit'), (4, 'Azul');
INSERT INTO prestamos (socio_id, juego_id, fecha, devuelto) VALUES
    (1, 1, '2025-05-02', '2025-05-09'),
    (2, 3, '2025-05-03', NULL),
    (1, 3, '2025-04-11', '2025-04-18'),
    (1, 2, '2025-05-20', NULL);

SELECT s.nombre, j.titulo, p.fecha
FROM prestamos AS p
JOIN socios AS s ON s.id = p.socio_id
JOIN juegos AS j ON j.id = p.juego_id
WHERE p.devuelto IS NULL
ORDER BY p.fecha;

SELECT j.titulo
FROM juegos AS j
LEFT JOIN prestamos AS p ON p.juego_id = j.id
WHERE p.id IS NULL
ORDER BY j.titulo;

SELECT s.nombre, COUNT(p.id) AS prestamos
FROM socios AS s
LEFT JOIN prestamos AS p ON p.socio_id = s.id
GROUP BY s.id, s.nombre
ORDER BY prestamos DESC, s.nombre;

SELECT j.titulo, p.fecha
FROM juegos AS j
LEFT JOIN prestamos AS p ON p.juego_id = j.id AND p.fecha >= '2025-05-01'
ORDER BY j.titulo, p.fecha;
