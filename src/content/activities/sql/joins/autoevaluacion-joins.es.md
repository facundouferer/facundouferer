---
course: 'sql'
lesson: 'joins'
slug: 'autoevaluacion-joins'
title: 'Autoevaluación: Joins'
description: 'Once preguntas sobre INNER JOIN y LEFT JOIN, la diferencia entre ON y WHERE, CROSS JOIN, autouniones y totales inflados.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué títulos devuelve esta consulta?'
    # check: output "Rayuela"
    code: |-
      CREATE TABLE autores (id INTEGER, nombre TEXT);
      CREATE TABLE libros (titulo TEXT, autor_id INTEGER);
      INSERT INTO autores (id, nombre) VALUES (1, 'Cortázar');
      INSERT INTO libros (titulo, autor_id) VALUES ('Rayuela', 1), ('Lazarillo', NULL);
      SELECT l.titulo FROM libros AS l
      INNER JOIN autores AS a ON a.id = l.autor_id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Rayuela` y `Lazarillo`'
      - id: 'b'
        text: 'Solo `Lazarillo`'
      - id: 'c'
        text: 'Solo `Rayuela`'
      - id: 'd'
        text: 'Ninguno'
    correctOptionId: 'c'
    explanation: >-
      `INNER JOIN` devuelve solo las parejas que cumplen `ON`. El libro sin autor
      no tiene pareja.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra esta consulta?'
    # check: prints "Allende|NULL\nRulfo|Pedro Páramo"
    code: |-
      CREATE TABLE autores (id INTEGER, nombre TEXT);
      CREATE TABLE libros (titulo TEXT, autor_id INTEGER);
      INSERT INTO autores (id, nombre) VALUES (1, 'Rulfo'), (2, 'Allende');
      INSERT INTO libros (titulo, autor_id) VALUES ('Pedro Páramo', 1);
      SELECT a.nombre, l.titulo FROM autores AS a
      LEFT JOIN libros AS l ON l.autor_id = a.id
      ORDER BY a.nombre;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Los dos nombres; Allende con título `NULL`.'
      - id: 'b'
        text: 'Solo Rulfo, con `Pedro Páramo`.'
      - id: 'c'
        text: 'Solo Allende, con título `NULL`.'
      - id: 'd'
        text: 'Los dos nombres; ambos con `Pedro Páramo`.'
    correctOptionId: 'a'
    explanation: >-
      `LEFT JOIN` conserva todas las filas de la tabla izquierda y rellena con
      `NULL` cuando no hay pareja.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'En un `LEFT JOIN`, un filtro sobre la tabla derecha puesto en `WHERE` puede eliminar las filas rellenadas con `NULL`.'
    correctAnswer: true
    explanation: >-
      La condición sobre un `NULL` no es verdadera, así que esas filas se
      descartan y el resultado se comporta como un `INNER JOIN`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra esta consulta?'
    # check: prints "Bestiario|NULL\nRayuela|3"
    code: |-
      CREATE TABLE libros (id INTEGER, titulo TEXT);
      CREATE TABLE ventas (libro_id INTEGER, anio INTEGER, cantidad INTEGER);
      INSERT INTO libros (id, titulo) VALUES (1, 'Rayuela'), (2, 'Bestiario');
      INSERT INTO ventas (libro_id, anio, cantidad) VALUES (1, 2024, 3), (2, 2025, 1);
      SELECT l.titulo, v.cantidad FROM libros AS l
      LEFT JOIN ventas AS v ON v.libro_id = l.id AND v.anio = 2024
      ORDER BY l.titulo;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo `Rayuela`, con cantidad `3`.'
      - id: 'b'
        text: '`Bestiario` con `NULL` y `Rayuela` con `3`.'
      - id: 'c'
        text: '`Bestiario` con `1` y `Rayuela` con `3`.'
      - id: 'd'
        text: '`Bestiario` con `0` y `Rayuela` con `3`.'
    correctOptionId: 'b'
    explanation: >-
      Como el año está en `ON`, se conservan todos los libros; `Bestiario` no
      tiene venta de 2024 y queda con `NULL`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Con `libros AS l LEFT JOIN ventas AS v ON v.libro_id = l.id`, ¿qué condición deja solo los libros sin ventas?'
    options:
      - id: 'a'
        text: '`WHERE v.id = NULL`'
      - id: 'b'
        text: '`WHERE l.id IS NULL`'
      - id: 'c'
        text: '`WHERE v.cantidad = 0`'
      - id: 'd'
        text: '`WHERE v.id IS NULL`'
    correctOptionId: 'd'
    explanation: >-
      Los libros sin ventas quedan con las columnas de `ventas` en `NULL`, y eso
      se comprueba con `IS NULL`.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Esta consulta devuelve 6 filas.'
    # check: output "6"
    code: |-
      CREATE TABLE a (x INTEGER);
      CREATE TABLE b (y INTEGER);
      INSERT INTO a (x) VALUES (1), (2);
      INSERT INTO b (y) VALUES (1), (2), (3);
      SELECT COUNT(*) FROM a CROSS JOIN b;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `CROSS JOIN` combina cada fila de `a` con cada fila de `b`: 2 por 3.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'En una autounión de `autores AS a1` con `autores AS a2`, ¿para qué sirve `a1.id < a2.id`?'
    options:
      - id: 'a'
        text: 'Para ordenar las parejas por identificador.'
      - id: 'b'
        text: 'Para no emparejar a alguien consigo mismo ni repetir la pareja invertida.'
      - id: 'c'
        text: 'Para conservar las filas que no tienen pareja.'
      - id: 'd'
        text: 'Para que los dos alias lean tablas distintas.'
    correctOptionId: 'b'
    explanation: >-
      Sin esa condición saldrían filas como (1, 1) y tanto (1, 2) como (2, 1).
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Esta consulta falla. ¿Cuál es la corrección?'
    # check: error "ambiguous column name: id"
    code: |-
      CREATE TABLE autores (id INTEGER, nombre TEXT);
      CREATE TABLE libros (id INTEGER, autor_id INTEGER);
      SELECT id, nombre FROM libros AS l
      JOIN autores AS a ON a.id = l.autor_id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Cambiar `JOIN` por `LEFT JOIN`.'
      - id: 'b'
        text: 'Quitar los alias `l` y `a`.'
      - id: 'c'
        text: 'Indicar la tabla de la columna, por ejemplo `l.id`.'
      - id: 'd'
        text: 'Mover la condición de `ON` a `WHERE`.'
    correctOptionId: 'c'
    explanation: >-
      Las dos tablas tienen una columna `id`, y hay que calificarla para decir a
      cuál te refieres.
  - kind: 'true-false'
    id: 'q9'
    prompt: '`INNER JOIN` y `JOIN` sin más significan lo mismo.'
    correctAnswer: true
    explanation: >-
      La palabra `INNER` es opcional.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'El libro tiene precio 100. ¿Qué muestra la consulta?'
    # check: output "200"
    code: |-
      CREATE TABLE libros (id INTEGER, precio INTEGER);
      CREATE TABLE ventas (libro_id INTEGER);
      INSERT INTO libros (id, precio) VALUES (1, 100);
      INSERT INTO ventas (libro_id) VALUES (1), (1);
      SELECT SUM(l.precio) FROM libros AS l
      JOIN ventas AS v ON v.libro_id = l.id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`100`'
      - id: 'b'
        text: '`200`'
      - id: 'c'
        text: '`2`'
      - id: 'd'
        text: '`NULL`'
    correctOptionId: 'b'
    explanation: >-
      El join produce una fila por venta, así que el precio del libro aparece dos
      veces. Sumar después de unir puede inflar los totales.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`a RIGHT JOIN b` conserva todas las filas de `a`, la tabla escrita a la izquierda.'
    correctAnswer: false
    explanation: >-
      `RIGHT JOIN` conserva las filas de la tabla derecha: es un `LEFT JOIN` con
      las tablas al revés.
---
