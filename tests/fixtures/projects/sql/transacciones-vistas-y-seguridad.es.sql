.headers on
.mode column
.nullvalue NULL

PRAGMA foreign_keys = ON;

CREATE TABLE cuentas (
    id     INTEGER PRIMARY KEY,
    titular TEXT   NOT NULL,
    puntos INTEGER NOT NULL CHECK (puntos >= 0)
);
CREATE TABLE canjes (
    id        INTEGER PRIMARY KEY,
    cuenta_id INTEGER NOT NULL REFERENCES cuentas(id),
    premio    TEXT    NOT NULL,
    costo     INTEGER NOT NULL CHECK (costo > 0)
);
INSERT INTO cuentas (id, titular, puntos) VALUES (1, 'Gina', 500), (2, 'Raúl', 300);

CREATE VIEW resumen AS
SELECT c.titular, c.puntos, COUNT(k.id) AS canjes
FROM cuentas AS c
LEFT JOIN canjes AS k ON k.cuenta_id = c.id
GROUP BY c.id, c.titular, c.puntos;

-- Canje confirmado
BEGIN;
INSERT INTO canjes (cuenta_id, premio, costo) VALUES (1, 'taza', 200);
UPDATE cuentas SET puntos = puntos - 200 WHERE id = 1;
COMMIT;
SELECT * FROM resumen ORDER BY titular;

-- Canje cancelado
BEGIN;
INSERT INTO canjes (cuenta_id, premio, costo) VALUES (2, 'mochila', 250);
UPDATE cuentas SET puntos = puntos - 250 WHERE id = 2;
ROLLBACK;
SELECT * FROM resumen ORDER BY titular;

-- Transferencia con un paso deshecho
BEGIN;
UPDATE cuentas SET puntos = puntos - 100 WHERE id = 1;
UPDATE cuentas SET puntos = puntos + 100 WHERE id = 2;
SAVEPOINT antes_del_bono;
UPDATE cuentas SET puntos = puntos + 1000 WHERE id = 2;
ROLLBACK TO antes_del_bono;
COMMIT;
SELECT * FROM resumen ORDER BY titular;
