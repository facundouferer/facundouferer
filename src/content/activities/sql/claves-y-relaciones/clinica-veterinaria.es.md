---
course: 'sql'
lesson: 'claves-y-relaciones'
slug: 'clinica-veterinaria'
title: 'Clínica veterinaria'
description: 'Modelo con claves foráneas, una relación muchos a muchos y borrado en cascada para una veterinaria.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Modelar uno a muchos y muchos a muchos.'
  - 'Declarar claves foráneas y activarlas.'
  - 'Elegir la acción ON DELETE de cada relación.'
requirements:
  - 'Activa la comprobación de claves foráneas.'
  - 'Crea `duenos` (`id`, `nombre` obligatorio), `mascotas` (`id`, `nombre` obligatorio, `dueno_id` obligatorio, que referencia al dueño y se borra con él), `vacunas` (`id`, `nombre` obligatorio y único) y `aplicaciones` (`mascota_id`, `vacuna_id`, `fecha`, todas obligatorias, con clave primaria compuesta por las dos primeras; se borran con la mascota y no permiten borrar una vacuna usada).'
  - 'Carga los dueños 1 Elena y 2 Fabio; las mascotas 1 Toby y 2 Mishi (de Elena) y 3 Rocco (de Fabio); las vacunas 1 antirrábica y 2 triple.'
  - 'Carga las aplicaciones: Toby antirrábica 2025-02-10 y triple 2025-03-05; Mishi triple 2025-03-05; Rocco antirrábica 2025-04-18.'
  - 'Muestra las aplicaciones ordenadas por mascota y vacuna.'
  - 'Elimina a Elena y muestra, ordenadas por sus claves, las mascotas, las aplicaciones y las vacunas.'
exampleOutput: |
  $ sqlite3 < veterinaria.sql
  mascota_id  vacuna_id    fecha
  ----------  ---------  ----------
           1          1  2025-02-10
           1          2  2025-03-05
           2          2  2025-03-05
           3          1  2025-04-18
  id  nombre  dueno_id
  --  ------  --------
   3  Rocco          2
  mascota_id  vacuna_id    fecha
  ----------  ---------  ----------
           3          1  2025-04-18
  id    nombre
  --  -----------
   1  antirrábica
   2  triple
extensionChallenges:
  - 'Intenta borrar la vacuna antirrábica y lee el error; después quita esa sentencia.'
deliveryTips:
  - 'Sin `PRAGMA foreign_keys = ON`, la cascada no ocurre.'
  - 'Crea primero las tablas a las que otras hacen referencia.'
---

## Contexto

Una veterinaria quiere registrar quién es responsable de cada mascota y qué vacunas recibió, sin que queden datos huérfanos.

## Consigna

1. Escribe `veterinaria.sql` a partir de este esqueleto:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   -- activa las claves foráneas

   -- crea las cuatro tablas

   -- carga los datos

   -- consulta, elimina a Elena y vuelve a consultar
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < veterinaria.sql
   ```

## Criterios de evaluación

- [ ] La salida coincide con la de ejemplo.
- [ ] Las aplicaciones de las mascotas de Elena desaparecen sin borrarlas a mano.
- [ ] La tabla intermedia tiene clave compuesta.
