.headers on
.mode column
.nullvalue NULL

PRAGMA foreign_keys = ON;

CREATE TABLE planilla (
    reserva   INTEGER NOT NULL,
    huesped   TEXT    NOT NULL,
    telefono  TEXT    NOT NULL,
    habitacion INTEGER NOT NULL,
    tipo      TEXT    NOT NULL,
    noches    INTEGER NOT NULL
);
INSERT INTO planilla VALUES
    (1, 'Irene', '111', 101, 'simple', 2),
    (2, 'Hugo', '222', 205, 'doble', 3),
    (3, 'Irene', '111', 205, 'doble', 1),
    (4, 'Sara', '333', 101, 'simple', 4);

CREATE TABLE huespedes (
    id       INTEGER PRIMARY KEY,
    nombre   TEXT NOT NULL UNIQUE,
    telefono TEXT NOT NULL
);
CREATE TABLE habitaciones (
    numero INTEGER PRIMARY KEY,
    tipo   TEXT NOT NULL
);
CREATE TABLE reservas (
    id         INTEGER PRIMARY KEY,
    huesped_id INTEGER NOT NULL REFERENCES huespedes(id),
    habitacion INTEGER NOT NULL REFERENCES habitaciones(numero),
    noches     INTEGER NOT NULL CHECK (noches > 0)
);

INSERT INTO huespedes (nombre, telefono)
    SELECT DISTINCT huesped, telefono FROM planilla ORDER BY huesped;
INSERT INTO habitaciones (numero, tipo)
    SELECT DISTINCT habitacion, tipo FROM planilla;
INSERT INTO reservas (id, huesped_id, habitacion, noches)
    SELECT p.reserva, h.id, p.habitacion, p.noches
    FROM planilla AS p
    JOIN huespedes AS h ON h.nombre = p.huesped;

SELECT * FROM huespedes ORDER BY id;
SELECT * FROM habitaciones ORDER BY numero;

UPDATE huespedes SET telefono = '999' WHERE nombre = 'Irene';

SELECT r.id AS reserva, h.nombre, h.telefono, b.tipo, r.noches
FROM reservas AS r
JOIN huespedes AS h ON h.id = r.huesped_id
JOIN habitaciones AS b ON b.numero = r.habitacion
ORDER BY r.id;
