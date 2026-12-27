---
course: 'c'
lesson: 'apareo-y-mezcla'
slug: 'control-de-inventario'
title: 'Control de inventario'
description: 'Escribe un programa que compara el stock registrado con el conteo físico de un depósito, informa las diferencias y mezcla dos listas de productos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 90
objectives:
  - 'Aparear dos arreglos de estructuras por su clave.'
  - 'Tratar los tres casos del apareo y los restos de cada secuencia.'
  - 'Mezclar dos secuencias ordenadas en una sola.'
requirements:
  - 'El stock registrado y el conteo físico son dos arreglos de struct item con código y cantidad, ordenados por código y sin repetidos.'
  - 'Por cada código informa una de estas situaciones: correcto, diferencia (con signo), no contado o no registrado.'
  - 'La diferencia es la cantidad contada menos la registrada.'
  - 'Compara los dos arreglos con un solo recorrido de cada uno. No busca cada código en el otro arreglo.'
  - 'Una función mezclar une el conteo de dos depósitos en un arreglo ordenado por código. Si un código está en los dos, aparece una vez con las cantidades sumadas.'
  - 'Funciona cuando uno de los arreglos está vacío.'
  - 'Con los datos de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic inventario.c -o inventario.'
exampleOutput: |
  Control de inventario
  101: correcto (20)
  104: diferencia -3
  107: no contado
  110: diferencia +2
  115: no registrado (6)
  Conteo de los dos depósitos
  101: 20
  104: 17
  108: 9
  110: 12
  115: 6
  120: 3
extensionChallenges:
  - 'Muestra al final cuántos códigos hubo de cada situación.'
  - 'Resuelve el control con una clave alta y compara las dos versiones: ¿cuál se lee mejor?'
  - 'Permite que el conteo tenga códigos repetidos, porque un producto está en varios estantes, y súmalos con un corte de control.'
deliveryTips:
  - 'Escribe primero la tabla de los tres casos: qué se informa y qué índice avanza en cada uno.'
  - 'Prueba con un arreglo vacío: es la mejor forma de comprobar los ciclos de los restos.'
  - 'printf con %+d muestra siempre el signo.'
---

## Contexto

Una vez por año, un depósito cuenta todos sus productos y compara el resultado con lo que dice el sistema. Hacerlo a mano con cientos de códigos es lento, pero las dos listas están ordenadas: basta con recorrerlas a la vez.

## Consigna

1. **Analiza el problema.** Completa una tabla con cada resultado de comparar los códigos, lo que se informa y qué secuencia avanza.

2. **Escribe el pseudocódigo** del control y de la mezcla en un comentario al principio del archivo.

3. Escribe `inventario.c` a partir de este esqueleto:

   ```c
   #include <stdio.h>

   struct item {
       int codigo;
       int cantidad;
   };

   void controlar(const struct item stock[], int n, const struct item conteo[], int m);
   /* devuelve cuántos elementos quedaron en c, que tiene lugar para n + m */
   int mezclar(const struct item a[], int n, const struct item b[], int m, struct item c[]);

   int main(void) {
       struct item stock[] = {{101, 20}, {104, 15}, {107, 8}, {110, 10}};
       struct item conteo[] = {{101, 20}, {104, 12}, {110, 12}, {115, 6}};
       struct item deposito_b[] = {{104, 5}, {108, 9}, {120, 3}};
       // muestra el control y después la mezcla de conteo y deposito_b
       return 0;
   }
   ```

4. **Haz la prueba de escritorio** del control hasta que uno de los dos arreglos se termine.

5. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic inventario.c -o inventario
   ```

6. Prueba con el stock vacío (`n` igual a 0) y con el conteo vacío (`m` igual a 0).

## Criterios de evaluación

- [ ] El comentario inicial incluye la tabla de casos y el pseudocódigo.
- [ ] Cada arreglo se recorre una sola vez.
- [ ] Los elementos que quedan al agotarse una secuencia se informan.
- [ ] La mezcla queda ordenada y los códigos comunes aparecen una vez, con las cantidades sumadas.
- [ ] Los casos con un arreglo vacío dan el resultado correcto.
- [ ] La salida con los datos de ejemplo coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
