---
course: 'sql'
lesson: 'introduccion-a-bases-de-datos'
slug: 'autoevaluacion-introduccion-a-bases-de-datos'
title: 'Autoevaluación: Introducción a las bases de datos'
description: 'Once preguntas sobre tablas, filas y columnas, el papel de SQL y del sistema gestor, el uso de la herramienta de SQLite y tus primeras sentencias.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué es un sistema gestor de bases de datos (SGBD)?'
    options:
      - id: 'a'
        text: 'El lenguaje con el que se escriben las consultas.'
      - id: 'b'
        text: 'El programa que guarda la base, la protege y responde consultas.'
      - id: 'c'
        text: 'El conjunto de datos relacionados que se quiere conservar.'
      - id: 'd'
        text: 'Una tabla especial que describe a las demás tablas.'
    correctOptionId: 'b'
    explanation: >-
      El SGBD es el programa: SQLite o PostgreSQL, por ejemplo. El lenguaje es
      SQL y el conjunto de datos relacionados es la base de datos.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'SQL es declarativo: describes qué quieres y el SGBD decide cómo conseguirlo.'
    correctAnswer: true
    explanation: >-
      En una consulta indicas el resultado que buscas. Los pasos para leer el
      archivo y armar ese resultado los decide el sistema gestor.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra la consulta final?'
    # check: prints "9500|Rayuela"
    code: |-
      CREATE TABLE libros (id INTEGER, titulo TEXT, precio INTEGER);
      INSERT INTO libros (id, titulo, precio) VALUES (1, 'Rayuela', 9500);
      SELECT precio, titulo FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Una fila con `Rayuela` y después `9500`.'
      - id: 'b'
        text: 'Una fila con `1`, `Rayuela` y `9500`.'
      - id: 'c'
        text: 'Una fila con `9500` y después `Rayuela`.'
      - id: 'd'
        text: 'Dos filas: una con `9500` y otra con `Rayuela`.'
    correctOptionId: 'c'
    explanation: >-
      Las columnas salen en el orden en que las pides, no en el orden en que se
      declararon. Como la tabla tiene una sola fila, el resultado tiene una fila.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Dentro del programa `sqlite3`, ¿cuál de estas líneas es una orden de la herramienta y no una sentencia SQL?'
    options:
      - id: 'a'
        text: '`.mode column`'
      - id: 'b'
        text: '`SELECT titulo FROM libros;`'
      - id: 'c'
        text: '`CREATE TABLE clientes (id INTEGER);`'
      - id: 'd'
        text: '`INSERT INTO clientes (id) VALUES (1);`'
    correctOptionId: 'a'
    explanation: >-
      Las órdenes de la herramienta empiezan con punto y no llevan punto y coma.
      Las otras líneas son sentencias SQL y terminan en `;`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'La última sentencia falla. ¿Cómo se corrige?'
    # check: error "no such column: Rayuela"
    code: |-
      CREATE TABLE libros (id INTEGER, titulo TEXT);
      INSERT INTO libros (id, titulo) VALUES (1, Rayuela);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Poniendo el número `1` entre comillas simples.'
      - id: 'b'
        text: 'Escribiendo `INSERT` en minúsculas.'
      - id: 'c'
        text: 'Quitando la lista de columnas `(id, titulo)`.'
      - id: 'd'
        text: 'Escribiendo el texto entre comillas simples: `''Rayuela''`.'
    correctOptionId: 'd'
    explanation: >-
      Sin comillas, SQLite interpreta `Rayuela` como el nombre de una columna,
      que no existe. El texto va entre comillas simples; los números, sin
      comillas.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Si esta sentencia se ejecuta sin errores, la herramienta no muestra ningún mensaje.'
    # check: output ""
    code: |-
      CREATE TABLE clientes (
          id     INTEGER,
          nombre TEXT
      );
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      En SQLite el silencio significa que todo salió bien. Los saltos de línea
      no importan: la sentencia termina en el `;`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'En una tabla `libros` de una base relacional, ¿qué representa una fila?'
    options:
      - id: 'a'
        text: 'Un dato con nombre que tienen todos los libros, como el precio.'
      - id: 'b'
        text: 'El tipo de cosa que describe la tabla completa.'
      - id: 'c'
        text: 'Un caso concreto: un libro en particular.'
      - id: 'd'
        text: 'Un archivo independiente con la base de datos.'
    correctOptionId: 'c'
    explanation: >-
      Cada fila es un caso concreto. El dato con nombre que comparten todas las
      filas es una columna.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Una tabla garantiza que sus filas se devuelvan siempre en el orden en que se cargaron.'
    correctAnswer: false
    explanation: >-
      Una tabla no tiene un orden garantizado. Que las filas salgan como las
      cargaste no es una promesa.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    # check: output "9500"
    code: |-
      CREATE TABLE libros (titulo TEXT, precio INTEGER);
      INSERT INTO libros (titulo, precio) VALUES ('Rayuela', 9500);
      -- SELECT titulo FROM libros;
      SELECT precio FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`Rayuela` y `9500`, en dos líneas.'
      - id: 'b'
        text: 'Solo `9500`.'
      - id: 'c'
        text: 'Solo `Rayuela`.'
      - id: 'd'
        text: 'Un error, por la línea que empieza con `--`.'
    correctOptionId: 'b'
    explanation: >-
      Dos guiones inician un comentario: SQLite ignora esa línea, así que solo
      se ejecuta la consulta del precio.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Abres la herramienta escribiendo solo `sqlite3`, creas tablas y sales. ¿Qué pasa con esos datos?'
    options:
      - id: 'a'
        text: 'Desaparecen, porque la base vivía solo en memoria.'
      - id: 'b'
        text: 'Se guardan en un archivo llamado `libreria.db`.'
      - id: 'c'
        text: 'Quedan en un servidor que SQLite inicia en segundo plano.'
      - id: 'd'
        text: 'Se guardan en un archivo de texto en la carpeta actual.'
    correctOptionId: 'a'
    explanation: >-
      Sin nombre de archivo la base vive en memoria. Para conservarla se abre
      indicando un archivo, como `sqlite3 libreria.db`. SQLite no usa servidor.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'La última sentencia falla porque las palabras clave están en minúsculas.'
    # check: output "Rayuela"
    code: |-
      CREATE TABLE libros (titulo TEXT);
      INSERT INTO libros (titulo) VALUES ('Rayuela');
      select titulo from libros;
    codeLanguage: 'sql'
    correctAnswer: false
    explanation: >-
      Las palabras clave no distinguen mayúsculas de minúsculas. Escribirlas en
      mayúsculas es solo una convención de lectura.
---
