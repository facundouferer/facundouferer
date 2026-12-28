---
course: 'csharp'
lesson: 'arreglos-y-cadenas'
slug: 'tabla-de-posiciones'
title: 'Tabla de posiciones de un torneo'
description: 'Programa que muestra equipos y puntajes guardados en arreglos, ordena una copia y obtiene podio, campeón y último.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Recorrer dos arreglos relacionados con un for.'
  - 'Ordenar una copia sin alterar el original.'
  - 'Usar rangos, índices desde el final y métodos de cadenas.'
requirements:
  - 'Guarda los equipos Pumas, Zorros, Halcones y Lobos y los puntos 18, 25, 11 y 22 en dos arreglos paralelos.'
  - 'Muestra cada equipo en mayúsculas seguido de sus puntos.'
  - 'Ordena de mayor a menor una copia de los puntos con Array.Sort y Array.Reverse.'
  - 'El podio son los tres primeros de la copia, unidos con " | ".'
  - 'Obtén el campeón y el último con Array.IndexOf sobre el arreglo original.'
  - 'La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run torneo.cs
  PUMAS: 18
  ZORROS: 25
  HALCONES: 11
  LOBOS: 22
  Puntajes de mayor a menor: 25, 22, 18, 11
  Podio: 25 | 22 | 18
  Campeón: Zorros
  Último: Halcones
extensionChallenges:
  - 'Muestra la diferencia de puntos entre el primero y el último.'
  - 'Arma la tabla en un StringBuilder y muéstrala de una sola vez.'
deliveryTips:
  - 'puntos[..] crea la copia; puntos sin rango sería la misma referencia.'
  - '^1 es el último elemento de la copia ordenada.'
---

## Contexto

El torneo del club terminó y hay que publicar la tabla. Los equipos y sus puntos vienen en dos listas que comparten posición.

## Consigna

1. Crea `torneo.cs` a partir de este esqueleto:

   ```csharp
   string[] equipos = ["Pumas", "Zorros", "Halcones", "Lobos"];
   int[] puntos = [18, 25, 11, 22];

   // muestra cada equipo

   // ordena una copia y muestra puntajes, podio, campeón y último
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run torneo.cs
   ```

3. Cambia un puntaje y comprueba que campeón y último cambian solos.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El arreglo original no se ordena.
- [ ] Campeón y último se calculan, no se escriben a mano.
