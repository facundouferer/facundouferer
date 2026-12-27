---
course: 'c'
lesson: 'corte-de-control'
slug: 'autoevaluacion-corte-de-control'
title: 'Autoevaluación: Corte de Control'
description: 'Quince preguntas sobre datos agrupados, clave, subtotales, último grupo, dos niveles de corte, preguntas sobre los grupos y costo.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué condición tienen que cumplir los datos para aplicar un corte de control?'
    options:
      - id: 'a'
        text: 'Estar agrupados por la clave.'
      - id: 'b'
        text: 'No tener claves repetidas.'
      - id: 'c'
        text: 'Ser una cantidad par.'
      - id: 'd'
        text: 'Estar guardados en una matriz.'
    correctOptionId: 'a'
    explanation: >-
      Todos los elementos con la misma clave tienen que estar juntos. Lo
      habitual es que vengan ordenados por ella.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Un informe pide el total de ventas de cada mes, y las ventas vienen ordenadas por fecha. ¿Cuál es la clave del corte?'
    options:
      - id: 'a'
        text: 'El importe.'
      - id: 'b'
        text: 'El mes.'
      - id: 'c'
        text: 'El total general.'
      - id: 'd'
        text: 'La cantidad de ventas.'
    correctOptionId: 'b'
    explanation: >-
      La clave es el dato que forma los grupos: el corte ocurre cuando cambia el
      mes.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Se aplica un corte de control por sucursal a ventas cuyas sucursales son 1, 2, 1, 1, 3. ¿Cuántos subtotales muestra?'
    options:
      - id: 'a'
        text: '3'
      - id: 'b'
        text: '5'
      - id: 'c'
        text: '4'
      - id: 'd'
        text: '1'
    correctOptionId: 'c'
    explanation: >-
      Los datos no están agrupados. Hay cuatro tramos seguidos (1, 2, 1 1 y 3),
      y la sucursal 1 aparece dos veces en el informe.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int k[] = {4, 4, 7, 9, 9, 9};
          int n = sizeof k / sizeof k[0];
          int i = 0;
          while (i < n) {
              int actual = k[i];
              int c = 0;
              while (i < n && k[i] == actual) {
                  c++;
                  i++;
              }
              printf("%d ", c);
          }
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '4 7 9'
      - id: 'b'
        text: '2 1 3'
      - id: 'c'
        text: '6'
      - id: 'd'
        text: '2 3 6'
    correctOptionId: 'b'
    explanation: >-
      Muestra cuántos elementos tiene cada grupo: dos veces el 4, una el 7 y
      tres el 9.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Dónde hay que inicializar el subtotal de cada grupo?'
    options:
      - id: 'a'
        text: 'Antes del ciclo externo.'
      - id: 'b'
        text: 'Dentro del ciclo interno.'
      - id: 'c'
        text: 'Después de mostrarlo por última vez.'
      - id: 'd'
        text: 'Dentro del ciclo externo y antes del interno.'
    correctOptionId: 'd'
    explanation: >-
      El subtotal pertenece al grupo, así que vuelve a 0 cada vez que se abre
      uno. Dentro del ciclo interno se perdería lo acumulado en cada vuelta.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int k[] = {1, 1, 2, 2, 3};
          int n = sizeof k / sizeof k[0];
          int i = 0;
          int c = 0;
          while (i < n) {
              int actual = k[i];
              while (i < n && k[i] == actual) {
                  c++;
                  i++;
              }
              printf("%d ", c);
          }
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '2 4 5'
      - id: 'b'
        text: '2 2 1'
      - id: 'c'
        text: '1 2 3'
      - id: 'd'
        text: '5 5 5'
    correctOptionId: 'a'
    explanation: >-
      El contador se inicializa una sola vez, fuera del ciclo externo, y
      arrastra lo de los grupos anteriores. Para contar cada grupo tendría que
      volver a 0.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué problema tiene este ciclo interno?'
    code: |-
      while (ventas[i].sucursal == actual) {
          subtotal = subtotal + ventas[i].importe;
          i++;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Suma dos veces la primera venta.'
      - id: 'b'
        text: 'No avanza el índice.'
      - id: 'c'
        text: 'En el último grupo puede leer fuera del arreglo.'
      - id: 'd'
        text: 'Ninguno.'
    correctOptionId: 'c'
    explanation: >-
      El último grupo no termina por un cambio de clave, sino porque se acaban
      los datos. Falta comprobar i < n.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'En `ventas[i].sucursal == actual && i < n`, el orden de las condiciones no importa.'
    correctAnswer: false
    explanation: >-
      Las condiciones se evalúan de izquierda a derecha. Con ese orden, cuando i
      vale n ya se leyó fuera del arreglo antes de comprobar el límite.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Un programador agrega `i++;` al final del ciclo externo de un corte de control correcto. ¿Qué pasa?'
    options:
      - id: 'a'
        text: 'El programa no termina.'
      - id: 'b'
        text: 'Nada, porque el interno ya avanzó.'
      - id: 'c'
        text: 'El total general se duplica.'
      - id: 'd'
        text: 'Se saltea el primer elemento de cada grupo, salvo el del primero.'
    correctOptionId: 'd'
    explanation: >-
      Cuando termina el ciclo interno, i ya señala el primer elemento del grupo
      siguiente. Avanzar otra vez lo pierde.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Se corta por sucursal y, dentro de ella, por vendedor. ¿Qué condición corresponde al ciclo más interno?'
    options:
      - id: 'a'
        text: 'i < n && vendedor igual'
      - id: 'b'
        text: 'i < n && sucursal igual'
      - id: 'c'
        text: 'i < n && sucursal igual && vendedor igual'
      - id: 'd'
        text: 'sucursal igual || vendedor igual'
    correctOptionId: 'c'
    explanation: >-
      Cada ciclo repite las condiciones de los externos y agrega la suya. Sin la
      sucursal, dos sucursales vecinas con el mismo número de vendedor se
      mezclarían.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Para un corte por sucursal y vendedor, ¿cómo tienen que estar ordenados los datos?'
    options:
      - id: 'a'
        text: 'Por vendedor y, dentro de cada vendedor, por sucursal.'
      - id: 'b'
        text: 'Por sucursal y, dentro de cada sucursal, por vendedor.'
      - id: 'c'
        text: 'Por importe.'
      - id: 'd'
        text: 'Solo por vendedor.'
    correctOptionId: 'b'
    explanation: >-
      Primero la clave mayor y después la menor, en el mismo orden en que se
      anidan los ciclos.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'El enunciado pide la sucursal con mayor importe total. ¿Cuándo se compara con el máximo?'
    options:
      - id: 'a'
        text: 'En cada venta, dentro del ciclo interno.'
      - id: 'b'
        text: 'Antes de abrir el grupo.'
      - id: 'c'
        text: 'Solo después de mostrar el total general.'
      - id: 'd'
        text: 'Al cerrar cada grupo, con el subtotal completo.'
    correctOptionId: 'd'
    explanation: >-
      La pregunta habla de grupos. Dentro del ciclo interno el subtotal está a
      medio sumar.
  - kind: 'single-choice'
    id: 'q13'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int k[] = {5, 5, 2, 2, 2, 5};
          int n = sizeof k / sizeof k[0];
          int i = 0;
          int grupos = 0;
          while (i < n) {
              int actual = k[i];
              grupos++;
              while (i < n && k[i] == actual) {
                  i++;
              }
          }
          printf("%d\n", grupos);
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '3'
      - id: 'b'
        text: '2'
      - id: 'c'
        text: '6'
      - id: 'd'
        text: '5'
    correctOptionId: 'a'
    explanation: >-
      Cuenta tramos de valores iguales seguidos: 5 5, 2 2 2 y 5. Como los datos
      no están agrupados, el 5 se cuenta dos veces.
  - kind: 'true-false'
    id: 'q14'
    prompt: 'Como el corte de control usa ciclos anidados, su costo es O(n²).'
    correctAnswer: false
    explanation: >-
      Los ciclos comparten el índice, que solo avanza. Cada elemento se procesa
      una vez, así que el costo es O(n).
  - kind: 'single-choice'
    id: 'q15'
    prompt: 'Con dos niveles de corte, ¿de dónde sale el total de cada sucursal en el esquema de la lección?'
    options:
      - id: 'a'
        text: 'De sumar otra vez todas las ventas.'
      - id: 'b'
        text: 'Del total general dividido por la cantidad de sucursales.'
      - id: 'c'
        text: 'De sumar los totales de sus vendedores a medida que se cierran.'
      - id: 'd'
        text: 'Del último vendedor de la sucursal.'
    correctOptionId: 'c'
    explanation: >-
      Al cerrar cada vendedor, su total se suma al de la sucursal. Al cerrar la
      sucursal, su total se suma al general.
---
