---
course: 'typescript'
lesson: 'funciones-tipadas'
slug: 'cotizador-de-envios'
title: 'Cotizador de envíos'
description: 'Programa que cotiza envíos por zona con tipos de función, parámetros rest, por defecto y opcionales, y un switch exhaustivo con never.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Definir un tipo de función y devolver funciones de ese tipo.'
  - 'Combinar parámetros rest, por defecto y opcionales.'
  - 'Exigir con never que el switch cubra todas las zonas.'
requirements:
  - 'El tipo Zona es local o nacional y el tipo Tarifa es una función de kilos a costo.'
  - 'tarifaDe devuelve 1500 más 200 por kilo para local y 3000 más 450 por kilo para nacional, y su default llama a una función que recibe never.'
  - 'pesoTotal recibe cualquier cantidad de pesos y devuelve su suma.'
  - 'cotizar recibe destino, zona, kilos, un recargo que por defecto es 0 y una nota opcional.'
  - 'Se cotizan Corrientes (local, bultos 2 y 3), Salta (nacional, 4, recargo 800), Ushuaia (nacional, 1, 1 y 6, sin recargo, nota frágil) y Resistencia (local, sin bultos).'
  - 'npx tsc --noEmit no informa errores.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Corrientes (local, 5 kg): $2500
  Salta (nacional, 4 kg): $5600
  Ushuaia (nacional, 8 kg): $6600 - frágil
  Resistencia (local, 0 kg): $1500
extensionChallenges:
  - 'Agrega la zona internacional a Zona sin tocar el switch y observa dónde marca el error tsc.'
  - 'Escribe una función que reciba varias cotizaciones como parámetro rest y devuelva la más larga.'
deliveryTips:
  - 'Los parámetros opcionales van después de los obligatorios.'
  - 'reduce con valor inicial 0 funciona también con una lista vacía.'
---

## Contexto

Una mensajería necesita cotizar envíos. La tarifa depende de la zona, puede haber varios bultos, algunos envíos tienen recargo y otros una nota.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   type Zona = "local" | "nacional";
   type Tarifa = (kilos: number) => number;

   function imposible(valor: never): never {
     throw new Error(`Zona no contemplada: ${valor}`);
   }

   // tarifaDe, pesoTotal, cotizar y las cuatro cotizaciones
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Llama a `cotizar` sin los kilos y lee el error antes de corregirlo.

## Criterios de evaluación

- [ ] `tarifaDe` devuelve funciones del tipo `Tarifa`.
- [ ] `pesoTotal` usa un parámetro rest.
- [ ] El `switch` es exhaustivo gracias a `never`.
- [ ] La salida coincide exactamente con la del ejemplo.
