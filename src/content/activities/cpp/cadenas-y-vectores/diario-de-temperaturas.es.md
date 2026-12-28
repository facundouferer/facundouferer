---
course: 'cpp'
lesson: 'cadenas-y-vectores'
slug: 'diario-de-temperaturas'
title: 'Diario de temperaturas de una ciudad'
description: 'Programa que guarda las temperaturas en un vector y arma un informe con la máxima, el promedio y los días cálidos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Llenar un vector desde la entrada y recorrerlo con el for basado en rango.'
  - 'Construir un vector filtrado a partir de otro.'
  - 'Pasar una colección a una función por referencia constante.'
requirements:
  - 'Muestra Ciudad: y lee la línea completa; muestra Temperaturas: y lee enteros mientras la lectura tenga éxito.'
  - 'Si no se cargó ninguna temperatura, muestra Sin datos y termina.'
  - 'Escribe double promedio(const std::vector<int>& valores), que divide la suma por la cantidad sin división entera.'
  - 'Muestra Informe de seguido de la ciudad y, entre paréntesis, su cantidad de letras con size().'
  - 'Muestra Lecturas:, Máxima: y Promedio:.'
  - 'Guarda en otro vector las temperaturas de 27 o más y muéstralas en la línea Días cálidos:, en el orden de entrada.'
  - 'Con la entrada Salta y 21 30 18 33 27 fin, la salida coincide exactamente con la del ejemplo.'
  - 'Compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Ciudad: Salta
  Temperaturas: 21 30 18 33 27 fin
  Informe de Salta (5 letras)
  Lecturas: 5
  Máxima: 33
  Promedio: 25.8
  Días cálidos: 30 33 27
extensionChallenges:
  - 'Muestra también la mínima y la diferencia con la máxima.'
  - 'Permite cargar varias ciudades, una tras otra.'
deliveryTips:
  - 'Comprueba empty() antes de usar front() o back().'
  - 'Convierte con static_cast antes de dividir para no perder los decimales.'
---

## Contexto

Una estación meteorológica escolar anota una temperatura por día. Al terminar la semana quiere un informe breve de su ciudad.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   int main() {
       std::string ciudad{};
       std::vector<int> temperaturas{};
       // lee los datos

       // calcula y muestra el informe
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Ejecútalo con la entrada del ejemplo. Prueba también sin números, escribiendo solo `fin`.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Sin temperaturas no se accede a elementos del vector.
- [ ] La función del promedio no copia el vector.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
