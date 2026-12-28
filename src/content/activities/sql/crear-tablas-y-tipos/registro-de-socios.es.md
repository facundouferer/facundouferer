---
course: 'sql'
lesson: 'crear-tablas-y-tipos'
slug: 'registro-de-socios'
title: 'Registro de socios de un club'
description: 'Guion que define una tabla STRICT con restricciones y valores por defecto, y carga socios de un club.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 30
objectives:
  - 'Elegir restricciones que protejan los datos.'
  - 'Aprovechar DEFAULT y la numeración automática.'
  - 'Declarar una tabla STRICT.'
requirements:
  - 'Crea `socios` como tabla `STRICT` con `id` (INTEGER PRIMARY KEY), `nombre` (TEXT obligatorio), `correo` (TEXT sin repetidos), `cuota` (INTEGER obligatorio, 5000 por defecto y mayor que 0) y `activo` (INTEGER obligatorio, 1 por defecto, entre 0 y 1).'
  - 'Usa `CHECK` para las condiciones de `cuota` y `activo`.'
  - 'No indiques el `id` en ninguna inserción.'
  - 'Carga en este orden: Lucía Pérez con correo lucia@example.com; Marcos Gil con cuota 3500; Sofía Luna con correo sofia@example.com e inactiva (`activo` 0); Diego Sosa solo con su nombre.'
  - 'Muestra todas las columnas de la tabla.'
exampleOutput: |
  $ sqlite3 < socios.sql
  id    nombre          correo        cuota  activo
  --  -----------  -----------------  -----  ------
   1  Lucía Pérez  lucia@example.com   5000       1
   2  Marcos Gil   NULL                3500       1
   3  Sofía Luna   sofia@example.com   5000       0
   4  Diego Sosa   NULL                5000       1
extensionChallenges:
  - 'Intenta cargar un socio con cuota 0 y lee el mensaje de error; después quita esa sentencia.'
deliveryTips:
  - 'Indica en cada INSERT solo las columnas que conoces: el resto toma su valor por defecto o NULL.'
  - 'Con `.nullvalue NULL` verás qué correos faltan.'
---

## Contexto

Un club de barrio anota a sus socios en papel y aparecen cuotas en blanco y correos repetidos. La tabla tiene que rechazar esos errores.

## Consigna

1. Escribe `socios.sql` a partir de este esqueleto:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   -- define la tabla socios

   -- carga los cuatro socios

   -- muéstralos
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < socios.sql
   ```

## Criterios de evaluación

- [ ] La salida coincide con la de ejemplo.
- [ ] Las restricciones están en la definición de la tabla, no en las inserciones.
- [ ] Los valores por defecto no se escriben a mano en los INSERT.
