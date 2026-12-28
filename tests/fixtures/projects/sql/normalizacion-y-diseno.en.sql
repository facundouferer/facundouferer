.headers on
.mode column
.nullvalue NULL

PRAGMA foreign_keys = ON;

CREATE TABLE sheet (
    booking INTEGER NOT NULL,
    guest   TEXT    NOT NULL,
    phone   TEXT    NOT NULL,
    room    INTEGER NOT NULL,
    type    TEXT    NOT NULL,
    nights  INTEGER NOT NULL
);
INSERT INTO sheet VALUES
    (1, 'Irene', '111', 101, 'single', 2),
    (2, 'Hugo', '222', 205, 'double', 3),
    (3, 'Irene', '111', 205, 'double', 1),
    (4, 'Sara', '333', 101, 'single', 4);

CREATE TABLE guests (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL
);
CREATE TABLE rooms (
    number INTEGER PRIMARY KEY,
    type   TEXT NOT NULL
);
CREATE TABLE bookings (
    id       INTEGER PRIMARY KEY,
    guest_id INTEGER NOT NULL REFERENCES guests(id),
    room     INTEGER NOT NULL REFERENCES rooms(number),
    nights   INTEGER NOT NULL CHECK (nights > 0)
);

INSERT INTO guests (name, phone)
    SELECT DISTINCT guest, phone FROM sheet ORDER BY guest;
INSERT INTO rooms (number, type)
    SELECT DISTINCT room, type FROM sheet;
INSERT INTO bookings (id, guest_id, room, nights)
    SELECT s.booking, g.id, s.room, s.nights
    FROM sheet AS s
    JOIN guests AS g ON g.name = s.guest;

SELECT * FROM guests ORDER BY id;
SELECT * FROM rooms ORDER BY number;

UPDATE guests SET phone = '999' WHERE name = 'Irene';

SELECT b.id AS booking, g.name, g.phone, r.type, b.nights
FROM bookings AS b
JOIN guests AS g ON g.id = b.guest_id
JOIN rooms AS r ON r.number = b.room
ORDER BY b.id;
