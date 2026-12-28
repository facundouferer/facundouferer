---
course: 'typescript'
lesson: 'introduccion-y-configuracion'
slug: 'presupuesto-de-pintura'
title: 'Presupuesto de pintura'
description: 'Programa con funciones anotadas que calcula la superficie de tres paredes, los litros necesarios y el costo de la pintura.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 30
objectives:
  - 'Anotar parámetros y retornos con number y string.'
  - 'Reutilizar funciones tipadas para armar un informe.'
  - 'Revisar los tipos con tsc antes de ejecutar con Node.'
requirements:
  - 'Una función area recibe ancho y alto (number) y devuelve la superficie (number).'
  - 'Una función litrosNecesarios recibe los metros cuadrados y devuelve un litro cada 10 m2.'
  - 'Una función renglon recibe el nombre de la pared, su ancho y su alto, y devuelve un string con los litros con un decimal.'
  - 'Las paredes son Pared norte (4 x 3), Pared este (5 x 3) y Pared sur (4 x 2), en ese orden.'
  - 'El costo se calcula con 4200 por litro sobre la superficie total y se muestra sin decimales.'
  - 'npx tsc --noEmit no informa errores y la salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Presupuesto de pintura
  Pared norte: 12 m2, 1.2 litros
  Pared este: 15 m2, 1.5 litros
  Pared sur: 8 m2, 0.8 litros
  Superficie total: 35 m2
  Costo estimado: $14700
extensionChallenges:
  - 'Agrega un parámetro con la cantidad de manos de pintura y multiplica los litros por ese número.'
  - 'Escribe a propósito una llamada con un texto en lugar del ancho y lee el error que informa tsc.'
deliveryTips:
  - 'Para mostrar un decimal usa toFixed(1); recuerda que devuelve un string.'
  - 'Node no revisa los tipos: ejecuta tsc antes de dar el programa por terminado.'
---

## Contexto

Vas a pintar tres paredes y necesitas saber cuánta pintura comprar. Con tipos, cada función deja claro qué recibe y qué devuelve, y el compilador avisa si pasas un valor equivocado.

## Consigna

1. En un proyecto configurado como en la lección, escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   function area(ancho: number, alto: number): number {
     // devuelve la superficie
   }

   // litrosNecesarios y renglon

   console.log("Presupuesto de pintura");
   // muestra cada pared, la superficie total y el costo
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Compara la salida con la del ejemplo, carácter por carácter.

## Criterios de evaluación

- [ ] Todos los parámetros y retornos están anotados.
- [ ] La superficie total se calcula con `area`, sin escribir `35` a mano.
- [ ] `npx tsc --noEmit` no informa errores.
- [ ] La salida coincide exactamente con la del ejemplo.
