---
course: 'python'
lesson: 'cadenas-y-comprensiones'
slug: 'autoevaluacion-cadenas-y-comprensiones'
title: 'Autoevaluación: Cadenas y comprensiones'
description: 'Once preguntas sobre métodos de cadenas, split y join, formato con f-strings, comprensiones y generadores.'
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
      saludo = "hola"
      saludo.upper()
      print(saludo, saludo.upper())
    codeLanguage: 'python'
    # check: output "hola HOLA"
    options:
      - id: 'a'
        text: '`hola HOLA`'
      - id: 'b'
        text: '`HOLA HOLA`'
      - id: 'c'
        text: '`hola hola`'
      - id: 'd'
        text: '`HOLA hola`'
    correctOptionId: 'a'
    explanation: >-
      Las cadenas son inmutables: `upper` devuelve una nueva. La primera llamada
      descarta el resultado y `saludo` no cambia.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      texto = "  mar azul  "
      print(f"[{texto.strip().replace('a', 'o')}]")
    codeLanguage: 'python'
    # check: output "[mor ozul]"
    options:
      - id: 'a'
        text: '`[  mor ozul  ]`'
      - id: 'b'
        text: '`[mor azul]`'
      - id: 'c'
        text: '`[mor ozul]`'
      - id: 'd'
        text: '`[morozul]`'
    correctOptionId: 'c'
    explanation: >-
      `strip` quita solo los espacios de los extremos y `replace` cambia todas las
      apariciones.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      numeros = [1, 2, 3]
      print("-".join(numeros))
    codeLanguage: 'python'
    # check: error "TypeError"
    options:
      - id: 'a'
        text: 'Muestra `1-2-3`.'
      - id: 'b'
        text: 'Muestra `123`.'
      - id: 'c'
        text: 'Muestra `6`.'
      - id: 'd'
        text: 'Se detiene con `TypeError`.'
    correctOptionId: 'd'
    explanation: >-
      `join` solo admite cadenas. Hay que convertir antes, por ejemplo con
      `"-".join(str(n) for n in numeros)`.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Sin argumentos, `split()` separa por cualquier cantidad de espacios y no deja cadenas vacías.'
    correctAnswer: true
    explanation: >-
      `"  uno   dos ".split()` da `['uno', 'dos']`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      print(f"{9500:,.2f} {0.25:.1%}")
    codeLanguage: 'python'
    # check: output "9,500.00 25.0%"
    options:
      - id: 'a'
        text: '`9500.00 0.25%`'
      - id: 'b'
        text: '`9,500.00 25.0%`'
      - id: 'c'
        text: '`9,500 25%`'
      - id: 'd'
        text: '`9500,00 0.3%`'
    correctOptionId: 'b'
    explanation: >-
      `,` separa los miles, `.2f` fija dos decimales y `.1%` multiplica por cien,
      deja un decimal y agrega `%`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      print([n * 10 for n in range(1, 6) if n % 2 == 1])
    codeLanguage: 'python'
    # check: output "[10, 30, 50]"
    options:
      - id: 'a'
        text: '`[20, 40]`'
      - id: 'b'
        text: '`[10, 20, 30, 40, 50]`'
      - id: 'c'
        text: '`[1, 3, 5]`'
      - id: 'd'
        text: '`[10, 30, 50]`'
    correctOptionId: 'd'
    explanation: >-
      El `if` del final filtra los impares (1, 3 y 5) y la expresión de adelante
      los multiplica por 10.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    code: |-
      print(["alto" if n > 5 else "bajo" for n in [3, 8]])
    codeLanguage: 'python'
    # check: output "['bajo', 'alto']"
    options:
      - id: 'a'
        text: '`[''bajo'', ''alto'']`'
      - id: 'b'
        text: '`[''alto'']`'
      - id: 'c'
        text: '`[''alto'', ''bajo'']`'
      - id: 'd'
        text: '`[8]`'
    correctOptionId: 'a'
    explanation: >-
      `a if c else b` delante del `for` no filtra: elige un valor para cada
      elemento, así que la lista conserva dos.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    code: |-
      palabras = ["sol", "mesa", "sol"]
      print({p: len(p) for p in palabras})
    codeLanguage: 'python'
    # check: output "{'sol': 3, 'mesa': 4}"
    options:
      - id: 'a'
        text: '`{''sol'': 2, ''mesa'': 1}`'
      - id: 'b'
        text: '`{''sol'': 3, ''mesa'': 4}`'
      - id: 'c'
        text: '`{''sol'': 3, ''mesa'': 4, ''sol'': 3}`'
      - id: 'd'
        text: '`[3, 4, 3]`'
    correctOptionId: 'b'
    explanation: >-
      Es una comprensión de diccionario: cada palabra es clave y su longitud el
      valor. Las claves no se repiten.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'La segunda línea de la salida de este programa es `[2, 4]`.'
    code: |-
      dobles = (n * 2 for n in [1, 2])
      print(list(dobles))
      print(list(dobles))
    codeLanguage: 'python'
    # check: prints "[2, 4]\n[]"
    correctAnswer: false
    explanation: >-
      Un generador se agota al recorrerlo una vez: la segunda conversión da `[]`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa?'
    code: |-
      edades = [15, 22, 30]
      print(any(e < 18 for e in edades), all(e < 18 for e in edades))
    codeLanguage: 'python'
    # check: output "True False"
    options:
      - id: 'a'
        text: '`False False`'
      - id: 'b'
        text: '`True True`'
      - id: 'c'
        text: '`True False`'
      - id: 'd'
        text: '`False True`'
    correctOptionId: 'c'
    explanation: >-
      `any` pide que al menos un elemento cumpla y `all` que cumplan todos. Solo
      15 es menor que 18.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`strip("ab")` elimina de los extremos únicamente la secuencia exacta `ab`.'
    correctAnswer: false
    explanation: >-
      Quita de los extremos cualquiera de esos caracteres, en cualquier orden y
      cantidad.
---
