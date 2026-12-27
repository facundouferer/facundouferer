---
course: 'c'
lesson: 'listas-circulares-y-dobles'
slug: 'planificador-de-procesos'
title: 'Planificador de procesos por turnos'
description: 'Escribe un programa que reparte el tiempo de un procesador entre varios procesos con una lista circular doble.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 100
objectives:
  - 'Usar una lista circular doble con centinela para representar turnos.'
  - 'Quitar un nodo durante el recorrido sin perder el siguiente.'
  - 'Seguir una simulación a mano y comprobarla con el programa.'
requirements:
  - 'Cada proceso tiene un nombre y el tiempo que le falta. Se guardan en una lista circular doble con centinela.'
  - 'En cada turno, el proceso actual usa el procesador durante el quantum o menos, si le falta menos.'
  - 'Si termina, se quita de la lista en O(1). Si no, espera su próximo turno.'
  - 'El recorrido saltea el centinela y sigue mientras quede algún proceso.'
  - 'Al final muestra el tiempo total y el promedio de los tiempos de finalización, con un decimal.'
  - 'Todas las funciones reciben la lista por puntero. No se usan variables globales.'
  - 'Libera cada nodo una sola vez.'
  - 'Con los datos de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic planificador.c -o planificador.'
exampleOutput: |
  Quantum: 3
  t= 3  A usa 3, le quedan 2
  t= 6  B usa 3 y termina
  t= 9  C usa 3, le quedan 4
  t=11  A usa 2 y termina
  t=14  C usa 3, le quedan 1
  t=15  C usa 1 y termina
  Tiempo total: 15
  Promedio de finalización: 10.7
extensionChallenges:
  - 'Permite que un proceso llegue en un instante dado y se agregue al final de la ronda.'
  - 'Prueba con quantum 1 y con quantum 100, y explica qué cambia en el promedio.'
  - 'Agrega una operación que quite un proceso por su nombre.'
deliveryTips:
  - 'Haz primero la simulación en papel, con una fila por turno.'
  - 'Guarda el siguiente antes de quitar el nodo actual.'
  - 'Compila con -fsanitize=address mientras desarrollas.'
---

## Contexto

Un procesador puede ejecutar un proceso por vez. Para que todos avancen, el sistema le da a cada uno un tiempo corto, el **quantum**, y pasa al siguiente. Cuando todos tuvieron su turno, vuelve a empezar.

## Consigna

1. **Simula a mano** los procesos A (5), B (3) y C (7) con quantum 3. Anota el instante, el proceso y lo que le queda.

2. **Escribe el pseudocódigo** del ciclo principal. Indica qué pasa cuando el siguiente nodo es el centinela.

3. Escribe `planificador.c` a partir de este esqueleto:

   ```c
   #include <stdio.h>
   #include <stdlib.h>

   typedef struct Nodo {
       char nombre;
       int restante;
       struct Nodo *anterior;
       struct Nodo *siguiente;
   } Nodo;

   typedef struct {
       Nodo centinela;
   } Lista;

   void iniciar(Lista *l);
   bool vacia(const Lista *l);
   bool agregar_final(Lista *l, char nombre, int tiempo);
   Nodo *proximo(Lista *l, Nodo *actual);
   void quitar(Nodo *nodo);
   void destruir(Lista *l);
   void simular(Lista *l, int quantum);

   int main(void) {
       Lista procesos;
       iniciar(&procesos);
       // agrega A con 5, B con 3 y C con 7, y simula con quantum 3
       destruir(&procesos);
       return EXIT_SUCCESS;
   }
   ```

4. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic planificador.c -o planificador
   ```

5. Prueba con un solo proceso y con la lista vacía.

## Criterios de evaluación

- [ ] La salida coincide con la simulación hecha a mano.
- [ ] Quitar un proceso no recorre la lista.
- [ ] Ningún nodo se usa después de liberarlo.
- [ ] Funciona con cero, uno y varios procesos.
- [ ] No hay fugas de memoria.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
