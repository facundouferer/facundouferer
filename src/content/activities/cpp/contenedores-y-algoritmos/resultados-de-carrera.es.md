---
course: 'cpp'
lesson: 'contenedores-y-algoritmos'
slug: 'resultados-de-carrera'
title: 'Resultados de una carrera de barrio'
description: 'Programa que ordena las llegadas, cuenta corredores por club y calcula el promedio con los algoritmos de la biblioteca.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Ordenar con std::ranges::sort y una lambda.'
  - 'Contar por clave con std::map y juntar valores únicos con std::set.'
  - 'Usar std::accumulate y std::count_if.'
requirements:
  - 'La struct Llegada tiene nombre, club y segundos.'
  - 'Los datos son Lola (Norte) 312, Iván (Sur) 298, Mora (Norte) 305, Teo (Este) 341 y Juli (Sur) 327, en ese orden.'
  - 'Ordena de menor a mayor tiempo y muestra puesto, punto, nombre, club entre paréntesis y segundos.'
  - 'Muestra cada club con su cantidad, en orden alfabético.'
  - 'Muestra Clubes: con la cantidad de clubes distintos y Promedio: con el promedio de segundos, calculado con std::accumulate.'
  - 'Muestra Bajo 320: con cuántos tardaron menos de 320, usando std::count_if y una lambda que capture el límite.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  1. Iván (Sur) 298
  2. Mora (Norte) 305
  3. Lola (Norte) 312
  4. Juli (Sur) 327
  5. Teo (Este) 341
  Este: 1
  Norte: 2
  Sur: 2
  Clubes: 3
  Promedio: 316.6
  Bajo 320: 3
extensionChallenges:
  - 'Muestra solo los dos primeros de cada club.'
  - 'Convierte cada tiempo a minutos y segundos.'
deliveryTips:
  - 'El comparador de sort debe usar < y no <=.'
  - 'Recorrer un std::map ya entrega los clubes ordenados.'
---

## Contexto

La comisión de una carrera de barrio anota las llegadas tal como se presentan las planillas y necesita publicar la clasificación y un resumen por club.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <algorithm>
   #include <iostream>
   #include <map>
   #include <numeric>
   #include <set>
   #include <string>
   #include <vector>

   struct Llegada {
       std::string nombre;
       std::string club;
       int segundos;
   };

   int main() {
       // carga, ordena, muestra y resume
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
- [ ] El orden se obtiene con un algoritmo, no escribiendo los datos ya ordenados.
- [ ] El conteo por club usa un `std::map`.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
