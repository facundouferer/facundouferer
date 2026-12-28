.headers on
.mode column
.nullvalue NULL

CREATE TABLE socios (
    id      INTEGER PRIMARY KEY,
    nombre  TEXT    NOT NULL,
    correo  TEXT    UNIQUE,
    cuota   INTEGER NOT NULL DEFAULT 5000 CHECK (cuota > 0),
    activo  INTEGER NOT NULL DEFAULT 1 CHECK (activo >= 0) CHECK (activo <= 1)
) STRICT;

INSERT INTO socios (nombre, correo) VALUES ('Lucía Pérez', 'lucia@example.com');
INSERT INTO socios (nombre, cuota) VALUES ('Marcos Gil', 3500);
INSERT INTO socios (nombre, correo, activo) VALUES ('Sofía Luna', 'sofia@example.com', 0);
INSERT INTO socios (nombre) VALUES ('Diego Sosa');

SELECT * FROM socios;
