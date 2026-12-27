---
course: 'c'
lesson: 'expresiones-y-notacion-postfija'
slug: 'autoevaluacion-expresiones-y-notacion-postfija'
title: 'Autoevaluación: Expresiones y notación postfija'
description: 'Quince preguntas sobre notaciones, evaluación con pila, conversión desde infija, errores y árboles de expresión.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál es la forma postfija de `2 + 3 * 4`?'
    options:
      - id: 'a'
        text: '`2 3 + 4 *`'
      - id: 'b'
        text: '`+ 2 * 3 4`'
      - id: 'c'
        text: '`2 3 4 * +`'
      - id: 'd'
        text: '`2 3 4 + *`'
    correctOptionId: 'c'
    explanation: >-
      La multiplicación se calcula primero, así que su operador aparece antes
      que el `+`.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Cuál es la forma postfija de `(2 + 3) * 4`?'
    options:
      - id: 'a'
        text: '`2 3 + 4 *`'
      - id: 'b'
        text: '`2 3 4 + *`'
      - id: 'c'
        text: '`2 3 4 * +`'
      - id: 'd'
        text: '`( 2 3 + ) 4 *`'
    correctOptionId: 'a'
    explanation: >-
      El paréntesis obliga a sumar primero, y no se escribe en la salida.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'La notación postfija necesita paréntesis cuando hay operadores de distinta precedencia.'
    correctAnswer: false
    explanation: >-
      El orden en que aparecen los operadores es el orden en que se calculan. No
      hacen falta paréntesis ni precedencia.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Al evaluar una expresión postfija llega un número. ¿Qué se hace?'
    options:
      - id: 'a'
        text: 'Se escribe en la salida'
      - id: 'b'
        text: 'Se desapilan dos números'
      - id: 'c'
        text: 'Se compara su precedencia'
      - id: 'd'
        text: 'Se apila'
    correctOptionId: 'd'
    explanation: >-
      Los números esperan en la pila hasta que llega el operador que los usa.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Cuál es el resultado de esta expresión postfija?'
    code: |-
      8 2 - 3 *
    codeLanguage: 'text'
    options:
      - id: 'a'
        text: '-18'
      - id: 'b'
        text: '18'
      - id: 'c'
        text: '2'
      - id: 'd'
        text: '22'
    correctOptionId: 'b'
    explanation: >-
      `8 2 -` es 8 - 2, que da 6, y 6 * 3 es 18.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'En la evaluación se ejecutan estas dos líneas. ¿Qué operación corresponde a un `-`?'
    code: |-
      int b = pila[--tope];
      int a = pila[--tope];
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '`b - a`'
      - id: 'b'
        text: '`a + b`'
      - id: 'c'
        text: '`a - b`'
      - id: 'd'
        text: 'Cualquiera de las dos restas'
    correctOptionId: 'c'
    explanation: >-
      El primero que sale de la pila es el operando derecho.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Durante la evaluación de `2 3 4 * +`, ¿qué hay en la pila después de procesar el `*`? El tope está a la derecha.'
    options:
      - id: 'a'
        text: '2 12'
      - id: 'b'
        text: '14'
      - id: 'c'
        text: '2 3 4'
      - id: 'd'
        text: '24'
    correctOptionId: 'a'
    explanation: >-
      El `*` desapila el 4 y el 3, y apila 12. El 2 sigue esperando.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Al convertir de infija a postfija, ¿qué guarda la pila?'
    options:
      - id: 'a'
        text: 'Los números'
      - id: 'b'
        text: 'Los resultados parciales'
      - id: 'c'
        text: 'La salida completa'
      - id: 'd'
        text: 'Los operadores y paréntesis que esperan'
    correctOptionId: 'd'
    explanation: >-
      Los números pasan directo a la salida. Los operadores esperan a que se
      complete su operando derecho.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Al convertir llega un `*` y en el tope hay un `+`. ¿Qué se hace?'
    options:
      - id: 'a'
        text: 'Pasar el `+` a la salida y apilar el `*`'
      - id: 'b'
        text: 'Apilar el `*` sobre el `+`'
      - id: 'c'
        text: 'Pasar el `*` a la salida'
      - id: 'd'
        text: 'Descartar el `+`'
    correctOptionId: 'b'
    explanation: >-
      El `+` tiene menor precedencia: tiene que esperar a que se calcule el
      producto.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Este programa compara con `>=` las precedencias, que son iguales para `-` y `-`. ¿Qué pasaría con `8 - 3 - 2` si se usara `>`?'
    code: |-
      while (tope > 0 && pila[tope - 1] != '('
             && precedencia(pila[tope - 1]) >= precedencia(*p)) {
          salida[k++] = pila[--tope];
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Daría 3, igual que antes'
      - id: 'b'
        text: 'No terminaría'
      - id: 'c'
        text: 'Daría 7, porque se calcularía 8 - (3 - 2)'
      - id: 'd'
        text: 'Se perdería un operador'
    correctOptionId: 'c'
    explanation: >-
      El primer `-` se quedaría en la pila debajo del segundo, y la resta de la
      derecha se haría primero.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          const char *e = "93-2*";
          int pila[8];
          int tope = 0;

          for (const char *p = e; *p != '\0'; p++) {
              if (*p >= '0' && *p <= '9') {
                  pila[tope++] = *p - '0';
              } else {
                  int b = pila[--tope];
                  int a = pila[--tope];
                  pila[tope++] = *p == '-' ? a - b : a * b;
              }
          }
          printf("%d\n", pila[0]);
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '12'
      - id: 'b'
        text: '-12'
      - id: 'c'
        text: '3'
      - id: 'd'
        text: '16'
    correctOptionId: 'a'
    explanation: >-
      Se calcula 9 - 3 = 6 y después 6 * 2 = 12.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'Al terminar de evaluar quedan dos números en la pila. ¿Qué significa?'
    options:
      - id: 'a'
        text: 'El resultado es la suma de los dos'
      - id: 'b'
        text: 'Hubo una división por cero'
      - id: 'c'
        text: 'Faltó un número'
      - id: 'd'
        text: 'La expresión está mal formada: sobran operandos'
    correctOptionId: 'd'
    explanation: >-
      Una expresión correcta deja exactamente un valor en la pila.
  - kind: 'true-false'
    id: 'q13'
    prompt: 'En el árbol de una expresión, los operadores son nodos internos y los números son hojas.'
    correctAnswer: true
    explanation: >-
      Cada operador tiene como hijos a sus dos operandos, que pueden ser números
      u otras operaciones.
  - kind: 'single-choice'
    id: 'q14'
    prompt: '¿Qué recorrido del árbol de una expresión produce la notación postfija?'
    options:
      - id: 'a'
        text: 'Preorden'
      - id: 'b'
        text: 'Postorden'
      - id: 'c'
        text: 'Inorden'
      - id: 'd'
        text: 'Por niveles'
    correctOptionId: 'b'
    explanation: >-
      Se visitan los dos hijos y después el operador.
  - kind: 'single-choice'
    id: 'q15'
    prompt: '¿Cuál es la expresión de este árbol?'
    code: |2-
            *
           / \
          +   4
         / \
        2   3
    codeLanguage: 'text'
    options:
      - id: 'a'
        text: '`2 + 3 * 4`'
      - id: 'b'
        text: '`2 * 3 + 4`'
      - id: 'c'
        text: '`(2 + 3) * 4`'
      - id: 'd'
        text: '`2 + (3 * 4)`'
    correctOptionId: 'c'
    explanation: >-
      La suma está más abajo, así que se calcula primero.
---
