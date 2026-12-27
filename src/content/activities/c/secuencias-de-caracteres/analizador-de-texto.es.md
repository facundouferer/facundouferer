---
course: 'c'
lesson: 'secuencias-de-caracteres'
slug: 'analizador-de-texto'
title: 'Analizador de una línea de texto'
description: 'Escribe un programa que recorre una línea una sola vez, carácter por carácter, y calcula cantidad de caracteres, palabras, palabra más larga y suma de los números.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 60
objectives:
  - 'Recorrer una secuencia con getchar hasta el salto de línea o EOF.'
  - 'Combinar en un solo recorrido contadores, una bandera y un número que se arma dígito a dígito.'
  - 'Tratar el último grupo de la secuencia y probar los casos límite.'
requirements:
  - 'El programa muestra Texto: y lee la línea con getchar, un carácter por vez. No usa scanf ni guarda el texto.'
  - 'Recorre la línea una sola vez y termina tanto con un salto de línea como con EOF.'
  - 'Informa la cantidad de caracteres, sin contar el salto de línea, y la cantidad de palabras, separadas por uno o más espacios.'
  - 'Informa el largo de la palabra más larga, también cuando es la última de la línea.'
  - 'Informa la suma de los números enteros que aparecen, también cuando el texto termina en un número.'
  - 'Con una línea vacía, o que solo tiene espacios, informa 0 palabras, 0 de largo y suma 0.'
  - 'Con el texto de ejemplo, la salida coincide exactamente.'
  - 'Compila sin advertencias con gcc -std=c23 -Wall -Wextra -Wpedantic analizador.c -o analizador.'
exampleOutput: |
  Texto: compre 3 kilos de  pan y 12 huevos
  Caracteres: 34
  Palabras: 8
  Palabra más larga: 6
  Suma de números: 15
extensionChallenges:
  - 'Informa cuántas palabras terminan en vocal.'
  - 'Analiza varias líneas: el programa termina con una línea vacía o con EOF y muestra también el total de palabras.'
deliveryTips:
  - 'Empieza por el esquema: leer, mientras no sea el final, tratar, leer. Agrega un resultado por vez y prueba cada uno.'
  - 'Una palabra termina de dos maneras: con un espacio o con el final de la línea. Lo mismo pasa con un número.'
  - 'Usa textos sin tildes: en UTF-8, una letra con tilde se lee como dos caracteres.'
---

## Contexto

Los editores muestran la cantidad de palabras y de caracteres mientras escribes. Aquí harás algo parecido con una condición: el texto pasa **una sola vez** por el programa y no se guarda.

El desafío es decidir qué necesitas recordar del pasado para responder las cuatro preguntas a la vez.

## Consigna

1. **Analiza el problema.** Para cada resultado, anota qué variable necesitas y con qué valor empieza.

2. **Escribe el pseudocódigo** en un comentario al principio del archivo. Hay dos estrategias posibles: una bandera que se actualiza en cada carácter, o ciclos internos que saltan los espacios y recorren la palabra. Elige una y explica por qué.

3. **Haz la prueba de escritorio** con `a  12`, que tiene dos espacios y termina en un número.

4. Escribe `analizador.c` a partir de este esqueleto:

   ```c
   #include <stdio.h>

   /*
      Pseudocódigo y estrategia elegida.
   */
   int main(void) {
       int caracteres = 0;
       int palabras = 0;
       int mayor = 0;
       int suma = 0;

       printf("Texto: ");
       int c = getchar();
       while (c != '\n' && c != EOF) {
           // trata el carácter y avanza
           c = getchar();
       }

       // ¿quedó una palabra o un número sin cerrar?
       // muestra los resultados
       return 0;
   }
   ```

5. Compila sin advertencias:

   ```bash
   gcc -std=c23 -Wall -Wextra -Wpedantic analizador.c -o analizador
   ```

6. Prueba el ejemplo y los casos límite: línea vacía, solo espacios, espacios al principio y al final, una sola palabra y un texto que termina en un número.

## Criterios de evaluación

- [ ] El comentario inicial explica la estrategia y el código la sigue.
- [ ] Cada carácter se lee una sola vez y la variable que lo guarda es `int`.
- [ ] La salida con el texto de ejemplo coincide exactamente.
- [ ] Los espacios repetidos no agregan palabras.
- [ ] La última palabra y el último número se tienen en cuenta.
- [ ] Todos los casos límite dan el resultado correcto.
- [ ] Compila sin advertencias con `-std=c23 -Wall -Wextra -Wpedantic`.
