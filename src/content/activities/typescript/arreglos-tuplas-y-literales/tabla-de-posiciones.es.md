---
course: 'typescript'
lesson: 'arreglos-tuplas-y-literales'
slug: 'tabla-de-posiciones'
title: 'Tabla de posiciones de un torneo'
description: 'Programa que calcula y ordena la tabla de un torneo con tuplas, un objeto as const y arreglos de solo lectura.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Representar filas de una tabla con tuplas.'
  - 'Fijar valores con un objeto as const.'
  - 'Ordenar sin modificar el arreglo original.'
requirements:
  - 'Un objeto as const asigna 3 puntos a ganado, 1 a empatado y 0 a perdido.'
  - 'Los resultados son Pumas (ganado, perdido, empatado), Halcones (ganado, ganado, empatado), Lobos (perdido, perdido, ganado) y Zorros (empatado, ganado, ganado), en ese orden.'
  - 'La función que suma los puntos recibe un arreglo readonly de resultados.'
  - 'Cada fila es una tupla con el nombre del equipo y sus puntos.'
  - 'La tabla se ordena con toSorted por puntos de mayor a menor y, si hay empate, por nombre.'
  - 'La última línea muestra el primer equipo del arreglo sin ordenar.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  1. Halcones: 7 pts
  2. Zorros: 7 pts
  3. Pumas: 4 pts
  4. Lobos: 3 pts
  Primer equipo inscripto: Pumas
extensionChallenges:
  - 'Agrega a cada fila la cantidad de partidos ganados y úsala para desempatar antes que el nombre.'
  - 'Intenta hacer push sobre un parámetro readonly y lee el error.'
deliveryTips:
  - 'localeCompare compara dos textos para ordenarlos alfabéticamente.'
  - 'Con noUncheckedIndexedAccess, leer filas[0] puede dar undefined.'
---

## Contexto

Cuatro equipos jugaron tres partidos cada uno y hay que publicar las posiciones. El puntaje por resultado no cambia, y el orden de inscripción debe conservarse.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   type Resultado = "ganado" | "empatado" | "perdido";
   type Fila = [equipo: string, puntos: number];

   // puntos por resultado, resultados de cada equipo y tabla ordenada
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Comprueba que el arreglo de filas sigue en el orden de inscripción.

## Criterios de evaluación

- [ ] Los puntos salen del objeto `as const`, sin escribirlos en la función.
- [ ] Las filas son tuplas y se desestructuran al recorrerlas.
- [ ] El ordenamiento no modifica el arreglo original.
- [ ] La salida coincide exactamente con la del ejemplo.
