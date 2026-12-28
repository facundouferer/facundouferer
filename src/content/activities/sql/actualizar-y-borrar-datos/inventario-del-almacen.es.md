---
course: 'sql'
lesson: 'actualizar-y-borrar-datos'
slug: 'inventario-del-almacen'
title: 'Inventario del almacén'
description: 'Guion que registra una venta, un aumento, una reposición y la baja de un producto en el inventario de un almacén.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 35
objectives:
  - 'Modificar solo las filas que corresponden con UPDATE.'
  - 'Eliminar con DELETE.'
  - 'Ver los cambios con RETURNING.'
requirements:
  - 'Registra la venta de 5 unidades de Yerba (`id` 1) y devuelve `nombre` y `stock` con `RETURNING`.'
  - 'Suma 300 al precio de todos los productos que cuestan más de 4000.'
  - 'Deja el Azúcar (`id` 3) con `stock` 12 y `precio` 1200 en una sola sentencia.'
  - 'Elimina las Galletitas (`id` 4) y devuelve su `id` y `nombre`.'
  - 'Muestra `id`, `nombre`, `precio` y `stock` de lo que queda, ordenado por `id`.'
exampleOutput: |
  $ sqlite3 < almacen.sql
  nombre  stock
  ------  -----
  Yerba      15
  id    nombre
  --  ----------
   4  Galletitas
  id  nombre  precio  stock
  --  ------  ------  -----
   1  Yerba     3200     15
   2  Café      5700      8
   3  Azúcar    1200     12
   5  Aceite    4400      6
extensionChallenges:
  - 'Antes de cada cambio agrega un SELECT con el mismo WHERE y compara.'
deliveryTips:
  - 'Un UPDATE sin WHERE cambia toda la tabla: revisa cada condición.'
  - 'El aumento usa el precio actual de cada fila.'
---

## Contexto

Un almacén lleva su inventario en una tabla y al final del día hay que reflejar lo que pasó.

## Consigna

1. Escribe `almacen.sql` partiendo de estos datos:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE productos (
       id     INTEGER PRIMARY KEY,
       nombre TEXT    NOT NULL,
       precio INTEGER NOT NULL CHECK (precio > 0),
       stock  INTEGER NOT NULL CHECK (stock >= 0)
   );
   INSERT INTO productos (nombre, precio, stock) VALUES
       ('Yerba', 3200, 20),
       ('Café', 5400, 8),
       ('Azúcar', 1100, 0),
       ('Galletitas', 900, 35),
       ('Aceite', 4100, 6);

   -- venta

   -- aumento

   -- reposición

   -- baja

   -- inventario final
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < almacen.sql
   ```

## Criterios de evaluación

- [ ] La salida coincide con la de ejemplo.
- [ ] Cada UPDATE y DELETE tiene WHERE.
- [ ] Las dos columnas de la reposición cambian en una sola sentencia.
