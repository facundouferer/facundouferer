---
course: 'c'
lesson: 'ordenamiento-eficiente'
slug: 'carrera-de-ordenamientos'
title: 'Carrera de ordenamientos'
description: 'Escribe un programa que ordena los mismos datos con inserción, merge sort y quicksort, cuenta las comparaciones de cada uno y saca conclusiones.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 120
objectives:
  - 'Implementar merge sort y quicksort sobre tramos de un arreglo.'
  - 'Medir algoritmos contando operaciones en lugar de tiempo.'
  - 'Relacionar los resultados con la complejidad y con el tipo de datos.'
requirements:
  - 'Implementa inserción, merge sort y quicksort. Cada función devuelve cuántas comparaciones entre elementos hizo.'
  - 'Quicksort toma como pivote el elemento del medio del tramo.'
  - 'Prueba con 1000 elementos en tres situaciones: mezclados, ya ordenados e invertidos. Los mezclados se generan con v[i] = (i * 7919) % 1000.'
  - 'Los tres métodos reciben una copia de los mismos datos.'
  - 'Una función esta_ordenado comprueba cada resultado, y el programa avisa si alguno falla.'
  - 'Muestra una tabla con una fila por situación y una columna por método.'
  - 'En un comentario final explica, con tus números, qué método conviene en cada situación.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic carrera.c -o carrera.'
exampleOutput: |
  Comparaciones con 1000 elementos
  Datos        Insercion      Merge      Quick
  mezclados       251100       8415      10851
  ordenados          999       4932       7987
  invertidos      499500       5044       8306
extensionChallenges:
  - 'Repite la medición con 100 y con 10 000 elementos. ¿Por cuánto se multiplica cada columna?'
  - 'Cambia el pivote de quicksort por el último elemento y mide otra vez los datos ordenados.'
  - 'Agrega la versión combinada, con inserción para los tramos de menos de 16 elementos.'
deliveryTips:
  - 'Cuenta solo comparaciones entre elementos del arreglo, no las de índices.'
  - 'Tus números pueden ser distintos de los del ejemplo si cuentas o partes de otra forma. Lo importante es el orden de magnitud.'
  - 'Suma lo que devuelven las llamadas recursivas: así no necesitas variables globales.'
---

## Contexto

Medir el tiempo de un programa depende de la computadora y de lo que esté haciendo en ese momento. Contar comparaciones da siempre el mismo resultado, y permite ver la diferencia entre `O(n²)` y `O(n log n)` con números propios.

## Consigna

1. **Predice.** Antes de programar, estima con la teoría cuántas comparaciones hará cada método en cada situación. Anótalo en un comentario.

2. Escribe `carrera.c` a partir de este esqueleto:

   ```c
   #include <stdbool.h>
   #include <stdio.h>

   #define N 1000

   long insercion(int v[], int desde, int hasta);
   long merge_sort(int v[], int aux[], int desde, int hasta);
   long quicksort(int v[], int desde, int hasta);
   bool esta_ordenado(const int v[], int n);

   int main(void) {
       int original[N];
       int v[N];
       int aux[N];
       // para cada situación: genera original, cópialo, ordena, comprueba y muestra
       return 0;
   }
   ```

3. **Haz la prueba de escritorio** de los tres métodos con `{4, 2, 3, 1}` y compara tus cuentas con las del programa.

4. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic carrera.c -o carrera
   ```

5. **Concluye.** Compara los resultados con tu predicción y explica las diferencias.

## Criterios de evaluación

- [ ] Los tres métodos ordenan correctamente en las tres situaciones y con 0 y 1 elementos.
- [ ] Cada método trabaja sobre una copia de los mismos datos.
- [ ] Las comparaciones se acumulan sin variables globales.
- [ ] Inserción hace `n - 1` comparaciones con los datos ordenados y `n(n - 1) / 2` con los invertidos.
- [ ] El comentario final justifica una elección para cada situación.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
