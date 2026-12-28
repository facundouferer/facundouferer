---
course: 'csharp'
lesson: 'records-y-pattern-matching'
slug: 'robot-de-deposito'
title: 'Robot de depósito'
description: 'Programa que interpreta órdenes con patrones de lista y mueve un robot representado con un record inmutable.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Modelar una posición con un record y modificarla con with.'
  - 'Interpretar órdenes con patrones de lista.'
  - 'Clasificar una posición con patrones de propiedad, posicionales y when.'
requirements:
  - 'record Robot(int X, int Y); el inicio es (0, 0).'
  - 'Las órdenes, en orden, son: avanzar 3 2; avanzar -1 4; saltar; volver; avanzar 5 0.'
  - 'avanzar x y suma ambos valores con with; volver regresa al inicio; cualquier otra orden deja el robot igual.'
  - 'Zona devuelve base en (0, 0), noreste si X e Y son positivos, sobre un eje si X o Y es 0 y otra zona en los demás casos.'
  - 'Tras cada orden muestra la orden, el robot y la zona entre corchetes; al final indica si está en el inicio comparando records.'
  - 'La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run robot.cs
  avanzar 3 2 -> Robot { X = 3, Y = 2 } [noreste]
  avanzar -1 4 -> Robot { X = 2, Y = 6 } [noreste]
  saltar -> Robot { X = 2, Y = 6 } [noreste]
  volver -> Robot { X = 0, Y = 0 } [base]
  avanzar 5 0 -> Robot { X = 5, Y = 0 } [sobre un eje]
  ¿Está en el inicio?: False
extensionChallenges:
  - 'Agrega la orden girar, que intercambie X e Y.'
  - 'Cuenta cuántas órdenes fueron desconocidas.'
deliveryTips:
  - 'string.Join(" ", orden) reconstruye la orden para mostrarla.'
  - 'El orden de las ramas importa: base va antes que sobre un eje.'
---

## Contexto

Un robot de depósito recibe órdenes como listas de palabras. Cada orden produce una nueva posición sin modificar la anterior.

## Consigna

1. Crea `robot.cs` a partir de este esqueleto:

   ```csharp
   var inicio = new Robot(0, 0);
   string[][] ordenes =
   [
       ["avanzar", "3", "2"],
       // completa las demás
   ];

   var robot = inicio;

   // recorre las órdenes con un switch de patrones

   record Robot(int X, int Y);
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run robot.cs
   ```

3. Agrega una orden con una sola coordenada y comprueba que el robot no se mueve.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El record nunca se modifica: cada movimiento crea uno nuevo.
- [ ] Las órdenes se interpretan con patrones de lista.
