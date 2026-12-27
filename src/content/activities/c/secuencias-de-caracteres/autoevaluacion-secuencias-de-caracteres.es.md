---
course: 'c'
lesson: 'secuencias-de-caracteres'
slug: 'autoevaluacion-secuencias-de-caracteres'
title: 'Autoevaluación: Secuencias de Caracteres'
description: 'Quince preguntas sobre recorrer texto con getchar, reconocer el final, contar por condición, banderas, palabras, carácter anterior, dígitos y casos de prueba.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Por qué conviene guardar el resultado de `getchar` en una variable `int`?'
    options:
      - id: 'a'
        text: 'Porque los caracteres ocupan cuatro bytes.'
      - id: 'b'
        text: 'Porque tiene que poder guardar cualquier carácter y además EOF.'
      - id: 'c'
        text: 'Porque getchar solo lee números.'
      - id: 'd'
        text: 'Porque un char no se puede comparar con un literal como ''a''.'
    correctOptionId: 'b'
    explanation: >-
      EOF es un valor negativo que no es ningún carácter. En un char, según la
      plataforma, se confunde con un carácter o no se reconoce nunca.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa si se escribe `a b` y Enter?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int n = 0;
          int c = getchar();
          while (c != '\n' && c != EOF) {
              n++;
              c = getchar();
          }
          printf("%d\n", n);
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '1'
      - id: 'b'
        text: '2'
      - id: 'c'
        text: '3'
      - id: 'd'
        text: '4'
    correctOptionId: 'c'
    explanation: >-
      El espacio también es un carácter. El salto de línea termina el ciclo
      antes de contarse, así que son tres: a, espacio y b.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué pasa con el fragmento si la entrada termina sin un salto de línea?'
    code: |-
      int c = getchar();
      while (c != '\n') {
          c = getchar();
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'El ciclo no termina: getchar devuelve EOF una y otra vez.'
      - id: 'b'
        text: 'El ciclo termina solo, porque ya no hay caracteres.'
      - id: 'c'
        text: 'El compilador muestra un error.'
      - id: 'd'
        text: 'c toma el valor ''\n'' automáticamente.'
    correctOptionId: 'a'
    explanation: >-
      EOF es distinto del salto de línea, así que la condición siempre es
      verdadera. Hay que agregar c != EOF.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'En el esquema de recorrido se lee una vez antes del ciclo y otra al final de cada vuelta.'
    correctAnswer: true
    explanation: >-
      Así la condición siempre se evalúa sobre un carácter recién leído, antes
      de tratarlo, y el final nunca se procesa como un dato.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué condición detecta que `c` es un dígito?'
    options:
      - id: 'a'
        text: 'c >= 0 && c <= 9'
      - id: 'b'
        text: 'c == ''0'' && c == ''9'''
      - id: 'c'
        text: 'c >= ''0'' || c <= ''9'''
      - id: 'd'
        text: 'c >= ''0'' && c <= ''9'''
    correctOptionId: 'd'
    explanation: >-
      Los caracteres de 0 a 9 son consecutivos. Sin las comillas se compararía
      con los números 0 y 9, y con || la condición sería siempre verdadera.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Un programa cuenta los espacios de una línea y suma 1 para obtener las palabras. ¿Con qué texto da un resultado correcto?'
    options:
      - id: 'a'
        text: 'Una línea vacía'
      - id: 'b'
        text: '"hola   mundo" (tres espacios)'
      - id: 'c'
        text: '"hola mundo" (un espacio)'
      - id: 'd'
        text: '" hola" (un espacio al principio)'
    correctOptionId: 'c'
    explanation: >-
      Solo acierta cuando hay exactamente un espacio entre palabras y ninguno en
      los extremos. Con los otros textos informa palabras que no existen.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Al contar palabras, ¿qué recuerda la bandera `en_palabra`?'
    options:
      - id: 'a'
        text: 'Cuántas letras tiene la palabra actual.'
      - id: 'b'
        text: 'Si el carácter anterior era parte de una palabra.'
      - id: 'c'
        text: 'Cuál fue la última letra leída.'
      - id: 'd'
        text: 'Si la línea ya terminó.'
    correctOptionId: 'b'
    explanation: >-
      Es lo único del pasado que hace falta. Si estabas fuera y llega una letra,
      comienza una palabra nueva.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este fragmento con la entrada `uno  dos` (dos espacios) y Enter?'
    code: |-
      int palabras = 0;
      bool en_palabra = false;
      int c = getchar();
      while (c != '\n' && c != EOF) {
          if (c == ' ') {
              en_palabra = false;
          } else if (!en_palabra) {
              palabras++;
              en_palabra = true;
          }
          c = getchar();
      }
      printf("%d\n", palabras);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '1'
      - id: 'b'
        text: '3'
      - id: 'c'
        text: '6'
      - id: 'd'
        text: '2'
    correctOptionId: 'd'
    explanation: >-
      Se cuentan los comienzos: la u y la d. El segundo espacio vuelve a poner
      la bandera en false, que ya lo estaba, y no cambia nada.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Si se borra `en_palabra = true;` del programa que cuenta palabras, ¿qué cuenta?'
    options:
      - id: 'a'
        text: 'Todos los caracteres que no son espacios.'
      - id: 'b'
        text: 'Las palabras, igual que antes.'
      - id: 'c'
        text: 'Los espacios.'
      - id: 'd'
        text: 'Siempre 0.'
    correctOptionId: 'a'
    explanation: >-
      La bandera queda siempre en false, así que cada carácter que no es un
      espacio se toma como el comienzo de una palabra.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Este ciclo mide una palabra. ¿Qué error tiene?'
    code: |-
      int largo = 0;
      while (c != ' ') {
          largo++;
          c = getchar();
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'largo tiene que empezar en 1.'
      - id: 'b'
        text: 'Se pierde la primera letra.'
      - id: 'c'
        text: 'No comprueba el final: la última palabra puede no tener un espacio detrás.'
      - id: 'd'
        text: 'Ninguno.'
    correctOptionId: 'c'
    explanation: >-
      La última palabra termina con el salto de línea o con EOF. Sin esas
      condiciones el ciclo sigue de largo.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Un programa cuenta las palabras que terminan en s mirando el carácter anterior cuando llega un espacio. ¿Qué más necesita?'
    options:
      - id: 'a'
        text: 'Contar también los espacios dobles.'
      - id: 'b'
        text: 'Comprobar la última palabra después del ciclo.'
      - id: 'c'
        text: 'Leer la línea dos veces.'
      - id: 'd'
        text: 'Guardar todas las palabras.'
    correctOptionId: 'b'
    explanation: >-
      Detrás de la última palabra no hay un espacio que la cierre. Olvidar el
      último grupo es el error clásico en este tipo de problemas.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Cuánto vale `''8'' - ''0''`?'
    options:
      - id: 'a'
        text: '8'
      - id: 'b'
        text: '''8'''
      - id: 'c'
        text: '56'
      - id: 'd'
        text: 'Depende de la computadora.'
    correctOptionId: 'a'
    explanation: >-
      Los dígitos son consecutivos, así que la resta da la distancia hasta el 0,
      que es el valor del dígito: 8, en cualquier plataforma.
  - kind: 'single-choice'
    id: 'q13'
    prompt: '¿Cuánto vale `n` después de procesar los caracteres 3, 0 y 5 con esta línea, si empieza en 0?'
    code: |-
      n = n * 10 + (c - '0');
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '8'
      - id: 'b'
        text: '503'
      - id: 'c'
        text: '305'
      - id: 'd'
        text: '35'
    correctOptionId: 'c'
    explanation: >-
      n pasa por 3, 30 y 305. Cada dígito nuevo multiplica por 10 lo anterior y
      se suma.
  - kind: 'true-false'
    id: 'q14'
    prompt: 'Los programas de la lección que recorren una línea usan más memoria cuanto más largo es el texto.'
    correctAnswer: false
    explanation: >-
      Guardan unas pocas variables sin importar el largo. Lo que crece con el
      texto es el tiempo: un paso por carácter.
  - kind: 'single-choice'
    id: 'q15'
    prompt: '¿Qué problema NO se puede resolver leyendo cada carácter una sola vez y sin guardar el texto?'
    options:
      - id: 'a'
        text: 'Contar las vocales.'
      - id: 'b'
        text: 'Encontrar el largo de la palabra más larga.'
      - id: 'c'
        text: 'Sumar los números que aparecen.'
      - id: 'd'
        text: 'Mostrar el texto al revés.'
    correctOptionId: 'd'
    explanation: >-
      Para mostrarlo al revés, lo primero que se escribe es el último carácter
      leído, y para entonces los demás ya pasaron. Hay que guardar el texto.
---
