---
course: 'cpp'
lesson: 'introduccion-y-compilacion'
slug: 'cartel-de-bienvenida'
title: 'Cartel de bienvenida de una feria'
description: 'Programa que muestra el cartel de entrada de una feria de libros y deja que C++ calcule las horas abiertas y el precio de una oferta.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 25
objectives:
  - 'Escribir un programa completo con main que muestre varias líneas con std::cout.'
  - 'Distinguir el texto entre comillas de una cuenta que el programa calcula.'
  - 'Compilar con advertencias activadas y corregir los errores que aparezcan.'
requirements:
  - 'Muestra en este orden las líneas === Feria del Libro === y Horario: 10 a 18.'
  - 'Muestra Horas abiertas: 8, calculando el 8 con la cuenta 18 - 10 fuera de las comillas.'
  - 'Muestra 3 libros x 4 = 12, calculando el 12 con la cuenta 3 * 4 fuera de las comillas.'
  - 'Termina con la línea Entrada libre.'
  - 'Usa std:: delante de cout, sin using namespace std;, e incluye al menos un comentario.'
  - 'Compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  === Feria del Libro ===
  Horario: 10 a 18
  Horas abiertas: 8
  3 libros x 4 = 12
  Entrada libre
extensionChallenges:
  - 'Agrega un recuadro de signos = arriba y abajo del cartel.'
  - 'Muestra la recaudación de 25 ofertas vendidas, calculada por el programa.'
deliveryTips:
  - 'Si el compilador señala una línea, mira también la anterior: suele faltar un punto y coma.'
  - 'Lo que escribes entre comillas se muestra tal cual, incluidos los números.'
---

## Contexto

La feria del libro necesita un cartel para la pantalla de la entrada. Los horarios y las ofertas cambian cada año, así que conviene que las cuentas las haga el programa y no tú.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>

   int main() {
       // muestra el cartel, línea por línea
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Ejecútalo y compara línea por línea con la salida de ejemplo.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Los números 8 y 12 salen de una cuenta, no de un texto.
- [ ] No aparece `using namespace std;`.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
