---
course: 'cpp'
lesson: 'variables-tipos-y-entrada'
slug: 'recibo-de-cafeteria'
title: 'Recibo de una cafetería'
description: 'Programa que lee cantidad, precio y nombre del cliente y arma un recibo con un recargo por servicio.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 35
objectives:
  - 'Guardar datos con el tipo adecuado e inicializarlos con llaves.'
  - 'Leer números con >> y una línea completa con std::getline sin perder datos.'
  - 'Calcular con const, división entera y resto.'
requirements:
  - 'Muestra Cantidad y precio: y lee un entero (cafés) y un decimal (precio de cada uno) con >>.'
  - 'Muestra Nombre del cliente: y lee la línea completa con std::getline(std::cin >> std::ws, cliente).'
  - 'Declara como const el recargo de 0.1, el subtotal (cafés por precio) y el total (subtotal más el 10 %).'
  - 'Muestra las líneas --- Recibo ---, Cliente:, Subtotal: y Total con servicio: como en el ejemplo.'
  - 'La última línea muestra cuántas bandejas de 2 tazas se llenan (cafés / 2) y cuántas tazas quedan sueltas (cafés % 2).'
  - 'Con la entrada 3 2.5 y Ana Ruiz, la salida coincide exactamente con la del ejemplo.'
  - 'Compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Cantidad y precio: 3 2.5
  Nombre del cliente: Ana Ruiz
  --- Recibo ---
  Cliente: Ana Ruiz
  Subtotal: 7.5
  Total con servicio: 8.25
  Tazas por bandeja llena: 1, sueltas: 1
extensionChallenges:
  - 'Lee también el porcentaje de recargo como un entero y conviértelo con static_cast antes de calcular.'
  - 'Muestra cuánto vuelto corresponde a un pago leído por teclado.'
deliveryTips:
  - 'Después de leer con >> queda un salto de línea pendiente: std::ws lo salta antes de getline.'
  - 'Usa double para el precio; con int se perderían los decimales.'
---

## Contexto

Una cafetería pequeña quiere dejar de hacer las cuentas a mano. Cada recibo lleva el nombre de quien compra, el subtotal y el total con el recargo por servicio.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <string>

   int main() {
       // declara las variables y el recargo
       // pide los datos
       // calcula y muestra el recibo
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Ejecútalo con la entrada del ejemplo. Prueba también con un nombre de tres palabras.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El nombre con espacios se lee completo.
- [ ] Los valores que no cambian son `const`.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
