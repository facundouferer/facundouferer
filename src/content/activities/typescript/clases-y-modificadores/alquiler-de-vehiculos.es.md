---
course: 'typescript'
lesson: 'clases-y-modificadores'
slug: 'alquiler-de-vehiculos'
title: 'Alquiler de bicicletas y monopatines'
description: 'Programa con una interfaz, una clase abstracta y dos subclases que registra alquileres y lo recaudado por cada vehículo.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Cumplir una interfaz con implements.'
  - 'Compartir código en una clase abstracta y completar lo que falta en las subclases.'
  - 'Proteger datos con private y readonly, y contar con static.'
requirements:
  - 'La interfaz Alquilable pide alquilar(horas), que devuelve el costo, y describir().'
  - 'La clase abstracta Vehiculo tiene codigo de solo lectura, lo recaudado como campo privado, un contador static de alquileres y el método abstracto precioPorHora.'
  - 'Bicicleta cuesta 800 por hora y Monopatin 1200; Monopatin redefine describir con override y agrega (eléctrico).'
  - 'Se alquilan la bicicleta B-01 por 3 horas, el monopatín M-07 por 2 y la bicicleta B-01 por 1.'
  - 'Después se describe cada vehículo recorriendo un arreglo de Alquilable y se muestra el total de alquileres.'
  - 'No se usan propiedades de parámetro y npx tsc --noEmit no informa errores.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  Alquiler B-01: $2400
  Alquiler M-07: $2400
  Alquiler B-01: $800
  B-01: $3200 recaudados
  M-07: $2400 recaudados (eléctrico)
  Alquileres del día: 3
extensionChallenges:
  - 'Agrega un tercer vehículo sin modificar el recorrido final.'
  - 'Rechaza los alquileres de 0 horas o menos sin sumar al contador.'
deliveryTips:
  - 'super.describir() llama a la versión de la clase base.'
  - 'Un campo static se usa a través del nombre de la clase.'
---

## Contexto

Un puesto alquila bicicletas y monopatines. Ambos se alquilan por hora y llevan la cuenta de lo recaudado, que no debe poder modificarse desde fuera.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   interface Alquilable {
     alquilar(horas: number): number;
     describir(): string;
   }

   abstract class Vehiculo implements Alquilable {
     // campos, constructor y métodos
   }

   // subclases, alquileres y resumen
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Intenta crear un `Vehiculo` con `new` y lee el error.

## Criterios de evaluación

- [ ] La lógica de `alquilar` está escrita una sola vez, en la clase base.
- [ ] Lo recaudado no es accesible desde fuera de `Vehiculo`.
- [ ] El recorrido final usa el tipo `Alquilable`.
- [ ] La salida coincide exactamente con la del ejemplo.
