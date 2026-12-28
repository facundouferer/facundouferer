---
course: 'typescript'
lesson: 'genericos'
slug: 'mostrador-de-cafeteria'
title: 'Mostrador de una cafetería'
description: 'Programa con una cola genérica de pedidos, un resultado genérico y una función que cuenta elementos con un Map.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Escribir una clase genérica con una restricción.'
  - 'Usar una unión discriminada genérica para informar éxito o error.'
  - 'Escribir una función genérica que recibe un callback.'
requirements:
  - 'El tipo Resultado<T> es un éxito con valor o un fallo con error.'
  - 'La clase Cola<T> exige que T tenga un id numérico y ofrece agregar, atender y el getter pendientes.'
  - 'atender entrega en orden de llegada y devuelve el error no hay pedidos cuando está vacía.'
  - 'contarPor<T> recibe una lista y una función que da la clave, y devuelve un Map<string, number>.'
  - 'Los pedidos son 1 café, 2 té y 3 café; se muestra cuántos hay pendientes y se atiende cuatro veces.'
  - 'Al final se muestra cuántos pedidos hubo de cada bebida.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Pendientes: 3
  Entregado #1: café
  Entregado #2: té
  Entregado #3: café
  Aviso: no hay pedidos
  café: 2
  té: 1
extensionChallenges:
  - 'Usa la misma Cola con otro tipo de elemento, como reclamos con id y texto.'
  - 'Agrega un método ver que devuelva el próximo pedido sin quitarlo.'
deliveryTips:
  - 'shift quita y devuelve el primer elemento, o undefined si no hay.'
  - 'Un Map se recorre con for...of y entrega tuplas de clave y valor.'
---

## Contexto

Una cafetería atiende pedidos en el orden en que llegan y al cerrar quiere saber cuánto vendió de cada bebida. La cola y el conteo no dependen de que los elementos sean bebidas, así que conviene hacerlos genéricos.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string };

   interface ConId {
     id: number;
   }

   class Cola<T extends ConId> {
     // elementos, agregar, atender y pendientes
   }

   // contarPor, pedidos y atención
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Intenta crear una `Cola<string>` y lee el error.

## Criterios de evaluación

- [ ] `Cola` y `contarPor` no mencionan bebidas.
- [ ] El caso de cola vacía se informa con `Resultado`, sin lanzar excepciones.
- [ ] No se usa `any` ni `as`.
- [ ] La salida coincide exactamente con la del ejemplo.
