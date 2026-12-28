---
course: 'cpp'
lesson: 'condicionales-y-bucles'
slug: 'censo-del-museo'
title: 'Censo de visitantes del museo'
description: 'Programa que lee edades hasta que llega una palabra, clasifica a los visitantes, calcula lo recaudado y dibuja un gráfico de asteriscos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Leer una cantidad desconocida de datos con while (std::cin >> x).'
  - 'Clasificar con if y else if y saltar valores inválidos con continue.'
  - 'Repetir una salida con un for.'
requirements:
  - 'Muestra Edades: y lee enteros mientras la lectura tenga éxito.'
  - 'Si una edad es negativa, muestra Edad ignorada: seguida del valor y no la cuentes.'
  - 'Cuenta como menores a quienes tienen menos de 18, como adultos de 18 a 64 y como mayores desde 65.'
  - 'La entrada cuesta 0 para menores, 10 para adultos y 5 para mayores; acumula lo recaudado.'
  - 'Al final muestra Menores:, Adultos:, Mayores:, Recaudado: y Mapa de adultos: con un asterisco por adulto, dibujado con un for.'
  - 'Con la entrada 8 25 70 -3 16 40 fin, la salida coincide exactamente con la del ejemplo.'
  - 'Compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Edades: 8 25 70 -3 16 40 fin
  Edad ignorada: -3
  Menores: 2
  Adultos: 2
  Mayores: 1
  Recaudado: 25
  Mapa de adultos: **
extensionChallenges:
  - 'Muestra la edad más alta registrada.'
  - 'Si no se cargó ninguna edad válida, muestra Sin visitantes en lugar del resumen.'
deliveryTips:
  - 'La palabra final hace fallar la lectura, y eso es lo que termina el bucle.'
  - 'Cuida los límites: 18 es adulto y 65 es mayor.'
---

## Contexto

El museo anota en la puerta la edad de cada visitante. Al cerrar, quiere saber cuántas personas de cada grupo entraron y cuánto recaudó.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>

   int main() {
       int edad{};
       // contadores y recaudación

       std::cout << "Edades: ";
       // lee y clasifica

       // muestra el resumen
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Ejecútalo con la entrada del ejemplo. Prueba también con `18 65 fin`.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Las edades negativas no afectan los contadores.
- [ ] El gráfico se dibuja con un bucle.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
