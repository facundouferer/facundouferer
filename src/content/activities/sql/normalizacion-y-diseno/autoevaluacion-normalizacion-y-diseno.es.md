---
course: 'sql'
lesson: 'normalizacion-y-diseno'
slug: 'autoevaluacion-normalizacion-y-diseno'
title: 'Autoevaluación: Normalización y diseño'
description: 'Once preguntas sobre las anomalías de datos repetidos, las tres formas normales, INSERT ... SELECT y cuándo desnormalizar.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'En una planilla con una fila por pedido, borras el único pedido de Bruno y ya no queda registro de que Bruno existe. ¿Qué anomalía es?'
    options:
      - id: 'a'
        text: 'De inserción.'
      - id: 'b'
        text: 'De actualización.'
      - id: 'c'
        text: 'De borrado.'
      - id: 'd'
        text: 'De recursión.'
    correctOptionId: 'c'
    explanation: >-
      La anomalía de borrado hace perder datos que no querías eliminar, porque
      vivían en la misma fila.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué incumple la primera forma normal?'
    options:
      - id: 'a'
        text: 'Una columna `libros` con `''Rayuela x1, Ficciones x2''`.'
      - id: 'b'
        text: 'Una clave primaria formada por dos columnas.'
      - id: 'c'
        text: 'Una columna `ciudad` con el mismo valor en varias filas.'
      - id: 'd'
        text: 'Una clave foránea que apunta a otra tabla.'
    correctOptionId: 'a'
    explanation: >-
      En 1FN cada columna guarda un solo valor, sin listas ni grupos repetidos.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'En una tabla con clave `(pedido, libro)`, la columna `precio` de catálogo depende solo de `libro`. ¿Qué forma normal se incumple primero?'
    # check: run
    code: |-
      CREATE TABLE ventas (
          pedido INTEGER, libro TEXT, cantidad INTEGER, precio INTEGER,
          PRIMARY KEY (pedido, libro)
      );
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'La primera (1FN).'
      - id: 'b'
        text: 'La segunda (2FN).'
      - id: 'c'
        text: 'La tercera (3FN).'
      - id: 'd'
        text: 'Ninguna.'
    correctOptionId: 'b'
    explanation: >-
      Es una dependencia parcial: depende de una parte de la clave compuesta.
      Eso es lo que prohíbe la 2FN.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'La tabla `pedidos(id, cliente, ciudad)` tiene clave `id`, y `ciudad` depende de `cliente`. ¿Qué conviene hacer?'
    # check: run
    code: |-
      CREATE TABLE pedidos (
          id INTEGER PRIMARY KEY,
          cliente TEXT,
          ciudad TEXT
      );
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Agregar `ciudad` a la clave primaria.'
      - id: 'b'
        text: 'Juntar `cliente` y `ciudad` en una sola columna.'
      - id: 'c'
        text: 'Repetir `ciudad` también en la tabla de libros.'
      - id: 'd'
        text: 'Llevar `cliente` y `ciudad` a una tabla de clientes.'
    correctOptionId: 'd'
    explanation: >-
      Una columna no clave depende de otra columna no clave, contra la 3FN. La
      ciudad es un dato del cliente.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Guardar `precio_unitario` en el detalle del pedido es una redundancia, aunque registre el precio cobrado en ese momento.'
    correctAnswer: false
    explanation: >-
      Es un dato histórico, distinto del precio actual del libro, así que se
      guarda a propósito.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra la consulta final?'
    # check: output "2"
    code: |-
      CREATE TABLE planas (pedido INTEGER, cliente TEXT);
      CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT);
      INSERT INTO planas (pedido, cliente) VALUES (1, 'Ana'), (2, 'Ana'), (3, 'Bruno');
      INSERT INTO clientes (nombre) SELECT DISTINCT cliente FROM planas;
      SELECT COUNT(*) FROM clientes;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`2`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'a'
    explanation: >-
      `INSERT ... SELECT` copia el resultado de la consulta, y `DISTINCT` deja a
      Ana una sola vez.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'En el diseño normalizado, cambiar la ciudad de un cliente con varios pedidos requiere actualizar una sola fila.'
    # check: output "Salta\nSalta"
    code: |-
      CREATE TABLE clientes (id INTEGER PRIMARY KEY, ciudad TEXT);
      CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER);
      INSERT INTO clientes (id, ciudad) VALUES (1, 'Córdoba');
      INSERT INTO pedidos (id, cliente_id) VALUES (1, 1), (2, 1);
      UPDATE clientes SET ciudad = 'Salta' WHERE id = 1;
      SELECT c.ciudad FROM pedidos AS p
      JOIN clientes AS c ON c.id = p.cliente_id
      ORDER BY p.id;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      La ciudad vive en un solo lugar; los pedidos la obtienen con el `JOIN`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Cuál de estos diseños es un error frecuente según la lección?'
    options:
      - id: 'a'
        text: 'Una tabla `detalle` con una fila por cada libro del pedido.'
      - id: 'b'
        text: 'Columnas `libro1`, `libro2` y `libro3` en `pedidos`.'
      - id: 'c'
        text: 'Una tabla `clientes` separada de `pedidos`.'
      - id: 'd'
        text: 'Una clave primaria compuesta en la tabla intermedia.'
    correctOptionId: 'b'
    explanation: >-
      Las columnas repetidas limitan la cantidad y complican las consultas. Cada
      libro debe ir en su propia fila.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Cuándo tiene sentido desnormalizar?'
    options:
      - id: 'a'
        text: 'Siempre, al empezar el diseño, para evitar los joins.'
      - id: 'b'
        text: 'Cuando hay claves foráneas en el diseño.'
      - id: 'c'
        text: 'Después de medir un problema real de rendimiento.'
      - id: 'd'
        text: 'Cuando una tabla tiene pocas filas.'
    correctOptionId: 'c'
    explanation: >-
      Guardar datos repetidos puede acelerar lecturas, pero obliga a mantener la
      coherencia; solo se justifica con mediciones.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'En una planilla que solo registra ventas, no poder anotar un libro que nadie compró es una anomalía de inserción.'
    correctAnswer: true
    explanation: >-
      No hay dónde guardar el dato sin inventar el resto de la fila.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'La 3FN permite que una columna no clave dependa de otra columna no clave.'
    correctAnswer: false
    explanation: >-
      Justamente lo prohíbe: cada dato depende de la clave, de toda la clave y
      de nada más que la clave.
---
