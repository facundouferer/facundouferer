---
course: 'csharp'
lesson: 'operadores-y-entrada-de-datos'
slug: 'reparto-de-alfajores'
title: 'Reparto de alfajores en cajas'
description: 'Programa que lee dos cantidades y calcula cajas completas, sobrantes y cuántos faltan para llenar otra, con división entera y resto.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 30
objectives:
  - 'Leer texto con ReadLine y convertirlo con int.Parse.'
  - 'Aplicar división entera y resto a un reparto.'
  - 'Mostrar el resultado de una comparación.'
requirements:
  - 'Pide Alfajores horneados: y Alfajores por caja: con Console.Write, sin saltar de línea.'
  - 'Lee cada valor con int.Parse(Console.ReadLine() ?? ...).'
  - 'Calcula las cajas completas con / y los sueltos con %.'
  - 'Los que faltan para otra caja son los que caben en una caja menos los sueltos.'
  - 'La última línea muestra el resultado de comparar si hay al menos 10 cajas completas.'
  - 'Con las entradas 137 y 12 la salida coincide con la del ejemplo.'
exampleOutput: |
  $ dotnet run cajas.cs
  Alfajores horneados: 137
  Alfajores por caja: 12
  Cajas completas: 11
  Alfajores sueltos: 5
  Faltan para otra caja: 7
  ¿Alcanza para 10 cajas?: True
extensionChallenges:
  - 'Lee además el precio por caja y muestra la recaudación total.'
  - 'Usa int.TryParse y muestra si cada entrada fue válida.'
deliveryTips:
  - '137 dividido 12 entre enteros da 11 y sobran 5.'
  - 'Imprime la comparación directamente, sin if: el resultado es un bool.'
---

## Contexto

Una fábrica casera reparte su horneada en cajas iguales. Antes de cerrar el día quiere saber cuántas cajas completas arma y qué le queda suelto.

## Consigna

1. Crea `cajas.cs` a partir de este esqueleto:

   ```csharp
   Console.Write("Alfajores horneados: ");
   string total = Console.ReadLine() ?? "0";

   // pide la cantidad por caja y convierte ambos textos a números

   // calcula y muestra las cuatro líneas
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run cajas.cs
   ```

3. Ejecuta e ingresa 137 y 12. Prueba después con 24 y 12.

## Criterios de evaluación

- [ ] Con 137 y 12 la salida coincide con la de ejemplo.
- [ ] Las cuentas se hacen con / y %, sin valores escritos a mano.
- [ ] La última línea es el resultado de una comparación.
