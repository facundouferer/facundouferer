---
course: 'csharp'
lesson: 'variables-y-tipos'
slug: 'ficha-de-pedido-de-libreria'
title: 'Ficha de pedido de una librería'
description: 'Programa que guarda los datos de un pedido en variables con el tipo adecuado y los muestra con interpolación y formato.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 30
objectives:
  - 'Elegir int, char, bool, double y string según cada dato.'
  - 'Usar const para un valor que no cambia.'
  - 'Formatear con interpolación y convertir un double en int.'
requirements:
  - 'Declara con const el nombre de la librería, El Faro.'
  - 'Guarda en variables: pedido 42, título Atlas de aves, sección N (un char), 264 páginas, precio 18500 (int), envío a domicilio false y 9.8 horas de lectura (double).'
  - 'Muestra el número de pedido con cinco dígitos usando el formato D5.'
  - 'Obtén las horas completas con una conversión explícita a int.'
  - 'Cada línea se arma con una cadena interpolada y la salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run pedido.cs
  Librería El Faro
  Pedido: 00042
  Título: Atlas de aves
  Sección: N
  Páginas: 264
  Precio: $ 18500
  Envío a domicilio: False
  Horas completas de lectura: 9
extensionChallenges:
  - 'Agrega el precio con descuento como un decimal con el sufijo m y muéstralo con F2 (el separador depende de tu sistema).'
  - 'Declara el título con var y explica en un comentario qué tipo se infiere.'
deliveryTips:
  - '(int) trunca: 9.8 se convierte en 9, no en 10.'
  - 'Un bool se muestra como True o False.'
---

## Contexto

La librería El Faro imprime una ficha por cada pedido. Cada dato tiene un tipo distinto, y elegirlo bien evita errores antes de ejecutar.

## Consigna

1. Crea `pedido.cs` a partir de este esqueleto:

   ```csharp
   // constante con el nombre de la librería

   // variables del pedido

   Console.WriteLine($"Librería {/* completa */""}");
   // una línea interpolada por cada dato
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run pedido.cs
   ```

3. Cambia el número de pedido a 7 y comprueba que se muestra como 00007.

## Criterios de evaluación

- [ ] Cada dato usa el tipo indicado y el nombre de la librería es const.
- [ ] El pedido se muestra con cinco dígitos y las horas completas son 9.
- [ ] La salida coincide exactamente con la de ejemplo.
