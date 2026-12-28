---
course: 'python'
lesson: 'clases-y-objetos'
slug: 'autoevaluacion-clases-y-objetos'
title: 'Self-assessment: Classes and objects'
description: 'Eleven questions about self, instance and class attributes, special methods and properties.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'In `anna.deposit(50)`, what does the `self` parameter of the method receive?'
    options:
      - id: 'a'
        text: 'The class `anna` was created from.'
      - id: 'b'
        text: 'The `anna` object.'
      - id: 'c'
        text: 'The number 50.'
      - id: 'd'
        text: 'The name of the method.'
    correctOptionId: 'b'
    explanation: >-
      Python passes as `self` the object the method is called on; 50 goes to the
      next parameter.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program show?'
    code: |-
      class Box:
          def __init__(self, total=0):
              self.total = total

          def add(self, n):
              self.total += n

      a = Box(10)
      b = Box()
      a.add(5)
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
      Each instance has its own attributes: adding to `a` does not affect `b`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What happens when this program runs?'
    code: |-
      class Greeting:
          def say():
              return "hello"

      print(Greeting().say())
    codeLanguage: 'python'
    # check: error "TypeError"
    options:
      - id: 'a'
        text: 'It stops with `TypeError`.'
      - id: 'b'
        text: 'It shows `hello`.'
      - id: 'c'
        text: 'It shows `None`.'
      - id: 'd'
        text: 'It stops with `SyntaxError`.'
    correctOptionId: 'a'
    explanation: >-
      `self` is missing. When called on an object, Python passes that object, but
      the method has no parameter to receive it.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program show?'
    code: |-
      class Token:
          total = 0

          def __init__(self):
              Token.total += 1

      a = Token()
      b = Token()
      print(a.total, Token.total)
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
      `total` is a shared class attribute. Each creation increments it, and it can
      be read from the class or from an instance.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'This program shows `[''x'']` because both objects share the list.'
    code: |-
      class Team:
          members = []

      a = Team()
      b = Team()
      a.members.append("x")
      print(b.members)
    codeLanguage: 'python'
    # check: prints "['x']"
    correctAnswer: true
    explanation: >-
      The list is in the class body. Data that belongs to each object is created
      in `__init__`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program show?'
    code: |-
      class Coin:
          def __str__(self):
              return "peso"

          def __repr__(self):
              return "Coin()"

      c = Coin()
      print(c, [c])
    codeLanguage: 'python'
    # check: output "peso [Coin()]"
    options:
      - id: 'a'
        text: '`peso [peso]`'
      - id: 'b'
        text: '`peso [Coin()]`'
      - id: 'c'
        text: '`Coin() [peso]`'
      - id: 'd'
        text: '`Coin() [Coin()]`'
    correctOptionId: 'b'
    explanation: >-
      `print` uses `__str__` for the object, but lists show their elements with
      `__repr__`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program show?'
    code: |-
      class Point:
          def __init__(self, x):
              self.x = x

      a = Point(1)
      b = Point(1)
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
      Without `__eq__`, `==` is true only for the same object. `c` is another
      name for `a`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'A leading underscore, as in `_balance`, prevents reading the attribute from outside the class.'
    correctAnswer: false
    explanation: >-
      It is only a convention meaning internal use. Python has no truly private
      attributes.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program show?'
    code: |-
      class Product:
          def __init__(self, price):
              self.price = price

          @property
          def price(self):
              return self._price

          @price.setter
          def price(self, value):
              if value < 0:
                  raise ValueError("negative price")
              self._price = value

      try:
          Product(-5)
      except ValueError as error:
          print(error)
    codeLanguage: 'python'
    # check: output "negative price"
    options:
      - id: 'a'
        text: '`-5`'
      - id: 'b'
        text: 'Nothing'
      - id: 'c'
        text: '`negative price`'
      - id: 'd'
        text: 'An uncaught traceback'
    correctOptionId: 'c'
    explanation: >-
      `self.price = price` inside `__init__` also goes through the setter, which
      raises the error that is caught.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What happens when this program runs?'
    code: |-
      class Square:
          def __init__(self, side):
              self.side = side

          @property
          def area(self):
              return self.side ** 2

      s = Square(3)
      s.area = 20
      print(s.area)
    codeLanguage: 'python'
    # check: error "AttributeError"
    options:
      - id: 'a'
        text: 'It shows `20`.'
      - id: 'b'
        text: 'It shows `9`.'
      - id: 'c'
        text: 'It stops with `ValueError`.'
      - id: 'd'
        text: 'It stops with `AttributeError`.'
    correctOptionId: 'd'
    explanation: >-
      A property without a setter is read-only: assigning to it raises
      `AttributeError`.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'To group a couple of values with no rules of their own, a tuple or a dictionary may be enough.'
    correctAnswer: true
    explanation: >-
      A class pays off when there are rules about the data or many objects with
      the same shape and behavior.
---
