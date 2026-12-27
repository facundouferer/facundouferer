---
course: 'c'
lesson: 'corte-de-control'
slug: 'resumen-de-consumos'
title: 'Resumen de consumos de una tarjeta'
description: 'Escribe un programa que muestra los consumos de una tarjeta con dos niveles de corte, por mes y por rubro, y responde preguntas sobre los grupos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 90
objectives:
  - 'Aplicar un corte de control con dos claves.'
  - 'Ubicar cada acción en el nivel que le corresponde: consumo, rubro, mes o resumen completo.'
  - 'Comprobar una precondición de los datos antes de procesarlos.'
requirements:
  - 'Los consumos están en un arreglo de struct consumo con mes, rubro e importe, ordenado por mes y, dentro de cada mes, por rubro.'
  - 'Muestra cada mes con el importe de cada rubro y el subtotal del mes, y al final el total general.'
  - 'Informa el mes de mayor consumo. Si hay empate, el primero.'
  - 'Informa cuántos meses superaron el límite de 1000.'
  - 'Una función esta_ordenado devuelve false si los datos no cumplen el orden. En ese caso el programa avisa y no procesa.'
  - 'Recorre el arreglo una sola vez para el informe y nunca lee fuera de él.'
  - 'Con los datos de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic consumos.c -o consumos.'
exampleOutput: |
  Mes 3
    Rubro 1: $550
    Rubro 2: $300
    Subtotal: $850
  Mes 4
    Rubro 2: $1200
    Subtotal: $1200
  Mes 5
    Rubro 1: $400
    Rubro 3: $650
    Subtotal: $1050
  Total: $3100
  Mes de mayor consumo: 4 ($1200)
  Meses por encima de $1000: 2
extensionChallenges:
  - 'Muestra el rubro de mayor importe dentro de cada mes.'
  - 'Reemplaza el número de rubro por un enum y muestra su nombre.'
  - 'Si los datos no están ordenados, ordénalos por las dos claves con el método de inserción antes de procesarlos.'
deliveryTips:
  - 'Resuelve primero un solo nivel, por mes. Cuando funcione, agrega el rubro.'
  - 'Para cada variable, pregunta a qué nivel pertenece: eso dice dónde se inicializa y dónde se muestra.'
  - 'Prueba con un arreglo de un solo consumo y con dos meses vecinos que terminan y empiezan con el mismo rubro.'
---

## Contexto

El resumen de una tarjeta agrupa los consumos para que se entiendan de un vistazo. Tu programa hará lo mismo con los datos de un trimestre.

## Consigna

1. **Analiza el problema.** Anota las dos claves, cuál es la mayor y qué hay que mostrar al cerrar cada grupo.

2. **Escribe el pseudocódigo** con los tres ciclos en un comentario al principio del archivo.

3. Escribe `consumos.c` a partir de este esqueleto:

   ```c
   #include <stdbool.h>
   #include <stdio.h>

   enum { LIMITE = 1000 };

   struct consumo {
       int mes;
       int rubro;
       int importe;
   };

   bool esta_ordenado(const struct consumo v[], int n);
   void informar(const struct consumo v[], int n);

   int main(void) {
       struct consumo consumos[] = {
           {3, 1, 250}, {3, 1, 300}, {3, 2, 300},
           {4, 2, 700}, {4, 2, 500},
           {5, 1, 400}, {5, 3, 650},
       };
       // comprueba el orden y muestra el informe
       return 0;
   }
   ```

4. **Haz la prueba de escritorio** del paso del mes 3 al 4: los dos tienen el rubro 2.

5. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic consumos.c -o consumos
   ```

6. Prueba también con un solo consumo y con datos desordenados.

## Criterios de evaluación

- [ ] El comentario inicial muestra el pseudocódigo con los dos niveles de corte.
- [ ] Cada acumulador se inicializa al abrir su grupo y se muestra al cerrarlo.
- [ ] El rubro 2 del mes 3 y el del mes 4 no se mezclan.
- [ ] El último mes y su último rubro aparecen en el informe.
- [ ] Los datos desordenados se detectan y no se procesan.
- [ ] La salida con los datos de ejemplo coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
