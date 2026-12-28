---
course: 'csharp'
lesson: 'delegados-lambdas-y-linq'
slug: 'reporte-de-ventas'
title: 'Reporte de ventas del día'
description: 'Programa que filtra, ordena, suma y agrupa las ventas de un negocio con lambdas y LINQ.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Guardar un cálculo en un Func y reutilizarlo.'
  - 'Encadenar Where, OrderByDescending y Select.'
  - 'Agrupar y resumir con GroupBy, Sum, Count y MaxBy.'
requirements:
  - 'Las ventas (producto, rubro, unidades, precio) son: Yerba almacén 3 2500; Cuaderno librería 5 1200; Arroz almacén 2 1100; Lápiz librería 12 300; Aceite almacén 1 4200.'
  - 'Define un Func que calcule el importe (unidades por precio).'
  - 'Destacadas son las de importe de 4000 o más, de mayor a menor, con el formato Producto ($ importe).'
  - 'Muestra el total y el producto con más unidades vendidas.'
  - 'Muestra cada rubro, ordenado por nombre, con su cantidad de ventas y su suma.'
  - 'La salida coincide exactamente con la del ejemplo y no usa bucles para filtrar ni sumar.'
exampleOutput: |
  $ dotnet run reporte.cs
  Destacadas: Yerba ($ 7500), Cuaderno ($ 6000), Aceite ($ 4200)
  Total: $ 23500
  Más vendido: Lápiz
  almacén: 3 ventas, $ 13900
  librería: 2 ventas, $ 9600
extensionChallenges:
  - 'Muestra las dos ventas más chicas con OrderBy y Take.'
  - 'Usa ToDictionary para consultar el importe por producto.'
deliveryTips:
  - 'Un Func<Venta, int> puede pasarse directamente a Sum y OrderByDescending.'
  - 'El único foreach recorre los grupos para mostrarlos.'
---

## Contexto

Un comercio que vende de todo quiere un resumen rápido al final del día. Las preguntas son consultas sobre una lista, el terreno de LINQ.

## Consigna

1. Crea `reporte.cs` a partir de este esqueleto:

   ```csharp
   var ventas = new List<Venta>
   {
       new("Yerba", "almacén", 3, 2500),
       // completa las demás
   };

   // importe, destacadas, total, más vendido y rubros

   class Venta
   {
       // propiedades y constructor
   }
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run reporte.cs
   ```

3. Cambia el mínimo a 1000 y observa que aparecen más ventas sin tocar la consulta.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El importe se define una sola vez.
- [ ] Filtrado, orden, suma y agrupación usan LINQ.
