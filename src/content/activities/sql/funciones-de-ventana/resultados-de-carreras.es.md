---
course: 'sql'
lesson: 'funciones-de-ventana'
slug: 'resultados-de-carreras'
title: 'Resultados de carreras'
description: 'Posiciones por categoría, mejora entre fechas, mejor marca y tiempo acumulado con funciones de ventana.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Rankear dentro de cada grupo.'
  - 'Comparar con la fila anterior.'
  - 'Calcular acumulados con un marco explícito.'
requirements:
  - 'Carrera del 2025-04-01: `categoria`, `corredor`, `segundos` y `puesto` dentro de la categoría (menos segundos es mejor), usando `RANK`; ordena por categoría y puesto.'
  - 'Para todas las carreras: `corredor`, `fecha`, `segundos` y `cambio` respecto de su carrera anterior, ordenado por corredor y fecha.'
  - 'La mejor marca de cada categoría: `categoria`, `corredor` y `segundos`, con una CTE y `ROW_NUMBER` (desempata por corredor).'
  - 'Carrera del 2025-03-01: `corredor`, `segundos` y `acumulado` de segundos en orden de corredor, con un marco `ROWS`.'
exampleOutput: |
  $ sqlite3 < carreras.sql
  categoria  corredor  segundos  puesto
  ---------  --------  --------  ------
  juvenil    Lara          1475       1
  juvenil    Teo           1502       2
  mayor      Vera          1555       1
  mayor      Omar          1580       2
  corredor    fecha     segundos  cambio
  --------  ----------  --------  ------
  Lara      2025-03-01      1510  NULL
  Lara      2025-04-01      1475     -35
  Omar      2025-03-01      1620  NULL
  Omar      2025-04-01      1580     -40
  Teo       2025-03-01      1490  NULL
  Teo       2025-04-01      1502      12
  Vera      2025-03-01      1580  NULL
  Vera      2025-04-01      1555     -25
  categoria  corredor  segundos
  ---------  --------  --------
  juvenil    Lara          1475
  mayor      Vera          1555
  corredor  segundos  acumulado
  --------  --------  ---------
  Lara          1510       1510
  Omar          1620       3130
  Teo           1490       4620
  Vera          1580       6200
extensionChallenges:
  - 'Agrega la media móvil de dos carreras para cada corredor.'
deliveryTips:
  - '`PARTITION BY` reinicia el cálculo en cada grupo.'
  - 'El ORDER BY de OVER no ordena el resultado: agrega el tuyo al final.'
---

## Contexto

Un equipo de atletismo registra los tiempos de dos carreras y quiere un informe sin perder el detalle de cada marca.

## Consigna

1. Escribe `carreras.sql` partiendo de estos datos y agrega las cuatro consultas:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE tiempos (
       corredor  TEXT    NOT NULL,
       categoria TEXT    NOT NULL,
       fecha     TEXT    NOT NULL,
       segundos  INTEGER NOT NULL
   );
   INSERT INTO tiempos (corredor, categoria, fecha, segundos) VALUES
       ('Lara', 'juvenil', '2025-03-01', 1510),
       ('Lara', 'juvenil', '2025-04-01', 1475),
       ('Teo', 'juvenil', '2025-03-01', 1490),
       ('Teo', 'juvenil', '2025-04-01', 1502),
       ('Omar', 'mayor', '2025-03-01', 1620),
       ('Omar', 'mayor', '2025-04-01', 1580),
       ('Vera', 'mayor', '2025-03-01', 1580),
       ('Vera', 'mayor', '2025-04-01', 1555);

   -- 1. posiciones de abril

   -- 2. cambio entre fechas

   -- 3. mejor por categoría

   -- 4. acumulado de marzo
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < carreras.sql
   ```

## Criterios de evaluación

- [ ] Las cuatro salidas coinciden con la de ejemplo.
- [ ] El filtro por número de fila se hace fuera de la CTE.
- [ ] Cada consulta termina con ORDER BY.
