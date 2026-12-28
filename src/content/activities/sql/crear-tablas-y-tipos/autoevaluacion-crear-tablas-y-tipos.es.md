---
course: 'sql'
lesson: 'crear-tablas-y-tipos'
slug: 'autoevaluacion-crear-tablas-y-tipos'
title: 'Autoevaluación: Crear tablas y tipos de datos'
description: 'Doce preguntas sobre tipos y afinidad, tablas STRICT, restricciones, numeración automática y borrado de tablas.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál de estas NO es una clase de almacenamiento de SQLite?'
    options:
      - id: 'a'
        text: '`REAL`'
      - id: 'b'
        text: '`BLOB`'
      - id: 'c'
        text: '`BOOLEAN`'
      - id: 'd'
        text: '`NULL`'
    correctOptionId: 'c'
    explanation: >-
      Las cinco clases son `NULL`, `INTEGER`, `REAL`, `TEXT` y `BLOB`. Los
      booleanos se guardan como `0` y `1`; `BOOLEAN` sí existe en PostgreSQL.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'SQLite tiene una clase de almacenamiento propia para las fechas.'
    correctAnswer: false
    explanation: >-
      No hay un tipo para fechas en SQLite: se suelen guardar como texto
      `'AAAA-MM-DD'`. PostgreSQL sí tiene `DATE`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    # check: output "muchas"
    code: |-
      CREATE TABLE prueba (cantidad INTEGER);
      INSERT INTO prueba (cantidad) VALUES ('muchas');
      SELECT cantidad FROM prueba;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Muestra `muchas`: el texto se guarda igual.'
      - id: 'b'
        text: 'Muestra `0`: el texto se convierte en número.'
      - id: 'c'
        text: 'Muestra `NULL`: el valor se descarta.'
      - id: 'd'
        text: 'Falla: la columna solo admite enteros.'
    correctOptionId: 'a'
    explanation: >-
      Sin `STRICT`, el tipo declarado es una preferencia: SQLite intenta
      convertir el valor y, si no puede, lo guarda como está.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué ocurre con la última sentencia?'
    # check: error "cannot store TEXT value"
    code: |-
      CREATE TABLE prueba (cantidad INTEGER) STRICT;
      INSERT INTO prueba (cantidad) VALUES ('diez');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Guarda el texto `diez` en la columna.'
      - id: 'b'
        text: 'Guarda el número `10`.'
      - id: 'c'
        text: 'Guarda `NULL` en lugar del texto.'
      - id: 'd'
        text: 'Falla, porque `diez` no se puede convertir a entero.'
    correctOptionId: 'd'
    explanation: >-
      Una tabla `STRICT` exige el tipo. Un texto como `'25'` se convierte sin
      perder información y se acepta; `'diez'` no, y la fila se rechaza.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Las dos inserciones se aceptan, aunque `isbn` sea `UNIQUE`.'
    # check: run
    code: |-
      CREATE TABLE libros (titulo TEXT, isbn TEXT UNIQUE);
      INSERT INTO libros (titulo) VALUES ('Rayuela');
      INSERT INTO libros (titulo) VALUES ('Ficciones');
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      En las dos filas `isbn` queda `NULL`, y `UNIQUE` permite varios `NULL`
      porque dos datos desconocidos no se consideran iguales.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra la consulta final?'
    # check: output "0"
    code: |-
      CREATE TABLE libros (
          titulo      TEXT NOT NULL,
          existencias INTEGER NOT NULL DEFAULT 0
      );
      INSERT INTO libros (titulo) VALUES ('Rayuela');
      SELECT existencias FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`NULL`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: 'Nada: la inserción falla.'
    correctOptionId: 'b'
    explanation: >-
      Como la inserción no nombra `existencias`, se usa su valor `DEFAULT`. Por
      eso `NOT NULL` no se viola.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué ocurre con la inserción?'
    # check: error "CHECK constraint failed"
    code: |-
      CREATE TABLE libros (
          titulo TEXT,
          precio INTEGER CHECK (precio > 0)
      );
      INSERT INTO libros (titulo, precio) VALUES ('Rayuela', 0);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Se guarda la fila con `precio` igual a `0`.'
      - id: 'b'
        text: 'Se guarda la fila con `precio` igual a `NULL`.'
      - id: 'c'
        text: 'Falla: `0` no cumple `precio > 0` y no se guarda nada.'
      - id: 'd'
        text: 'Falla: `CHECK` solo se comprueba al crear la tabla.'
    correctOptionId: 'c'
    explanation: >-
      `0 > 0` es falso, así que la restricción rechaza la fila. Las
      restricciones se comprueban en cada cambio.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Quieres que ningún libro pueda quedar sin título. ¿Qué restricción necesitas?'
    options:
      - id: 'a'
        text: '`NOT NULL`'
      - id: 'b'
        text: '`UNIQUE`'
      - id: 'c'
        text: '`DEFAULT`'
      - id: 'd'
        text: '`STRICT`'
    correctOptionId: 'a'
    explanation: >-
      `NOT NULL` hace obligatorio el dato. `UNIQUE` evita valores repetidos,
      pero deja pasar varios `NULL`; `STRICT` controla tipos.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Antes de borrar una tabla con datos, `DROP TABLE` pide confirmación.'
    correctAnswer: false
    explanation: >-
      `DROP TABLE` elimina la tabla y todos sus datos sin preguntar. Conviene
      tener una copia de seguridad.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    # check: error "no column named nombre"
    code: |-
      CREATE TABLE autores (id INTEGER);
      CREATE TABLE IF NOT EXISTS autores (id INTEGER, nombre TEXT);
      INSERT INTO autores (nombre) VALUES ('Borges');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Falla la segunda sentencia: la tabla ya existe.'
      - id: 'b'
        text: 'La tabla se reemplaza y la fila se guarda.'
      - id: 'c'
        text: 'Se agrega la columna `nombre` y la fila se guarda.'
      - id: 'd'
        text: 'Falla la inserción: la tabla no tiene `nombre`.'
    correctOptionId: 'd'
    explanation: >-
      `IF NOT EXISTS` omite en silencio la creación, aunque la estructura sea
      distinta. La tabla sigue siendo la original, con la columna `id` sola.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué muestra la consulta final?'
    # check: prints "1|Rayuela"
    code: |-
      CREATE TABLE libros (id INTEGER PRIMARY KEY, titulo TEXT);
      INSERT INTO libros (titulo) VALUES ('Rayuela');
      SELECT id, titulo FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`id` igual a `NULL` y el título `Rayuela`.'
      - id: 'b'
        text: '`id` igual a `1` y el título `Rayuela`.'
      - id: 'c'
        text: '`id` igual a `0` y el título `Rayuela`.'
      - id: 'd'
        text: 'Ninguna fila, porque faltó indicar el `id`.'
    correctOptionId: 'b'
    explanation: >-
      En SQLite, una columna `INTEGER PRIMARY KEY` toma sola un número libre
      cuando no se indica. PostgreSQL usa `GENERATED ALWAYS AS IDENTITY`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'En SQLite, guardar el dinero como un entero evita los errores de redondeo que puede acumular `REAL`.'
    correctAnswer: true
    explanation: >-
      `REAL` es un decimal aproximado. Un entero en la unidad más pequeña, o en
      pesos enteros, es exacto; en PostgreSQL se usa `NUMERIC`.
---
