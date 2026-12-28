---
course: 'python'
lesson: 'excepciones-y-archivos'
slug: 'autoevaluacion-excepciones-y-archivos'
title: 'Autoevaluación: Excepciones y archivos'
description: 'Once preguntas sobre try, except, else, finally y raise, lectura y escritura de archivos con with y rutas con pathlib.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    code: |-
      try:
          print("A")
          numero = int("dos")
          print("B")
      except ValueError:
          print("C")
      print("D")
    codeLanguage: 'python'
    # check: output "A\nC\nD"
    options:
      - id: 'a'
        text: '`A`, `B` y `D`'
      - id: 'b'
        text: '`A`, `C` y `D`'
      - id: 'c'
        text: '`A` y `C`'
      - id: 'd'
        text: '`C` y `D`'
    correctOptionId: 'b'
    explanation: >-
      Al fallar `int`, se salta el resto del `try` y se ejecuta el `except`.
      Después el programa continúa.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      try:
          total = 10 / 2
      except ZeroDivisionError:
          print("error")
      else:
          print(total)
      finally:
          print("fin")
    codeLanguage: 'python'
    # check: output "5.0\nfin"
    options:
      - id: 'a'
        text: '`5.0` y `fin`'
      - id: 'b'
        text: '`error` y `fin`'
      - id: 'c'
        text: 'Solo `5.0`'
      - id: 'd'
        text: 'Solo `fin`'
    correctOptionId: 'a'
    explanation: >-
      Como no hubo excepción se ejecuta `else`, y `finally` se ejecuta siempre.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'El bloque `finally` solo se ejecuta cuando hubo una excepción.'
    correctAnswer: false
    explanation: >-
      `finally` se ejecuta siempre. El que se ejecuta solo sin excepción es
      `else`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      def retirar(saldo, monto):
          if monto > saldo:
              raise ValueError("saldo insuficiente")
          return saldo - monto

      try:
          print(retirar(100, 40))
          print(retirar(100, 500))
      except ValueError as error:
          print(error)
    codeLanguage: 'python'
    # check: output "60\nsaldo insuficiente"
    options:
      - id: 'a'
        text: '`60` y `-400`'
      - id: 'b'
        text: 'Solo `saldo insuficiente`'
      - id: 'c'
        text: '`60` y `ValueError`'
      - id: 'd'
        text: '`60` y `saldo insuficiente`'
    correctOptionId: 'd'
    explanation: >-
      La segunda llamada lanza la excepción, que sube hasta el `except`. Imprimir
      el objeto muestra su mensaje.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Por qué conviene evitar un `except:` sin tipo?'
    options:
      - id: 'a'
        text: 'Porque Python no permite escribirlo.'
      - id: 'b'
        text: 'Porque solo captura `ValueError`.'
      - id: 'c'
        text: 'Porque atrapa y oculta también errores de programación.'
      - id: 'd'
        text: 'Porque impide usar `finally` en la misma sentencia.'
    correctOptionId: 'c'
    explanation: >-
      Un `except:` sin tipo captura cualquier cosa, incluso `Ctrl+C`. Conviene
      capturar tipos concretos.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Con qué modo de `open` agregas líneas al final de un archivo sin borrar su contenido?'
    options:
      - id: 'a'
        text: '`"w"`'
      - id: 'b'
        text: '`"a"`'
      - id: 'c'
        text: '`"r"`'
      - id: 'd'
        text: '`"x"`'
    correctOptionId: 'b'
    explanation: >-
      `"a"` agrega al final. `"w"` reemplaza el contenido, `"r"` solo lee y `"x"`
      falla si el archivo ya existe.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`archivo.write("pan")` agrega automáticamente un salto de línea.'
    correctAnswer: false
    explanation: >-
      `write` escribe exactamente lo que recibe: el `\n` lo pones tú.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    code: |-
      with open("lista.txt", "w", encoding="utf-8") as archivo:
          archivo.write("pan")

      with open("lista.txt", "w", encoding="utf-8") as archivo:
          archivo.write("café")

      with open("lista.txt", encoding="utf-8") as archivo:
          print(archivo.read())
    codeLanguage: 'python'
    # check: output "café"
    options:
      - id: 'a'
        text: '`café`'
      - id: 'b'
        text: '`pan`'
      - id: 'c'
        text: '`pancafé`'
      - id: 'd'
        text: '`pan` y `café` en dos líneas'
    correctOptionId: 'a'
    explanation: >-
      El modo `"w"` reemplaza el contenido anterior cada vez que se abre el
      archivo.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    code: |-
      from pathlib import Path

      ruta = Path("datos") / "notas.txt"
      print(ruta.name, ruta.suffix, ruta.stem)
    codeLanguage: 'python'
    # check: output "notas.txt .txt notas"
    options:
      - id: 'a'
        text: '`datos/notas.txt .txt datos`'
      - id: 'b'
        text: '`notas txt notas.txt`'
      - id: 'c'
        text: '`notas.txt .txt notas`'
      - id: 'd'
        text: '`notas.txt txt datos`'
    correctOptionId: 'c'
    explanation: >-
      `name` es el último tramo de la ruta, `suffix` la extensión con el punto y
      `stem` el nombre sin ella.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Si `no_existe.txt` no existe, este programa muestra `vacío` sin detenerse.'
    code: |-
      from pathlib import Path

      try:
          texto = Path("no_existe.txt").read_text(encoding="utf-8")
      except FileNotFoundError:
          texto = "vacío"

      print(texto)
    codeLanguage: 'python'
    # check: prints "vacío"
    correctAnswer: true
    explanation: >-
      La lectura lanza `FileNotFoundError`, el `except` lo captura y asigna el
      texto alternativo.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué muestra este programa?'
    code: |-
      from pathlib import Path

      ruta = Path("cifras.txt")
      ruta.write_text("5\n7\n", encoding="utf-8")
      lineas = ruta.read_text(encoding="utf-8").splitlines()
      print(sum(int(linea) for linea in lineas), len(lineas))
    codeLanguage: 'python'
    # check: output "12 2"
    options:
      - id: 'a'
        text: '`57 2`'
      - id: 'b'
        text: '`12 3`'
      - id: 'c'
        text: '`12 4`'
      - id: 'd'
        text: '`12 2`'
    correctOptionId: 'd'
    explanation: >-
      `splitlines` da `['5', '7']`, sin una línea vacía extra. Cada texto se
      convierte con `int` antes de sumar.
---
