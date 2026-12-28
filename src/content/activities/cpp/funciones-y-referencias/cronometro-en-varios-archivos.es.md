---
course: 'cpp'
lesson: 'funciones-y-referencias'
slug: 'cronometro-en-varios-archivos'
title: 'Cronómetro de entrenamiento en varios archivos'
description: 'Programa dividido en cabecera y código que ajusta tiempos en minutos y segundos y calcula cuánto falta para una meta.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Separar declaraciones en una cabecera y definiciones en un archivo de código.'
  - 'Elegir entre paso por valor, por referencia y por referencia constante.'
  - 'Usar un argumento por defecto.'
requirements:
  - 'Crea duracion.hpp con #pragma once, duracion.cpp con las definiciones y main.cpp con la función main.'
  - 'La función void normalizar(int& minutos, int& segundos) pasa los segundos sobrantes a minutos, dejando menos de 60 segundos.'
  - 'La función int en_segundos(int minutos, int segundos = 0) devuelve el total en segundos.'
  - 'La función void mostrar(const std::string& etiqueta, int minutos, int segundos) escribe la etiqueta, dos puntos y los valores con min y s.'
  - 'En main parte de 3 minutos y 135 segundos: muestra Marcado, normaliza, muestra Ajustado, y luego Total:, Meta de 10 min: y Faltan: en segundos.'
  - 'La salida coincide exactamente con la del ejemplo.'
  - 'Compila sin advertencias con g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp duracion.cpp -o programa.'
exampleOutput: |
  $ ./programa
  Marcado: 3 min 135 s
  Ajustado: 5 min 15 s
  Total: 315 s
  Meta de 10 min: 600 s
  Faltan: 285 s
extensionChallenges:
  - 'Sobrecarga mostrar para que reciba solo la etiqueta y los segundos totales.'
  - 'Lee el tiempo marcado desde el teclado.'
deliveryTips:
  - 'Las cabeceras propias se incluyen con comillas y las estándar con los signos de menor y mayor.'
  - 'Si compilas solo main.cpp, el enlazador dirá que faltan las definiciones.'
---

## Contexto

Un club de natación registra los tiempos como salen del reloj, a veces con más de 59 segundos. Quiere un programa que los ordene y diga cuánto falta para llegar a la meta de la práctica.

## Consigna

1. Escribe los tres archivos. Este es el punto de partida de `duracion.hpp`:

   ```cpp
   #pragma once
   #include <string>

   // declara aquí las tres funciones
   ```

2. Compila con el comando del curso. El programa debe **compilar sin advertencias**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp duracion.cpp -o programa
   ```

3. Ejecútalo y compara con la salida de ejemplo.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] `normalizar` modifica las variables de `main`.
- [ ] La etiqueta se recibe por referencia constante.
- [ ] Compila sin advertencias con `-std=c++20 -Wall -Wextra -Wpedantic`.
