---
course: 'cpp'
lesson: 'herencia-y-polimorfismo'
slug: 'cotizador-de-envios'
title: 'Cotizador de envíos'
description: 'Programa con una clase base abstracta y dos tipos de envío que calculan su costo cada uno a su manera.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Definir una interfaz abstracta con funciones virtuales puras.'
  - 'Implementar derivadas con override.'
  - 'Recorrer objetos distintos mediante punteros a la base.'
requirements:
  - 'La clase Envio guarda el destino, tiene destructor virtual y las funciones puras costo() y tipo(), ambas const.'
  - 'Terrestre recibe destino y kilómetros; cuesta 100 más 2 por kilómetro y su tipo es terrestre.'
  - 'Aereo recibe destino y kilos; cuesta 500 más 40 por kilo y su tipo es aéreo.'
  - 'En main crea Terrestre a Rosario (300 km), Aereo a Ushuaia (5 kilos) y Terrestre a Córdoba (700 km).'
  - 'Guarda punteros const Envio* en un vector y, para cada uno, muestra destino, tipo entre corchetes y costo.'
  - 'Al final muestra Total: con la suma de los costos.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Rosario [terrestre]: 700
  Ushuaia [aéreo]: 700
  Córdoba [terrestre]: 1500
  Total: 2900
extensionChallenges:
  - 'Agrega un envío en bicicleta sin modificar el bucle que los recorre.'
  - 'Muestra cuál es el envío más caro.'
deliveryTips:
  - 'Escribe override en cada función reemplazada para que el compilador compruebe la firma.'
  - 'No pases los envíos por valor: se recortarían.'
---

## Contexto

Una empresa de correo cotiza envíos por tierra y por aire. Mañana puede sumar otro medio, y el listado no debería cambiar.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   class Envio {
       // destino, destructor virtual y funciones puras
   };

   // define Terrestre y Aereo

   int main() {
       // crea los envíos y muestra la cotización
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
- [ ] El bucle no distingue los tipos con `if` ni `switch`.
- [ ] La base tiene destructor virtual.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
