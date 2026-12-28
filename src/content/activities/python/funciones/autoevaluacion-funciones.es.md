---
course: 'python'
lesson: 'funciones'
slug: 'autoevaluacion-funciones'
title: 'Autoevaluación: Funciones'
description: 'Once preguntas sobre def y return, tipos de argumentos, alcance de variables, valores por defecto mutables y lambda.'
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
      def doblar(n):
          print(n * 2)

      resultado = doblar(3)
      print(resultado)
    codeLanguage: 'python'
    # check: output "6\nNone"
    options:
      - id: 'a'
        text: '`6` y después `6`'
      - id: 'b'
        text: '`6` y después `None`'
      - id: 'c'
        text: 'Solo `6`'
      - id: 'd'
        text: 'Solo `None`'
    correctOptionId: 'b'
    explanation: >-
      La función muestra el 6, pero no tiene `return`, así que devuelve `None`.
      Mostrar no es lo mismo que devolver.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'Al definir una función con `def`, su bloque se ejecuta una vez de inmediato.'
    correctAnswer: false
    explanation: >-
      Definir solo crea la función. El bloque se ejecuta cuando se la llama con
      paréntesis.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    code: |-
      def total(precio, envio=500, descuento=0):
          return precio + envio - descuento

      print(total(1000, descuento=200))
    codeLanguage: 'python'
    # check: output "1300"
    options:
      - id: 'a'
        text: '`800`'
      - id: 'b'
        text: '`1200`'
      - id: 'c'
        text: '`1500`'
      - id: 'd'
        text: '`1300`'
    correctOptionId: 'd'
    explanation: >-
      `envio` usa su valor por defecto, 500, y `descuento` se pasa por nombre:
      1000 + 500 - 200.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      def resumen(titulo, *valores):
          return f"{titulo}: {len(valores)} {sum(valores)}"

      print(resumen("Notas", 7, 9))
    codeLanguage: 'python'
    # check: output "Notas: 2 16"
    options:
      - id: 'a'
        text: '`Notas: 2 16`'
      - id: 'b'
        text: '`Notas: 3 16`'
      - id: 'c'
        text: '`Notas: 1 7`'
      - id: 'd'
        text: '`Notas: 2 9`'
    correctOptionId: 'a'
    explanation: >-
      `titulo` toma el primer argumento y `*valores` reúne los restantes en la
      tupla `(7, 9)`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      puntos = 10

      def reiniciar():
          puntos = 0
          return puntos

      print(reiniciar(), puntos)
    codeLanguage: 'python'
    # check: output "0 10"
    options:
      - id: 'a'
        text: '`0 0`'
      - id: 'b'
        text: '`10 10`'
      - id: 'c'
        text: '`0 10`'
      - id: 'd'
        text: '`10 0`'
    correctOptionId: 'c'
    explanation: >-
      Asignar dentro de la función crea una variable local. La global sigue
      valiendo 10.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      def sumar(x, items=[]):
          items.append(x)
          return items

      sumar(1)
      print(sumar(2))
    codeLanguage: 'python'
    # check: output "[1, 2]"
    options:
      - id: 'a'
        text: '`[2]`'
      - id: 'b'
        text: '`[1, 2]`'
      - id: 'c'
        text: '`[1]`'
      - id: 'd'
        text: '`[2, 1]`'
    correctOptionId: 'b'
    explanation: >-
      El valor por defecto se crea una sola vez, al definir la función, y las
      llamadas comparten la lista. Se evita usando `None` como marca.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Este programa muestra `[1, 2]`: la función modificó la lista de afuera.'
    code: |-
      def extender(lista):
          lista.append(2)

      datos = [1]
      extender(datos)
      print(datos)
    codeLanguage: 'python'
    # check: prints "[1, 2]"
    correctAnswer: true
    explanation: >-
      Los objetos mutables no se copian al pasarlos como argumento: el parámetro y
      `datos` se refieren a la misma lista.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    code: |-
      items = [("a", 3), ("b", 1), ("c", 2)]
      print(min(items, key=lambda par: par[1]))
    codeLanguage: 'python'
    # check: output "('b', 1)"
    options:
      - id: 'a'
        text: '`(''a'', 3)`'
      - id: 'b'
        text: '`(''c'', 2)`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: '`(''b'', 1)`'
    correctOptionId: 'd'
    explanation: >-
      La `lambda` indica que se compare por el segundo valor, pero `min` devuelve
      el elemento completo.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'En `sorted(productos, key=precio_de)`, ¿por qué `precio_de` va sin paréntesis?'
    options:
      - id: 'a'
        text: 'Porque se entrega la función, no el resultado de llamarla.'
      - id: 'b'
        text: 'Porque las funciones de un parámetro se llaman sin paréntesis.'
      - id: 'c'
        text: 'Porque `key` convierte el nombre en una cadena de texto.'
      - id: 'd'
        text: 'Porque `sorted` vuelve a definir la función antes de usarla.'
    correctOptionId: 'a'
    explanation: >-
      Una función es un valor y puede pasarse a otra. `sorted` la llama después,
      una vez por cada elemento.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa?'
    code: |-
      def configurar(**opciones):
          return opciones.get("modo", "claro"), len(opciones)

      print(configurar(tamano=12))
    codeLanguage: 'python'
    # check: output "('claro', 1)"
    options:
      - id: 'a'
        text: '`(''claro'', 0)`'
      - id: 'b'
        text: '`(12, 1)`'
      - id: 'c'
        text: '`(''claro'', 1)`'
      - id: 'd'
        text: '`(None, 1)`'
    correctOptionId: 'c'
    explanation: >-
      `**opciones` recibe los argumentos con nombre en un diccionario. No tiene la
      clave `modo`, así que `get` da el valor por defecto.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Los parámetros con valor por defecto deben escribirse antes que los obligatorios.'
    correctAnswer: false
    explanation: >-
      Es al revés: primero los obligatorios y después los que tienen valor por
      defecto.
---
