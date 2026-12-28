---
course: 'sql'
lesson: 'insertar-y-consultar-datos'
slug: 'autoevaluacion-insertar-y-consultar-datos'
title: 'Autoevaluación: Insertar y consultar datos'
description: 'Once preguntas sobre inserciones de varias filas, alias, orden, posición de los NULL, LIMIT con OFFSET y DISTINCT.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra la consulta final?'
    # check: prints "0|NULL"
    code: |-
      CREATE TABLE libros (
          titulo      TEXT,
          existencias INTEGER NOT NULL DEFAULT 0,
          genero      TEXT
      );
      INSERT INTO libros (titulo) VALUES ('Bestiario');
      SELECT existencias, genero FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`NULL` en `existencias` y `NULL` en `genero`.'
      - id: 'b'
        text: '`0` en `existencias` y `NULL` en `genero`.'
      - id: 'c'
        text: '`0` en `existencias` y `0` en `genero`.'
      - id: 'd'
        text: 'Nada: la inserción falla por las columnas omitidas.'
    correctOptionId: 'b'
    explanation: >-
      Las columnas que no se nombran reciben su `DEFAULT`, o `NULL` si no
      tienen uno.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'Es buena práctica omitir la lista de columnas en `INSERT`, porque así la sentencia sigue funcionando si la tabla gana una columna.'
    correctAnswer: false
    explanation: >-
      Es al revés. Sin la lista hay que dar todos los valores en el orden exacto
      de la tabla, y la sentencia se rompe cuando la tabla cambia.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué título devuelve esta consulta?'
    # check: output "Rayuela"
    code: |-
      CREATE TABLE libros (titulo TEXT, precio INTEGER);
      INSERT INTO libros (titulo, precio) VALUES
          ('Bestiario', 8000), ('Rayuela', 15000), ('Ficciones', 11000);
      SELECT titulo FROM libros
      ORDER BY precio DESC
      LIMIT 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Bestiario`'
      - id: 'b'
        text: '`Ficciones`'
      - id: 'c'
        text: '`Rayuela`'
      - id: 'd'
        text: 'Los tres títulos'
    correctOptionId: 'c'
    explanation: >-
      `DESC` ordena del precio más alto al más bajo y `LIMIT 1` se queda con la
      primera fila: la de 15000.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "20\n30"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (40), (10), (30), (20);
      SELECT n FROM t
      ORDER BY n
      LIMIT 2 OFFSET 1;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`20` y `30`'
      - id: 'b'
        text: '`10` y `20`'
      - id: 'c'
        text: '`30` y `40`'
      - id: 'd'
        text: '`10` y `30`'
    correctOptionId: 'a'
    explanation: >-
      Primero se ordena: 10, 20, 30, 40. `OFFSET 1` salta una fila y `LIMIT 2`
      devuelve las dos siguientes.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Cuántas filas devuelve esta consulta?'
    # check: prints "Borges|cuento\nCortázar|cuento\nCortázar|novela"
    code: |-
      CREATE TABLE libros (autor TEXT, genero TEXT);
      INSERT INTO libros (autor, genero) VALUES
          ('Cortázar', 'novela'), ('Cortázar', 'cuento'),
          ('Cortázar', 'novela'), ('Borges', 'cuento');
      SELECT DISTINCT autor, genero FROM libros
      ORDER BY autor, genero;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Cuatro filas.'
      - id: 'b'
        text: 'Dos filas, una por autor.'
      - id: 'c'
        text: 'Dos filas, una por género.'
      - id: 'd'
        text: 'Tres filas.'
    correctOptionId: 'd'
    explanation: >-
      `DISTINCT` actúa sobre toda la fila seleccionada. Solo se repite el par
      Cortázar y novela, así que quedan tres combinaciones distintas.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Esta consulta no falla: devuelve una sola columna, con los títulos y el encabezado `precio`.'
    # check: prints "Rayuela"
    code: |-
      CREATE TABLE libros (titulo TEXT, precio INTEGER);
      INSERT INTO libros (titulo, precio) VALUES ('Rayuela', 15000);
      SELECT titulo precio FROM libros;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      Al faltar la coma, `precio` se toma como alias de `titulo`, porque `AS`
      es opcional. Es un error frecuente y silencioso.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'En SQLite, al ordenar de forma ascendente por una columna con valores `NULL`, ¿dónde quedan si no se indica nada?'
    options:
      - id: 'a'
        text: 'Al final del resultado.'
      - id: 'b'
        text: 'Al principio del resultado.'
      - id: 'c'
        text: 'Quedan fuera del resultado.'
      - id: 'd'
        text: 'En el orden en que se insertaron las filas.'
    correctOptionId: 'b'
    explanation: >-
      SQLite pone los `NULL` primero en orden ascendente y PostgreSQL los pone
      al final. Con `NULLS FIRST` o `NULLS LAST` se puede decidir.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿En qué orden salen los títulos?'
    # check: output "c\nb\na"
    code: |-
      CREATE TABLE libros (autor TEXT, titulo TEXT, anio INTEGER);
      INSERT INTO libros (autor, titulo, anio) VALUES
          ('Cortázar', 'a', 1951), ('Borges', 'c', 1944), ('Cortázar', 'b', 1963);
      SELECT titulo FROM libros
      ORDER BY autor, anio DESC;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`b`, `a`, `c`'
      - id: 'b'
        text: '`c`, `a`, `b`'
      - id: 'c'
        text: '`c`, `b`, `a`'
      - id: 'd'
        text: '`a`, `b`, `c`'
    correctOptionId: 'c'
    explanation: >-
      Primero manda el autor, en orden ascendente: Borges antes que Cortázar.
      `DESC` solo afecta a `anio`, que desempata: 1963 antes que 1951.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Usar `AS` en un `SELECT` cambia el nombre de la columna en la tabla.'
    correctAnswer: false
    explanation: >-
      El alias solo cambia el encabezado del resultado. La tabla conserva sus
      nombres.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Cada página muestra 5 libros ordenados por título. ¿Qué final de consulta trae la tercera página?'
    options:
      - id: 'a'
        text: '`LIMIT 5 OFFSET 10`'
      - id: 'b'
        text: '`LIMIT 5 OFFSET 15`'
      - id: 'c'
        text: '`LIMIT 5 OFFSET 3`'
      - id: 'd'
        text: '`LIMIT 15 OFFSET 5`'
    correctOptionId: 'a'
    explanation: >-
      Para la página `p` se saltan `(p - 1) * 5` filas: en la tercera, las 10 de
      las dos primeras páginas.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Esta consulta devuelve primero `novela` y al final la fila sin género.'
    # check: output "novela\nNULL"
    code: |-
      CREATE TABLE libros (genero TEXT);
      INSERT INTO libros (genero) VALUES (NULL), ('novela');
      SELECT genero FROM libros
      ORDER BY genero NULLS LAST;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      `NULLS LAST` envía los desconocidos al final, en lugar del principio,
      donde SQLite los pondría por defecto.
---
