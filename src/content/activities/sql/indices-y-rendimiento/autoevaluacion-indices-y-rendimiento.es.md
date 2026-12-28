---
course: 'sql'
lesson: 'indices-y-rendimiento'
slug: 'autoevaluacion-indices-y-rendimiento'
title: 'Autoevaluación: Índices y rendimiento'
description: 'Once preguntas sobre qué es un índice, la lectura de EXPLAIN QUERY PLAN, los índices compuestos, parciales y de expresiones, y su costo.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué indica este plan sobre la consulta?'
    # check: prints "QUERY PLAN\n`--SCAN pedidos"
    code: |-
      CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER);
      EXPLAIN QUERY PLAN
      SELECT * FROM pedidos WHERE cliente_id = 42;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Que usa un índice sobre `cliente_id`.'
      - id: 'b'
        text: 'Que la tabla se recorre completa.'
      - id: 'c'
        text: 'Que busca directamente por la clave primaria.'
      - id: 'd'
        text: 'Que no devolverá ninguna fila.'
    correctOptionId: 'b'
    explanation: >-
      `SCAN` significa recorrer la tabla. No hay índice sobre `cliente_id`, y el
      plan no ejecuta la consulta ni dice cuántas filas habrá.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué palabra aparece en el plan de la última consulta?'
    # check: prints "QUERY PLAN\n`--SEARCH pedidos USING INDEX idx_cliente (cliente_id=?)"
    code: |-
      CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER, total INTEGER);
      CREATE INDEX idx_cliente ON pedidos (cliente_id);
      EXPLAIN QUERY PLAN
      SELECT * FROM pedidos WHERE cliente_id = 42;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`SCAN`, sin mencionar ningún índice.'
      - id: 'b'
        text: '`SEARCH` usando la clave primaria.'
      - id: 'c'
        text: '`SEARCH` usando el índice `idx_cliente`.'
      - id: 'd'
        text: '`SCAN` usando un índice de cobertura.'
    correctOptionId: 'c'
    explanation: >-
      Con el índice, SQLite salta directo a las filas. No es de cobertura porque
      `SELECT *` pide `total`, que no está en el índice.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`EXPLAIN QUERY PLAN` ejecuta la consulta y muestra sus filas.'
    correctAnswer: false
    explanation: >-
      Solo muestra cómo piensa resolverla. En PostgreSQL, `EXPLAIN ANALYZE` sí
      ejecuta la consulta.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Con un índice sobre `(cliente_id, fecha)`, ¿qué filtro NO puede usarlo para buscar, según la regla del prefijo izquierdo?'
    # check: run
    code: |-
      CREATE TABLE pedidos (id INTEGER, cliente_id INTEGER, fecha TEXT);
      CREATE INDEX idx_cliente_fecha ON pedidos (cliente_id, fecha);
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo `fecha >= ''2025-06-01''`.'
      - id: 'b'
        text: 'Solo `cliente_id = 42`.'
      - id: 'c'
        text: '`cliente_id = 42 AND fecha >= ''2025-06-01''`.'
      - id: 'd'
        text: '`fecha >= ''2025-06-01'' AND cliente_id = 42`.'
    correctOptionId: 'a'
    explanation: >-
      El índice está ordenado primero por `cliente_id`. El orden en que se
      escriben las condiciones no importa; lo que importa es que aparezca la
      primera columna.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué significa `COVERING INDEX` en un plan?'
    options:
      - id: 'a'
        text: 'Que el índice incluye todas las filas de la tabla.'
      - id: 'b'
        text: 'Que hay dos índices sobre las mismas columnas.'
      - id: 'c'
        text: 'Que el índice impide valores repetidos.'
      - id: 'd'
        text: 'Que lo necesario está en el índice y no hace falta leer la tabla.'
    correctOptionId: 'd'
    explanation: >-
      Todas las columnas que la consulta usa salen del índice.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'En SQLite, declarar una clave foránea crea automáticamente un índice sobre ella.'
    correctAnswer: false
    explanation: >-
      Las claves foráneas no se indexan solas, y conviene indexarlas. Las
      columnas `UNIQUE` sí tienen índice.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué incluye este índice?'
    # check: run
    code: |-
      CREATE TABLE pedidos (id INTEGER, fecha TEXT, estado TEXT);
      CREATE INDEX idx_pendientes ON pedidos (fecha) WHERE estado = 'pendiente';
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Las fechas de todas las filas de la tabla.'
      - id: 'b'
        text: 'Solo las fechas de los pedidos pendientes.'
      - id: 'c'
        text: 'Todas las columnas de los pedidos pendientes.'
      - id: 'd'
        text: 'Solo el texto `pendiente` de cada fila.'
    correctOptionId: 'b'
    explanation: >-
      Es un índice parcial: su `WHERE` limita las filas indexadas, así que es
      más pequeño. La columna indexada es `fecha`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Hay un índice común sobre `fecha`. ¿Qué condición le permite buscar los pedidos de marzo de 2025?'
    options:
      - id: 'a'
        text: '`strftime(''%Y-%m'', fecha) = ''2025-03''`'
      - id: 'b'
        text: '`fecha LIKE ''%-03-%''`'
      - id: 'c'
        text: '`fecha >= ''2025-03-01'' AND fecha < ''2025-04-01''`'
      - id: 'd'
        text: '`SUBSTR(fecha, 1, 7) = ''2025-03''`'
    correctOptionId: 'c'
    explanation: >-
      Una función aplicada a la columna, o un patrón que empieza con comodín,
      impide usar un índice común. Un rango sobre la columna sí lo aprovecha.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Cada `INSERT` en una tabla con índices también debe actualizar esos índices.'
    correctAnswer: true
    explanation: >-
      Ese es su costo, además del espacio. Por eso no conviene indexar todo.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Si ya existe el índice `(cliente_id, fecha)`, otro índice solo sobre `cliente_id` es redundante.'
    correctAnswer: true
    explanation: >-
      El compuesto empieza por `cliente_id`, así que sirve para las mismas
      búsquedas.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'La condición selecciona una gran parte de la tabla. ¿Qué es cierto?'
    options:
      - id: 'a'
        text: 'Recorrer la tabla puede ser más barato que usar un índice.'
      - id: 'b'
        text: 'Un índice siempre es la opción más rápida.'
      - id: 'c'
        text: 'La consulta falla si no hay un índice.'
      - id: 'd'
        text: 'El índice hace que la consulta devuelva menos filas.'
    correctOptionId: 'a'
    explanation: >-
      Un índice ayuda sobre todo cuando descarta muchas filas. Conviene medir y
      revisar el plan.
---
