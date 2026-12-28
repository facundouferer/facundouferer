.headers on
.mode column
.nullvalue NULL

-- House plant catalogue
CREATE TABLE plants (
    id          INTEGER,
    name        TEXT,
    place       TEXT,
    water_days  INTEGER
);
INSERT INTO plants (id, name, place, water_days) VALUES (1, 'Pothos', 'living room', 7);
INSERT INTO plants (id, name, place, water_days) VALUES (2, 'Aloe', 'balcony', 15);
INSERT INTO plants (id, name, place, water_days) VALUES (3, 'Fern', 'bathroom', 3);
INSERT INTO plants (id, name, place, water_days) VALUES (4, 'Basil', 'kitchen', 2);

SELECT * FROM plants;
SELECT name, water_days FROM plants;
SELECT place, name FROM plants;
