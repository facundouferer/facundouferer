---
course: 'sql'
lesson: 'agregaciones-y-group-by'
slug: 'resumen-de-la-cafeteria'
title: 'Resumen de la cafetería'
description: 'Totales del día, ventas por persona y categorías más pedidas de una cafetería.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Resumir con COUNT, SUM, MAX y AVG.'
  - 'Agrupar con GROUP BY.'
  - 'Filtrar grupos con HAVING.'
requirements:
  - 'Totales del día: `pedidos`, `con_propina` (pedidos que tienen propina), `facturado` (suma de cantidad por precio) y `mayor_propina`.'
  - 'Por mozo: `mozo`, `pedidos`, `facturado` y `propinas` (0 si no tuvo ninguna), de mayor a menor facturación y, en empate, por nombre.'
  - 'Por categoría: `categoria`, `unidades` y `precio_medio` (promedio de la columna precio redondeado a 1 decimal), solo las categorías con 4 unidades o más, de más a menos unidades y, en empate, por categoría.'
exampleOutput: |
  $ sqlite3 < cafe.sql
  pedidos  con_propina  facturado  mayor_propina
  -------  -----------  ---------  -------------
        7            4      42100           1000
  mozo   pedidos  facturado  propinas
  -----  -------  ---------  --------
  Julia        3      17300      1000
  Rita         2      15500      1000
  Pablo        2       9300       500
  categoria  unidades  precio_medio
  ---------  --------  ------------
  café              7        1800.0
  jugo              4        2500.0
extensionChallenges:
  - 'Muestra cuántos pedidos hay por cada par de mozo y categoría.'
deliveryTips:
  - '`COUNT(columna)` no cuenta los NULL.'
  - 'La condición sobre la suma de unidades va después de agrupar.'
---

## Contexto

Al cierre, la cafetería quiere saber cuánto se vendió, quién atendió más y qué se pidió más.

## Consigna

1. Escribe `cafe.sql` partiendo de estos datos y agrega las tres consultas:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE pedidos (
       id        INTEGER PRIMARY KEY,
       mozo      TEXT    NOT NULL,
       categoria TEXT    NOT NULL,
       cantidad  INTEGER NOT NULL,
       precio    INTEGER NOT NULL,
       propina   INTEGER
   );
   INSERT INTO pedidos (mozo, categoria, cantidad, precio, propina) VALUES
       ('Julia', 'café', 2, 1800, 300),
       ('Julia', 'comida', 1, 6500, NULL),
       ('Pablo', 'café', 1, 1800, NULL),
       ('Pablo', 'jugo', 3, 2500, 500),
       ('Julia', 'café', 4, 1800, 700),
       ('Rita', 'comida', 2, 6500, 1000),
       ('Rita', 'jugo', 1, 2500, NULL);

   -- 1. totales

   -- 2. por mozo

   -- 3. por categoría
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < cafe.sql
   ```

## Criterios de evaluación

- [ ] Las tres salidas coinciden con la de ejemplo.
- [ ] Toda columna del SELECT está en GROUP BY o dentro de un agregado.
- [ ] Los grupos se filtran con HAVING.
