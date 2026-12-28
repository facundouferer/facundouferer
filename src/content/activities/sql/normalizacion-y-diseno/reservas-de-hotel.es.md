---
course: 'sql'
lesson: 'normalizacion-y-diseno'
slug: 'reservas-de-hotel'
title: 'Reservas de un hotel'
description: 'Normalización de una planilla de reservas en tres tablas y migración con INSERT ... SELECT.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Detectar datos repetidos.'
  - 'Separarlos en tablas en tercera forma normal.'
  - 'Migrar con INSERT ... SELECT.'
requirements:
  - 'Activa las claves foráneas.'
  - 'Crea `huespedes` (`id`, `nombre` obligatorio y único, `telefono` obligatorio), `habitaciones` (`numero` como clave primaria, `tipo` obligatorio) y `reservas` (`id`, `huesped_id` y `habitacion` como claves foráneas obligatorias, `noches` obligatorio y mayor que 0).'
  - 'Llena las tres tablas desde `planilla` con `INSERT ... SELECT`; inserta los huéspedes en orden alfabético y sin repetir, y usa el número de reserva como `id`.'
  - 'Muestra los huéspedes por `id` y las habitaciones por `numero`.'
  - 'Cambia el teléfono de Irene a 999 con un solo UPDATE.'
  - 'Muestra, por número de reserva: `reserva`, `nombre`, `telefono`, `tipo` y `noches`.'
exampleOutput: |
  $ sqlite3 < hotel.sql
  id  nombre  telefono
  --  ------  --------
   1  Hugo    222
   2  Irene   111
   3  Sara    333
  numero   tipo
  ------  ------
     101  simple
     205  doble
  reserva  nombre  telefono   tipo   noches
  -------  ------  --------  ------  ------
        1  Irene   999       simple       2
        2  Hugo    222       doble        3
        3  Irene   999       doble        1
        4  Sara    333       simple       4
extensionChallenges:
  - 'Agrega una habitación sin reservas, algo que la planilla no permitía.'
deliveryTips:
  - 'El tipo de habitación depende de la habitación, no de la reserva.'
  - 'Para obtener el `id` de cada huésped, une la planilla con la tabla nueva por nombre.'
---

## Contexto

Un hotel anota las reservas en una planilla que repite el teléfono del huésped y el tipo de habitación en cada fila.

## Consigna

1. Escribe `hotel.sql` partiendo de la planilla:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   PRAGMA foreign_keys = ON;

   CREATE TABLE planilla (
       reserva   INTEGER NOT NULL,
       huesped   TEXT    NOT NULL,
       telefono  TEXT    NOT NULL,
       habitacion INTEGER NOT NULL,
       tipo      TEXT    NOT NULL,
       noches    INTEGER NOT NULL
   );
   INSERT INTO planilla VALUES
       (1, 'Irene', '111', 101, 'simple', 2),
       (2, 'Hugo', '222', 205, 'doble', 3),
       (3, 'Irene', '111', 205, 'doble', 1),
       (4, 'Sara', '333', 101, 'simple', 4);

   -- crea las tres tablas

   -- migra los datos

   -- consulta, actualiza y reconstruye
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < hotel.sql
   ```

## Criterios de evaluación

- [ ] La salida coincide con la de ejemplo.
- [ ] El teléfono nuevo aparece en las dos reservas de Irene con un solo cambio.
- [ ] Ningún dato se vuelve a escribir a mano.
