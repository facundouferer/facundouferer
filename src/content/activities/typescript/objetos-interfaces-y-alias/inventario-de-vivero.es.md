---
course: 'typescript'
lesson: 'objetos-interfaces-y-alias'
slug: 'inventario-de-vivero'
title: 'Inventario de un vivero'
description: 'Programa que describe las plantas de un vivero con una interfaz, muestra sus fichas, avisa qué reponer y calcula el valor del inventario.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Describir un objeto con una interfaz que tiene propiedades opcionales y de solo lectura.'
  - 'Recorrer un arreglo de objetos tipados.'
  - 'Resolver una propiedad ausente con el operador ??.'
requirements:
  - 'La interfaz Planta tiene codigo de solo lectura, nombre, precio, stock y cuidado opcional.'
  - 'Las plantas son P1 Lavanda (3500, stock 8, pleno sol), P2 Helecho (4800, stock 3, sin cuidado) y P3 Cactus (1900, stock 0, poco riego).'
  - 'Cada ficha se muestra como en el ejemplo, con sin indicaciones cuando no hay cuidado.'
  - 'Después de las fichas, cada planta con stock 0 se anuncia con Reponer: y su nombre.'
  - 'El valor del inventario es la suma de precio por stock.'
  - 'npx tsc --noEmit no informa errores.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  P1 Lavanda: $3500 x 8 (pleno sol)
  P2 Helecho: $4800 x 3 (sin indicaciones)
  P3 Cactus: $1900 x 0 (poco riego)
  Reponer: Cactus
  Valor del inventario: $42400
extensionChallenges:
  - 'Crea la interfaz PlantaEnMaceta, que extienda Planta y agregue el diámetro de la maceta.'
  - 'Intenta reasignar el codigo de una planta y lee el error de tsc.'
deliveryTips:
  - 'En una plantilla, $${planta.precio} muestra un signo $ seguido del valor.'
  - 'Una propiedad opcional puede valer undefined al leerla.'
---

## Contexto

Un vivero quiere listar sus plantas y saber cuánto dinero tiene en mercadería. No todas tienen indicaciones de cuidado, y el código de cada una no debe cambiar.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   interface Planta {
     // propiedades
   }

   const vivero: Planta[] = [
     // tres plantas
   ];

   // fichas, avisos de reposición y valor total
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Agrega una planta sin `precio` y comprueba que `tsc` la rechaza; después quítala.

## Criterios de evaluación

- [ ] La interfaz marca `codigo` como `readonly` y `cuidado` como opcional.
- [ ] El texto `sin indicaciones` sale del operador `??`.
- [ ] El valor total se calcula recorriendo el arreglo.
- [ ] La salida coincide exactamente con la del ejemplo.
