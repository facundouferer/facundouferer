---
course: 'sql'
lesson: 'subconsultas-y-cte'
slug: 'autoevaluacion-subconsultas-y-cte'
title: 'Autoevaluación: Subconsultas y CTE'
description: 'Once preguntas sobre subconsultas escalares y de lista, la trampa de NOT IN, EXISTS, las CTE con WITH y la recursión.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "c"
    code: |-
      CREATE TABLE libros (titulo TEXT, precio INTEGER);
      INSERT INTO libros (titulo, precio) VALUES ('a', 10), ('b', 20), ('c', 60);
      SELECT titulo FROM libros
      WHERE precio > (SELECT AVG(precio) FROM libros);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`b` y `c`'
      - id: 'b'
        text: 'Solo `c`'
      - id: 'c'
        text: 'Los tres títulos'
      - id: 'd'
        text: 'Ninguno'
    correctOptionId: 'b'
    explanation: >-
      El promedio es 30. Solo `c`, con 60, lo supera; 20 queda por debajo.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué devuelve esta consulta?'
    # check: prints ""
    code: |-
      CREATE TABLE autores (id INTEGER, nombre TEXT);
      CREATE TABLE libros (autor_id INTEGER);
      INSERT INTO autores (id, nombre) VALUES (1, 'Rulfo'), (2, 'Allende');
      INSERT INTO libros (autor_id) VALUES (1), (NULL);
      SELECT nombre FROM autores
      WHERE id NOT IN (SELECT autor_id FROM libros);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Allende`'
      - id: 'b'
        text: '`Rulfo`'
      - id: 'c'
        text: '`Allende` y `Rulfo`'
      - id: 'd'
        text: 'Ninguna fila'
    correctOptionId: 'd'
    explanation: >-
      La subconsulta incluye un `NULL`, y `NOT IN` con un desconocido nunca es
      verdadero. Hay que excluir los `NULL` o usar `NOT EXISTS`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué nombres devuelve esta consulta?'
    # check: output "Allende"
    code: |-
      CREATE TABLE autores (id INTEGER, nombre TEXT);
      CREATE TABLE libros (autor_id INTEGER);
      INSERT INTO autores (id, nombre) VALUES (1, 'Rulfo'), (2, 'Allende');
      INSERT INTO libros (autor_id) VALUES (1), (NULL);
      SELECT a.nombre FROM autores AS a
      WHERE NOT EXISTS (
          SELECT 1 FROM libros AS l WHERE l.autor_id = a.id
      );
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo `Allende`'
      - id: 'b'
        text: 'Solo `Rulfo`'
      - id: 'c'
        text: '`Allende` y `Rulfo`'
      - id: 'd'
        text: 'Ninguno'
    correctOptionId: 'a'
    explanation: >-
      `NOT EXISTS` es verdadero para quien no tiene ninguna fila relacionada. El
      `NULL` de `libros` no le afecta.
  - kind: 'true-false'
    id: 'q4'
    prompt: '`EXISTS` es verdadero si la subconsulta devuelve al menos una fila.'
    correctAnswer: true
    explanation: >-
      Solo importa si hay filas, no los valores que traen; por eso se suele
      escribir `SELECT 1`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Cuándo es correlacionada una subconsulta?'
    options:
      - id: 'a'
        text: 'Cuando devuelve una sola fila y una sola columna.'
      - id: 'b'
        text: 'Cuando se escribe dentro de una CTE.'
      - id: 'c'
        text: 'Cuando usa columnas de la consulta exterior.'
      - id: 'd'
        text: 'Cuando lee la misma tabla dos veces.'
    correctOptionId: 'c'
    explanation: >-
      Al depender de la fila exterior, conceptualmente se evalúa una vez por cada
      fila. Devolver un solo valor es lo que la hace escalar.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "30"
    code: |-
      CREATE TABLE libros (autor TEXT, precio INTEGER);
      INSERT INTO libros (autor, precio) VALUES ('x', 10), ('x', 20), ('y', 5);
      WITH totales AS (
          SELECT autor, SUM(precio) AS total
          FROM libros
          GROUP BY autor
      )
      SELECT MAX(total) FROM totales;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`20`'
      - id: 'b'
        text: '`30`'
      - id: 'c'
        text: '`35`'
      - id: 'd'
        text: '`5`'
    correctOptionId: 'b'
    explanation: >-
      La CTE calcula un total por autor (30 y 5) y la consulta final toma el
      mayor.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Una CTE queda guardada en la base y se puede usar en las sentencias siguientes.'
    correctAnswer: false
    explanation: >-
      Solo existe durante la sentencia que la define.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "1\n3\n5"
    code: |-
      WITH RECURSIVE numeros(n) AS (
          SELECT 1
          UNION ALL
          SELECT n + 2 FROM numeros WHERE n < 5
      )
      SELECT n FROM numeros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`1`, `3`, `5` y `7`'
      - id: 'b'
        text: '`1`, `2`, `3`, `4` y `5`'
      - id: 'c'
        text: '`3` y `5`'
      - id: 'd'
        text: '`1`, `3` y `5`'
    correctOptionId: 'd'
    explanation: >-
      Parte de 1 y suma 2 mientras `n < 5`. Desde 5 ya no se genera otra fila,
      así que no aparece 7.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'En una CTE recursiva, ¿qué detiene la recursión en los ejemplos de la lección?'
    options:
      - id: 'a'
        text: 'El `WHERE` del paso recursivo.'
      - id: 'b'
        text: 'El caso base.'
      - id: 'c'
        text: '`UNION ALL`, que quita las filas repetidas.'
      - id: 'd'
        text: 'La palabra `RECURSIVE`, que fija un límite de vueltas.'
    correctOptionId: 'a'
    explanation: >-
      Cuando el paso ya no produce filas porque la condición es falsa, termina.
      `UNION ALL` no quita duplicados.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Reescribir una subconsulta como CTE la hace más rápida por sí solo.'
    correctAnswer: false
    explanation: >-
      Una CTE suele leerse mejor, de arriba hacia abajo, pero no implica por sí
      sola más velocidad.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Si una subconsulta escalar devuelve varias filas, SQLite toma la primera sin avisar.'
    correctAnswer: true
    explanation: >-
      SQLite no da error; PostgreSQL sí. Por eso hay que asegurarse de que
      devuelva una sola fila.
---
