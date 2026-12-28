---
course: 'sql'
lesson: 'subconsultas-y-cte'
slug: 'boletin-de-notas'
title: 'Boletín de notas'
description: 'Informe escolar con subconsultas, NOT EXISTS, CTE y una serie recursiva de notas.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Comparar con un promedio mediante una subconsulta.'
  - 'Encontrar ausencias con NOT EXISTS.'
  - 'Organizar pasos con CTE, incluida una recursiva.'
requirements:
  - 'Notas por encima del promedio general: `alumno_id`, `materia` y `nota`, de mayor a menor y luego por `alumno_id`.'
  - '`nombre` de quienes no tienen ninguna nota, usando `NOT EXISTS`.'
  - 'Con una CTE, `nombre` y `promedio` de cada alumno con notas, del promedio más alto al más bajo y luego por nombre.'
  - 'Con una CTE recursiva que genere los números del 5 al 10, `nota` y `cantidad` de veces que se puso, incluidas las que no se pusieron, ordenado por nota.'
exampleOutput: |
  $ sqlite3 < boletin.sql
  alumno_id  materia   nota
  ---------  --------  ----
          3  historia    10
          1  historia     9
          1  física       8
  nombre
  -------
  Delfina
   nombre   promedio
  --------  --------
  Alma           8.5
  Ciro           8.5
  Benjamín       5.5
  nota  cantidad
  ----  --------
     5         1
     6         1
     7         1
     8         1
     9         1
    10         1
extensionChallenges:
  - 'Muestra quiénes tienen un promedio superior al promedio de los promedios.'
deliveryTips:
  - 'Para que aparezcan las notas sin uso, la serie va a la izquierda del LEFT JOIN.'
  - 'Cuenta una columna de `notas`, no las filas.'
---

## Contexto

La secretaría de una escuela quiere un boletín con datos que no salen de una consulta simple.

## Consigna

1. Escribe `boletin.sql` partiendo de estos datos y agrega las cuatro consultas:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE alumnos (
       id     INTEGER PRIMARY KEY,
       nombre TEXT NOT NULL
   );
   CREATE TABLE notas (
       alumno_id INTEGER NOT NULL REFERENCES alumnos(id),
       materia   TEXT    NOT NULL,
       nota      INTEGER NOT NULL,
       PRIMARY KEY (alumno_id, materia)
   );
   INSERT INTO alumnos (id, nombre) VALUES
       (1, 'Alma'), (2, 'Benjamín'), (3, 'Ciro'), (4, 'Delfina');
   INSERT INTO notas (alumno_id, materia, nota) VALUES
       (1, 'historia', 9), (1, 'física', 8),
       (2, 'historia', 6), (2, 'física', 5),
       (3, 'historia', 10), (3, 'física', 7);

   -- 1. sobre el promedio

   -- 2. sin notas

   -- 3. promedios

   -- 4. distribución
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < boletin.sql
   ```

## Criterios de evaluación

- [ ] Las cuatro salidas coinciden con la de ejemplo.
- [ ] El promedio general se calcula, no se escribe.
- [ ] La recursión tiene condición de corte.
