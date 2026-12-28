---
course: 'python'
lesson: 'clases-y-objetos'
slug: 'autoevaluacion-clases-y-objetos'
title: 'Autoevaluación: Clases y objetos'
description: 'Once preguntas sobre self, atributos de instancia y de clase, métodos especiales y propiedades.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'En `ana.depositar(50)`, ¿qué recibe el parámetro `self` del método?'
    options:
      - id: 'a'
        text: 'La clase de la que se creó `ana`.'
      - id: 'b'
        text: 'El objeto `ana`.'
      - id: 'c'
        text: 'El número 50.'
      - id: 'd'
        text: 'El nombre del método.'
    correctOptionId: 'b'
    explanation: >-
      Python pasa como `self` el objeto sobre el que se llama el método; 50 va al
      parámetro siguiente.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Caja:
          def __init__(self, total=0):
              self.total = total

          def sumar(self, n):
              self.total += n

      a = Caja(10)
      b = Caja()
      a.sumar(5)
      print(a.total, b.total)
    codeLanguage: 'python'
    # check: output "15 0"
    options:
      - id: 'a'
        text: '`15 5`'
      - id: 'b'
        text: '`15 15`'
      - id: 'c'
        text: '`10 0`'
      - id: 'd'
        text: '`15 0`'
    correctOptionId: 'd'
    explanation: >-
      Cada instancia tiene sus propios atributos: sumar en `a` no afecta a `b`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      class Saludo:
          def decir():
              return "hola"

      print(Saludo().decir())
    codeLanguage: 'python'
    # check: error "TypeError"
    options:
      - id: 'a'
        text: 'Se detiene con `TypeError`.'
      - id: 'b'
        text: 'Muestra `hola`.'
      - id: 'c'
        text: 'Muestra `None`.'
      - id: 'd'
        text: 'Se detiene con `SyntaxError`.'
    correctOptionId: 'a'
    explanation: >-
      Falta `self`. Al llamar desde un objeto, Python le pasa ese objeto, pero el
      método no tiene ningún parámetro para recibirlo.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Ficha:
          total = 0

          def __init__(self):
              Ficha.total += 1

      a = Ficha()
      b = Ficha()
      print(a.total, Ficha.total)
    codeLanguage: 'python'
    # check: output "2 2"
    options:
      - id: 'a'
        text: '`1 2`'
      - id: 'b'
        text: '`1 1`'
      - id: 'c'
        text: '`2 2`'
      - id: 'd'
        text: '`0 2`'
    correctOptionId: 'c'
    explanation: >-
      `total` es un atributo de clase compartido. Cada creación lo incrementa y se
      puede leer desde la clase o desde una instancia.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Este programa muestra `[''x'']`, porque ambos objetos comparten la lista.'
    code: |-
      class Equipo:
          miembros = []

      a = Equipo()
      b = Equipo()
      a.miembros.append("x")
      print(b.miembros)
    codeLanguage: 'python'
    # check: prints "['x']"
    correctAnswer: true
    explanation: >-
      La lista está en el cuerpo de la clase. Los datos propios de cada objeto se
      crean en `__init__`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Moneda:
          def __str__(self):
              return "peso"

          def __repr__(self):
              return "Moneda()"

      m = Moneda()
      print(m, [m])
    codeLanguage: 'python'
    # check: output "peso [Moneda()]"
    options:
      - id: 'a'
        text: '`peso [peso]`'
      - id: 'b'
        text: '`peso [Moneda()]`'
      - id: 'c'
        text: '`Moneda() [peso]`'
      - id: 'd'
        text: '`Moneda() [Moneda()]`'
    correctOptionId: 'b'
    explanation: >-
      `print` usa `__str__` para el objeto, pero las listas muestran sus elementos
      con `__repr__`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Punto:
          def __init__(self, x):
              self.x = x

      a = Punto(1)
      b = Punto(1)
      c = a
      print(a == b, a == c)
    codeLanguage: 'python'
    # check: output "False True"
    options:
      - id: 'a'
        text: '`False True`'
      - id: 'b'
        text: '`True True`'
      - id: 'c'
        text: '`False False`'
      - id: 'd'
        text: '`True False`'
    correctOptionId: 'a'
    explanation: >-
      Sin `__eq__`, `==` solo es verdadero si es el mismo objeto. `c` es otro
      nombre de `a`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Un guion bajo inicial, como en `_saldo`, impide leer el atributo desde fuera de la clase.'
    correctAnswer: false
    explanation: >-
      Es solo una convención que indica uso interno. Python no tiene atributos
      privados reales.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Producto:
          def __init__(self, precio):
              self.precio = precio

          @property
          def precio(self):
              return self._precio

          @precio.setter
          def precio(self, valor):
              if valor < 0:
                  raise ValueError("precio negativo")
              self._precio = valor

      try:
          Producto(-5)
      except ValueError as error:
          print(error)
    codeLanguage: 'python'
    # check: output "precio negativo"
    options:
      - id: 'a'
        text: '`-5`'
      - id: 'b'
        text: 'Nada'
      - id: 'c'
        text: '`precio negativo`'
      - id: 'd'
        text: 'Un traceback sin capturar'
    correctOptionId: 'c'
    explanation: >-
      `self.precio = precio` dentro de `__init__` también pasa por el setter, que
      lanza el error capturado.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      class Cuadrado:
          def __init__(self, lado):
              self.lado = lado

          @property
          def area(self):
              return self.lado ** 2

      c = Cuadrado(3)
      c.area = 20
      print(c.area)
    codeLanguage: 'python'
    # check: error "AttributeError"
    options:
      - id: 'a'
        text: 'Muestra `20`.'
      - id: 'b'
        text: 'Muestra `9`.'
      - id: 'c'
        text: 'Se detiene con `ValueError`.'
      - id: 'd'
        text: 'Se detiene con `AttributeError`.'
    correctOptionId: 'd'
    explanation: >-
      Una propiedad sin setter es de solo lectura: asignarle un valor lanza
      `AttributeError`.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Para agrupar un par de valores sin reglas propias, una tupla o un diccionario pueden ser suficientes.'
    correctAnswer: true
    explanation: >-
      Una clase conviene cuando hay reglas sobre los datos o muchos objetos con la
      misma forma y comportamiento.
---
