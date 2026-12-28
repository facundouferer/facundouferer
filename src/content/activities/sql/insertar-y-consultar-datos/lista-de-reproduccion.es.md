---
course: 'sql'
lesson: 'insertar-y-consultar-datos'
slug: 'lista-de-reproduccion'
title: 'Lista de reproducción'
description: 'Consultas sobre una colección de canciones: las más largas, artistas sin repetir, orden por álbum y paginado.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 35
objectives:
  - 'Ordenar y limitar resultados.'
  - 'Quitar duplicados con DISTINCT.'
  - 'Decidir dónde quedan los NULL y paginar.'
requirements:
  - 'Las tres canciones más largas: título con el encabezado `cancion` y `segundos`, de la más larga a la más corta.'
  - 'Los artistas sin repetir, en orden alfabético.'
  - '`titulo` y `album` de todas las canciones, ordenadas por álbum con los `NULL` al final y, dentro de cada álbum, por título.'
  - 'La segunda página de una lista de 2 canciones por página, ordenada por título: muestra `titulo` y `artista`.'
exampleOutput: |
  $ sqlite3 < musica.sql
  cancion   segundos
  --------  --------
  Ruta 12        251
  Faroles        232
  Amanecer       214
   artista
  ---------
  Los Faros
  Nina Vega
  Orquídea
    titulo     album
  ----------  --------
  Amanecer    Costa
  Marea baja  Costa
  Papel       Interior
  Domingo     Patio
  Faroles     NULL
  Ruta 12     NULL
    titulo     artista
  ----------  ---------
  Faroles     Orquídea
  Marea baja  Los Faros
extensionChallenges:
  - 'Muestra las combinaciones distintas de artista y álbum.'
deliveryTips:
  - 'Para la segunda página hay que saltar las filas de la primera.'
  - '`NULLS LAST` se escribe junto a la columna que ordena.'
---

## Contexto

Armaste una colección de canciones y quieres mostrarla de distintas maneras en una aplicación de música.

## Consigna

1. Escribe `musica.sql` partiendo de estos datos y agrega las cuatro consultas en orden:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   CREATE TABLE canciones (
       id       INTEGER PRIMARY KEY,
       titulo   TEXT    NOT NULL,
       artista  TEXT    NOT NULL,
       segundos INTEGER NOT NULL,
       album    TEXT
   );
   INSERT INTO canciones (titulo, artista, segundos, album) VALUES
       ('Amanecer', 'Los Faros', 214, 'Costa'),
       ('Marea baja', 'Los Faros', 187, 'Costa'),
       ('Ruta 12', 'Nina Vega', 251, NULL),
       ('Papel', 'Orquídea', 163, 'Interior'),
       ('Domingo', 'Nina Vega', 198, 'Patio'),
       ('Faroles', 'Orquídea', 232, NULL);

   -- 1. las tres más largas

   -- 2. artistas

   -- 3. por álbum

   -- 4. segunda página
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < musica.sql
   ```

## Criterios de evaluación

- [ ] Las cuatro salidas coinciden con la de ejemplo.
- [ ] Ninguna consulta depende del orden de carga.
- [ ] La paginación usa LIMIT y OFFSET.
