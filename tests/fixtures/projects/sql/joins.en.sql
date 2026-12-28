.headers on
.mode column
.nullvalue NULL

CREATE TABLE members (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
CREATE TABLE games (
    id    INTEGER PRIMARY KEY,
    title TEXT NOT NULL
);
CREATE TABLE loans (
    id        INTEGER PRIMARY KEY,
    member_id INTEGER NOT NULL REFERENCES members(id),
    game_id   INTEGER NOT NULL REFERENCES games(id),
    loaned    TEXT    NOT NULL,
    returned  TEXT
);
INSERT INTO members (id, name) VALUES (1, 'Noah'), (2, 'Ivan'), (3, 'Mara');
INSERT INTO games (id, title) VALUES
    (1, 'Catan'), (2, 'Carcassonne'), (3, 'Dixit'), (4, 'Azul');
INSERT INTO loans (member_id, game_id, loaned, returned) VALUES
    (1, 1, '2025-05-02', '2025-05-09'),
    (2, 3, '2025-05-03', NULL),
    (1, 3, '2025-04-11', '2025-04-18'),
    (1, 2, '2025-05-20', NULL);

SELECT m.name, g.title, l.loaned
FROM loans AS l
JOIN members AS m ON m.id = l.member_id
JOIN games AS g ON g.id = l.game_id
WHERE l.returned IS NULL
ORDER BY l.loaned;

SELECT g.title
FROM games AS g
LEFT JOIN loans AS l ON l.game_id = g.id
WHERE l.id IS NULL
ORDER BY g.title;

SELECT m.name, COUNT(l.id) AS loans
FROM members AS m
LEFT JOIN loans AS l ON l.member_id = m.id
GROUP BY m.id, m.name
ORDER BY loans DESC, m.name;

SELECT g.title, l.loaned
FROM games AS g
LEFT JOIN loans AS l ON l.game_id = g.id AND l.loaned >= '2025-05-01'
ORDER BY g.title, l.loaned;
