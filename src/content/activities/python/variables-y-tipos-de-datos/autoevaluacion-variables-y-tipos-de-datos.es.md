---
course: 'python'
lesson: 'variables-y-tipos-de-datos'
slug: 'autoevaluacion-variables-y-tipos-de-datos'
title: 'Autoevaluación: Variables y tipos de datos'
description: 'Diez preguntas sobre asignación, nombres válidos, los tipos básicos, las f-strings y la conversión entre tipos.'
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
      precio = 100
      anterior = precio
      precio = 150
      print(anterior, precio)
    codeLanguage: 'python'
    # check: output "100 150"
    options:
      - id: 'a'
        text: '`100 150`'
      - id: 'b'
        text: '`150 150`'
      - id: 'c'
        text: '`100 100`'
      - id: 'd'
        text: '`150 100`'
    correctOptionId: 'a'
    explanation: >-
      Al asignar `anterior = precio`, `anterior` pasa a referirse al valor 100.
      Reasignar `precio` mueve solo esa etiqueta a otro valor.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Cuál es un nombre de variable válido que además sigue la convención de Python?'
    options:
      - id: 'a'
        text: '`2do_precio`'
      - id: 'b'
        text: '`precio total`'
      - id: 'c'
        text: '`precio_total`'
      - id: 'd'
        text: '`class`'
    correctOptionId: 'c'
    explanation: >-
      `precio_total` está en `snake_case`. Un nombre no puede empezar con número,
      no admite espacios y `class` es una palabra reservada.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`edad` y `Edad` son dos nombres para la misma variable.'
    correctAnswer: false
    explanation: >-
      Python distingue mayúsculas de minúsculas, así que son dos variables
      distintas.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      descuento = None
      print(type(descuento))
    codeLanguage: 'python'
    # check: output "<class 'NoneType'>"
    options:
      - id: 'a'
        text: '`<class ''str''>`'
      - id: 'b'
        text: '`<class ''bool''>`'
      - id: 'c'
        text: '`<class ''int''>`'
      - id: 'd'
        text: '`<class ''NoneType''>`'
    correctOptionId: 'd'
    explanation: >-
      `None` representa la ausencia de valor y tiene su propio tipo, `NoneType`.
      No es cero, ni texto vacío, ni `False`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      total = 1234.5
      print(f"Total: ${total:.2f}")
    codeLanguage: 'python'
    # check: output "Total: $1234.50"
    options:
      - id: 'a'
        text: '`Total: $1234.5`'
      - id: 'b'
        text: '`Total: $1234.50`'
      - id: 'c'
        text: '`Total: ${total:.2f}`'
      - id: 'd'
        text: '`Total: $12.34`'
    correctOptionId: 'b'
    explanation: >-
      El formato `.2f` muestra dos decimales. El signo `$` está fuera de las
      llaves, así que se imprime tal cual.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Este programa muestra `10`.'
    code: |-
      print(int(9.99))
    codeLanguage: 'python'
    # check: prints "9"
    correctAnswer: false
    explanation: >-
      `int` no redondea: descarta la parte decimal y da `9`. Para redondear se usa
      `round`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      cantidad = int("3.5")
      print(cantidad)
    codeLanguage: 'python'
    # check: error "ValueError"
    options:
      - id: 'a'
        text: 'Muestra `3`.'
      - id: 'b'
        text: 'Muestra `4`.'
      - id: 'c'
        text: 'Se detiene con `ValueError`.'
      - id: 'd'
        text: 'Muestra `3.5`.'
    correctOptionId: 'c'
    explanation: >-
      El texto `"3.5"` no representa un entero, así que `int` no puede
      convertirlo. `int` descarta decimales de un `float`, no de un texto.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    code: |-
      print(bool(""), bool("0"), bool(0))
    codeLanguage: 'python'
    # check: output "False True False"
    options:
      - id: 'a'
        text: '`False True False`'
      - id: 'b'
        text: '`False False False`'
      - id: 'c'
        text: '`True True False`'
      - id: 'd'
        text: '`False True True`'
    correctOptionId: 'a'
    explanation: >-
      La cadena vacía y el número cero dan `False`. `"0"` es un texto con un
      carácter, no está vacío, así que da `True`.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Si `unidades` vale 4, `f"{unidades=}"` produce el texto `unidades=4`.'
    correctAnswer: true
    explanation: >-
      El `=` dentro de las llaves muestra el nombre y el valor, útil para revisar
      qué contiene una variable.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa?'
    code: |-
      ciudad = "Salta"
      print("Vivo en {ciudad}")
    codeLanguage: 'python'
    # check: output "Vivo en {ciudad}"
    options:
      - id: 'a'
        text: '`Vivo en Salta`'
      - id: 'b'
        text: '`Vivo en ciudad`'
      - id: 'c'
        text: '`Vivo en "Salta"`'
      - id: 'd'
        text: '`Vivo en {ciudad}`'
    correctOptionId: 'd'
    explanation: >-
      Falta la `f` delante de las comillas. Sin ella es una cadena común y las
      llaves se muestran tal cual.
---
