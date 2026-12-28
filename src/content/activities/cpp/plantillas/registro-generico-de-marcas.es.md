---
course: 'cpp'
lesson: 'plantillas'
slug: 'registro-generico-de-marcas'
title: 'Registro genérico de marcas deportivas'
description: 'Plantilla de clase que guarda marcas de cualquier tipo comparable, con una función restringida por un concepto para sumar enteros.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Escribir una plantilla de clase y usarla con tres tipos.'
  - 'Escribir una plantilla de función que reciba el registro.'
  - 'Restringir una plantilla con std::integral.'
requirements:
  - 'template <typename T> class Registro guarda un nombre y un std::vector<T> privados, con anotar(T), nombre() const, valores() const y mayor() const.'
  - 'mayor() recorre los valores comparando con < y supone que hay al menos uno.'
  - 'informar(const Registro<T>&) muestra el nombre, dos puntos, la cantidad, la palabra marcas, mayor y el mayor valor.'
  - 'template <std::integral T> T sumar(const std::vector<T>&) devuelve la suma.'
  - 'Carga Saltos con 12, 31 y 7; Tiempos con 9.8 y 10.4; Equipos con lince, zorro y puma (como std::string).'
  - 'Informa los tres registros y muestra Suma de saltos:.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Saltos: 3 marcas, mayor 31
  Tiempos: 2 marcas, mayor 10.4
  Equipos: 3 marcas, mayor zorro
  Suma de saltos: 50
extensionChallenges:
  - 'Intenta sumar los tiempos y lee el mensaje del compilador.'
  - 'Agrega menor() a la plantilla.'
deliveryTips:
  - 'El mayor de un texto se decide en orden alfabético.'
  - 'La definición completa de la plantilla va en el mismo archivo que la usa o en una cabecera.'
---

## Contexto

Un club registra saltos en enteros, tiempos en decimales y nombres de equipos. Quiere escribir el registro una sola vez.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <concepts>
   #include <iostream>
   #include <string>
   #include <vector>

   template <typename T>
   class Registro {
       // datos y operaciones
   };

   // escribe informar y sumar

   int main() {
       // carga los tres registros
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
- [ ] Hay una sola clase para los tres tipos.
- [ ] `sumar` no acepta decimales.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
