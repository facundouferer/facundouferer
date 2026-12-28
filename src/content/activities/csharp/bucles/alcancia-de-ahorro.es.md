---
course: 'csharp'
lesson: 'bucles'
slug: 'alcancia-de-ahorro'
title: 'Alcancía con meta de ahorro'
description: 'Programa que lee depósitos hasta recibir 0, descarta los inválidos y muestra cantidad, total, máximo y una barra de progreso.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Leer datos repetidamente hasta una condición de salida.'
  - 'Acumular, contar y buscar un máximo dentro de un bucle.'
  - 'Usar break, continue y un for para dibujar una barra.'
requirements:
  - 'Pide Depósito (0 para terminar): con Console.Write antes de cada lectura.'
  - 'Si la entrada no es un número o es negativa, muestra Monto inválido y vuelve a pedir sin contarla.'
  - 'Un 0 termina el bucle.'
  - 'Al final muestra la cantidad de depósitos válidos, el total ahorrado y el depósito mayor.'
  - 'La línea Progreso muestra un # por cada 100 ahorrados, usando un for.'
  - 'Con las entradas 500, hola, 1200, -3, 300 y 0 la salida coincide con la del ejemplo.'
exampleOutput: |
  $ dotnet run alcancia.cs
  Depósito (0 para terminar): 500
  Depósito (0 para terminar): hola
  Monto inválido
  Depósito (0 para terminar): 1200
  Depósito (0 para terminar): -3
  Monto inválido
  Depósito (0 para terminar): 300
  Depósito (0 para terminar): 0
  Depósitos: 3
  Total ahorrado: 2000
  Depósito mayor: 1200
  Progreso: ####################
extensionChallenges:
  - 'Agrega una meta de 3000 y muestra cuánto falta.'
  - 'Muestra también el depósito menor.'
deliveryTips:
  - 'El acumulador y el máximo se declaran fuera del bucle.'
  - 'total / 100 es una división entera: da la cantidad de centenas completas.'
---

## Contexto

Quieres llevar la cuenta de lo que vas guardando en una alcancía. El programa recibe un depósito tras otro hasta que ingresas 0.

## Consigna

1. Crea `alcancia.cs` a partir de este esqueleto:

   ```csharp
   int total = 0;
   // contador y máximo

   while (true)
   {
       Console.Write("Depósito (0 para terminar): ");
       // lee, valida, sale o acumula
       break;
   }

   // resumen y barra de progreso
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run alcancia.cs
   ```

3. Ingresa en orden 500, hola, 1200, -3, 300 y 0.

## Criterios de evaluación

- [ ] Con esas entradas la salida coincide con la de ejemplo.
- [ ] Las entradas inválidas no se cuentan ni se suman.
- [ ] La barra se dibuja con un for.
