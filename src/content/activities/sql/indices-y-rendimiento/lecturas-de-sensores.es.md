---
course: 'sql'
lesson: 'indices-y-rendimiento'
slug: 'lecturas-de-sensores'
title: 'Lecturas de sensores'
description: 'Comparación de planes de ejecución antes y después de crear índices compuestos y parciales.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Leer un plan con EXPLAIN QUERY PLAN.'
  - 'Crear un índice compuesto y uno parcial.'
  - 'Reconocer un índice de cobertura.'
requirements:
  - 'Muestra `lecturas` (cantidad de filas) y `sensores` (sensores distintos).'
  - 'Pide el plan de buscar todas las columnas del sensor 7.'
  - 'Crea `idx_sensor_dia` sobre (`sensor`, `dia`) y vuelve a pedir ese plan.'
  - 'Pide el plan de la consulta que muestra `dia` del sensor 7 ordenado por `dia`.'
  - 'Pide el plan de buscar todas las columnas con `valor = 49`.'
  - 'Crea el índice parcial `idx_alertas` sobre `dia` solo para `valor = 49`, y pide el plan de `id` y `dia` de esas filas ordenadas por `dia`.'
  - 'Muestra `alertas`: cuántas filas tienen `valor = 49`.'
exampleOutput: |
  $ sqlite3 < sensores.sql
  lecturas  sensores
  --------  --------
      2000        20
  QUERY PLAN
  `--SCAN lecturas
  QUERY PLAN
  `--SEARCH lecturas USING INDEX idx_sensor_dia (sensor=?)
  QUERY PLAN
  `--SEARCH lecturas USING COVERING INDEX idx_sensor_dia (sensor=?)
  QUERY PLAN
  `--SCAN lecturas
  QUERY PLAN
  `--SCAN lecturas USING COVERING INDEX idx_alertas
  alertas
  -------
       40
extensionChallenges:
  - 'Pide el plan filtrando solo por `dia` y explica qué hace.'
deliveryTips:
  - 'El texto exacto del plan puede variar un poco entre versiones de SQLite: compara `SCAN`, `SEARCH` y el nombre del índice.'
  - 'El plan no ejecuta la consulta.'
---

## Contexto

Un sistema de monitoreo acumula lecturas y quiere saber qué índices ayudan antes de que la tabla crezca más.

## Consigna

1. Escribe `sensores.sql` partiendo de estos datos:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE lecturas (
       id     INTEGER PRIMARY KEY,
       sensor INTEGER NOT NULL,
       dia    INTEGER NOT NULL,
       valor  INTEGER NOT NULL
   );
   INSERT INTO lecturas (id, sensor, dia, valor)
   WITH RECURSIVE n(i) AS (
       SELECT 1
       UNION ALL
       SELECT i + 1 FROM n WHERE i < 2000
   )
   SELECT i, i % 20 + 1, i % 30 + 1, i % 50 FROM n;

   -- conteo

   -- planes sin índices y con idx_sensor_dia

   -- planes de las alertas

   -- cantidad de alertas
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < sensores.sql
   ```

## Criterios de evaluación

- [ ] La salida coincide con la de ejemplo (salvo detalles de versión en los planes).
- [ ] Se ve el cambio de SCAN a SEARCH.
- [ ] El índice parcial tiene su propio WHERE.
