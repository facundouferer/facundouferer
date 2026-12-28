---
course: 'csharp'
lesson: 'excepciones-y-nulabilidad'
slug: 'maquina-expendedora'
title: 'Máquina expendedora de latas'
description: 'Programa que procesa pedidos de texto, distingue cada tipo de fallo con excepciones y recuerda el último error con un valor anulable.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Capturar excepciones concretas, cada una con su mensaje.'
  - 'Crear y lanzar una excepción propia.'
  - 'Representar un dato que puede faltar con string? y ??.'
requirements:
  - 'Los pedidos son "3", "dos", "0", "9" y "2" y la máquina empieza con 6 latas.'
  - 'Maquina.Vender rechaza cantidades de cero o menos con ArgumentOutOfRangeException.ThrowIfNegativeOrZero.'
  - 'Si no alcanza el stock, guarda el mensaje solo quedan N en UltimoError (string?) y lanza SinStockException, que hereda de Exception.'
  - 'El bucle captura por separado FormatException, ArgumentOutOfRangeException y SinStockException y muestra entregado, no es un número, cantidad no válida o el mensaje.'
  - 'Al final muestra las latas restantes y el último error, o ninguno si es null.'
  - 'La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run maquina.cs
  Pedido 3: entregado
  Pedido dos: no es un número
  Pedido 0: cantidad no válida
  Pedido 9: solo quedan 3
  Pedido 2: entregado
  Latas restantes: 1
  Último error: solo quedan 3
extensionChallenges:
  - 'Agrega un finally que cuente los pedidos procesados.'
  - 'Prueba con un solo pedido válido y comprueba que el último error es ninguno.'
deliveryTips:
  - 'int.Parse lanza FormatException con un texto como dos.'
  - 'El mensaje pasado a base(mensaje) se lee luego con e.Message.'
---

## Contexto

Una máquina expendedora recibe pedidos escritos a mano. No puede detenerse ante el primer error: tiene que informar cada problema y seguir.

## Consigna

1. Crea `maquina.cs` a partir de este esqueleto:

   ```csharp
   string[] pedidos = ["3", "dos", "0", "9", "2"];
   var maquina = new Maquina(6);

   foreach (string pedido in pedidos)
   {
       // convierte, vende y captura cada fallo
   }

   // resumen

   class Maquina
   {
       public Maquina(int stock) => Stock = stock;

       public int Stock { get; private set; }

       // completa
   }
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run maquina.cs
   ```

3. Quita temporalmente un catch y observa cómo se detiene el programa.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] No hay ningún catch de Exception a secas ni catch vacío.
- [ ] El último error usa string? y ??.
