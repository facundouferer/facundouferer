---
course: 'python'
lesson: 'operadores-y-entrada-de-datos'
slug: 'autoevaluacion-operadores-y-entrada-de-datos'
title: 'Autoevaluación: Operadores y entrada de datos'
description: 'Diez preguntas sobre operadores aritméticos, precedencia, comparaciones, operadores lógicos, texto y lectura de datos con input.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    code: |-
      caramelos = 23
      personas = 4
      print(caramelos // personas, caramelos % personas)
    codeLanguage: 'python'
    # check: output "5 3"
    options:
      - id: 'a'
        text: '`5.75 3`'
      - id: 'b'
        text: '`5 3`'
      - id: 'c'
        text: '`6 3`'
      - id: 'd'
        text: '`3 5`'
    correctOptionId: 'b'
    explanation: >-
      `//` es la división entera (cuántos recibe cada persona) y `%` el resto
      (cuántos sobran): 4 por 5 es 20 y sobran 3.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'El operador `/` devuelve un `float` aunque la división sea exacta.'
    correctAnswer: true
    explanation: >-
      `/` siempre produce un `float`: `10 / 2` da `5.0`. Para obtener un entero
      está `//` entre enteros.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    code: |-
      print(2 + 3 * 2 ** 2)
    codeLanguage: 'python'
    # check: output "14"
    options:
      - id: 'a'
        text: '`100`'
      - id: 'b'
        text: '`38`'
      - id: 'c'
        text: '`20`'
      - id: 'd'
        text: '`14`'
    correctOptionId: 'd'
    explanation: >-
      Primero la potencia (`2 ** 2` es 4), después la multiplicación (12) y al
      final la suma (14).
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      saldo = 100
      saldo += 50
      saldo -= 30
      saldo *= 2
      print(saldo)
    codeLanguage: 'python'
    # check: output "240"
    options:
      - id: 'a'
        text: '`240`'
      - id: 'b'
        text: '`120`'
      - id: 'c'
        text: '`190`'
      - id: 'd'
        text: '`200`'
    correctOptionId: 'a'
    explanation: >-
      Cada operador actualiza el valor actual: 100, luego 150, luego 120 y por
      último 240.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Este programa muestra `True`.'
    code: |-
      print(0.1 + 0.2 == 0.3)
    codeLanguage: 'python'
    # check: prints "False"
    correctAnswer: false
    explanation: >-
      Los `float` se guardan en binario y la suma da `0.30000000000000004`. Por
      eso no conviene comparar decimales con `==`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      edad = 15
      con_permiso = True
      print(edad >= 18 or con_permiso, edad >= 18 and con_permiso, not con_permiso)
    codeLanguage: 'python'
    # check: output "True False False"
    options:
      - id: 'a'
        text: '`False False False`'
      - id: 'b'
        text: '`True True False`'
      - id: 'c'
        text: '`True False False`'
      - id: 'd'
        text: '`True False True`'
    correctOptionId: 'c'
    explanation: >-
      `edad >= 18` es falso. Con `or` basta una verdadera; con `and` hacen falta
      las dos; `not True` es `False`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    code: |-
      silaba = "ja"
      print(silaba * 3, "a" in silaba)
    codeLanguage: 'python'
    # check: output "jajaja True"
    options:
      - id: 'a'
        text: '`ja ja ja True`'
      - id: 'b'
        text: '`jajaja True`'
      - id: 'c'
        text: '`jajaja False`'
      - id: 'd'
        text: '`ja3 True`'
    correctOptionId: 'b'
    explanation: >-
      `*` repite la cadena sin agregar espacios, y `in` pregunta si una cadena
      está contenida en otra.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿De qué tipo es el valor que devuelve `input` si la persona escribe `25`?'
    options:
      - id: 'a'
        text: '`int`'
      - id: 'b'
        text: '`float`'
      - id: 'c'
        text: '`bool`'
      - id: 'd'
        text: '`str`'
    correctOptionId: 'd'
    explanation: >-
      `input` devuelve siempre texto. Para calcular hay que convertirlo con `int`
      o `float`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'La persona escribe `4` y después `5`. ¿Qué muestra el programa?'
    code: |-
      primero = input()
      segundo = input()
      print(primero + segundo)
    codeLanguage: 'python'
    # check-stdin: "4\n5"
    # check: output "45"
    options:
      - id: 'a'
        text: '`45`'
      - id: 'b'
        text: '`9`'
      - id: 'c'
        text: '`4 5`'
      - id: 'd'
        text: 'Se detiene con `TypeError`.'
    correctOptionId: 'a'
    explanation: >-
      Los dos valores son texto y `+` los une. Para sumar habría que convertirlos
      con `int`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'La expresión `edad >= 18 and <= 65` es una forma válida de comprobar un rango.'
    correctAnswer: false
    explanation: >-
      Cada comparación necesita sus dos lados: `edad >= 18 and edad <= 65`. Así
      como está, produce un error de sintaxis.
---
