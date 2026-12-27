---
course: 'c'
lesson: 'arboles-balanceados-avl'
slug: 'comparador-de-arboles'
title: 'Comparador de árboles'
description: 'Escribe un programa que inserta los mismos datos en un árbol común y en un AVL, y mide la diferencia.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 120
objectives:
  - 'Implementar la inserción en un AVL con sus cuatro casos.'
  - 'Medir la altura, las rotaciones y las comparaciones de cada árbol.'
  - 'Explicar los resultados a partir del orden de los datos.'
requirements:
  - 'Usa las claves de 1 a 1023 en dos órdenes: creciente, y mezclado con la fórmula i * 389 % 1024 para i de 1 a 1023.'
  - 'Cada orden se inserta en un árbol común y en un AVL.'
  - 'Una rotación doble cuenta como dos rotaciones.'
  - 'La última columna es el promedio de nodos visitados al buscar cada una de las claves, con un decimal.'
  - 'Una función comprueba que el AVL está ordenado y que todos sus factores son -1, 0 o 1, sin confiar en las alturas guardadas.'
  - 'Libera la memoria de los cuatro árboles.'
  - 'La salida coincide exactamente con el ejemplo.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic comparador.c -o comparador.'
exampleOutput: |
  Orden       Árbol    Altura  Rotaciones Comparaciones
  creciente   común     1023           0         512.0
  creciente   AVL          10        1013           9.0
  mezclado    común       16           0          10.1
  mezclado    AVL          12         342           9.3
extensionChallenges:
  - 'Agrega la eliminación en el AVL y comprueba el balance después de cada baja.'
  - 'Repite con 1 000 000 de claves mezcladas. ¿Por qué no conviene probar el árbol común con claves crecientes?'
  - 'Agrega un tercer orden: creciente de a dos y después los que faltan.'
deliveryTips:
  - 'Prueba primero los cuatro casos con tres datos: 1 2 3, 3 2 1, 1 3 2 y 3 1 2.'
  - 'Muestra el árbol acostado mientras lo desarrollas.'
  - 'Las letras con acento ocupan más de un byte: escribe el nombre del árbol con cuidado para que las columnas queden alineadas.'
---

## Contexto

Dos programas con los mismos datos pueden tardar tiempos muy distintos. En este proyecto vas a medir cuánto influye el orden de llegada en un árbol de búsqueda, y qué se gana cuando el árbol se balancea solo.

## Consigna

1. **Predice** antes de programar: ¿qué altura tendrá cada árbol con las claves crecientes? ¿Y cuántos nodos se visitan en promedio?

2. **Dibuja** los cuatro casos de desbalance y la rotación que corrige cada uno.

3. Escribe `comparador.c` a partir de este esqueleto:

   ```c
   #include <stdio.h>
   #include <stdlib.h>

   typedef struct Nodo {
       int dato;
       int altura;
       struct Nodo *izquierdo;
       struct Nodo *derecho;
   } Nodo;

   bool insertar_comun(Nodo **raiz, int dato);
   bool insertar_avl(Nodo **raiz, int dato, int *rotaciones);
   long visitas(const Nodo *raiz, int nivel);   /* suma del nivel de cada nodo */
   bool es_avl(const Nodo *raiz);
   void destruir(Nodo *raiz);

   int main(void) {
       // para cada orden: construye los dos árboles, mide, compara y libera
       return EXIT_SUCCESS;
   }
   ```

4. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic comparador.c -o comparador
   ```

5. **Explica** en un comentario por qué con las claves mezcladas la diferencia es tan pequeña.

## Criterios de evaluación

- [ ] Los cuatro casos de desbalance se corrigen bien.
- [ ] `es_avl` se cumple después de cada inserción.
- [ ] El recorrido en orden da las claves de 1 a 1023.
- [ ] No hay fugas de memoria.
- [ ] La salida coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
