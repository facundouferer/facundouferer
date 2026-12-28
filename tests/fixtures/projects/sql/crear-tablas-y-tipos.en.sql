.headers on
.mode column
.nullvalue NULL

CREATE TABLE members (
    id      INTEGER PRIMARY KEY,
    name    TEXT    NOT NULL,
    email   TEXT    UNIQUE,
    fee     INTEGER NOT NULL DEFAULT 5000 CHECK (fee > 0),
    active  INTEGER NOT NULL DEFAULT 1 CHECK (active >= 0) CHECK (active <= 1)
) STRICT;

INSERT INTO members (name, email) VALUES ('Lucy Perry', 'lucy@example.com');
INSERT INTO members (name, fee) VALUES ('Mark Gill', 3500);
INSERT INTO members (name, email, active) VALUES ('Sophie Moon', 'sophie@example.com', 0);
INSERT INTO members (name) VALUES ('James Stone');

SELECT * FROM members;
