---
course: 'python'
lesson: 'bucles'
slug: 'autoevaluacion-bucles'
title: 'Autoevaluación: Bucles'
description: 'Diez preguntas sobre while, for y range, contadores y acumuladores, break, continue, bucles anidados y el else de un bucle.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    code: |-
      contador = 3

      while contador > 0:
          print(contador, end=" ")
          contador -= 1
    codeLanguage: 'python'
    # check: output "3 2 1"
    options:
      - id: 'a'
        text: '`3 2 1 0`'
      - id: 'b'
        text: '`2 1 0`'
      - id: 'c'
        text: '`3 2 1`'
      - id: 'd'
        text: '`3 3 3`, sin terminar nunca'
    correctOptionId: 'c'
    explanation: >-
      La condición se evalúa antes de cada vuelta. Cuando `contador` llega a 0,
      `0 > 0` es falso y el bucle termina sin mostrarlo.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      for numero in range(2, 8, 2):
          print(numero, end=" ")
    codeLanguage: 'python'
    # check: output "2 4 6"
    options:
      - id: 'a'
        text: '`2 4 6`'
      - id: 'b'
        text: '`2 4 6 8`'
      - id: 'c'
        text: '`2 3 4 5 6 7`'
      - id: 'd'
        text: '`4 6 8`'
    correctOptionId: 'a'
    explanation: >-
      `range(2, 8, 2)` empieza en 2, avanza de a 2 y nunca incluye el límite
      final.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`range(5)` genera los números del 1 al 5.'
    correctAnswer: false
    explanation: >-
      Genera del 0 al 4: empieza en 0 y excluye el límite.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Este programa debía sumar 1, 2 y 3. ¿Qué muestra en realidad?'
    code: |-
      for numero in range(1, 4):
          total = 0
          total += numero

      print(total)
    codeLanguage: 'python'
    # check: output "3"
    options:
      - id: 'a'
        text: '`6`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: '`3`'
    correctOptionId: 'd'
    explanation: >-
      El acumulador se reinicia en cada vuelta, así que al final solo tiene el
      último número. `total = 0` debe ir antes del `for`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      for numero in range(1, 10):
          if numero % 2 == 0:
              continue
          if numero > 5:
              break
          print(numero, end=" ")
    codeLanguage: 'python'
    # check: output "1 3 5"
    options:
      - id: 'a'
        text: '`1 2 3 4 5`'
      - id: 'b'
        text: '`1 3 5`'
      - id: 'c'
        text: '`1 3 5 7`'
      - id: 'd'
        text: '`2 4`'
    correctOptionId: 'b'
    explanation: >-
      `continue` salta los pares. Al llegar a 7, `break` corta el bucle antes de
      mostrarlo.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Este programa muestra `No está`.'
    code: |-
      for letra in "sol":
          if letra == "a":
              print("Está")
              break
      else:
          print("No está")
    codeLanguage: 'python'
    # check: prints "No está"
    correctAnswer: true
    explanation: >-
      El `else` de un bucle se ejecuta cuando este termina sin pasar por `break`,
      y ninguna letra de `sol` es `a`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    code: |-
      cantidad = 0

      for letra in "cacao":
          if letra in "aeiou":
              cantidad += 1

      print(cantidad)
    codeLanguage: 'python'
    # check: output "3"
    options:
      - id: 'a'
        text: '`3`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`1`'
    correctOptionId: 'a'
    explanation: >-
      El bucle recorre la cadena letra por letra y cuenta las vocales: `a`, `a` y
      `o`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Este bucle no termina nunca. ¿Por qué?'
    code: |-
      vidas = 3

      while vidas > 0:
          print(vidas)
    codeLanguage: 'python'
    # check: skip "bucle infinito a propósito"
    options:
      - id: 'a'
        text: 'Porque `while` necesita siempre un `else`.'
      - id: 'b'
        text: 'Porque la condición debería usar `>=`.'
      - id: 'c'
        text: 'Porque nada dentro del bloque cambia `vidas`.'
      - id: 'd'
        text: 'Porque `print` reinicia la variable.'
    correctOptionId: 'c'
    explanation: >-
      Algo dentro del bloque debe acercar la condición a ser falsa, por ejemplo
      `vidas -= 1`. Para detenerlo se usa `Ctrl+C`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    code: |-
      for fila in range(1, 3):
          for columna in range(1, 4):
              if columna == 2:
                  break
              print(f"{fila}{columna}", end=" ")
    codeLanguage: 'python'
    # check: output "11 21"
    options:
      - id: 'a'
        text: '`11`'
      - id: 'b'
        text: '`11 13 21 23`'
      - id: 'c'
        text: '`11 12 21 22`'
      - id: 'd'
        text: '`11 21`'
    correctOptionId: 'd'
    explanation: >-
      `break` sale solo del bucle interno. El externo sigue con la fila 2, donde
      el interno vuelve a empezar.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`while True` siempre produce un bucle infinito, aunque dentro haya un `break`.'
    correctAnswer: false
    explanation: >-
      `break` sale del bucle. Es un patrón habitual para repetir hasta obtener
      una respuesta válida.
---
