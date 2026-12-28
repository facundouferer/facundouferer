---
course: 'cpp'
lesson: 'punteros-y-memoria'
slug: 'vitrina-de-puntajes'
title: 'Vitrina de récords de un salón de juegos'
description: 'Programa que busca el récord de cada sala con un puntero, lo premia a través de él y maneja la sala sin puntajes con nullptr.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Devolver un puntero a un elemento de un vector, o nullptr si no existe.'
  - 'Modificar un dato a través de un puntero.'
  - 'Comprobar el puntero antes de desreferenciarlo, sin usar new ni delete.'
requirements:
  - 'Escribe int* buscar_mayor(std::vector<int>& puntajes) que devuelva la dirección del puntaje más alto, o nullptr si el vector está vacío.'
  - 'El bucle de la búsqueda usa una referencia (int&), para no devolver la dirección de una copia.'
  - 'Escribe void premiar(const std::string& nombre, std::vector<int>& puntajes), que muestra Vitrina, el nombre y dos puntos.'
  - 'Si no hay récord muestra sin puntajes; si lo hay muestra récord y su valor, le suma 50 a través del puntero y muestra con premio y el nuevo valor.'
  - 'En main usa la sala A con 120, 340 y 210 y la sala B vacía, y al final muestra Sala A final: con los tres puntajes.'
  - 'La salida coincide exactamente con la del ejemplo.'
  - 'Compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Vitrina A: récord 340, con premio 390
  Vitrina B: sin puntajes
  Sala A final: 120 390 210
extensionChallenges:
  - 'Escribe una función que devuelva un puntero al puntaje más bajo y súmale 10.'
  - 'Recibe el vector por referencia constante en una segunda búsqueda y devuelve un const int*.'
deliveryTips:
  - 'El puntero deja de ser válido si el vector cambia de tamaño.'
  - 'No hay memoria que liberar: el puntero solo observa elementos del vector.'
---

## Contexto

Un salón de juegos guarda los puntajes de cada sala y cada noche premia el récord. Algunas salas no tuvieron partidas y el programa no debe fallar con ellas.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   // busca el récord y prémialo

   int main() {
       std::vector<int> sala_a{120, 340, 210};
       std::vector<int> sala_b{};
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
- [ ] El premio queda guardado en el vector original.
- [ ] La sala vacía no desreferencia ningún puntero.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
