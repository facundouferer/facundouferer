.headers on
.mode column
.nullvalue NULL

PRAGMA foreign_keys = ON;

CREATE TABLE accounts (
    id     INTEGER PRIMARY KEY,
    holder TEXT    NOT NULL,
    points INTEGER NOT NULL CHECK (points >= 0)
);
CREATE TABLE redemptions (
    id         INTEGER PRIMARY KEY,
    account_id INTEGER NOT NULL REFERENCES accounts(id),
    prize      TEXT    NOT NULL,
    cost       INTEGER NOT NULL CHECK (cost > 0)
);
INSERT INTO accounts (id, holder, points) VALUES (1, 'Gina', 500), (2, 'Ralph', 300);

CREATE VIEW summary AS
SELECT a.holder, a.points, COUNT(r.id) AS redemptions
FROM accounts AS a
LEFT JOIN redemptions AS r ON r.account_id = a.id
GROUP BY a.id, a.holder, a.points;

-- Confirmed redemption
BEGIN;
INSERT INTO redemptions (account_id, prize, cost) VALUES (1, 'mug', 200);
UPDATE accounts SET points = points - 200 WHERE id = 1;
COMMIT;
SELECT * FROM summary ORDER BY holder;

-- Cancelled redemption
BEGIN;
INSERT INTO redemptions (account_id, prize, cost) VALUES (2, 'backpack', 250);
UPDATE accounts SET points = points - 250 WHERE id = 2;
ROLLBACK;
SELECT * FROM summary ORDER BY holder;

-- Transfer with one step undone
BEGIN;
UPDATE accounts SET points = points - 100 WHERE id = 1;
UPDATE accounts SET points = points + 100 WHERE id = 2;
SAVEPOINT before_bonus;
UPDATE accounts SET points = points + 1000 WHERE id = 2;
ROLLBACK TO before_bonus;
COMMIT;
SELECT * FROM summary ORDER BY holder;
