---
course: 'c'
lesson: 'estrategias-de-resolucion-de-problemas'
slug: 'autoevaluacion-estrategias-de-resolucion-de-problemas'
title: 'Autoevaluación: Estrategias de Resolución de Problemas'
description: 'Quince preguntas sobre el análisis de enunciados, las estrategias, el pseudocódigo, los diagramas de flujo, la prueba de escritorio, la traducción a C y el costo.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 20
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Un enunciado dice: "Dados los minutos que estuvo un auto, informar cuánto debe pagar. La hora cuesta $900 y las fracciones se cobran completas". ¿Cuál es el dato?'
    options:
      - id: 'a'
        text: 'El importe a pagar.'
      - id: 'b'
        text: 'Los minutos que estuvo el auto.'
      - id: 'c'
        text: 'La regla de cobrar completas las fracciones.'
      - id: 'd'
        text: 'La cantidad de horas que se cobran.'
    correctOptionId: 'b'
    explanation: >-
      Los minutos se conocen al empezar. El importe es el resultado y la regla
      de las fracciones es una restricción. Las horas que se cobran son un valor
      intermedio que calcula el algoritmo.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '"El descuento se aplica a compras de $10 000 o más". ¿Qué condición lo expresa?'
    options:
      - id: 'a'
        text: 'total > 10000'
      - id: 'b'
        text: 'total >= 10000'
      - id: 'c'
        text: 'total = 10001'
      - id: 'd'
        text: 'total <= 10000'
    correctOptionId: 'b'
    explanation: >-
      "O más" incluye el valor del límite: una compra de exactamente 10000 tiene
      descuento. Con > ese caso quedaría afuera.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'No logras escribir un algoritmo para un enunciado que entiendes. ¿Qué conviene hacer primero?'
    options:
      - id: 'a'
        text: 'Escribir el programa en C y corregirlo hasta que funcione.'
      - id: 'b'
        text: 'Agregar variables por si hacen falta.'
      - id: 'c'
        text: 'Buscar un algoritmo más rápido.'
      - id: 'd'
        text: 'Resolver a mano un caso concreto y anotar cada paso que haces.'
    correctOptionId: 'd'
    explanation: >-
      Resolver un caso con números muestra los pasos. Si no puedes hacerlo a
      mano, todavía falta entender el problema.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿En qué consiste la estrategia "divide y vencerás"?'
    options:
      - id: 'a'
        text: 'En separar el problema en subproblemas más simples y resolver cada uno.'
      - id: 'b'
        text: 'En repartir los datos en dos partes iguales y descartar una.'
      - id: 'c'
        text: 'En escribir el programa entre dos personas.'
      - id: 'd'
        text: 'En probar primero con números pequeños.'
    correctOptionId: 'a'
    explanation: >-
      Cada subproblema se vuelve a dividir hasta que resolverlo es evidente. Es
      la base del refinamiento sucesivo.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'En pseudocódigo, ¿qué significa esta línea si `suma` vale 8 y `precio` vale 5?'
    code: |-
      suma ← suma + precio
    codeLanguage: 'text'
    options:
      - id: 'a'
        text: 'Afirma que suma es igual a suma + precio, lo cual es imposible.'
      - id: 'b'
        text: 'Compara suma con 13.'
      - id: 'c'
        text: 'Calcula 8 + 5 y guarda 13 en suma.'
      - id: 'd'
        text: 'Guarda 13 en precio.'
    correctOptionId: 'c'
    explanation: >-
      La flecha se lee "toma el valor de". Primero se calcula la parte derecha
      con los valores actuales y después se guarda el resultado en la variable
      de la izquierda.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'El pseudocódigo tiene una única notación oficial, y usar otra es un error.'
    correctAnswer: false
    explanation: >-
      Cada libro y cada cátedra usa la suya. Lo importante es que la notación
      sea clara y que uses siempre la misma.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este algoritmo si `total` vale 8000?'
    code: |-
      leer total
      si total >= 10000
          descuento ← total / 10
      si no
          descuento ← 0
      a_pagar ← total - descuento
      mostrar a_pagar
    codeLanguage: 'text'
    options:
      - id: 'a'
        text: '8000'
      - id: 'b'
        text: '7200'
      - id: 'c'
        text: '0'
      - id: 'd'
        text: 'No muestra nada, porque la condición es falsa.'
    correctOptionId: 'a'
    explanation: >-
      La condición es falsa y el descuento queda en 0. Las dos últimas líneas no
      tienen sangría: se ejecutan siempre, y 8000 - 0 es 8000.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'En un diagrama de flujo, ¿qué forma representa una decisión?'
    options:
      - id: 'a'
        text: 'El óvalo.'
      - id: 'b'
        text: 'El rectángulo.'
      - id: 'c'
        text: 'El rombo.'
      - id: 'd'
        text: 'El paralelogramo.'
    correctOptionId: 'c'
    explanation: >-
      Del rombo salen dos flechas, una por "sí" y otra por "no". El óvalo marca
      inicio o fin, el rectángulo una acción y el paralelogramo la entrada o la
      salida.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'En un diagrama de flujo, ¿cómo se reconoce una repetición?'
    options:
      - id: 'a'
        text: 'Porque el mismo rectángulo está dibujado varias veces.'
      - id: 'b'
        text: 'Porque hay una flecha que vuelve a la decisión.'
      - id: 'c'
        text: 'Porque tiene dos óvalos de fin.'
      - id: 'd'
        text: 'Porque tiene más de un paralelogramo.'
    correctOptionId: 'b'
    explanation: >-
      La flecha vuelve a la decisión y la condición se evalúa otra vez. Cuando
      no se cumple, el camino sale del ciclo.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué pasa al hacer la prueba de escritorio de este algoritmo con las entradas 5, 3 y 0?'
    code: |-
      suma ← 0
      leer precio
      mientras precio ≠ 0
          suma ← suma + precio
      mostrar suma
    codeLanguage: 'text'
    options:
      - id: 'a'
        text: 'Muestra 8.'
      - id: 'b'
        text: 'Muestra 5.'
      - id: 'c'
        text: 'Muestra 0.'
      - id: 'd'
        text: 'No termina: precio vale siempre 5.'
    correctOptionId: 'd'
    explanation: >-
      Falta leer el dato siguiente dentro de la repetición. Como precio no
      cambia, la condición siempre es verdadera. En la tabla, todas las filas
      tendrían precio igual a 5.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué muestra este algoritmo con las entradas 4, 0?'
    code: |-
      cantidad ← 0
      leer precio
      mientras precio ≠ 0
          cantidad ← cantidad + 1
          leer precio
      mostrar cantidad
    codeLanguage: 'text'
    options:
      - id: 'a'
        text: '0'
      - id: 'b'
        text: '1'
      - id: 'c'
        text: '2'
      - id: 'd'
        text: '4'
    correctOptionId: 'b'
    explanation: >-
      El 4 se cuenta y después se lee 0. La condición es falsa y el ciclo
      termina. El 0 marca el final y no se cuenta.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'En la prueba de escritorio hay que anotar lo que el algoritmo dice, aunque no sea lo que querías escribir.'
    correctAnswer: true
    explanation: >-
      Si anotas la intención, el error no aparece. La prueba sirve porque
      ejecutas cada paso tal como está escrito.
  - kind: 'single-choice'
    id: 'q13'
    prompt: 'La entrada es gratis para menores de 6 años y cuesta $2000 desde los 6. ¿Qué par de casos descubre un error en el borde?'
    options:
      - id: 'a'
        text: '3 y 4'
      - id: 'b'
        text: '20 y 60'
      - id: 'c'
        text: '0 y 40'
      - id: 'd'
        text: '5 y 6'
    correctOptionId: 'd'
    explanation: >-
      Los errores de borde aparecen en el valor del límite y en el que está al
      lado. Los otros pares dan bien aunque la condición use > en lugar de >=.
  - kind: 'single-choice'
    id: 'q14'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      int main(void) {
          int total = 200;
          int minutos = total / 60;
          int segundos = total - minutos * 60;
          printf("%d min %d s\n", minutos, segundos);
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '3 min 20 s'
      - id: 'b'
        text: '3 min 33 s'
      - id: 'c'
        text: '3.33 min 20 s'
      - id: 'd'
        text: '4 min 40 s'
    correctOptionId: 'a'
    explanation: >-
      200 / 60 es una división entera y da 3. Lo que sobra es 200 - 3 * 60 = 20
      segundos.
  - kind: 'single-choice'
    id: 'q15'
    prompt: 'Un algoritmo suma los precios de una lista. Si la lista tiene el doble de precios, ¿qué pasa con la cantidad de pasos?'
    options:
      - id: 'a'
        text: 'No cambia.'
      - id: 'b'
        text: 'Se reduce a la mitad.'
      - id: 'c'
        text: 'Aumenta más o menos al doble.'
      - id: 'd'
        text: 'Depende del valor de los precios.'
    correctOptionId: 'c'
    explanation: >-
      Las acciones de la repetición se ejecutan una vez por precio. El valor de
      cada precio no cambia la cantidad de pasos.
---
