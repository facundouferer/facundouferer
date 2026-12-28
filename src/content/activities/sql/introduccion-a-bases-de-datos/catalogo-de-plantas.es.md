---
course: 'sql'
lesson: 'introduccion-a-bases-de-datos'
slug: 'catalogo-de-plantas'
title: 'Catálogo de plantas de casa'
description: 'Guion SQL que crea una tabla de plantas, carga cuatro registros y los consulta eligiendo columnas.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 25
objectives:
  - 'Crear una tabla con CREATE TABLE.'
  - 'Cargar filas con INSERT, usando comillas simples para el texto.'
  - 'Elegir qué columnas mostrar, y en qué orden, con SELECT.'
requirements:
  - 'Crea la tabla `plantas` con las columnas `id` (INTEGER), `nombre` (TEXT), `lugar` (TEXT) y `dias_riego` (INTEGER), en ese orden.'
  - 'Agrega, una sentencia por planta, estas filas: 1, Potus, living, 7; 2, Aloe, balcón, 15; 3, Helecho, baño, 3; 4, Albahaca, cocina, 2.'
  - 'Primera consulta: todas las columnas de todas las plantas.'
  - 'Segunda consulta: solo `nombre` y `dias_riego`.'
  - 'Tercera consulta: `lugar` y después `nombre`.'
exampleOutput: |
  $ sqlite3 < plantas.sql
  id   nombre   lugar   dias_riego
  --  --------  ------  ----------
   1  Potus     living           7
   2  Aloe      balcón          15
   3  Helecho   baño             3
   4  Albahaca  cocina           2
   nombre   dias_riego
  --------  ----------
  Potus              7
  Aloe              15
  Helecho            3
  Albahaca           2
  lugar    nombre
  ------  --------
  living  Potus
  balcón  Aloe
  baño    Helecho
  cocina  Albahaca
extensionChallenges:
  - 'Agrega una quinta planta y comprueba en qué consultas aparece.'
deliveryTips:
  - 'Si aparece `...>` al probar en la herramienta, falta un punto y coma.'
  - 'Las tres líneas que empiezan con punto son órdenes de la herramienta y no llevan punto y coma.'
---

## Contexto

Tienes varias plantas y cada una se riega con una frecuencia distinta. Vas a guardarlas en una base de datos para consultarlas sin releer notas sueltas.

## Consigna

1. Escribe `plantas.sql` a partir de este esqueleto:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   -- crea la tabla plantas

   -- carga las cuatro plantas

   -- muestra las tres consultas
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < plantas.sql
   ```

## Criterios de evaluación

- [ ] La salida coincide con la de ejemplo.
- [ ] El texto está entre comillas simples y los números sin comillas.
- [ ] Cada sentencia termina en punto y coma.
