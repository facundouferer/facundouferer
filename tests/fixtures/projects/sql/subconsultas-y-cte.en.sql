.headers on
.mode column
.nullvalue NULL

CREATE TABLE students (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
CREATE TABLE grades (
    student_id INTEGER NOT NULL REFERENCES students(id),
    subject    TEXT    NOT NULL,
    grade      INTEGER NOT NULL,
    PRIMARY KEY (student_id, subject)
);
INSERT INTO students (id, name) VALUES
    (1, 'Alma'), (2, 'Benjamin'), (3, 'Cyrus'), (4, 'Daphne');
INSERT INTO grades (student_id, subject, grade) VALUES
    (1, 'history', 9), (1, 'physics', 8),
    (2, 'history', 6), (2, 'physics', 5),
    (3, 'history', 10), (3, 'physics', 7);

SELECT student_id, subject, grade
FROM grades
WHERE grade > (SELECT AVG(grade) FROM grades)
ORDER BY grade DESC, student_id;

SELECT name
FROM students AS s
WHERE NOT EXISTS (SELECT 1 FROM grades AS g WHERE g.student_id = s.id);

WITH averages AS (
    SELECT student_id, AVG(grade) AS average
    FROM grades
    GROUP BY student_id
)
SELECT s.name, a.average
FROM averages AS a
JOIN students AS s ON s.id = a.student_id
ORDER BY a.average DESC, s.name;

WITH RECURSIVE scale(grade) AS (
    SELECT 5
    UNION ALL
    SELECT grade + 1 FROM scale WHERE grade < 10
)
SELECT c.grade, COUNT(g.student_id) AS total
FROM scale AS c
LEFT JOIN grades AS g ON g.grade = c.grade
GROUP BY c.grade
ORDER BY c.grade;
