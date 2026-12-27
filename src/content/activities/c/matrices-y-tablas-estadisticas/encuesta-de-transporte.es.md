---
course: 'c'
lesson: 'matrices-y-tablas-estadisticas'
slug: 'encuesta-de-transporte'
title: 'Encuesta de transporte'
description: 'Escribe un programa que clasifica las respuestas de una encuesta en una tabla de doble entrada y la analiza con totales, máximos y porcentajes.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 90
objectives:
  - 'Construir una tabla de doble entrada a partir de una lista de respuestas.'
  - 'Calcular totales marginales, máximos y porcentajes.'
  - 'Validar los datos que se usan como índices.'
requirements:
  - 'Cada respuesta tiene una edad y un medio de transporte: 1 colectivo, 2 bicicleta, 3 auto, 4 a pie. Están en dos arreglos de la misma longitud.'
  - 'La tabla tiene una fila por franja de edad (hasta 17, 18 a 39, 40 o más) y una columna por medio.'
  - 'Las respuestas con una edad negativa o un medio fuera de rango se cuentan aparte y no modifican la tabla.'
  - 'Muestra la tabla con los totales por fila, por columna y general.'
  - 'Informa el medio más elegido de cada franja y el porcentaje que representa dentro de la franja, con un decimal.'
  - 'La clasificación y el análisis están en funciones distintas. El análisis usa solo la tabla.'
  - 'Con los datos de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic encuesta.c -o encuesta.'
exampleOutput: |
  Franja  Col.  Bici  Auto  Pie | Total
  0          2     1     0    1 |     4
  1          1     3     1    0 |     5
  2          1     0     2    0 |     3
  Total      4     4     3    1 |    12
  Inválidas: 2
  Franja 0: medio 1 (50.0 %)
  Franja 1: medio 2 (60.0 %)
  Franja 2: medio 3 (66.7 %)
extensionChallenges:
  - 'Muestra la transpuesta de la tabla, con una fila por medio.'
  - 'Agrega una tabla con los porcentajes sobre el total de cada columna.'
  - 'Lee las respuestas del teclado hasta una edad negativa.'
deliveryTips:
  - 'Escribe primero la función que convierte una edad en su franja y pruébala con 17, 18, 39 y 40.'
  - 'Muestra la tabla sin totales antes de calcular nada más.'
  - 'Comprueba que los totales por fila y por columna sumen lo mismo.'
---

## Contexto

Una escuela quiere saber cómo llegan sus estudiantes, docentes y familias. Las respuestas llegan mezcladas y algunas tienen errores. Con una lista de respuestas no se puede decidir nada: hace falta una tabla.

## Consigna

1. **Analiza el problema.** Dibuja la tabla vacía con sus títulos y ubica a mano las tres primeras respuestas.

2. **Escribe el pseudocódigo** de la clasificación y del medio más elegido por franja en un comentario al principio del archivo.

3. Escribe `encuesta.c` a partir de este esqueleto:

   ```c
   #include <stdio.h>

   #define FRANJAS 3
   #define MEDIOS 4

   int franja(int edad);
   /* llena la tabla y devuelve cuántas respuestas son inválidas */
   int clasificar(const int edad[], const int medio[], int n, int tabla[][MEDIOS]);
   void mostrar_tabla(const int tabla[][MEDIOS]);
   void mostrar_preferidos(const int tabla[][MEDIOS]);

   int main(void) {
       int edad[]  = {15, 22, 41, 17, 35, 39, 60, 12, -3, 18, 40, 9, 25, 30};
       int medio[] = { 1,  2,  3,  2,  2,  1,  3,  4,  1,  2,  1, 1,  3,  7};
       // clasifica y muestra los resultados
       return 0;
   }
   ```

4. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic encuesta.c -o encuesta
   ```

5. Prueba también con una franja sin respuestas: el porcentaje no puede dividir por cero.

## Criterios de evaluación

- [ ] La tabla se inicializa en cero antes de contar.
- [ ] Ningún dato se usa como índice sin validarlo.
- [ ] Los límites de las franjas (17, 18, 39 y 40) se clasifican bien.
- [ ] Los totales por fila y por columna suman lo mismo.
- [ ] El análisis no vuelve a recorrer las respuestas.
- [ ] La salida con los datos de ejemplo coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
