.headers on
.mode column
.nullvalue NULL

PRAGMA foreign_keys = ON;

CREATE TABLE duenos (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL
);
CREATE TABLE mascotas (
    id       INTEGER PRIMARY KEY,
    nombre   TEXT    NOT NULL,
    dueno_id INTEGER NOT NULL REFERENCES duenos(id) ON DELETE CASCADE
);
CREATE TABLE vacunas (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE
);
CREATE TABLE aplicaciones (
    mascota_id INTEGER NOT NULL REFERENCES mascotas(id) ON DELETE CASCADE,
    vacuna_id  INTEGER NOT NULL REFERENCES vacunas(id) ON DELETE RESTRICT,
    fecha      TEXT    NOT NULL,
    PRIMARY KEY (mascota_id, vacuna_id)
);
INSERT INTO duenos (id, nombre) VALUES (1, 'Elena'), (2, 'Fabio');
INSERT INTO mascotas (id, nombre, dueno_id) VALUES
    (1, 'Toby', 1), (2, 'Mishi', 1), (3, 'Rocco', 2);
INSERT INTO vacunas (id, nombre) VALUES (1, 'antirrábica'), (2, 'triple');
INSERT INTO aplicaciones (mascota_id, vacuna_id, fecha) VALUES
    (1, 1, '2025-02-10'), (1, 2, '2025-03-05'),
    (2, 2, '2025-03-05'), (3, 1, '2025-04-18');

SELECT * FROM aplicaciones ORDER BY mascota_id, vacuna_id;

-- Elena se muda: se da de baja
DELETE FROM duenos WHERE id = 1;

SELECT * FROM mascotas ORDER BY id;
SELECT * FROM aplicaciones ORDER BY mascota_id, vacuna_id;
SELECT * FROM vacunas ORDER BY id;
