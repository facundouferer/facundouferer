---
course: 'c'
lesson: 'ordenamiento-eficiente'
slug: 'autoevaluacion-ordenamiento-eficiente'
title: 'Autoevaluación: Ordenamiento Eficiente'
description: 'Dieciséis preguntas sobre recursión en arreglos, merge sort, quicksort, partición, complejidad, estabilidad y elección del método.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'En esta lección, un tramo se describe como `[desde, hasta)`. ¿Cuántos elementos tiene?'
    options:
      - id: 'a'
        text: 'hasta - desde + 1'
      - id: 'b'
        text: 'hasta - desde'
      - id: 'c'
        text: 'hasta'
      - id: 'd'
        text: 'desde + hasta'
    correctOptionId: 'b'
    explanation: >-
      El índice hasta no se incluye. Por eso el arreglo completo de n elementos
      es [0, n).
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Cuál es el caso base de merge sort?'
    options:
      - id: 'a'
        text: 'Un tramo con todos los elementos iguales.'
      - id: 'b'
        text: 'Un tramo ya mezclado.'
      - id: 'c'
        text: 'Un tramo de menos de dos elementos.'
      - id: 'd'
        text: 'El arreglo completo.'
    correctOptionId: 'c'
    explanation: >-
      Un tramo de 0 o 1 elementos ya está ordenado y no hay nada para hacer.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'En merge sort, ¿cuándo se comparan los elementos entre sí?'
    options:
      - id: 'a'
        text: 'Al volver, durante las mezclas.'
      - id: 'b'
        text: 'Al dividir el arreglo.'
      - id: 'c'
        text: 'Antes de la primera llamada.'
      - id: 'd'
        text: 'Nunca.'
    correctOptionId: 'a'
    explanation: >-
      Dividir solo calcula índices. El orden se produce al mezclar tramos ya
      ordenados.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Cuál es la última mezcla de merge sort con `{4, 1, 3, 2}`?'
    options:
      - id: 'a'
        text: '4 con 1'
      - id: 'b'
        text: '1 con 2'
      - id: 'c'
        text: '1 3 con 2 4'
      - id: 'd'
        text: '1 4 con 2 3'
    correctOptionId: 'd'
    explanation: >-
      La mitad izquierda, 4 1, queda 1 4. La derecha, 3 2, queda 2 3. La última
      mezcla une las dos mitades.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Para qué usa merge sort un arreglo auxiliar?'
    options:
      - id: 'a'
        text: 'Para guardar el pivote.'
      - id: 'b'
        text: 'Para no pisar datos que todavía faltan mezclar.'
      - id: 'c'
        text: 'Para contar comparaciones.'
      - id: 'd'
        text: 'Para evitar la recursividad.'
    correctOptionId: 'b'
    explanation: >-
      Al mezclar sobre el mismo arreglo, un elemento de la derecha ocuparía el
      lugar de uno de la izquierda que aún no se copió.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué falta en esta función?'
    code: |-
      void merge_sort(int v[], int aux[], int desde, int hasta) {
          int medio = desde + (hasta - desde) / 2;
          merge_sort(v, aux, desde, medio);
          merge_sort(v, aux, medio, hasta);
          mezclar(v, aux, desde, medio, hasta);
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'El caso base.'
      - id: 'b'
        text: 'Una tercera llamada.'
      - id: 'c'
        text: 'Devolver el arreglo.'
      - id: 'd'
        text: 'Sumar 1 a medio en la segunda llamada.'
    correctOptionId: 'a'
    explanation: >-
      Sin la condición que termina con menos de dos elementos, las llamadas no
      paran y la pila se desborda.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿De dónde sale el `log n` de `O(n log n)` en merge sort?'
    options:
      - id: 'a'
        text: 'De la cantidad de elementos iguales.'
      - id: 'b'
        text: 'De la búsqueda del pivote.'
      - id: 'c'
        text: 'De la copia del auxiliar.'
      - id: 'd'
        text: 'De la cantidad de niveles que resultan de dividir por la mitad.'
    correctOptionId: 'd'
    explanation: >-
      n se puede dividir por 2 unas log n veces hasta llegar a 1. En cada nivel
      se mezclan los n elementos.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Merge sort tarda mucho menos si el arreglo ya está ordenado, porque su mejor caso es `O(n)`.'
    correctAnswer: false
    explanation: >-
      La versión de la lección divide y mezcla siempre todo: es O(n log n) en
      todos los casos.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Después de una partición de quicksort, ¿qué se puede asegurar del pivote?'
    options:
      - id: 'a'
        text: 'Que está en el medio del arreglo.'
      - id: 'b'
        text: 'Que es el menor de todos.'
      - id: 'c'
        text: 'Que está en su posición definitiva.'
      - id: 'd'
        text: 'Que hay que moverlo después.'
    correctOptionId: 'c'
    explanation: >-
      A su izquierda están los menores y a su derecha, los demás. En el arreglo
      ordenado ocupará ese mismo lugar.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Se parte `{8, 2, 6, 3, 5}` con el método de la lección, tomando 5 como pivote en la última posición. ¿Cómo queda?'
    options:
      - id: 'a'
        text: '2 3 5 8 6'
      - id: 'b'
        text: '2 3 6 8 5'
      - id: 'c'
        text: '2 3 5 6 8'
      - id: 'd'
        text: '5 2 3 8 6'
    correctOptionId: 'a'
    explanation: >-
      El 2 se intercambia con el 8 (2 8 6 3 5) y el 3 también (2 3 6 8 5). Al
      final, el pivote se intercambia con el 6, que está en limite.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué error tiene esta función?'
    code: |-
      void quicksort(int v[], int desde, int hasta) {
          if (hasta - desde < 2) {
              return;
          }
          int p = partir(v, desde, hasta);
          quicksort(v, desde, p);
          quicksort(v, p, hasta);
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Falta mezclar al final.'
      - id: 'b'
        text: 'La segunda llamada incluye al pivote y puede no terminar.'
      - id: 'c'
        text: 'El caso base tendría que ser hasta == desde.'
      - id: 'd'
        text: 'partir tiene que ir después de las llamadas.'
    correctOptionId: 'b'
    explanation: >-
      Si el pivote queda en desde, el segundo tramo es igual al original y la
      recursión no avanza. Tiene que empezar en p + 1.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'Se usa quicksort con el último elemento como pivote. ¿Con qué datos cae en su peor caso?'
    options:
      - id: 'a'
        text: 'Con datos al azar.'
      - id: 'b'
        text: 'Con dos elementos.'
      - id: 'c'
        text: 'Con cualquier arreglo de tamaño par.'
      - id: 'd'
        text: 'Con un arreglo ya ordenado.'
    correctOptionId: 'd'
    explanation: >-
      El pivote es siempre el mayor: un lado queda vacío y el otro pierde un
      solo elemento, con n niveles y un costo O(n²).
  - kind: 'single-choice'
    id: 'q13'
    prompt: 'Hay que ordenar registros por nota y conservar, entre notas iguales, el orden alfabético que ya tenían. ¿Qué método sirve?'
    options:
      - id: 'a'
        text: 'Quicksort.'
      - id: 'b'
        text: 'Selección.'
      - id: 'c'
        text: 'Merge sort.'
      - id: 'd'
        text: 'Ninguno.'
    correctOptionId: 'c'
    explanation: >-
      Hace falta un método estable. Merge sort lo es si, ante un empate, la
      mezcla toma primero el de la izquierda.
  - kind: 'single-choice'
    id: 'q14'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int contar(const int v[], int desde, int hasta) {
          if (hasta - desde == 0) {
              return 0;
          }
          if (hasta - desde == 1) {
              return v[desde] > 5 ? 1 : 0;
          }
          int medio = desde + (hasta - desde) / 2;
          return contar(v, desde, medio) + contar(v, medio, hasta);
      }

      int main(void) {
          int v[] = {9, 2, 7, 5, 6};
          printf("%d\n", contar(v, 0, 5));
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '2'
      - id: 'b'
        text: '5'
      - id: 'c'
        text: '4'
      - id: 'd'
        text: '3'
    correctOptionId: 'd'
    explanation: >-
      Cuenta los mayores que 5 sumando los de cada mitad: 9, 7 y 6.
  - kind: 'true-false'
    id: 'q15'
    prompt: 'Para ordenar 12 elementos que ya están casi en orden, inserción es una opción razonable.'
    correctAnswer: true
    explanation: >-
      Con pocos datos o casi ordenados, inserción hace muy pocas operaciones.
      Por eso las bibliotecas la usan para los tramos pequeños.
  - kind: 'single-choice'
    id: 'q16'
    prompt: 'Este ciclo parte un arreglo con el último elemento como pivote. ¿Cuánto vale `limite` al terminar?'
    code: |-
      int v[] = {7, 2, 9, 1, 5};
      int limite = 0;
      for (int i = 0; i < 4; i++) {
          if (v[i] < v[4]) {
              int t = v[i];
              v[i] = v[limite];
              v[limite] = t;
              limite++;
          }
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '1'
      - id: 'b'
        text: '4'
      - id: 'c'
        text: '2'
      - id: 'd'
        text: '3'
    correctOptionId: 'c'
    explanation: >-
      Hay dos elementos menores que 5: el 2 y el 1. `limite` cuenta los menores
      y es la posición donde irá el pivote.
---
