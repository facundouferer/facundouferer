---
course: 'typescript'
lesson: 'modulos-y-declaraciones'
slug: 'conversor-de-receta'
title: 'Conversor de medidas de cocina'
description: 'Programa que usa una biblioteca escrita en JavaScript a través de un archivo de declaración propio para convertir tazas a gramos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Describir un módulo JavaScript con un archivo .d.ts.'
  - 'Importar valores y tipos entre archivos.'
  - 'Usar import type para lo que se borra.'
requirements:
  - 'El archivo src/conversor.js se copia tal cual de la consigna, sin modificarlo.'
  - 'src/conversor.d.ts exporta el tipo Ingrediente (harina, azucar o avena) y declara GRAMOS_POR_TAZA y aGramos sin usar any.'
  - 'src/index.ts importa los valores desde ./conversor.js y el tipo con import type.'
  - 'La receta lleva 2 tazas de harina, 0.5 de azucar y 1.5 de avena, en ese orden.'
  - 'Después de cada ingrediente se acumulan los gramos, y al final se muestran el peso total y cuántos ingredientes conoce la biblioteca.'
  - 'npx tsc --noEmit no informa errores.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  harina: 2 taza(s) = 240 g
  azucar: 0.5 taza(s) = 100 g
  avena: 1.5 taza(s) = 135 g
  Peso total: 475 g
  Ingredientes conocidos: 3
extensionChallenges:
  - 'Pide un ingrediente que no existe y observa en qué momento aparece el error.'
  - 'Mueve la receta a un módulo .ts propio e impórtalo con la extensión .ts.'
deliveryTips:
  - 'La ruta de importación termina en .js porque ese es el archivo que Node carga.'
  - 'El compilador no compara la declaración con el JavaScript: léelo con cuidado.'
---

## Contexto

Heredaste una pequeña biblioteca en JavaScript que convierte tazas a gramos. No quieres reescribirla, pero sí usarla con tipos.

## Consigna

1. Guarda esta biblioteca como `src/conversor.js`:

   ```javascript
   export const GRAMOS_POR_TAZA = { harina: 120, azucar: 200, avena: 90 };

   export function aGramos(ingrediente, tazas) {
     return GRAMOS_POR_TAZA[ingrediente] * tazas;
   }
   ```

2. Escribe `src/conversor.d.ts` con su declaración, y `src/index.ts` a partir de este esqueleto:

   ```typescript
   // importa la biblioteca y su tipo

   // receta, conversión y resumen
   ```

3. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

## Criterios de evaluación

- [ ] La biblioteca JavaScript no se modificó.
- [ ] La declaración solo contiene tipos y no usa `any`.
- [ ] Un ingrediente mal escrito en la receta no compila.
- [ ] La salida coincide exactamente con la del ejemplo.
