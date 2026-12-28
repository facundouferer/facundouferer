---
course: 'sql'
lesson: 'claves-y-relaciones'
slug: 'autoevaluacion-claves-y-relaciones'
title: 'Autoevaluación: Claves y relaciones'
description: 'Once preguntas sobre claves primarias y foráneas, relaciones uno a muchos, muchos a muchos y uno a uno, y las acciones ON DELETE.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál es un ejemplo de clave sustituta?'
    options:
      - id: 'a'
        text: 'El ISBN de un libro.'
      - id: 'b'
        text: 'Un número `id` sin significado propio.'
      - id: 'c'
        text: 'El nombre completo de un autor.'
      - id: 'd'
        text: 'El par formado por título y año de edición.'
    correctOptionId: 'b'
    explanation: >-
      Una clave sustituta no tiene significado en el mundo real. Las demás son
      claves naturales: datos que pueden cambiar o faltar.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué ocurre con la última inserción?'
    # check: error "FOREIGN KEY constraint failed"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE autores (id INTEGER PRIMARY KEY);
      CREATE TABLE libros (autor_id INTEGER REFERENCES autores(id));
      INSERT INTO autores (id) VALUES (1);
      INSERT INTO libros (autor_id) VALUES (99);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Se guarda el libro y se crea el autor 99.'
      - id: 'b'
        text: 'Se guarda el libro con `autor_id` en `NULL`.'
      - id: 'c'
        text: 'Falla, porque no existe el autor 99.'
      - id: 'd'
        text: 'Se guarda el libro con la referencia rota.'
    correctOptionId: 'c'
    explanation: >-
      Con las claves foráneas activadas, el valor referenciado tiene que existir
      en la tabla padre.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'SQLite comprueba las claves foráneas por defecto, sin activar nada.'
    correctAnswer: false
    explanation: >-
      Hay que ejecutar `PRAGMA foreign_keys = ON` en cada conexión. PostgreSQL
      las comprueba siempre.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Cada autor escribe muchos libros y cada libro tiene un autor. ¿Dónde va la clave foránea?'
    options:
      - id: 'a'
        text: 'En `libros`, con el identificador de su autor.'
      - id: 'b'
        text: 'En `autores`, con la lista de identificadores de sus libros.'
      - id: 'c'
        text: 'En `autores`, con el identificador de un solo libro.'
      - id: 'd'
        text: 'En una tercera tabla sin claves.'
    correctOptionId: 'a'
    explanation: >-
      La clave foránea va en el lado "muchos". Guardar listas en una columna es
      un error.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra la consulta final?'
    # check: output "0"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE pedidos (id INTEGER PRIMARY KEY);
      CREATE TABLE detalle (
          pedido_id INTEGER REFERENCES pedidos(id) ON DELETE CASCADE
      );
      INSERT INTO pedidos (id) VALUES (1);
      INSERT INTO detalle (pedido_id) VALUES (1), (1);
      DELETE FROM pedidos WHERE id = 1;
      SELECT COUNT(*) FROM detalle;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`2`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: 'Nada: el `DELETE` falla.'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'd'
    explanation: >-
      `ON DELETE CASCADE` borra las filas hijas junto con la fila padre.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué ocurre con el `DELETE`?'
    # check: error "FOREIGN KEY constraint failed"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE autores (id INTEGER PRIMARY KEY);
      CREATE TABLE libros (
          autor_id INTEGER REFERENCES autores(id) ON DELETE RESTRICT
      );
      INSERT INTO autores (id) VALUES (1);
      INSERT INTO libros (autor_id) VALUES (1);
      DELETE FROM autores WHERE id = 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Se borra el autor y también su libro.'
      - id: 'b'
        text: 'Falla, porque el autor todavía tiene un libro.'
      - id: 'c'
        text: 'Se borra el autor y `autor_id` queda en `NULL`.'
      - id: 'd'
        text: 'Se borra el autor y `autor_id` sigue en `1`.'
    correctOptionId: 'b'
    explanation: >-
      `RESTRICT` no permite borrar una fila padre mientras existan hijas.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'La consulta final muestra `NULL`.'
    # check: output "NULL"
    code: |-
      PRAGMA foreign_keys = ON;
      CREATE TABLE autores (id INTEGER PRIMARY KEY);
      CREATE TABLE libros (
          autor_id INTEGER REFERENCES autores(id) ON DELETE SET NULL
      );
      INSERT INTO autores (id) VALUES (1);
      INSERT INTO libros (autor_id) VALUES (1);
      DELETE FROM autores WHERE id = 1;
      SELECT autor_id FROM libros;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `SET NULL` conserva la fila hija y pone su clave foránea en `NULL`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Un pedido tiene varios libros y un libro aparece en varios pedidos. ¿Cómo se modela?'
    options:
      - id: 'a'
        text: 'Con una columna `libros` en `pedidos` que guarde `''1,3''`.'
      - id: 'b'
        text: 'Con una clave foránea `pedido_id` en la tabla `libros`.'
      - id: 'c'
        text: 'Con una tabla intermedia que tenga una fila por cada par.'
      - id: 'd'
        text: 'Con una clave foránea `UNIQUE` en la tabla `pedidos`.'
    correctOptionId: 'c'
    explanation: >-
      Muchos a muchos necesita una tabla intermedia, normalmente con clave
      primaria compuesta por las dos claves foráneas.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'La segunda inserción falla, porque repite el mismo par de `pedido_id` y `libro_id`.'
    # check: error "UNIQUE constraint failed"
    code: |-
      CREATE TABLE detalle (
          pedido_id INTEGER, libro_id INTEGER, cantidad INTEGER,
          PRIMARY KEY (pedido_id, libro_id)
      );
      INSERT INTO detalle (pedido_id, libro_id, cantidad) VALUES (1, 3, 1);
      INSERT INTO detalle (pedido_id, libro_id, cantidad) VALUES (1, 3, 2);
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      La clave primaria compuesta exige que el par sea único, aunque la
      cantidad sea distinta.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Cómo se logra una relación uno a uno?'
    options:
      - id: 'a'
        text: 'Con una clave foránea que además sea `UNIQUE`.'
      - id: 'b'
        text: 'Con una clave foránea que además tenga `ON DELETE CASCADE`.'
      - id: 'c'
        text: 'Con una tabla intermedia de clave compuesta.'
      - id: 'd'
        text: 'Con dos claves primarias en la misma tabla.'
    correctOptionId: 'a'
    explanation: >-
      `UNIQUE` impide que dos filas apunten a la misma fila padre. Además, una
      tabla tiene como máximo una clave primaria.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'En SQLite, `AUTOINCREMENT` impide reutilizar los números de filas que se borraron.'
    correctAnswer: true
    explanation: >-
      Sin `AUTOINCREMENT`, una columna `INTEGER PRIMARY KEY` puede reutilizar
      números de filas borradas al final; agregarlo lo evita, con un costo
      extra.
---
