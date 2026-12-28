---
course: 'cpp'
lesson: 'estructuras-y-clases'
slug: 'pedidos-de-pizzeria'
title: 'Caja de una pizzería'
description: 'Programa con un enum class para los tamaños, una struct para cada pedido y una clase que protege el dinero de la caja.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Modelar opciones cerradas con enum class y datos con struct.'
  - 'Proteger una invariante con datos privados.'
  - 'Marcar como const las funciones que solo consultan.'
requirements:
  - 'Define enum class Tamano con chica, mediana y grande, y struct Pedido con sabor y tamano.'
  - 'Pedido tiene int precio() const, que con un switch devuelve 6, 9 o 12.'
  - 'La class Caja tiene privados el total y las ventas; bool cobrar(const Pedido& pedido, int pago) rechaza un pago menor que el precio y no cambia nada.'
  - 'Los pedidos son muzzarella grande, fugazza mediana y napolitana chica, con pagos 20, 5 y 6.'
  - 'Por cada pedido muestra el sabor, el precio entre paréntesis, dos puntos y vuelto con su valor o pago insuficiente.'
  - 'Al final muestra Ventas: y Total en caja:.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  muzzarella (12): vuelto 8
  fugazza (9): pago insuficiente
  napolitana (6): vuelto 0
  Ventas: 2
  Total en caja: 18
extensionChallenges:
  - 'Agrega un tamaño familiar y comprueba que el compilador te avise si olvidas su precio.'
  - 'Cuenta cuántos pagos fueron rechazados.'
deliveryTips:
  - 'No pongas default en el switch: así el compilador puede avisarte de un valor olvidado.'
  - 'El total solo debe cambiar dentro de cobrar.'
---

## Contexto

La pizzería quiere que la caja no acepte pagos incompletos ni permita cambiar el total a mano.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   // define Tamano, Pedido y Caja

   int main() {
       // carga los pedidos y los pagos y cóbralos
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Ejecútalo y compara con la salida de ejemplo.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El total y las ventas son privados.
- [ ] Un pago insuficiente no modifica la caja.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
