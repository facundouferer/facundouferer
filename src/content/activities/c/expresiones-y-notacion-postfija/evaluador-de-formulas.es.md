---
course: 'c'
lesson: 'expresiones-y-notacion-postfija'
slug: 'evaluador-de-formulas'
title: 'Evaluador de fórmulas'
description: 'Escribe un programa que convierte una fórmula con una variable en un árbol y la evalúa para distintos valores.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 120
objectives:
  - 'Convertir una expresión infija con una pila de operadores.'
  - 'Construir un árbol de expresión y recorrerlo en postorden.'
  - 'Reutilizar el mismo árbol para evaluar la fórmula varias veces.'
requirements:
  - 'La fórmula admite números enteros de varios dígitos, la variable x, los operadores +, - y *, paréntesis y espacios.'
  - 'La conversión respeta la precedencia y la asociatividad de izquierda a derecha.'
  - 'El árbol se construye una sola vez. Para cada valor de x se recorre el árbol, sin volver a leer el texto.'
  - 'Muestra la forma postfija con un recorrido en postorden del árbol.'
  - 'Muestra la cantidad de operaciones y la altura del árbol. Un árbol con un solo nodo tiene altura 1.'
  - 'Una fórmula mal escrita se informa con un mensaje y no se evalúa.'
  - 'Libera toda la memoria, también cuando hay un error.'
  - 'Con la fórmula de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic formula.c -o formula.'
exampleOutput: |
  Fórmula: x * x - 12 * (x - 2) + 3
  Postfija: x x * 12 x 2 - * - 3 +
  Operaciones: 5
  Altura del árbol: 5
  x =  0  ->  27
  x =  5  ->  -8
  x = 10  ->  7
extensionChallenges:
  - 'Agrega la división y decide qué hacer cuando el divisor es 0.'
  - 'Simplifica el árbol: reemplaza las operaciones entre dos números por su resultado.'
  - 'Muestra la fórmula en notación infija solo con los paréntesis necesarios.'
deliveryTips:
  - 'Prueba primero la conversión con números de un dígito y sin variable.'
  - 'Un número de varios dígitos se lee completo antes de seguir con el símbolo siguiente.'
  - 'Un solo operador mal ubicado alcanza para probar los errores: "2 + * 3".'
---

## Contexto

Una planilla de cálculo guarda la fórmula de cada celda y la vuelve a calcular cuando cambian los datos. Para no leer el texto cada vez, lo convierte una vez en un árbol y después solo lo recorre.

## Consigna

1. **Dibuja** el árbol de `x * x - 12 * (x - 2) + 3`. Escribe su forma postfija y calcula a mano el valor para `x = 5`.

2. **Escribe el pseudocódigo** de la construcción con dos pilas: una de operadores y otra de árboles. Cuando un operador sale de la primera, desapila dos árboles de la segunda y los une.

3. Escribe `formula.c` a partir de este esqueleto:

   ```c
   #include <ctype.h>
   #include <stdio.h>
   #include <stdlib.h>

   typedef struct Nodo {
       char tipo;                /* 'n' número, 'x' variable, '+', '-' o '*' */
       int valor;                /* solo si tipo es 'n' */
       struct Nodo *izquierdo;
       struct Nodo *derecho;
   } Nodo;

   Nodo *construir(const char *formula);
   int evaluar(const Nodo *n, int x);
   void mostrar_postfija(const Nodo *n);
   int operaciones(const Nodo *n);
   int altura(const Nodo *n);
   void destruir(Nodo *n);

   int main(void) {
       const char *formula = "x * x - 12 * (x - 2) + 3";
       // construye el árbol, muéstralo y evalúalo con x = 0, 5 y 10
       return EXIT_SUCCESS;
   }
   ```

4. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic formula.c -o formula
   ```

5. Prueba también `(2 + 3`, `2 + * 3`, `2 3 +` y una fórmula vacía.

## Criterios de evaluación

- [ ] La precedencia, los paréntesis y la asociatividad son correctos.
- [ ] El texto se lee una sola vez.
- [ ] Las fórmulas mal escritas se rechazan sin leer fuera de las pilas.
- [ ] No hay fugas de memoria en ningún camino.
- [ ] La salida de ejemplo coincide exactamente.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
