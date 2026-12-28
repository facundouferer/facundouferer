---
course: 'cpp'
lesson: 'punteros-inteligentes'
slug: 'central-de-sensores'
title: 'Central de sensores de un depósito'
description: 'Programa que crea sensores distintos con una fábrica de unique_ptr y observa un dato compartido con shared_ptr y weak_ptr.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Guardar objetos polimórficos con un solo dueño.'
  - 'Escribir una función fábrica que devuelve un unique_ptr.'
  - 'Contar dueños con shared_ptr y detectar que un objeto ya no existe con weak_ptr.'
requirements:
  - 'La struct Sensor tiene destructor virtual y void informar() const puro; derivan Termometro (grados) y Puerta (abierta o no).'
  - 'informar() escribe una línea: Termometro muestra Temperatura y sus grados; Puerta muestra Puerta abierta o Puerta cerrada.'
  - 'std::unique_ptr<Sensor> crear(char tipo) devuelve un Termometro de 22 grados para t; para otra letra, una Puerta, abierta solo si la letra es a.'
  - 'Recorre el texto tac, crea cada sensor, guárdalo en un vector de unique_ptr y llama a informar() en cada uno.'
  - 'En un bloque crea con make_shared el texto Depósito, haz una segunda copia del shared_ptr, guarda un weak_ptr fuera del bloque y muestra Dueños de Depósito: con use_count().'
  - 'Después del bloque muestra Lugar liberado si el weak_ptr expiró, o Lugar en uso.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Temperatura 22
  Puerta abierta
  Puerta cerrada
  Dueños de Depósito: 2
  Lugar liberado
extensionChallenges:
  - 'Agrega un sensor de humo y su letra en la fábrica.'
  - 'Escribe una función que reciba const Sensor& y llame a informar().'
deliveryTips:
  - 'Marca con override cada informar() de las derivadas.'
  - 'No escribas delete: cada puntero inteligente libera lo suyo.'
---

## Contexto

La central de un depósito arma su lista de sensores a partir de un código de letras y muestra el nombre del lugar en un panel que no debe mantenerlo vivo.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <iostream>
   #include <memory>
   #include <string>
   #include <vector>

   struct Sensor {
       // destructor virtual e informar puro
   };

   // define Termometro, Puerta y la fábrica

   int main() {
       // crea los sensores y muestra los informes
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
- [ ] No aparecen `new` ni `delete`.
- [ ] El `weak_ptr` no suma dueños.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
