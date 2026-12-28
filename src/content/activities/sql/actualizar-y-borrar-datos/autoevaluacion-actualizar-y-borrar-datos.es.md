---
course: 'sql'
lesson: 'actualizar-y-borrar-datos'
slug: 'autoevaluacion-actualizar-y-borrar-datos'
title: 'Autoevaluación: Actualizar y borrar datos'
description: 'Once preguntas sobre UPDATE, DELETE, el riesgo de omitir WHERE, RETURNING, las restricciones y el borrado lógico.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra la consulta final?'
    # check: output "15"
    code: |-
      CREATE TABLE libros (id INTEGER PRIMARY KEY, existencias INTEGER);
      INSERT INTO libros (id, existencias) VALUES (1, 5);
      UPDATE libros SET existencias = existencias + 10 WHERE id = 1;
      SELECT existencias FROM libros WHERE id = 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`15`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`510`'
    correctOptionId: 'b'
    explanation: >-
      El nuevo valor se calcula con el que tenía la fila antes del cambio:
      `5 + 10`.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'Un `UPDATE` sin `WHERE` modifica todas las filas de la tabla.'
    correctAnswer: true
    explanation: >-
      Sin condición, el cambio se aplica a la tabla entera. Lo mismo ocurre con
      un `DELETE` sin `WHERE`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué títulos quedan en la tabla?'
    # check: output "Bestiario\nRayuela"
    code: |-
      CREATE TABLE libros (titulo TEXT, existencias INTEGER);
      INSERT INTO libros (titulo, existencias) VALUES
          ('Rayuela', 5), ('Ficciones', 0), ('Bestiario', 2);
      DELETE FROM libros WHERE existencias = 0;
      SELECT titulo FROM libros ORDER BY titulo;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo `Ficciones`'
      - id: 'b'
        text: '`Bestiario`, `Ficciones` y `Rayuela`'
      - id: 'c'
        text: '`Bestiario` y `Rayuela`'
      - id: 'd'
        text: 'Ninguno'
    correctOptionId: 'c'
    explanation: >-
      `DELETE` elimina las filas completas que cumplen la condición: solo la de
      `Ficciones`, que tiene 0 existencias.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Vas a ejecutar un `DELETE` con una condición nueva. ¿Qué conviene hacer antes?'
    options:
      - id: 'a'
        text: 'Ejecutar un `SELECT` con el mismo `WHERE` y revisar las filas.'
      - id: 'b'
        text: 'Ejecutar el `DELETE` sin `WHERE` para probar la sintaxis.'
      - id: 'c'
        text: 'Ejecutar `DROP TABLE` y volver a crear la tabla vacía.'
      - id: 'd'
        text: 'Agregar `NOT NULL` a las columnas de la condición.'
    correctOptionId: 'a'
    explanation: >-
      Un `SELECT` con la misma condición muestra exactamente qué filas se van a
      afectar, sin cambiar nada.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Se quiere cambiar el precio a 100 y las existencias a 2. ¿Cuál es la corrección?'
    # check: run
    code: |-
      CREATE TABLE libros (id INTEGER, precio INTEGER, existencias INTEGER);
      INSERT INTO libros (id, precio, existencias) VALUES (1, 50, 5);
      UPDATE libros SET precio = 100 AND existencias = 2 WHERE id = 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Cambiar `AND` por `OR`.'
      - id: 'b'
        text: 'Poner `WHERE id = 1` antes de `SET`.'
      - id: 'c'
        text: 'Repetir `SET` antes de `existencias = 2`, dejando el `AND`.'
      - id: 'd'
        text: 'Separar las dos asignaciones con una coma en lugar de `AND`.'
    correctOptionId: 'd'
    explanation: >-
      La sentencia no falla, pero no hace dos cambios: `100 AND existencias = 2`
      es una sola expresión que se guarda en `precio`. Las asignaciones se
      separan con comas.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Después de `DELETE FROM libros;` la tabla `libros` deja de existir.'
    correctAnswer: false
    explanation: >-
      `DELETE` sin `WHERE` vacía la tabla, pero la conserva. `DROP TABLE` es la
      que elimina también su estructura.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra esta sentencia?'
    # check: output "9000"
    code: |-
      CREATE TABLE libros (titulo TEXT, precio INTEGER);
      INSERT INTO libros (titulo, precio) VALUES ('Bestiario', 8000);
      UPDATE libros SET precio = precio + 1000
      WHERE titulo = 'Bestiario'
      RETURNING precio;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`8000`, el precio anterior.'
      - id: 'b'
        text: '`9000`, el precio nuevo.'
      - id: 'c'
        text: '`1000`, la diferencia.'
      - id: 'd'
        text: 'Nada: `UPDATE` nunca devuelve filas.'
    correctOptionId: 'b'
    explanation: >-
      `RETURNING` devuelve las filas modificadas con sus valores nuevos.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué ocurre con el `UPDATE`?'
    # check: error "CHECK constraint failed"
    code: |-
      CREATE TABLE libros (
          titulo      TEXT,
          existencias INTEGER CHECK (existencias >= 0)
      );
      INSERT INTO libros (titulo, existencias) VALUES ('Rayuela', 5), ('Bestiario', 2);
      UPDATE libros SET existencias = existencias - 4;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Cambia `Rayuela` y deja igual `Bestiario`.'
      - id: 'b'
        text: 'Cambia las dos filas y `Bestiario` queda en `-2`.'
      - id: 'c'
        text: 'Se cancela completo: ninguna fila cambia.'
      - id: 'd'
        text: 'Cambia las dos filas y `Bestiario` queda en `0`.'
    correctOptionId: 'c'
    explanation: >-
      `Bestiario` quedaría con existencias negativas. Si una fila viola una
      restricción, se cancela la sentencia entera y no queda ninguna a medias.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Un libro descatalogado debe seguir figurando en ventas antiguas. ¿Qué enfoque conviene?'
    options:
      - id: 'a'
        text: 'Marcarlo como inactivo con un `UPDATE` sobre una columna `activo`.'
      - id: 'b'
        text: 'Borrarlo con `DELETE` usando su clave primaria.'
      - id: 'c'
        text: 'Borrar la tabla con `DROP TABLE` y cargar los demás.'
      - id: 'd'
        text: 'Borrarlo con `DELETE ... RETURNING` para conservarlo.'
    correctOptionId: 'a'
    explanation: >-
      Es el borrado lógico: la fila se conserva y las consultas filtran con
      `WHERE activo = 1`. `RETURNING` solo muestra las filas, no las conserva.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Para modificar una sola fila, filtrar por la clave primaria es más seguro que filtrar por el título.'
    correctAnswer: true
    explanation: >-
      El título puede repetirse; la clave primaria identifica una sola fila.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué valores de `id` muestra la consulta final?'
    # check: output "1\n2"
    code: |-
      CREATE TABLE libros (id INTEGER PRIMARY KEY, genero TEXT);
      INSERT INTO libros (id, genero) VALUES (1, 'novela'), (2, NULL);
      DELETE FROM libros WHERE genero = NULL;
      SELECT id FROM libros ORDER BY id;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo `1`.'
      - id: 'b'
        text: 'Solo `2`.'
      - id: 'c'
        text: 'Ninguno.'
      - id: 'd'
        text: '`1` y `2`.'
    correctOptionId: 'd'
    explanation: >-
      `genero = NULL` nunca es verdadero, así que el `DELETE` no borra ninguna
      fila. Para borrar la que no tiene género se usa `IS NULL`.
---
