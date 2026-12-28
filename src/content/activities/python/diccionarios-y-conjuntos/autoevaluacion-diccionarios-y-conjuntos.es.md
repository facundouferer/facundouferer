---
course: 'python'
lesson: 'diccionarios-y-conjuntos'
slug: 'autoevaluacion-diccionarios-y-conjuntos'
title: 'Autoevaluación: Diccionarios y conjuntos'
description: 'Once preguntas sobre claves y valores, claves que no existen, recorridos, conteos y operaciones de conjuntos.'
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
      ficha = {"nombre": "Marta", "edad": 41}
      ficha["edad"] = 42
      ficha["ciudad"] = "Salta"
      print(len(ficha), ficha["edad"])
    codeLanguage: 'python'
    # check: output "3 42"
    options:
      - id: 'a'
        text: '`4 42`'
      - id: 'b'
        text: '`3 41`'
      - id: 'c'
        text: '`3 42`'
      - id: 'd'
        text: '`2 42`'
    correctOptionId: 'c'
    explanation: >-
      Asignar a una clave existente reemplaza su valor y a una nueva la agrega.
      Las claves no se repiten.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      precios = {"pan": 900}
      print(precios["queso"])
    codeLanguage: 'python'
    # check: error "KeyError"
    options:
      - id: 'a'
        text: 'Se detiene con `KeyError`.'
      - id: 'b'
        text: 'Muestra `None`.'
      - id: 'c'
        text: 'Muestra `0`.'
      - id: 'd'
        text: 'Se detiene con `IndexError`.'
    correctOptionId: 'a'
    explanation: >-
      Leer con corchetes una clave ausente produce `KeyError`. Para evitarlo se
      usa `get` o se comprueba antes con `in`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    code: |-
      precios = {"pan": 900}
      print(precios.get("queso", 0), len(precios))
    codeLanguage: 'python'
    # check: output "0 1"
    options:
      - id: 'a'
        text: '`None 1`'
      - id: 'b'
        text: '`0 2`'
      - id: 'c'
        text: '`900 1`'
      - id: 'd'
        text: '`0 1`'
    correctOptionId: 'd'
    explanation: >-
      `get` devuelve el valor por defecto indicado y no modifica el diccionario.
  - kind: 'true-false'
    id: 'q4'
    prompt: '`"Ana" in agenda` busca `"Ana"` entre los valores del diccionario `agenda`.'
    correctAnswer: false
    explanation: >-
      `in` busca entre las claves. Para buscar entre los valores se usa
      `agenda.values()`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      stock = {"clavos": 0, "tuercas": 45}

      for producto, cantidad in stock.items():
          if cantidad == 0:
              print(producto)
    codeLanguage: 'python'
    # check: output "clavos"
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`clavos`'
      - id: 'c'
        text: '`tuercas`'
      - id: 'd'
        text: '`(''clavos'', 0)`'
    correctOptionId: 'b'
    explanation: >-
      `items` entrega pares, que aquí se desempaquetan en `producto` y
      `cantidad`. Solo se muestra el nombre del que tiene 0.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      conteo = {}

      for letra in "anana":
          conteo[letra] = conteo.get(letra, 0) + 1

      print(conteo)
    codeLanguage: 'python'
    # check: output "{'a': 3, 'n': 2}"
    options:
      - id: 'a'
        text: '`{''a'': 3, ''n'': 2}`'
      - id: 'b'
        text: '`{''a'': 1, ''n'': 1}`'
      - id: 'c'
        text: '`{''n'': 2, ''a'': 3}`'
      - id: 'd'
        text: '`{''a'': 2, ''n'': 3}`'
    correctOptionId: 'a'
    explanation: >-
      Cada vuelta suma 1 a la cuenta de la letra, partiendo de 0. El diccionario
      conserva el orden en que se insertaron las claves: primero `a`.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`{}` crea un conjunto vacío.'
    correctAnswer: false
    explanation: >-
      `{}` es un diccionario vacío. El conjunto vacío se crea con `set()`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    code: |-
      base = {"tema": "claro", "idioma": "es"}
      propios = {"tema": "oscuro"}
      print(base | propios)
    codeLanguage: 'python'
    # check: output "{'tema': 'oscuro', 'idioma': 'es'}"
    options:
      - id: 'a'
        text: '`{''tema'': ''claro'', ''idioma'': ''es''}`'
      - id: 'b'
        text: '`{''tema'': ''oscuro''}`'
      - id: 'c'
        text: '`{''tema'': ''oscuro'', ''idioma'': ''es''}`'
      - id: 'd'
        text: '`{''idioma'': ''es''}`'
    correctOptionId: 'c'
    explanation: >-
      `|` une los dos diccionarios y, ante una clave repetida, gana el de la
      derecha.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    code: |-
      visitas = ["ana", "sol", "ana", "ana"]
      print(len(visitas), len(set(visitas)))
    codeLanguage: 'python'
    # check: output "4 2"
    options:
      - id: 'a'
        text: '`4 4`'
      - id: 'b'
        text: '`4 2`'
      - id: 'c'
        text: '`2 2`'
      - id: 'd'
        text: '`4 1`'
    correctOptionId: 'b'
    explanation: >-
      Un conjunto no guarda duplicados: quedan `ana` y `sol`. La lista original no
      cambia.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa?'
    code: |-
      a = {1, 2, 3}
      b = {2, 3, 4}
      print(sorted(a - b))
    codeLanguage: 'python'
    # check: output "[1]"
    options:
      - id: 'a'
        text: '`[2, 3]`'
      - id: 'b'
        text: '`[1, 4]`'
      - id: 'c'
        text: '`[4]`'
      - id: 'd'
        text: '`[1]`'
    correctOptionId: 'd'
    explanation: >-
      La diferencia deja los elementos de `a` que no están en `b`. `[1, 4]` sería
      la diferencia simétrica, con `^`.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Una tupla como `(3, 5)` puede usarse como clave de un diccionario.'
    correctAnswer: true
    explanation: >-
      Las claves deben ser inmutables, y una tupla de números lo es. Una lista, en
      cambio, produce `TypeError`.
---
