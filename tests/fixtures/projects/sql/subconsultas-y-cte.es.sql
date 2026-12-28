.headers on
.mode column
.nullvalue NULL

CREATE TABLE alumnos (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL
);
CREATE TABLE notas (
    alumno_id INTEGER NOT NULL REFERENCES alumnos(id),
    materia   TEXT    NOT NULL,
    nota      INTEGER NOT NULL,
    PRIMARY KEY (alumno_id, materia)
);
INSERT INTO alumnos (id, nombre) VALUES
    (1, 'Alma'), (2, 'Benjamín'), (3, 'Ciro'), (4, 'Delfina');
INSERT INTO notas (alumno_id, materia, nota) VALUES
    (1, 'historia', 9), (1, 'física', 8),
    (2, 'historia', 6), (2, 'física', 5),
    (3, 'historia', 10), (3, 'física', 7);

SELECT alumno_id, materia, nota
FROM notas
WHERE nota > (SELECT AVG(nota) FROM notas)
ORDER BY nota DESC, alumno_id;

SELECT nombre
FROM alumnos AS a
WHERE NOT EXISTS (SELECT 1 FROM notas AS n WHERE n.alumno_id = a.id);

WITH promedios AS (
    SELECT alumno_id, AVG(nota) AS promedio
    FROM notas
    GROUP BY alumno_id
)
SELECT a.nombre, p.promedio
FROM promedios AS p
JOIN alumnos AS a ON a.id = p.alumno_id
ORDER BY p.promedio DESC, a.nombre;

WITH RECURSIVE escala(nota) AS (
    SELECT 5
    UNION ALL
    SELECT nota + 1 FROM escala WHERE nota < 10
)
SELECT e.nota, COUNT(n.alumno_id) AS cantidad
FROM escala AS e
LEFT JOIN notas AS n ON n.nota = e.nota
GROUP BY e.nota
ORDER BY e.nota;
