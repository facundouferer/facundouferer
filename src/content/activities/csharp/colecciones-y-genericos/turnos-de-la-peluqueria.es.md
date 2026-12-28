---
course: 'csharp'
lesson: 'colecciones-y-genericos'
slug: 'turnos-de-la-peluqueria'
title: 'Turnos de una peluquería'
description: 'Programa que atiende turnos en orden de llegada y resume la caja usando Queue, Dictionary, HashSet, Stack, List y un método genérico.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Elegir la colección adecuada para cada necesidad.'
  - 'Buscar precios con TryGetValue.'
  - 'Escribir un método genérico.'
requirements:
  - 'Los turnos, en una Queue<string>, son Ana:corte, Bruno:color, Carla:corte, Ana:peinado y Dario:corte.'
  - 'Los precios, en un Dictionary, son corte 8000 y color 15000.'
  - 'Atiende la cola con Dequeue y separa cada turno con Split.'
  - 'Si el servicio tiene precio, súmalo, muestra la línea, guarda el nombre en un HashSet y en una Stack; si no, agrégalo a una lista de pendientes como Nombre (servicio).'
  - 'Escribe el método genérico Ultimo<T> que devuelve el tope de una pila sin quitarlo.'
  - 'La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run turnos.cs
  Ana: corte $ 8000
  Bruno: color $ 15000
  Carla: corte $ 8000
  Dario: corte $ 8000
  Caja del día: $ 39000
  Clientes distintos: 4
  Último atendido: Dario
  Sin precio: Ana (peinado)
extensionChallenges:
  - 'Cuenta cuántas veces se vendió cada servicio con otro Dictionary.'
  - 'Muestra los atendidos del último al primero vaciando la pila.'
deliveryTips:
  - 'Peek mira el tope; Pop además lo quita.'
  - 'El HashSet cuenta clientes distintos aunque alguien vuelva.'
---

## Contexto

La peluquería atiende por orden de llegada. Al cerrar quiere saber cuánto cobró, cuántas personas distintas pasaron y qué pedidos no tenían precio cargado.

## Consigna

1. Crea `turnos.cs` a partir de este esqueleto:

   ```csharp
   var turnos = new Queue<string>(["Ana:corte", "Bruno:color", "Carla:corte", "Ana:peinado", "Dario:corte"]);

   // precios y colecciones auxiliares

   while (turnos.Count > 0)
   {
       string[] partes = turnos.Dequeue().Split(':');
       // atiende o deja pendiente
   }

   // resumen y método genérico
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run turnos.cs
   ```

3. Agrega el precio de peinado y observa cómo cambian la caja y los pendientes; después quítalo.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] No se lee el diccionario con una clave que puede faltar sin TryGetValue.
- [ ] Ultimo es genérico.
