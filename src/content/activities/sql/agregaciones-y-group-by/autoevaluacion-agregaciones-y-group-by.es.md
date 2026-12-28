---
course: 'sql'
lesson: 'agregaciones-y-group-by'
slug: 'autoevaluacion-agregaciones-y-group-by'
title: 'Autoevaluación: Agregaciones y GROUP BY'
description: 'Once preguntas sobre COUNT, SUM y AVG, el trato de los NULL, la agrupación con GROUP BY y la diferencia entre WHERE y HAVING.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra esta consulta?'
    # check: prints "3|2|1"
    code: |-
      CREATE TABLE libros (genero TEXT);
      INSERT INTO libros (genero) VALUES ('novela'), (NULL), ('novela');
      SELECT COUNT(*) AS a, COUNT(genero) AS b, COUNT(DISTINCT genero) AS c
      FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`a` = 3, `b` = 3 y `c` = 2'
      - id: 'b'
        text: '`a` = 2, `b` = 2 y `c` = 1'
      - id: 'c'
        text: '`a` = 3, `b` = 2 y `c` = 2'
      - id: 'd'
        text: '`a` = 3, `b` = 2 y `c` = 1'
    correctOptionId: 'd'
    explanation: >-
      `COUNT(*)` cuenta filas, `COUNT(genero)` solo los valores que no son
      `NULL` y `COUNT(DISTINCT genero)` los valores diferentes.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "15.0"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (10), (NULL), (20);
      SELECT AVG(n) FROM t;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`15.0`'
      - id: 'b'
        text: '`10.0`'
      - id: 'c'
        text: '`NULL`'
      - id: 'd'
        text: '`30.0`'
    correctOptionId: 'a'
    explanation: >-
      `AVG` ignora los `NULL`: promedia solo 10 y 20. No cuenta el desconocido
      como cero ni anula el resultado.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'Si ninguna fila cumple el `WHERE`, `SUM` devuelve `0`.'
    correctAnswer: false
    explanation: >-
      Sobre un conjunto vacío `COUNT` da 0, pero `SUM` da `NULL`. Para obtener 0
      se usa `COALESCE(SUM(...), 0)`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué devuelve esta consulta?'
    # check: prints "Borges|7\nRulfo|8"
    code: |-
      CREATE TABLE libros (autor TEXT, existencias INTEGER);
      INSERT INTO libros (autor, existencias) VALUES
          ('Rulfo', 8), ('Borges', 3), ('Borges', 4);
      SELECT autor, SUM(existencias) FROM libros
      GROUP BY autor
      ORDER BY autor;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Una sola fila con el total `15`.'
      - id: 'b'
        text: 'Borges con `7` y Rulfo con `8`.'
      - id: 'c'
        text: 'Borges con `2` y Rulfo con `1`.'
      - id: 'd'
        text: 'Tres filas: Borges con `3`, Borges con `4` y Rulfo con `8`.'
    correctOptionId: 'b'
    explanation: >-
      `GROUP BY` forma un grupo por autor y `SUM` suma las existencias de cada
      grupo.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Esta consulta falla. ¿Cómo se corrige?'
    # check: error "misuse of aggregate"
    code: |-
      CREATE TABLE libros (autor TEXT);
      INSERT INTO libros (autor) VALUES ('Borges'), ('Borges'), ('Rulfo');
      SELECT autor FROM libros
      WHERE COUNT(*) > 1
      GROUP BY autor;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Escribir `GROUP BY` antes de `WHERE` y dejar la condición en `WHERE`.'
      - id: 'b'
        text: 'Cambiar `COUNT(*)` por `COUNT(autor)` dentro de `WHERE`.'
      - id: 'c'
        text: 'Mover la condición a `HAVING`, después de `GROUP BY`.'
      - id: 'd'
        text: 'Agregar `ORDER BY autor` antes de `WHERE`.'
    correctOptionId: 'c'
    explanation: >-
      `WHERE` filtra filas antes de agrupar y no puede usar agregados. Para
      filtrar grupos está `HAVING`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué autores devuelve esta consulta?'
    # check: output "Borges"
    code: |-
      CREATE TABLE libros (autor TEXT, precio INTEGER);
      INSERT INTO libros (autor, precio) VALUES
          ('Cortázar', 15000), ('Cortázar', 8000),
          ('Borges', 11000), ('Borges', 12000);
      SELECT autor FROM libros
      WHERE precio > 9000
      GROUP BY autor
      HAVING COUNT(*) >= 2;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Borges` y `Cortázar`'
      - id: 'b'
        text: 'Solo `Cortázar`'
      - id: 'c'
        text: 'Ninguno'
      - id: 'd'
        text: 'Solo `Borges`'
    correctOptionId: 'd'
    explanation: >-
      Primero `WHERE` descarta el libro de 8000, así que Cortázar queda con uno
      solo. Después `HAVING` conserva los grupos con dos o más filas.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Al agrupar, las filas con `NULL` en la columna agrupada forman su propio grupo.'
    correctAnswer: true
    explanation: >-
      Los `NULL` no se descartan al agrupar: quedan juntos en un grupo.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'En el orden lógico de evaluación, ¿qué ocurre justo después de `GROUP BY`?'
    options:
      - id: 'a'
        text: '`HAVING`'
      - id: 'b'
        text: '`WHERE`'
      - id: 'c'
        text: '`ORDER BY`'
      - id: 'd'
        text: '`FROM`'
    correctOptionId: 'a'
    explanation: >-
      El orden es `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY` y
      `LIMIT`.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'SQLite rechaza una consulta agrupada que selecciona una columna que no está en `GROUP BY` ni dentro de un agregado.'
    correctAnswer: false
    explanation: >-
      SQLite permite columnas sueltas y toma el valor de una fila cualquiera del
      grupo, un error silencioso. PostgreSQL sí lo rechaza, salvo al agrupar
      por la clave primaria.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Cuántas filas devuelve esta consulta?'
    # check: prints "Borges|cuento|2\nCortázar|cuento|1\nCortázar|novela|1"
    code: |-
      CREATE TABLE libros (autor TEXT, genero TEXT);
      INSERT INTO libros (autor, genero) VALUES
          ('Borges', 'cuento'), ('Cortázar', 'novela'),
          ('Borges', 'cuento'), ('Cortázar', 'cuento');
      SELECT autor, genero, COUNT(*) FROM libros
      GROUP BY autor, genero
      ORDER BY autor, genero;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Dos, una por autor.'
      - id: 'b'
        text: 'Tres, una por combinación distinta.'
      - id: 'c'
        text: 'Cuatro, una por libro.'
      - id: 'd'
        text: 'Una, con el total de libros.'
    correctOptionId: 'b'
    explanation: >-
      Al agrupar por varias columnas, cada combinación distinta forma un grupo.
      Solo se repite Borges con cuento.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Una condición que no depende de un agregado conviene ponerla en `WHERE` y no en `HAVING`.'
    correctAnswer: true
    explanation: >-
      Filtrar antes de agrupar es más claro y más rápido; `HAVING` se reserva
      para condiciones sobre los grupos.
---
