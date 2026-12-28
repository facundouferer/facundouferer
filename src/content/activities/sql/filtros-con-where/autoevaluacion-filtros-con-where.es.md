---
course: 'sql'
lesson: 'filtros-con-where'
slug: 'autoevaluacion-filtros-con-where'
title: 'Autoevaluación: Filtros con WHERE'
description: 'Once preguntas sobre comparaciones, precedencia de AND y OR, IN, BETWEEN, LIKE y la lógica de tres valores con NULL.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué devuelve esta consulta?'
    # check: output "Bestiario"
    code: |-
      CREATE TABLE libros (titulo TEXT, precio INTEGER);
      INSERT INTO libros (titulo, precio) VALUES
          ('Bestiario', 8000), ('Ficciones', 11000), ('Rayuela', 15000);
      SELECT titulo FROM libros
      WHERE precio < 11000
      ORDER BY titulo;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Bestiario` y `Ficciones`'
      - id: 'b'
        text: 'Solo `Bestiario`'
      - id: 'c'
        text: '`Ficciones` y `Rayuela`'
      - id: 'd'
        text: 'Solo `Ficciones`'
    correctOptionId: 'b'
    explanation: >-
      `<` no incluye el valor comparado: `11000 < 11000` es falso. Solo el
      libro de 8000 cumple la condición.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué nombres devuelve esta consulta?'
    # check: output "a\nb"
    code: |-
      CREATE TABLE t (nombre TEXT, tipo TEXT, stock INTEGER);
      INSERT INTO t (nombre, tipo, stock) VALUES
          ('a', 'x', 0), ('b', 'y', 5), ('c', 'y', 0);
      SELECT nombre FROM t
      WHERE tipo = 'x' OR tipo = 'y' AND stock > 0
      ORDER BY nombre;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo `b`'
      - id: 'b'
        text: '`a`, `b` y `c`'
      - id: 'c'
        text: '`a` y `b`'
      - id: 'd'
        text: '`b` y `c`'
    correctOptionId: 'c'
    explanation: >-
      `AND` se evalúa antes que `OR`: pasan los de tipo `x`, más los de tipo `y`
      que tienen stock. Con paréntesis alrededor del `OR` solo saldría `b`.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`precio BETWEEN 1000 AND 2000` es verdadero para un precio de 1000 y también para uno de 2000.'
    correctAnswer: true
    explanation: >-
      `BETWEEN` incluye los dos extremos.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra la consulta final?'
    # check: prints ""
    code: |-
      CREATE TABLE libros (titulo TEXT, genero TEXT);
      INSERT INTO libros (titulo, genero) VALUES
          ('Rayuela', 'novela'), ('Bestiario', NULL);
      SELECT titulo FROM libros WHERE genero = NULL;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Nada: no devuelve ninguna fila.'
      - id: 'b'
        text: '`Bestiario`, que no tiene género.'
      - id: 'c'
        text: '`Rayuela` y `Bestiario`.'
      - id: 'd'
        text: 'Un error de sintaxis en `= NULL`.'
    correctOptionId: 'a'
    explanation: >-
      Comparar con `NULL` da desconocido, y `WHERE` descarta esas filas. No es
      un error, por eso pasa inadvertido: hay que usar `IS NULL`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué patrón de `LIKE` selecciona los textos cuya segunda letra es `i`?'
    options:
      - id: 'a'
        text: '`''%i''`'
      - id: 'b'
        text: '`''i_%''`'
      - id: 'c'
        text: '`''%i_''`'
      - id: 'd'
        text: '`''_i%''`'
    correctOptionId: 'd'
    explanation: >-
      `_` representa exactamente un carácter y `%` cualquier cantidad: un
      carácter, después `i`, después lo que sea.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Esta consulta devuelve `Rayuela`, porque su autor no está en la lista.'
    # check: prints ""
    code: |-
      CREATE TABLE libros (titulo TEXT, autor TEXT);
      INSERT INTO libros (titulo, autor) VALUES ('Rayuela', 'Cortázar');
      SELECT titulo FROM libros WHERE autor NOT IN ('Borges', NULL);
    codeLanguage: 'sql'
    correctAnswer: false
    explanation: >-
      La condición equivale a `autor <> 'Borges' AND autor <> NULL`. La segunda
      parte es desconocida, así que nunca resulta verdadera y no hay filas.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Quieres los libros que no son de género `novela`, incluidos los que no tienen género. ¿Qué condición usas?'
    options:
      - id: 'a'
        text: '`genero <> ''novela''`'
      - id: 'b'
        text: '`genero <> ''novela'' OR genero IS NULL`'
      - id: 'c'
        text: '`genero <> ''novela'' AND genero IS NULL`'
      - id: 'd'
        text: '`NOT genero = ''novela''`'
    correctOptionId: 'b'
    explanation: >-
      Ni `<>` ni `NOT` seleccionan las filas con `NULL`, porque el resultado es
      desconocido. Hay que sumarlas con `OR genero IS NULL`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Esta consulta no devuelve filas.'
    # check: prints ""
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (10), (15), (20);
      SELECT n FROM t WHERE n BETWEEN 20 AND 10;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `BETWEEN a AND b` pide `a` como límite inferior. Con el mayor primero,
      ningún número puede cumplir las dos comparaciones.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "Ficciones\nRayuela"
    code: |-
      CREATE TABLE libros (titulo TEXT, autor TEXT);
      INSERT INTO libros (titulo, autor) VALUES
          ('Rayuela', 'Cortázar'), ('Ficciones', 'Borges'), ('Pedro Páramo', 'Rulfo');
      SELECT titulo FROM libros
      WHERE autor IN ('Borges', 'Cortázar')
      ORDER BY titulo;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo `Rayuela`'
      - id: 'b'
        text: 'Solo `Pedro Páramo`'
      - id: 'c'
        text: '`Ficciones` y `Rayuela`'
      - id: 'd'
        text: 'Los tres títulos'
    correctOptionId: 'c'
    explanation: >-
      `IN` es verdadero si el autor coincide con cualquiera de los valores de la
      lista.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Cuál de estas expresiones es verdadera aunque una de sus partes sea desconocida?'
    options:
      - id: 'a'
        text: 'Una verdadera `AND` una desconocida.'
      - id: 'b'
        text: '`NOT` aplicado a una desconocida.'
      - id: 'c'
        text: 'Una falsa `OR` una desconocida.'
      - id: 'd'
        text: 'Una verdadera `OR` una desconocida.'
    correctOptionId: 'd'
    explanation: >-
      Con `OR` basta que una parte sea verdadera. Las otras tres dan
      desconocido.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'En SQLite, la condición `autor = ''cortázar''` coincide con el valor `''Cortázar''`.'
    correctAnswer: false
    explanation: >-
      La comparación con `=` distingue mayúsculas de minúsculas en el texto.
---
