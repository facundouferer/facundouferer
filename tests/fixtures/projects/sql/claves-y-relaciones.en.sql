.headers on
.mode column
.nullvalue NULL

PRAGMA foreign_keys = ON;

CREATE TABLE owners (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
CREATE TABLE pets (
    id       INTEGER PRIMARY KEY,
    name     TEXT    NOT NULL,
    owner_id INTEGER NOT NULL REFERENCES owners(id) ON DELETE CASCADE
);
CREATE TABLE vaccines (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);
CREATE TABLE shots (
    pet_id     INTEGER NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
    vaccine_id INTEGER NOT NULL REFERENCES vaccines(id) ON DELETE RESTRICT,
    shot_date  TEXT    NOT NULL,
    PRIMARY KEY (pet_id, vaccine_id)
);
INSERT INTO owners (id, name) VALUES (1, 'Helen'), (2, 'Frank');
INSERT INTO pets (id, name, owner_id) VALUES
    (1, 'Toby', 1), (2, 'Misty', 1), (3, 'Rocky', 2);
INSERT INTO vaccines (id, name) VALUES (1, 'rabies'), (2, 'combined');
INSERT INTO shots (pet_id, vaccine_id, shot_date) VALUES
    (1, 1, '2025-02-10'), (1, 2, '2025-03-05'),
    (2, 2, '2025-03-05'), (3, 1, '2025-04-18');

SELECT * FROM shots ORDER BY pet_id, vaccine_id;

-- Helen moves away: remove the record
DELETE FROM owners WHERE id = 1;

SELECT * FROM pets ORDER BY id;
SELECT * FROM shots ORDER BY pet_id, vaccine_id;
SELECT * FROM vaccines ORDER BY id;
