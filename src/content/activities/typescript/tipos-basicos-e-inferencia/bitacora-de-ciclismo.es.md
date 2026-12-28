---
course: 'typescript'
lesson: 'tipos-basicos-e-inferencia'
slug: 'bitacora-de-ciclismo'
title: 'Bitácora de ciclismo'
description: 'Programa que resume una semana de salidas en bicicleta con arreglos de números, funciones tipadas y tipos inferidos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 35
objectives:
  - 'Anotar los parámetros y los arreglos vacíos, y dejar que el resto se infiera.'
  - 'Recorrer un arreglo de números con for...of para acumular y contar.'
  - 'Devolver number y boolean desde funciones.'
requirements:
  - 'Los kilómetros de los siete días son [12, 0, 25, 18, 0, 40, 7].'
  - 'Una función sumar recibe un number[] y devuelve el total.'
  - 'Una función cumpleObjetivo recibe el total y el objetivo, y devuelve un boolean.'
  - 'Los días con 0 km cuentan como descanso.'
  - 'Las salidas de 18 km o más se guardan en un arreglo que empieza vacío y se muestran separadas por coma y espacio.'
  - 'El promedio divide el total por los días con salida y se muestra con un decimal.'
  - 'No se usa any y npx tsc --noEmit no informa errores.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Total: 102 km
  Días de descanso: 2
  Salidas largas: 25, 18, 40
  Promedio por salida: 20.4 km
  Objetivo de 100 km: true
extensionChallenges:
  - 'Calcula cuál fue la salida más larga de la semana recorriendo el arreglo.'
  - 'Agrega una función que devuelva cuántas salidas superan un mínimo recibido como parámetro.'
deliveryTips:
  - 'Un arreglo vacío necesita anotación: sin ella el compilador no sabe qué vas a guardar.'
  - 'join une los elementos con el separador que le pases.'
---

## Contexto

Anotaste los kilómetros de cada día de la semana y quieres un resumen. Los datos son simples: números, algún texto y un par de respuestas de sí o no, ideales para practicar cuándo anotar y cuándo dejar que TypeScript infiera.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   function sumar(valores: number[]): number {
     // acumula y devuelve el total
   }

   const salidas = [12, 0, 25, 18, 0, 40, 7];
   // arreglo de salidas largas, contador de descansos y resumen
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Cambia un kilometraje y comprueba que todos los resultados se recalculan.

## Criterios de evaluación

- [ ] El total, los descansos y las salidas largas se calculan recorriendo el arreglo.
- [ ] Hay anotaciones donde hacen falta y no se repiten las que se infieren.
- [ ] `npx tsc --noEmit` no informa errores.
- [ ] La salida coincide exactamente con la del ejemplo.
