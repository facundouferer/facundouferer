---
course: 'python'
lesson: 'introduccion'
slug: 'autoevaluacion-introduccion'
title: 'Autoevaluación: Introducción a Python'
description: 'Diez preguntas sobre qué es Python, el intérprete interactivo, print con sep y end, los comentarios, la indentación y los primeros mensajes de error.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué significa que Python es un lenguaje interpretado?'
    options:
      - id: 'a'
        text: 'Debes compilar a mano cada archivo antes de poder ejecutarlo.'
      - id: 'b'
        text: 'Un intérprete lee tu archivo y lo ejecuta sin que compiles a mano.'
      - id: 'c'
        text: 'El sistema operativo ejecuta el texto sin ayuda de ningún programa.'
      - id: 'd'
        text: 'El código solo se puede escribir y probar dentro del REPL.'
    correctOptionId: 'b'
    explanation: >-
      El intérprete se encarga de leer y ejecutar el archivo. Por dentro genera
      bytecode, pero eso es automático y no es un paso que hagas tú.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'Lo que escribes en el REPL queda guardado en un archivo `.py` al salir con `exit()`.'
    correctAnswer: false
    explanation: >-
      El REPL sirve para probar ideas y no guarda nada. Para conservar un
      programa hay que escribirlo en un archivo.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    code: |-
      print("2026", "03", "15", sep="/")
    codeLanguage: 'python'
    # check: output "2026/03/15"
    options:
      - id: 'a'
        text: '`2026 03 15`'
      - id: 'b'
        text: '`2026, 03, 15`'
      - id: 'c'
        text: '`2026/03/15`'
      - id: 'd'
        text: '`2026/03/15/`'
    correctOptionId: 'c'
    explanation: >-
      `sep` define lo que va entre los valores, no después del último. Al final
      `print` agrega un salto de línea, que es el valor por defecto de `end`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Con qué comando compruebas en la terminal la versión instalada de Python en macOS o Linux?'
    options:
      - id: 'a'
        text: '`python3 version`'
      - id: 'b'
        text: '`print(python3)`'
      - id: 'c'
        text: '`brew install python`'
      - id: 'd'
        text: '`python3 --version`'
    correctOptionId: 'd'
    explanation: >-
      `python3 --version` muestra la versión. `brew install python` sirve para
      instalar en macOS, no para consultar.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      print("Uno", end=" - ")
      print("Dos")
    codeLanguage: 'python'
    # check: output "Uno - Dos"
    options:
      - id: 'a'
        text: '`Uno - Dos`'
      - id: 'b'
        text: '`Uno Dos -`'
      - id: 'c'
        text: '`Uno` y en la línea siguiente `- Dos`'
      - id: 'd'
        text: '`Uno - Dos - `'
    correctOptionId: 'a'
    explanation: >-
      El `end` de la primera llamada reemplaza el salto de línea, así que la
      segunda escribe a continuación. La segunda conserva el salto por defecto.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Este programa muestra solamente `Inicio` y `Cierre`, cada uno en una línea.'
    code: |-
      # Informe diario
      print("Inicio")  # primer mensaje
      # print("Detalle")
      print("Cierre")
    codeLanguage: 'python'
    # check: prints "Inicio\nCierre"
    correctAnswer: true
    explanation: >-
      Python ignora todo lo que sigue a `#` en una línea, incluido el `print`
      desactivado.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué ocurre al ejecutar este archivo?'
    code: |-
      print("Hola")
      print("Chau)
    codeLanguage: 'python'
    # check: error "SyntaxError"
    options:
      - id: 'a'
        text: 'Muestra `Hola` y después informa un `SyntaxError`.'
      - id: 'b'
        text: 'Informa un `SyntaxError` sin mostrar nada más.'
      - id: 'c'
        text: 'Muestra `Hola` y `Chau`, cada uno en una línea.'
      - id: 'd'
        text: 'Informa un `NameError` en la segunda línea.'
    correctOptionId: 'b'
    explanation: >-
      Falta cerrar las comillas. Antes de ejecutar, el intérprete revisa la
      sintaxis de todo el archivo, por eso ni siquiera se muestra `Hola`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Un `print()` sin nada entre los paréntesis imprime una línea en blanco.'
    correctAnswer: true
    explanation: >-
      No recibe valores para mostrar, pero igual escribe el final por defecto,
      que es un salto de línea.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué tipo de error informa Python al ejecutar este programa?'
    code: |-
      Print("Hola")
    codeLanguage: 'python'
    # check: error "NameError"
    options:
      - id: 'a'
        text: '`SyntaxError`'
      - id: 'b'
        text: '`IndentationError`'
      - id: 'c'
        text: 'Ninguno: muestra `Hola`.'
      - id: 'd'
        text: '`NameError`'
    correctOptionId: 'd'
    explanation: >-
      Python distingue mayúsculas de minúsculas: `Print` no es `print`. La
      sintaxis es válida, pero no conoce nada llamado `Print`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Este programa falla. ¿Cuál es la causa?'
    code: |-
      print("Menú")
        print("Salir")
    codeLanguage: 'python'
    # check: error "IndentationError"
    options:
      - id: 'a'
        text: 'Falta un punto y coma al final de la primera línea.'
      - id: 'b'
        text: 'No se puede llamar dos veces seguidas a `print`.'
      - id: 'c'
        text: 'La segunda línea empieza con espacios que no corresponden.'
      - id: 'd'
        text: 'Las comillas dobles no admiten letras con tilde.'
    correctOptionId: 'c'
    explanation: >-
      La indentación tiene significado y aquí no hay ningún bloque que la
      justifique, así que Python informa `IndentationError`.
---
