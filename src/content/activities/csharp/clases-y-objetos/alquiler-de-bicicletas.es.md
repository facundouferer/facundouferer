---
course: 'csharp'
lesson: 'clases-y-objetos'
slug: 'alquiler-de-bicicletas'
title: 'Alquiler de bicicletas'
description: 'Programa con una clase Bicicleta que encapsula quién la alquiló, sus kilómetros y un contador estático de alquileres.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Diseñar una clase con estado privado y propiedades de solo lectura externa.'
  - 'Devolver un bool cuando una operación no se puede hacer.'
  - 'Usar un miembro static compartido por todos los objetos.'
requirements:
  - 'La clase Bicicleta tiene Codigo (solo lectura), Kilometros (private set), un campo privado con el cliente y TotalAlquileres static.'
  - 'Alquilar(nombre) devuelve false si ya está alquilada; si no, guarda el cliente, cuenta el alquiler y devuelve true.'
  - 'Devolver(recorrido) suma los kilómetros si son positivos y libera la bicicleta.'
  - 'Estado() devuelve el código, libre o alquilada por el cliente, y los kilómetros.'
  - 'Crea B-01 y B-02 y ejecuta: Marta alquila B-01, Diego intenta B-01, Diego alquila B-02, B-01 se devuelve con 12 km y Sofía alquila B-01.'
  - 'Muestra el resultado de cada alquiler, los dos estados y el total; la salida coincide con la del ejemplo.'
exampleOutput: |
  $ dotnet run bicis.cs
  True
  False
  True
  True
  B-01: alquilada por Sofía, 12 km
  B-02: alquilada por Diego, 0 km
  Alquileres totales: 3
extensionChallenges:
  - 'Agrega una sobrecarga de Devolver sin parámetro que use 0 km.'
  - 'Impide crear una bicicleta con código vacío.'
deliveryTips:
  - 'El campo privado puede usar "" para indicar que está libre.'
  - 'Los métodos y las clases se declaran después de las instrucciones de nivel superior.'
---

## Contexto

Una estación de alquiler necesita saber qué bicicletas están libres y cuánto se usaron, sin que el resto del código pueda modificar esos datos a la fuerza.

## Consigna

1. Crea `bicis.cs` a partir de este esqueleto:

   ```csharp
   var tienda = new Bicicleta("B-01");
   var paseo = new Bicicleta("B-02");

   // alquileres, devolución, estados y total

   class Bicicleta
   {
       public Bicicleta(string codigo) => Codigo = codigo;

       public string Codigo { get; }

       // completa
   }
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run bicis.cs
   ```

3. Intenta asignar Kilometros desde fuera y observa el error de compilación; luego quita la línea.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El estado solo cambia mediante los métodos de la clase.
- [ ] El total de alquileres es un miembro static.
