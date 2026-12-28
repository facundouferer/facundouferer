---
course: 'cpp'
lesson: 'excepciones-y-archivos'
slug: 'bitacora-de-gastos'
title: 'Bitácora de gastos en un archivo'
description: 'Programa que guarda gastos en un archivo, rechaza montos inválidos con una excepción propia y maneja un archivo que no existe.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 55
objectives:
  - 'Escribir y leer un archivo de texto comprobando que se abrió.'
  - 'Definir una excepción propia derivada de std::runtime_error.'
  - 'Capturar por referencia constante y seguir funcionando.'
requirements:
  - 'La clase GastoInvalido deriva de std::runtime_error y su mensaje es gasto inválido: seguido del concepto.'
  - 'anotar(ruta, concepto, monto) lanza GastoInvalido si el monto no es positivo; si no, añade al final del archivo una línea con concepto y monto.'
  - 'sumar(ruta) lanza std::runtime_error con no se pudo abrir y la ruta si falla; si no, muestra cada gasto con un guion y devuelve el total.'
  - 'Al empezar, vacía gastos.txt abriéndolo con un ofstream sin modo de añadir.'
  - 'Intenta anotar pan 1200, cine 0 y boleto 800; por cada uno muestra anotado y el concepto, o el mensaje de la excepción.'
  - 'Suma gastos.txt y muestra Total:, y luego intenta sumar viejos.txt, que no existe, mostrando el mensaje de la excepción.'
  - 'La salida coincide exactamente con la del ejemplo y compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa.'
exampleOutput: |
  $ ./programa
  anotado pan
  gasto inválido: cine
  anotado boleto
  - pan: 1200
  - boleto: 800
  Total: 2000
  no se pudo abrir viejos.txt
extensionChallenges:
  - 'Quita la línea que vacía el archivo y ejecuta dos veces para ver cómo se acumulan los gastos.'
  - 'Rechaza también un concepto vacío.'
deliveryTips:
  - 'Calcula el total en una variable antes de mostrar la etiqueta, para que no se mezcle con las líneas de cada gasto.'
  - 'Los conceptos son de una sola palabra, así puedes leerlos con >>.'
---

## Contexto

Una persona quiere registrar sus gastos en un archivo para no perderlos al cerrar el programa, sin que un dato mal cargado lo detenga.

## Consigna

1. Escribe `programa.cpp` a partir de este esqueleto:

   ```cpp
   #include <fstream>
   #include <iostream>
   #include <stdexcept>
   #include <string>

   // define la excepción, anotar y sumar

   int main() {
       // vacía el archivo, anota y suma
       return 0;
   }
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic programa.cpp -o programa
   ```

3. Ejecútalo desde una carpeta donde no exista `viejos.txt` y compara con la salida de ejemplo.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Un gasto inválido no se escribe en el archivo ni detiene el programa.
- [ ] Las excepciones se capturan por `const&`.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
