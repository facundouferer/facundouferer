---
course: 'sql'
lesson: 'filtros-con-where'
slug: 'cartelera-de-cine'
title: 'Cartelera de cine'
description: 'Filtros sobre una cartelera: duración, género, patrones de título y películas sin sala asignada.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 35
objectives:
  - 'Filtrar con comparaciones, IN, BETWEEN y LIKE.'
  - 'Combinar condiciones con AND y OR.'
  - 'Tratar correctamente los NULL.'
requirements:
  - 'Películas de menos de 100 minutos: `titulo` y `minutos`, de la más corta a la más larga.'
  - 'Dramas y comedias que ya tienen sala: `titulo` y `genero`, por título.'
  - 'Películas de 100 a 135 minutos, incluidos los extremos: `titulo` y `minutos`, por título.'
  - 'Títulos que empiezan con `c` (sin importar mayúsculas) o terminan en `a`, por título.'
  - 'Películas que no están en la sala 1, incluidas las que no tienen sala: `titulo` y `sala`, por título.'
exampleOutput: |
  $ sqlite3 < cartelera.sql
      titulo       minutos
  ---------------  -------
  Cometas               87
  Ciudad de papel       95
      titulo       genero
  ---------------  -------
  Ciudad de papel  comedia
  El faro          drama
        titulo        minutos
  ------------------  -------
  Cartas de invierno      104
  El faro                 118
  La última curva         132
        titulo
  ------------------
  Cartas de invierno
  Ciudad de papel
  Cometas
  El mapa
  La última curva
        titulo        sala
  ------------------  ----
  Cartas de invierno  NULL
  Ciudad de papel        3
  Cometas                2
  El mapa             NULL
extensionChallenges:
  - 'Muestra las películas cuya segunda letra del título es `a`.'
deliveryTips:
  - 'Para las que no tienen sala, `sala <> 1` no alcanza.'
  - 'Usa `.nullvalue NULL` para distinguir las salas vacías.'
---

## Contexto

El cine del barrio publica su cartelera y el personal de boletería necesita responder rápido qué películas cumplen cada condición.

## Consigna

1. Escribe `cartelera.sql` partiendo de estos datos y agrega las cinco consultas en orden:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE peliculas (
       id      INTEGER PRIMARY KEY,
       titulo  TEXT    NOT NULL,
       genero  TEXT    NOT NULL,
       minutos INTEGER NOT NULL,
       sala    INTEGER
   );
   INSERT INTO peliculas (titulo, genero, minutos, sala) VALUES
       ('El faro', 'drama', 118, 1),
       ('Cometas', 'animación', 87, 2),
       ('La última curva', 'acción', 132, 1),
       ('Cartas de invierno', 'drama', 104, NULL),
       ('Ciudad de papel', 'comedia', 95, 3),
       ('El mapa', 'aventura', 141, NULL);

   -- 1. cortas

   -- 2. dramas y comedias con sala

   -- 3. duración media

   -- 4. patrones de título

   -- 5. fuera de la sala 1
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < cartelera.sql
   ```

## Criterios de evaluación

- [ ] Las cinco salidas coinciden con la de ejemplo.
- [ ] Los NULL se comprueban con IS NULL o IS NOT NULL.
- [ ] Cada consulta tiene ORDER BY.
