.headers on
.mode column
.nullvalue NULL

-- Catálogo de plantas de casa
CREATE TABLE plantas (
    id          INTEGER,
    nombre      TEXT,
    lugar       TEXT,
    dias_riego  INTEGER
);
INSERT INTO plantas (id, nombre, lugar, dias_riego) VALUES (1, 'Potus', 'living', 7);
INSERT INTO plantas (id, nombre, lugar, dias_riego) VALUES (2, 'Aloe', 'balcón', 15);
INSERT INTO plantas (id, nombre, lugar, dias_riego) VALUES (3, 'Helecho', 'baño', 3);
INSERT INTO plantas (id, nombre, lugar, dias_riego) VALUES (4, 'Albahaca', 'cocina', 2);

SELECT * FROM plantas;
SELECT nombre, dias_riego FROM plantas;
SELECT lugar, nombre FROM plantas;
