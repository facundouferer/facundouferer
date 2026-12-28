---
course: 'csharp'
lesson: 'condicionales-y-switch'
slug: 'boleteria-del-cine'
title: 'Boletería del cine del barrio'
description: 'Programa que valida la edad y la sala, elige la película con switch y calcula el precio con una expresión switch.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 35
objectives:
  - 'Validar entradas con TryParse y if.'
  - 'Elegir un precio con una expresión switch y patrones relacionales.'
  - 'Resolver varias acciones por caso con una sentencia switch.'
requirements:
  - 'Pide Edad: y Sala (1 a 3): y lee ambos con int.TryParse.'
  - 'Si algún dato no es un número o la edad es negativa, muestra Datos inválidos.'
  - 'El precio base es 3000 para menores de 12, 3500 desde los 65 y 6000 en otro caso, usando una expresión switch.'
  - 'Las salas 1, 2 y 3 proyectan El viaje del faro, Noche de cometas y La isla quieta; la sala 3 suma 500 al precio. Cualquier otra muestra Sala inexistente y total 0.'
  - 'La tarifa es reducida para menores de 12 o desde 65, y general en otro caso, usando ?:.'
  - 'Con edad 70 y sala 3 la salida coincide con la del ejemplo.'
exampleOutput: |
  $ dotnet run cine.cs
  Edad: 70
  Sala (1 a 3): 3
  Película: La isla quieta
  Tarifa: reducida
  Total: $ 4000
extensionChallenges:
  - 'Agrega un descuento de 1000 si el día ingresado es miércoles.'
  - 'Muestra un mensaje distinto para menores de 4, que entran gratis.'
deliveryTips:
  - 'Cada sección de la sentencia switch termina con break.'
  - 'Ordena los patrones de la expresión switch de modo que ninguno oculte a otro y cierra con _.'
---

## Contexto

La boletería del cine del barrio cobra según la edad y la sala. El programa hace las preguntas y muestra el resumen de la compra.

## Consigna

1. Crea `cine.cs` a partir de este esqueleto:

   ```csharp
   Console.Write("Edad: ");
   bool edadOk = int.TryParse(Console.ReadLine(), out int edad);
   // pide la sala

   if (/* datos incorrectos */ false)
   {
       Console.WriteLine("Datos inválidos");
   }
   else
   {
       // precio, película, tarifa y resumen
   }
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run cine.cs
   ```

3. Prueba con edad 70 y sala 3, con edad 10 y sala 1 (total 3000) y con texto en la edad.

## Criterios de evaluación

- [ ] Con 70 y 3 la salida coincide con la de ejemplo.
- [ ] El precio usa una expresión switch y la película una sentencia switch.
- [ ] Los datos inválidos se informan sin que el programa falle.
