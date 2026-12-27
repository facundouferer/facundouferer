---
course: 'c'
lesson: 'procesamiento-secuencial-de-archivos'
slug: 'registro-de-accesos'
title: 'Resumen de un registro de accesos'
description: 'Escribe un programa que mezcla los registros de accesos de dos puertas y muestra un resumen por hora leyendo un registro por vez.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 90
objectives:
  - 'Recorrer archivos de texto con lectura anticipada.'
  - 'Mezclar dos archivos ordenados en uno nuevo.'
  - 'Aplicar un corte de control sobre el archivo resultante.'
requirements:
  - 'Los archivos puerta_a.txt y puerta_b.txt tienen un acceso por línea: hora, minuto y número de persona, separados por espacios y ordenados por hora y minuto. El programa los crea al empezar.'
  - 'Una función leer_acceso lee un registro y devuelve si lo consiguió. Es la única que conoce el formato.'
  - 'Mezcla los dos archivos en accesos.txt, ordenado. Si la hora y el minuto coinciden, sale primero el de la puerta A.'
  - 'Muestra la cantidad de accesos de cada hora y la hora con más accesos. Si hay empate, la primera.'
  - 'No guarda los accesos en un arreglo: en la memoria hay como máximo un registro por archivo.'
  - 'Comprueba fopen, ferror y el fclose del archivo de salida, y termina con EXIT_FAILURE si algo falla.'
  - 'Con los datos de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic accesos.c -o accesos.'
exampleOutput: |
  Accesos mezclados
  08:05 persona 14
  08:20 persona 31
  08:20 persona 22
  09:10 persona 14
  09:15 persona 40
  09:50 persona 31
  11:00 persona 22
  Resumen
  08 h: 3
  09 h: 3
  11 h: 1
  Total: 7
  Hora con más accesos: 8
extensionChallenges:
  - 'Informa los accesos con una hora o un minuto fuera de rango en un archivo de errores.'
  - 'Mezcla cualquier cantidad de puertas, de a dos archivos por vez.'
  - 'Muestra también las horas sin accesos entre la primera y la última.'
deliveryTips:
  - 'Escribe y prueba primero leer_acceso, después la mezcla y por último el resumen.'
  - 'Para comparar dos accesos, conviértelos a minutos desde las 0.'
  - 'Prueba con una de las puertas vacía.'
---

## Contexto

Un edificio tiene dos puertas, y cada una anota sus accesos en su propio archivo. Al final del día hay que juntarlos y saber en qué hora entró más gente. En un edificio grande son millones de líneas, así que el programa no puede cargarlas todas en la memoria.

## Consigna

1. **Analiza el problema.** Separa los tres subproblemas: leer un acceso, mezclar y resumir.

2. **Escribe el pseudocódigo** de la mezcla y del resumen en un comentario al principio del archivo.

3. Escribe `accesos.c` a partir de este esqueleto:

   ```c
   #include <stdio.h>
   #include <stdlib.h>

   struct acceso {
       int hora;
       int minuto;
       int persona;
   };

   bool leer_acceso(FILE *archivo, struct acceso *a);
   bool escribir_acceso(FILE *archivo, const struct acceso *a);
   bool mezclar(FILE *a, FILE *b, FILE *salida);
   void resumir(FILE *archivo);

   int main(void) {
       // puerta_a.txt: 8 5 14 / 8 20 31 / 9 15 40 / 11 0 22
       // puerta_b.txt: 8 20 22 / 9 10 14 / 9 50 31
       // crea los archivos, mézclalos, muestra el resultado y el resumen
       return EXIT_SUCCESS;
   }
   ```

4. **Haz la prueba de escritorio** de la mezcla hasta las 09:15.

5. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic accesos.c -o accesos
   ```

6. Prueba también con `puerta_b.txt` vacío.

## Criterios de evaluación

- [ ] El comentario inicial incluye el pseudocódigo de la mezcla y del resumen.
- [ ] Todos los ciclos preguntan si la lectura tuvo éxito; ninguno usa `feof` como condición.
- [ ] No hay arreglos de accesos.
- [ ] La mezcla y el resumen funcionan con un archivo vacío.
- [ ] Los errores de apertura, lectura y cierre se informan.
- [ ] La salida con los datos de ejemplo coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
