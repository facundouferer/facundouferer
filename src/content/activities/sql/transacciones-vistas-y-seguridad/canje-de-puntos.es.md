---
course: 'sql'
lesson: 'transacciones-vistas-y-seguridad'
slug: 'canje-de-puntos'
title: 'Canje de puntos'
description: 'Canjes y transferencias de un programa de puntos con transacciones, un punto de guardado y una vista.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 55
objectives:
  - 'Agrupar cambios en transacciones.'
  - 'Revertir con ROLLBACK y ROLLBACK TO.'
  - 'Consultar el estado con una vista.'
requirements:
  - 'Crea la vista `resumen` con `titular`, `puntos` y `canjes` (cantidad de canjes de cada cuenta, 0 incluido).'
  - 'Primer canje, confirmado: Gina (cuenta 1) canjea una taza de 200 puntos; registra el canje y resta los puntos.'
  - 'Segundo canje, cancelado: Raúl (cuenta 2) pide una mochila de 250 puntos; haz los dos cambios y deshazlos.'
  - 'Transferencia: en una transacción pasa 100 puntos de Gina a Raúl, marca un punto de guardado, suma 1000 puntos a Raúl, vuelve al punto de guardado y confirma.'
  - 'Muestra la vista ordenada por titular después de cada uno de los tres pasos.'
exampleOutput: |
  $ sqlite3 < puntos.sql
  titular  puntos  canjes
  -------  ------  ------
  Gina        300       1
  Raúl        300       0
  titular  puntos  canjes
  -------  ------  ------
  Gina        300       1
  Raúl        300       0
  titular  puntos  canjes
  -------  ------  ------
  Gina        200       1
  Raúl        400       0
extensionChallenges:
  - 'Reemplaza la concatenación de un nombre por una consulta parametrizada en pseudocódigo y explica la diferencia.'
deliveryTips:
  - 'Las dos sentencias de un canje van dentro de la misma transacción.'
  - '`ROLLBACK TO` no termina la transacción: todavía hace falta confirmar.'
---

## Contexto

Un programa de fidelidad descuenta puntos al canjear premios: un fallo a mitad de camino no puede dejar los datos desparejos.

## Consigna

1. Escribe `puntos.sql` partiendo de estas tablas:

   ```sql
   .headers on
   .mode column
   .nullvalue NULL

   PRAGMA foreign_keys = ON;

   CREATE TABLE cuentas (
       id     INTEGER PRIMARY KEY,
       titular TEXT   NOT NULL,
       puntos INTEGER NOT NULL CHECK (puntos >= 0)
   );
   CREATE TABLE canjes (
       id        INTEGER PRIMARY KEY,
       cuenta_id INTEGER NOT NULL REFERENCES cuentas(id),
       premio    TEXT    NOT NULL,
       costo     INTEGER NOT NULL CHECK (costo > 0)
   );
   INSERT INTO cuentas (id, titular, puntos) VALUES (1, 'Gina', 500), (2, 'Raúl', 300);

   -- crea la vista

   -- canje confirmado

   -- canje cancelado

   -- transferencia
   ```

2. Ejecútalo con este comando: al no indicar un archivo, la base vive en memoria y cada ejecución empieza de cero. Compara con la salida de ejemplo.

   ```bash
   sqlite3 < puntos.sql
   ```

## Criterios de evaluación

- [ ] La salida coincide con la de ejemplo.
- [ ] El canje cancelado no deja rastros.
- [ ] El bono deshecho no aparece en el total final.
