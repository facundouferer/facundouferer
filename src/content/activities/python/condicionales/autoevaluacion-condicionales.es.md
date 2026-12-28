---
course: 'python'
lesson: 'condicionales'
slug: 'autoevaluacion-condicionales'
title: 'Autoevaluación: Condicionales'
description: 'Diez preguntas sobre if, elif y else, indentación, comparaciones encadenadas, veracidad, expresión condicional y match.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    code: |-
      stock = 0

      if stock > 0:
          print("Hay")
          print("Vender")
      print("Cerrar")
    codeLanguage: 'python'
    # check: output "Cerrar"
    options:
      - id: 'a'
        text: '`Vender` y `Cerrar`'
      - id: 'b'
        text: '`Cerrar`'
      - id: 'c'
        text: '`Hay`, `Vender` y `Cerrar`'
      - id: 'd'
        text: 'Nada'
    correctOptionId: 'b'
    explanation: >-
      Las dos líneas indentadas forman el bloque del `if`, que no se ejecuta. La
      última no tiene indentación y se ejecuta siempre.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      nota = 9

      if nota >= 4:
          print("Recupera")
      elif nota >= 6:
          print("Aprobado")
      elif nota >= 9:
          print("Sobresaliente")
    codeLanguage: 'python'
    # check: output "Recupera"
    options:
      - id: 'a'
        text: '`Sobresaliente`'
      - id: 'b'
        text: '`Aprobado`'
      - id: 'c'
        text: '`Recupera`'
      - id: 'd'
        text: '`Recupera`, `Aprobado` y `Sobresaliente`'
    correctOptionId: 'c'
    explanation: >-
      Solo se ejecuta la primera rama verdadera, y 9 ya cumple `nota >= 4`. Las
      condiciones deben ir de la más exigente a la más general.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'En una cadena `if`/`elif`/`else` se ejecutan todas las ramas cuyas condiciones sean verdaderas.'
    correctAnswer: false
    explanation: >-
      Se evalúan de arriba hacia abajo y solo se ejecuta la primera verdadera. Con
      varios `if` separados sí podrían ejecutarse varios bloques.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      edad = 70
      es_socio = False

      if 18 <= edad < 65 and not es_socio:
          print("Tarifa general")
      else:
          print("Tarifa reducida")
    codeLanguage: 'python'
    # check: output "Tarifa reducida"
    options:
      - id: 'a'
        text: '`Tarifa reducida`'
      - id: 'b'
        text: '`Tarifa general`'
      - id: 'c'
        text: '`Tarifa general` y `Tarifa reducida`'
      - id: 'd'
        text: 'Un `SyntaxError` por encadenar comparaciones'
    correctOptionId: 'a'
    explanation: >-
      `18 <= edad < 65` es válido y aquí es falso, porque 70 no es menor que 65.
      Entonces se ejecuta el `else`.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Este programa muestra `Sin apodo`.'
    code: |-
      apodo = ""

      if apodo:
          print(apodo)
      else:
          print("Sin apodo")
    codeLanguage: 'python'
    # check: prints "Sin apodo"
    correctAnswer: true
    explanation: >-
      La cadena vacía cuenta como falsa en un `if`, así que se ejecuta el `else`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '`puntos` puede valer `None` (sin dato) o un número, incluido 0. ¿Qué condición detecta solo la falta de dato?'
    options:
      - id: 'a'
        text: '`if not puntos:`'
      - id: 'b'
        text: '`if puntos = None:`'
      - id: 'c'
        text: '`if puntos == 0:`'
      - id: 'd'
        text: '`if puntos is None:`'
    correctOptionId: 'd'
    explanation: >-
      `not puntos` también es verdadero cuando vale 0, que es un dato válido.
      `is None` pregunta específicamente por `None`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    code: |-
      usuario = "admin"
      clave = "abc"

      if usuario == "admin":
          if clave == "xyz":
              print("Acceso")
          else:
              print("Clave incorrecta")
      else:
          print("Desconocido")
    codeLanguage: 'python'
    # check: output "Clave incorrecta"
    options:
      - id: 'a'
        text: '`Acceso`'
      - id: 'b'
        text: '`Clave incorrecta`'
      - id: 'c'
        text: '`Desconocido`'
      - id: 'd'
        text: '`Clave incorrecta` y `Desconocido`'
    correctOptionId: 'b'
    explanation: >-
      La condición externa es verdadera y la interna falsa, así que se ejecuta el
      `else` interno.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    code: |-
      saldo = -5
      estado = "al día" if saldo >= 0 else "en deuda"
      print(estado)
    codeLanguage: 'python'
    # check: output "en deuda"
    options:
      - id: 'a'
        text: '`al día`'
      - id: 'b'
        text: '`False`'
      - id: 'c'
        text: '`en deuda`'
      - id: 'd'
        text: '`-5`'
    correctOptionId: 'c'
    explanation: >-
      La expresión condicional elige un valor: como `-5 >= 0` es falso, toma el
      que está después de `else`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    code: |-
      orden = "fin"

      match orden:
          case "ayuda":
              print("Comandos")
          case "salir" | "fin":
              print("Adiós")
          case _:
              print("No entiendo")
    codeLanguage: 'python'
    # check: output "Adiós"
    options:
      - id: 'a'
        text: '`Adiós`'
      - id: 'b'
        text: '`No entiendo`'
      - id: 'c'
        text: '`Adiós` y `No entiendo`'
      - id: 'd'
        text: '`Comandos`'
    correctOptionId: 'a'
    explanation: >-
      `|` junta alternativas en un mismo caso. El caso `_` solo actúa cuando
      ningún otro coincide.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Este programa muestra `Fin de semana`, aunque `dia` sea `"lunes"`.'
    code: |-
      dia = "lunes"

      if dia == "sábado" or "domingo":
          print("Fin de semana")
    codeLanguage: 'python'
    # check: prints "Fin de semana"
    correctAnswer: true
    explanation: >-
      La condición se lee como `(dia == "sábado") or "domingo"`, y una cadena no
      vacía es verdadera. Lo correcto es comparar `dia` en ambos lados.
---
