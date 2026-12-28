---
course: 'sql'
lesson: 'joins'
slug: 'prestamos-de-juegos'
title: 'Préstamos de juegos de mesa'
description: 'Informes de un club de juegos combinando socios, juegos y préstamos con INNER JOIN y LEFT JOIN.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Combinar tres tablas.'
  - 'Encontrar filas sin correspondencia.'
  - 'Elegir entre filtrar en ON o en WHERE.'
requirements:
  - 'Préstamos sin devolver: `nombre` del socio, `titulo` del juego y `fecha`, del más antiguo al más nuevo.'
  - 'Juegos que nunca se prestaron, por título.'
  - 'Cantidad de préstamos de cada socio, con quienes no tienen ninguno: `nombre` y `prestamos`, de más a menos y luego por nombre.'
  - 'Todos los juegos con las fechas de sus préstamos desde el 2025-05-01 (los que no tengan, con `NULL`), ordenados por título y fecha.'
exampleOutput: |
  $ sqlite3 < juegos.sql
  nombre    titulo       fecha
  ------  -----------  ----------
  Iván    Dixit        2025-05-03
  Noa     Carcassonne  2025-05-20
  titulo
  ------
  Azul
  nombre  prestamos
  ------  ---------
  Noa             3
  Iván            1
  Mara            0
    titulo       fecha
  -----------  ----------
  Azul         NULL
  Carcassonne  2025-05-20
  Catán        2025-05-02
  Dixit        2025-05-03
extensionChallenges:
  - 'Muestra las parejas de socios que pidieron el mismo juego.'
deliveryTips:
  - 'Para contar préstamos, cuenta una columna de la tabla de préstamos y no las filas.'
  - 'En la última consulta, el filtro de fecha va en la condición de unión.'
---

## Contexto

Un club presta juegos de mesa y necesita saber qué está afuera, qué nadie pide y quién usa más el servicio.

## Consigna

1. Escribe `juegos.sql` partiendo de estos datos y agrega las cuatro consultas:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE socios (
       id     INTEGER PRIMARY KEY,
       nombre TEXT NOT NULL
   );
   CREATE TABLE juegos (
       id     INTEGER PRIMARY KEY,
       titulo TEXT NOT NULL
   );
   CREATE TABLE prestamos (
       id       INTEGER PRIMARY KEY,
       socio_id INTEGER NOT NULL REFERENCES socios(id),
       juego_id INTEGER NOT NULL REFERENCES juegos(id),
       fecha    TEXT    NOT NULL,
       devuelto TEXT
   );
   INSERT INTO socios (id, nombre) VALUES (1, 'Noa'), (2, 'Iván'), (3, 'Mara');
   INSERT INTO juegos (id, titulo) VALUES
       (1, 'Catán'), (2, 'Carcassonne'), (3, 'Dixit'), (4, 'Azul');
   INSERT INTO prestamos (socio_id, juego_id, fecha, devuelto) VALUES
       (1, 1, '2025-05-02', '2025-05-09'),
       (2, 3, '2025-05-03', NULL),
       (1, 3, '2025-04-11', '2025-04-18'),
       (1, 2, '2025-05-20', NULL);

   -- 1. sin devolver

   -- 2. nunca prestados

   -- 3. préstamos por socio

   -- 4. préstamos desde mayo
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < juegos.sql
   ```

## Criterios de evaluación

- [ ] Las cuatro salidas coinciden con la de ejemplo.
- [ ] Los socios y juegos sin préstamos aparecen donde se pide.
- [ ] Las columnas ambiguas están calificadas.
