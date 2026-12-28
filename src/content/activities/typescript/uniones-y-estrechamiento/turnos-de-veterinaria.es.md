---
course: 'typescript'
lesson: 'uniones-y-estrechamiento'
slug: 'turnos-de-veterinaria'
title: 'Turnos de una veterinaria'
description: 'Programa que modela los turnos de una veterinaria con una unión discriminada y estrecha fichas que pueden ser números o textos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Modelar estados con una unión discriminada.'
  - 'Estrechar un valor string o number con typeof.'
  - 'Acceder a las propiedades propias de cada estado solo después de estrechar.'
requirements:
  - 'Cada turno tiene estado (en espera, atendido o cancelado), mascota y ficha (string o number); atendido agrega costo y cancelado agrega motivo.'
  - 'Los turnos son Luna (atendido, ficha 7, 9000), Rocco (en espera, ficha "ab12"), Mishi (cancelado, ficha 153, no asistió) y Toby (atendido, ficha "cd7", 12500), en ese orden.'
  - 'Una ficha de texto se muestra en mayúsculas y una numérica con ceros a la izquierda hasta cuatro cifras.'
  - 'Una función con switch sobre estado devuelve el detalle de cada turno como en el ejemplo.'
  - 'Al final se muestra la suma de los costos de los turnos atendidos.'
  - 'No se usa any ni as, y npx tsc --noEmit no informa errores.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  [0007] Luna - atendido, $9000
  [AB12] Rocco - en espera
  [0153] Mishi - cancelado: no asistió
  [CD7] Toby - atendido, $12500
  Recaudado: $21500
extensionChallenges:
  - 'Agrega el estado derivado, con el nombre de otro profesional, y observa qué te exige el compilador.'
  - 'Escribe una función que reciba un unknown y devuelva true solo si es una ficha válida.'
deliveryTips:
  - 'padStart completa un texto hasta el largo indicado.'
  - 'Dentro de cada case, el compilador sabe qué propiedades existen.'
---

## Contexto

Una veterinaria registra turnos en distintos estados, y cada estado trae datos diferentes: un turno atendido tiene costo, uno cancelado tiene motivo. Una unión discriminada impide mezclarlos.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   type Turno =
     | { estado: "en espera"; mascota: string; ficha: string | number }
     // faltan los otros dos estados

   function codigo(ficha: string | number): string {
     // estrecha con typeof
   }

   // detalle, lista de turnos y recaudación
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Intenta leer `costo` sin comprobar el estado y lee el error antes de corregirlo.

## Criterios de evaluación

- [ ] Los tres estados forman una unión discriminada por `estado`.
- [ ] La ficha se formatea estrechando con `typeof`.
- [ ] La recaudación solo suma los turnos atendidos.
- [ ] La salida coincide exactamente con la del ejemplo.
