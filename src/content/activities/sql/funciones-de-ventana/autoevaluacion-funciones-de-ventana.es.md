---
course: 'sql'
lesson: 'funciones-de-ventana'
slug: 'autoevaluacion-funciones-de-ventana'
title: 'Autoevaluación: Funciones de ventana'
description: 'Once preguntas sobre OVER y PARTITION BY, los rankings y sus empates, el filtrado con una CTE, los marcos, LAG y LEAD.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿En qué se diferencia `SUM(unidades) OVER (PARTITION BY genero)` de un `SUM` con `GROUP BY genero`?'
    options:
      - id: 'a'
        text: 'La ventana conserva cada fila y le agrega el total de su género.'
      - id: 'b'
        text: 'La ventana suma todas las filas sin distinguir el género.'
      - id: 'c'
        text: 'La ventana devuelve una sola fila por cada género.'
      - id: 'd'
        text: 'La ventana ordena el resultado final por género.'
    correctOptionId: 'a'
    explanation: >-
      Una función de ventana calcula sin colapsar filas. `PARTITION BY` solo
      define sobre qué filas se calcula.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra esta consulta?'
    # check: prints "1|3\n2|3"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (1), (2);
      SELECT n, SUM(n) OVER () AS total FROM t
      ORDER BY n;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Una sola fila con el total `3`.'
      - id: 'b'
        text: 'Dos filas: `1` con total `1` y `2` con total `3`.'
      - id: 'c'
        text: 'Dos filas: `1` y `2`, ambas con total `3`.'
      - id: 'd'
        text: 'Dos filas: `1` con total `1` y `2` con total `2`.'
    correctOptionId: 'c'
    explanation: >-
      `OVER ()` sin partición ni orden usa todas las filas para cada una.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Con los puntajes 9, 8, 8 y 7, ¿qué puesto recibe el 7 con `RANK()` ordenado de mayor a menor?'
    options:
      - id: 'a'
        text: '`3`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`4`'
    correctOptionId: 'd'
    explanation: >-
      `RANK` repite en los empates y deja huecos: 1, 2, 2 y 4. `DENSE_RANK`
      daría 3.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué valores muestra esta consulta?'
    # check: output "1\n2\n2\n3"
    code: |-
      CREATE TABLE t (n INTEGER);
      INSERT INTO t (n) VALUES (9), (8), (8), (7);
      SELECT DENSE_RANK() OVER (ORDER BY n DESC) AS puesto FROM t
      ORDER BY puesto;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`1`, `2`, `3`, `4`'
      - id: 'b'
        text: '`1`, `2`, `2`, `3`'
      - id: 'c'
        text: '`1`, `2`, `2`, `4`'
      - id: 'd'
        text: '`1`, `3`, `3`, `4`'
    correctOptionId: 'b'
    explanation: >-
      `DENSE_RANK` repite el número en los empates y no deja huecos.
  - kind: 'true-false'
    id: 'q5'
    prompt: '`ROW_NUMBER` da el mismo número a las filas empatadas.'
    correctAnswer: false
    explanation: >-
      `ROW_NUMBER` nunca repite. Sin un desempate, la numeración de las filas
      empatadas puede variar.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Esta consulta falla. ¿Cómo se filtra por el número de fila?'
    # check: error "misuse of window function"
    code: |-
      CREATE TABLE t (n INTEGER);
      SELECT n FROM t
      WHERE ROW_NUMBER() OVER (ORDER BY n) <= 2;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Calculando el número en una CTE y filtrando en la consulta exterior.'
      - id: 'b'
        text: 'Moviendo la condición a `HAVING` sin agrupar.'
      - id: 'c'
        text: 'Agregando `PARTITION BY n` dentro de `OVER`.'
      - id: 'd'
        text: 'Cambiando `ROW_NUMBER` por `RANK` en el `WHERE`.'
    correctOptionId: 'a'
    explanation: >-
      La ventana se calcula después del `WHERE`. Hay que envolverla en una CTE o
      subconsulta y filtrar afuera.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra la columna `acumulado`, de arriba hacia abajo?'
    # check: prints "1|10\n2|15\n3|35"
    code: |-
      CREATE TABLE t (mes INTEGER, n INTEGER);
      INSERT INTO t (mes, n) VALUES (1, 10), (2, 5), (3, 20);
      SELECT mes,
             SUM(n) OVER (ORDER BY mes ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado
      FROM t ORDER BY mes;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`35`, `35`, `35`'
      - id: 'b'
        text: '`10`, `5`, `20`'
      - id: 'c'
        text: '`10`, `15`, `35`'
      - id: 'd'
        text: '`10`, `15`, `25`'
    correctOptionId: 'c'
    explanation: >-
      El marco va desde la primera fila hasta la actual: 10, 10 + 5 y
      10 + 5 + 20.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'El valor de `LAG` en la primera fila de la ventana es `NULL`.'
    # check: output "NULL\n10"
    code: |-
      CREATE TABLE t (mes INTEGER, n INTEGER);
      INSERT INTO t (mes, n) VALUES (1, 10), (2, 5);
      SELECT LAG(n) OVER (ORDER BY mes) FROM t
      ORDER BY mes;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      La primera fila no tiene anterior. La segunda recibe 10, el valor de la
      primera.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué hace `LEAD(unidades) OVER (ORDER BY mes)`?'
    options:
      - id: 'a'
        text: 'Trae el valor de la fila anterior.'
      - id: 'b'
        text: 'Trae el valor de la primera fila.'
      - id: 'c'
        text: 'Suma los valores hasta la fila actual.'
      - id: 'd'
        text: 'Trae el valor de la fila siguiente.'
    correctOptionId: 'd'
    explanation: >-
      `LEAD` mira hacia adelante y `LAG` hacia atrás. En la última fila `LEAD`
      devuelve `NULL`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'El `ORDER BY` escrito dentro de `OVER` garantiza el orden de las filas del resultado.'
    correctAnswer: false
    explanation: >-
      Solo ordena la ventana. Para fijar el orden del resultado se agrega un
      `ORDER BY` al final de la consulta.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Sin marco explícito y con `ORDER BY` en la ventana, las filas empatadas en ese orden reciben el mismo acumulado.'
    correctAnswer: true
    explanation: >-
      El marco por defecto es `RANGE`, que trata las filas empatadas como un
      bloque. Con `ROWS` se cuentan una por una.
---
