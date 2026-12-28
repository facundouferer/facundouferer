---
course: 'csharp'
lesson: 'herencia-e-interfaces'
slug: 'envios-de-una-encomienda'
title: 'Envíos de una encomienda'
description: 'Programa que calcula el costo de sobres, cajas y paquetes frágiles con una clase abstracta, herencia y una interfaz.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Definir una clase abstracta y derivadas que implementen su método.'
  - 'Extender el comportamiento con base.'
  - 'Recorrer objetos distintos de forma polimórfica.'
requirements:
  - 'Envio es abstracta, tiene Codigo, un Costo abstracto y un Resumen virtual con el formato codigo (Tipo): $ costo, usando GetType().Name.'
  - 'Sobre cuesta 900. Caja cuesta 1500 más 300 por kilo. Fragil hereda de Caja, cuesta 700 más que ella y agrega " - con cuidado" al resumen usando base.'
  - 'La interfaz IAsegurable declara Seguro(); solo Fragil la implementa, con 250 por kilo.'
  - 'Crea el sobre A1, la caja B2 de 4 kg y el frágil C3 de 2 kg.'
  - 'Muestra los resúmenes recorriendo un Envio[], luego los seguros recorriendo un IAsegurable[] y al final el total (envíos más seguros).'
  - 'La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run envios.cs
  A1 (Sobre): $ 900
  B2 (Caja): $ 2700
  C3 (Fragil): $ 2800 - con cuidado
  Seguro: $ 500
  Total a cobrar: $ 6900
extensionChallenges:
  - 'Agrega la clase Sobre certificado que herede de Sobre y sume 400.'
  - 'Marca Fragil como sealed.'
deliveryTips:
  - 'override necesita que el método base sea virtual o abstract.'
  - 'La propiedad Kilos puede ser protected para usarla en la derivada.'
---

## Contexto

Una oficina de encomiendas cobra distinto según el tipo de paquete, pero quiere recorrerlos todos con el mismo código.

## Consigna

1. Crea `envios.cs` a partir de este esqueleto:

   ```csharp
   // crea los tres envíos, muéstralos y suma el total

   interface IAsegurable
   {
       int Seguro();
   }

   abstract class Envio
   {
       public Envio(string codigo) => Codigo = codigo;

       public string Codigo { get; }

       // completa
   }

   // Sobre, Caja y Fragil
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run envios.cs
   ```

3. Revisa que el total sea 6900: 900 + 2700 + 2800 de envíos y 500 de seguro.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El total se calcula recorriendo los arreglos, sin preguntar el tipo de cada envío.
- [ ] Fragil reutiliza el cálculo de Caja con base.
