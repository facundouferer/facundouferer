---
course: 'c'
lesson: 'matrices-y-tablas-estadisticas'
slug: 'autoevaluacion-matrices-y-tablas-estadisticas'
title: 'Autoevaluación: Matrices y Tablas Estadísticas'
description: 'Quince preguntas sobre recorridos, totales, máximos, diagonales, transpuesta, conteo por categoría, validación y porcentajes.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Para sumar la columna 2 de una matriz, ¿qué índice avanza?'
    options:
      - id: 'a'
        text: 'El de la fila.'
      - id: 'b'
        text: 'El de la columna.'
      - id: 'c'
        text: 'Los dos.'
      - id: 'd'
        text: 'Ninguno.'
    correctOptionId: 'a'
    explanation: >-
      La columna queda fija en 2 y se visitan todas las filas: m[0][2], m[1][2],
      m[2][2], etcétera.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
          int t[3] = {0};
          for (int f = 0; f < 2; f++) {
              for (int c = 0; c < 3; c++) {
                  t[c] += m[f][c];
              }
          }
          printf("%d %d %d\n", t[0], t[1], t[2]);
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '6 15 0'
      - id: 'b'
        text: '5 7 9'
      - id: 'c'
        text: '1 2 3'
      - id: 'd'
        text: '21 21 21'
    correctOptionId: 'b'
    explanation: >-
      El acumulador se elige con c, así que hay un total por columna: 1 + 4, 2 +
      5 y 3 + 6.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Una matriz tiene 5 filas y 8 columnas. ¿Cuántos lugares necesita el arreglo de totales por fila?'
    options:
      - id: 'a'
        text: '8'
      - id: 'b'
        text: '13'
      - id: 'c'
        text: '40'
      - id: 'd'
        text: '5'
    correctOptionId: 'd'
    explanation: >-
      Hace falta un acumulador por fila. Para los totales por columna harían
      falta 8.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Se quiere mostrar el total de cada fila. ¿Dónde se inicializa `total`?'
    code: |-
      for (int f = 0; f < FILAS; f++) {
          // A
          for (int c = 0; c < COLUMNAS; c++) {
              // B
              total += m[f][c];
          }
          printf("%d\n", total);
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Antes de los dos ciclos.'
      - id: 'b'
        text: 'En B.'
      - id: 'c'
        text: 'En A.'
      - id: 'd'
        text: 'Después del printf.'
    correctOptionId: 'c'
    explanation: >-
      Cada fila tiene su propio total, que empieza en 0 al empezar la fila. En B
      se perdería lo acumulado en cada columna.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Una matriz tiene todos sus valores negativos y se busca el máximo empezando con `int mayor = 0;`. ¿Qué pasa?'
    options:
      - id: 'a'
        text: 'Informa 0, que no está en la matriz.'
      - id: 'b'
        text: 'Informa el máximo correcto.'
      - id: 'c'
        text: 'Informa el mínimo.'
      - id: 'd'
        text: 'No compila.'
    correctOptionId: 'a'
    explanation: >-
      Ningún valor supera a 0. El máximo tiene que empezar con un elemento de la
      propia matriz.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'En una matriz de `N` por `N`, ¿qué expresión recorre la diagonal secundaria al variar `i` de 0 a `N - 1`?'
    options:
      - id: 'a'
        text: 'm[i][i]'
      - id: 'b'
        text: 'm[i][N - i]'
      - id: 'c'
        text: 'm[N - 1][i]'
      - id: 'd'
        text: 'm[i][N - 1 - i]'
    correctOptionId: 'd'
    explanation: >-
      En la diagonal secundaria, la fila y la columna suman N - 1. Con N - i,
      para i igual a 0 se leería la columna N, que no existe.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Para sumar la diagonal principal de una matriz de 100 por 100 hacen falta dos ciclos anidados.'
    correctAnswer: false
    explanation: >-
      Alcanza con un ciclo que sume m[i][i]: 100 vueltas en lugar de 10 000.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué elementos recorre este fragmento?'
    code: |-
      for (int f = 0; f < N; f++) {
          for (int c = f + 1; c < N; c++) {
              suma += m[f][c];
          }
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Toda la matriz.'
      - id: 'b'
        text: 'Los que están por debajo de la diagonal principal.'
      - id: 'c'
        text: 'Los que están por encima de la diagonal principal.'
      - id: 'd'
        text: 'La diagonal principal.'
    correctOptionId: 'c'
    explanation: >-
      La columna empieza en f + 1, así que siempre es mayor que la fila: son los
      elementos por encima de la diagonal, sin incluirla.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'La transpuesta de una matriz de 2 filas y 5 columnas tiene...'
    options:
      - id: 'a'
        text: '2 filas y 5 columnas.'
      - id: 'b'
        text: '5 filas y 2 columnas.'
      - id: 'c'
        text: '5 filas y 5 columnas.'
      - id: 'd'
        text: '10 filas y 1 columna.'
    correctOptionId: 'b'
    explanation: >-
      Las filas pasan a ser columnas. El elemento m[f][c] va a t[c][f].
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Se transpone una matriz cuadrada sobre sí misma intercambiando `m[f][c]` con `m[c][f]` para todos los valores de `f` y `c`. ¿Cómo queda?'
    options:
      - id: 'a'
        text: 'Igual que al principio.'
      - id: 'b'
        text: 'Transpuesta.'
      - id: 'c'
        text: 'Con la diagonal en 0.'
      - id: 'd'
        text: 'Con basura.'
    correctOptionId: 'a'
    explanation: >-
      Cada par se intercambia dos veces, una por cada lado de la diagonal. Hay
      que recorrer uno solo.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int datos[] = {2, 0, 2, 1, 2};
          int cantidad[3] = {0};
          for (int i = 0; i < 5; i++) {
              cantidad[datos[i]]++;
          }
          printf("%d %d %d\n", cantidad[0], cantidad[1], cantidad[2]);
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '2 0 2'
      - id: 'b'
        text: '3 1 1'
      - id: 'c'
        text: '5 5 5'
      - id: 'd'
        text: '1 1 3'
    correctOptionId: 'd'
    explanation: >-
      Cada dato se usa como índice de su contador. Hay un 0, un 1 y tres 2.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué falta en este fragmento, si los datos los escribe una persona?'
    code: |-
      int voto;
      scanf("%d", &voto);
      cantidad[voto]++;
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Un ciclo que ponga cantidad en 0 después de contar.'
      - id: 'b'
        text: 'Comprobar que se leyó un número y que está dentro del rango del arreglo.'
      - id: 'c'
        text: 'Convertir voto a double.'
      - id: 'd'
        text: 'Restarle 1 a cantidad.'
    correctOptionId: 'b'
    explanation: >-
      Un voto fuera de rango escribiría fuera del arreglo. Un dato que se usa
      como índice se valida antes.
  - kind: 'single-choice'
    id: 'q13'
    prompt: 'En una tabla de carrera por turno, ¿sobre qué total se calcula "el 30 % de los alumnos de la carrera A cursa a la tarde"?'
    options:
      - id: 'a'
        text: 'El total general.'
      - id: 'b'
        text: 'El total del turno tarde.'
      - id: 'c'
        text: 'El total de la carrera A.'
      - id: 'd'
        text: 'La cantidad de carreras.'
    correctOptionId: 'c'
    explanation: >-
      El porcentaje habla de los alumnos de la carrera A, así que el 100 % es el
      total de esa fila.
  - kind: 'single-choice'
    id: 'q14'
    prompt: 'Una tabla estadística se llena con un millón de respuestas en 20 categorías. ¿De qué depende el tiempo de clasificarlas?'
    options:
      - id: 'a'
        text: 'De la cantidad de respuestas.'
      - id: 'b'
        text: 'De la cantidad de categorías.'
      - id: 'c'
        text: 'De las dos multiplicadas.'
      - id: 'd'
        text: 'No depende de ninguna.'
    correctOptionId: 'a'
    explanation: >-
      Cada respuesta va directo a su contador, sin compararse con las 20
      categorías. El costo es O(n).
  - kind: 'true-false'
    id: 'q15'
    prompt: 'La suma de los totales por fila siempre es igual a la suma de los totales por columna.'
    correctAnswer: true
    explanation: >-
      Las dos dan el total general, porque cada elemento está en una fila y en
      una columna. Sirve para comprobar el programa.
---
