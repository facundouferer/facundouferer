---
course: 'c'
lesson: 'apareo-y-mezcla'
slug: 'autoevaluacion-apareo-y-mezcla'
title: 'Autoevaluación: Apareo y Mezcla'
description: 'Dieciséis preguntas sobre mezclar arreglos ordenados, aparear por clave, restos, clave alta, claves repetidas, errores y costo.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué condición exige el apareo de dos secuencias?'
    options:
      - id: 'a'
        text: 'Que tengan la misma cantidad de elementos.'
      - id: 'b'
        text: 'Que estén ordenadas por la misma clave y en el mismo sentido.'
      - id: 'c'
        text: 'Que no tengan ningún elemento en común.'
      - id: 'd'
        text: 'Que una esté contenida en la otra.'
    correctOptionId: 'b'
    explanation: >-
      El algoritmo decide mirando solo los elementos señalados. Eso es válido
      porque los que siguen no pueden ser menores.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Al mezclar `{4, 9}` y `{1, 6, 7}`, ¿en qué orden se copian los tres primeros elementos?'
    options:
      - id: 'a'
        text: '4, 9, 1'
      - id: 'b'
        text: '1, 4, 6'
      - id: 'c'
        text: '4, 1, 6'
      - id: 'd'
        text: '1, 6, 7'
    correctOptionId: 'b'
    explanation: >-
      Se compara 4 con 1 y sale el 1; después 4 con 6 y sale el 4; después 9 con
      6 y sale el 6.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Después de copiar un elemento de `a` en la mezcla, ¿qué índices avanzan?'
    options:
      - id: 'a'
        text: 'El de a y el del resultado.'
      - id: 'b'
        text: 'El de a y el de b.'
      - id: 'c'
        text: 'Los tres.'
      - id: 'd'
        text: 'Solo el del resultado.'
    correctOptionId: 'a'
    explanation: >-
      El elemento señalado en b todavía no se copió, así que su índice se queda
      donde está.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int a[] = {1, 5, 8};
          int b[] = {2, 5, 9};
          int n = sizeof a / sizeof a[0];
          int m = sizeof b / sizeof b[0];
          int i = 0;
          int j = 0;
          while (i < n && j < m) {
              if (a[i] <= b[j]) {
                  printf("%d ", a[i]);
                  i++;
              } else {
                  printf("%d ", b[j]);
                  j++;
              }
          }
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '1 2 5 5 8 9'
      - id: 'b'
        text: '1 2 5 8 9'
      - id: 'c'
        text: '1 2 5 5 8'
      - id: 'd'
        text: '1 5 8 2 5 9'
    correctOptionId: 'c'
    explanation: >-
      El ciclo termina cuando a se agota. El 9 no se muestra, porque falta
      copiar lo que queda de b.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'En la mezcla de la lección, después del ciclo principal se ejecutan las vueltas de los dos ciclos finales.'
    correctAnswer: false
    explanation: >-
      El ciclo principal termina porque una de las dos secuencias se agotó. Solo
      el ciclo de la otra tiene algo para copiar.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Para qué sirve usar `<=` en lugar de `<` al comparar `a[i]` con `b[j]`?'
    options:
      - id: 'a'
        text: 'Para que el programa termine.'
      - id: 'b'
        text: 'Para eliminar los repetidos.'
      - id: 'c'
        text: 'Para no leer fuera del arreglo.'
      - id: 'd'
        text: 'Para que, ante un empate, salga primero el de a y la mezcla sea estable.'
    correctOptionId: 'd'
    explanation: >-
      Con < el resultado también queda ordenado, pero los empates saldrían
      primero de b.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Aparear inscriptos `{3, 6}` con pagos `{4, 6}`: ¿por qué se puede afirmar que el inscripto 3 no pagó al compararlo con el 4?'
    options:
      - id: 'a'
        text: 'Porque 3 es impar.'
      - id: 'b'
        text: 'Porque hay menos pagos que inscriptos.'
      - id: 'c'
        text: 'Porque los pagos siguientes son mayores que 4, y 3 ya no puede aparecer.'
      - id: 'd'
        text: 'Porque 3 está en la primera posición.'
    correctOptionId: 'c'
    explanation: >-
      El orden de la lista permite descartar sin mirar el resto. Es la razón por
      la que el apareo exige secuencias ordenadas.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Durante un apareo sin repetidos, las claves señaladas son iguales. ¿Qué se hace?'
    options:
      - id: 'a'
        text: 'Se informa la coincidencia y se avanza en las dos.'
      - id: 'b'
        text: 'Se avanza solo en la primera.'
      - id: 'c'
        text: 'Se avanza solo en la segunda.'
      - id: 'd'
        text: 'Se termina el recorrido.'
    correctOptionId: 'a'
    explanation: >-
      Los dos elementos ya fueron procesados. Si se avanzara en una sola, el
      otro se informaría después como si no tuviera pareja.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int a[] = {1, 3, 4, 7};
          int b[] = {3, 7, 8};
          int n = sizeof a / sizeof a[0];
          int m = sizeof b / sizeof b[0];
          int i = 0;
          int j = 0;
          int c = 0;
          while (i < n && j < m) {
              if (a[i] < b[j]) {
                  i++;
              } else if (a[i] > b[j]) {
                  j++;
              } else {
                  c++;
                  i++;
                  j++;
              }
          }
          printf("%d\n", c);
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '0'
      - id: 'b'
        text: '4'
      - id: 'c'
        text: '3'
      - id: 'd'
        text: '2'
    correctOptionId: 'd'
    explanation: >-
      Cuenta los elementos comunes: 3 y 7. No hacen falta ciclos finales, porque
      lo que queda en una sola secuencia no puede estar en ambas.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué error tiene este fragmento, si `a` y `b` son arreglos de `n` y `m` enteros?'
    code: |-
      while (i < n || j < m) {
          if (a[i] <= b[j]) {
              c[k] = a[i];
              i++;
          } else {
              c[k] = b[j];
              j++;
          }
          k++;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'El resultado queda ordenado al revés.'
      - id: 'b'
        text: 'Cuando una secuencia termina, se lee fuera de su arreglo.'
      - id: 'c'
        text: 'Nunca copia los elementos de b.'
      - id: 'd'
        text: 'k tendría que empezar en 1.'
    correctOptionId: 'b'
    explanation: >-
      Con || el ciclo sigue mientras quede algo en cualquiera de las dos, pero
      compara siempre las dos. Hace falta && con ciclos finales, o una clave
      alta.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Al usar una clave alta como `INT_MAX` para la secuencia terminada, ¿qué se consigue?'
    options:
      - id: 'a'
        text: 'Aparear secuencias desordenadas.'
      - id: 'b'
        text: 'Reducir el costo a O(1).'
      - id: 'c'
        text: 'Procesar lo que queda de la otra en el mismo ciclo.'
      - id: 'd'
        text: 'Evitar el arreglo del resultado.'
    correctOptionId: 'c'
    explanation: >-
      La secuencia terminada pierde todas las comparaciones, y la otra avanza
      hasta el final con el tratamiento de siempre.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'Una cuenta puede tener varios movimientos. ¿Qué pasa si al coincidir se avanza en las dos secuencias?'
    options:
      - id: 'a'
        text: 'La cuenta suma dos veces el mismo movimiento.'
      - id: 'b'
        text: 'Los movimientos siguientes de esa cuenta parecen no tener cuenta.'
      - id: 'c'
        text: 'El programa no termina.'
      - id: 'd'
        text: 'Nada: el resultado es el mismo.'
    correctOptionId: 'b'
    explanation: >-
      La cuenta quedó atrás y el segundo movimiento se compara con la cuenta
      siguiente, que es mayor. Primero hay que agotar todos los movimientos de
      la cuenta.
  - kind: 'single-choice'
    id: 'q13'
    prompt: 'En el problema de cuentas y movimientos, ¿qué esquema se usa para los movimientos de una misma cuenta?'
    options:
      - id: 'a'
        text: 'Una búsqueda binaria.'
      - id: 'b'
        text: 'Un ordenamiento por selección.'
      - id: 'c'
        text: 'Un corte de control.'
      - id: 'd'
        text: 'Una matriz.'
    correctOptionId: 'c'
    explanation: >-
      Los movimientos de una cuenta forman un grupo con la misma clave, y se
      procesan hasta que la clave cambia.
  - kind: 'true-false'
    id: 'q14'
    prompt: 'Mezclar un arreglo de 300 elementos con uno de 200 necesita un arreglo de resultado de 500 lugares.'
    correctAnswer: true
    explanation: >-
      La mezcla copia todos los elementos de los dos, incluidos los repetidos: n
      + m en total.
  - kind: 'single-choice'
    id: 'q15'
    prompt: '¿Cuál es el costo de aparear dos secuencias ordenadas de `n` y `m` elementos?'
    options:
      - id: 'a'
        text: 'O(n * m)'
      - id: 'b'
        text: 'O(log n)'
      - id: 'c'
        text: 'O(n²)'
      - id: 'd'
        text: 'O(n + m)'
    correctOptionId: 'd'
    explanation: >-
      En cada vuelta avanza al menos un índice y ninguno retrocede. Buscar cada
      elemento con búsqueda lineal costaría O(n * m).
  - kind: 'single-choice'
    id: 'q16'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int a[] = {1, 4, 6, 9};
          int b[] = {4, 5, 9};
          int i = 0;
          int j = 0;

          while (i < 4 && j < 3) {
              if (a[i] < b[j]) {
                  printf("%d ", a[i]);
                  i++;
              } else if (a[i] > b[j]) {
                  j++;
              } else {
                  i++;
                  j++;
              }
          }
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '1 6'
      - id: 'b'
        text: '4 9'
      - id: 'c'
        text: '1 5 6'
      - id: 'd'
        text: '1 4 6 9'
    correctOptionId: 'a'
    explanation: >-
      Solo se muestran las claves que están en `a` y no en `b`. El 5 se saltea
      sin mostrarlo y las iguales avanzan en los dos arreglos.
---
