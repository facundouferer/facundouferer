---
course: 'python'
lesson: 'listas-y-tuplas'
slug: 'autoevaluacion-listas-y-tuplas'
title: 'Autoevaluación: Listas y tuplas'
description: 'Once preguntas sobre índices y rebanadas, métodos de lista, ordenamiento, recorridos con enumerate y zip, alias y tuplas.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    code: |-
      colores = ["rojo", "verde", "azul"]
      print(colores[1], colores[-1])
    codeLanguage: 'python'
    # check: output "verde azul"
    options:
      - id: 'a'
        text: '`rojo azul`'
      - id: 'b'
        text: '`verde azul`'
      - id: 'c'
        text: '`verde verde`'
      - id: 'd'
        text: '`rojo verde`'
    correctOptionId: 'b'
    explanation: >-
      Los índices empiezan en 0, así que `[1]` es el segundo elemento. Los
      negativos cuentan desde el final: `[-1]` es el último.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      numeros = [10, 20, 30, 40, 50]
      print(numeros[1:4])
    codeLanguage: 'python'
    # check: output "[20, 30, 40]"
    options:
      - id: 'a'
        text: '`[10, 20, 30]`'
      - id: 'b'
        text: '`[20, 30, 40, 50]`'
      - id: 'c'
        text: '`[10, 20, 30, 40]`'
      - id: 'd'
        text: '`[20, 30, 40]`'
    correctOptionId: 'd'
    explanation: >-
      La rebanada `[1:4]` toma los índices 1, 2 y 3: el final no se incluye.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    code: |-
      tareas = ["lavar", "barrer"]
      tareas.append("cocinar")
      tareas.insert(0, "comprar")
      tareas.remove("barrer")
      tareas.pop()
      print(tareas)
    codeLanguage: 'python'
    # check: output "['comprar', 'lavar']"
    options:
      - id: 'a'
        text: '`[''comprar'', ''lavar'']`'
      - id: 'b'
        text: '`[''lavar'', ''cocinar'']`'
      - id: 'c'
        text: '`[''comprar'', ''cocinar'']`'
      - id: 'd'
        text: '`[''lavar'', ''comprar'']`'
    correctOptionId: 'a'
    explanation: >-
      `append` agrega al final, `insert(0, ...)` al principio, `remove` borra por
      valor y `pop` sin índice quita el último, que es `cocinar`.
  - kind: 'true-false'
    id: 'q4'
    prompt: '`sorted(notas)` deja la lista `notas` ordenada.'
    correctAnswer: false
    explanation: >-
      `sorted` devuelve una copia ordenada y no toca la original. La que ordena la
      propia lista es `notas.sort()`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      notas = [8, 5, 9]
      notas = notas.sort()
      print(notas)
    codeLanguage: 'python'
    # check: output "None"
    options:
      - id: 'a'
        text: '`[5, 8, 9]`'
      - id: 'b'
        text: '`[8, 5, 9]`'
      - id: 'c'
        text: '`None`'
      - id: 'd'
        text: '`[9, 8, 5]`'
    correctOptionId: 'c'
    explanation: >-
      `sort` ordena la lista y devuelve `None`. Al reasignar ese resultado a
      `notas`, la lista se pierde.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      a = [1, 2]
      b = a
      c = a.copy()
      b.append(3)
      print(a, c)
    codeLanguage: 'python'
    # check: output "[1, 2, 3] [1, 2]"
    options:
      - id: 'a'
        text: '`[1, 2] [1, 2]`'
      - id: 'b'
        text: '`[1, 2, 3] [1, 2]`'
      - id: 'c'
        text: '`[1, 2, 3] [1, 2, 3]`'
      - id: 'd'
        text: '`[1, 2] [1, 2, 3]`'
    correctOptionId: 'b'
    explanation: >-
      `b = a` no copia: ambos nombres apuntan a la misma lista. `c` es otra lista,
      creada antes del `append`.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Este programa muestra `[[7], [0]]`, es decir, cambiar la copia también cambió el original.'
    code: |-
      original = [[0], [0]]
      copia = original.copy()
      copia[0][0] = 7
      print(original)
    codeLanguage: 'python'
    # check: prints "[[7], [0]]"
    correctAnswer: true
    explanation: >-
      La copia es superficial: la lista exterior es nueva, pero las listas
      internas siguen compartidas.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    code: |-
      primero, *resto = (5, 6, 7)
      print(primero, resto)
    codeLanguage: 'python'
    # check: output "5 [6, 7]"
    options:
      - id: 'a'
        text: '`5 [6, 7]`'
      - id: 'b'
        text: '`5 (6, 7)`'
      - id: 'c'
        text: '`5 6`'
      - id: 'd'
        text: '`[5, 6] 7`'
    correctOptionId: 'a'
    explanation: >-
      El desempaquetado asigna el primer valor a `primero` y el nombre con `*`
      recibe los demás en una lista.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      punto = (4, 7)
      punto[0] = 1
      print(punto)
    codeLanguage: 'python'
    # check: error "TypeError"
    options:
      - id: 'a'
        text: 'Muestra `(1, 7)`.'
      - id: 'b'
        text: 'Muestra `(4, 7)`.'
      - id: 'c'
        text: 'Se detiene con `IndexError`.'
      - id: 'd'
        text: 'Se detiene con `TypeError`.'
    correctOptionId: 'd'
    explanation: >-
      Las tuplas son inmutables: no admiten asignar un elemento. El índice 0
      existe, por eso no es un `IndexError`.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`("solo")` crea una tupla de un elemento.'
    correctAnswer: false
    explanation: >-
      Lo que forma una tupla es la coma: hay que escribir `("solo",)`. Sin ella es
      una cadena entre paréntesis.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué muestra este programa?'
    code: |-
      nombres = ["Ana", "Luis"]
      puntos = [9, 7]

      for posicion, (nombre, punto) in enumerate(zip(nombres, puntos), start=1):
          print(f"{posicion}{nombre}{punto}", end=" ")
    codeLanguage: 'python'
    # check: output "1Ana9 2Luis7"
    options:
      - id: 'a'
        text: '`0Ana9 1Luis7`'
      - id: 'b'
        text: '`1Ana7 2Luis9`'
      - id: 'c'
        text: '`1Ana9 2Luis7`'
      - id: 'd'
        text: '`1Ana9 1Luis7`'
    correctOptionId: 'c'
    explanation: >-
      `zip` empareja los elementos en la misma posición y `enumerate` numera cada
      par empezando en 1.
---
