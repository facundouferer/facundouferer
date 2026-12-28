---
course: 'python'
lesson: 'herencia-y-dataclasses'
slug: 'autoevaluacion-herencia-y-dataclasses'
title: 'Self-assessment: Inheritance and dataclasses'
description: 'Eleven questions about subclasses and super, polymorphism, composition and data classes with dataclass.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this program show?'
    code: |-
      class Employee:
          def pay(self):
              return 100

          def report(self):
              return f"Earns {self.pay()}"

      class Manager(Employee):
          def pay(self):
              return super().pay() + 50

      print(Manager().report())
    codeLanguage: 'python'
    # check: output "Earns 150"
    options:
      - id: 'a'
        text: '`Earns 100`'
      - id: 'b'
        text: '`Earns 50`'
      - id: 'c'
        text: '`Earns 150`'
      - id: 'd'
        text: '`Earns 250`'
    correctOptionId: 'c'
    explanation: >-
      `report` is inherited, but it calls the object's `pay`, which is the
      overridden one. `super().pay()` provides the 100 of the base.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What happens when this program runs?'
    code: |-
      class Animal:
          def __init__(self, name):
              self.name = name

      class Dog(Animal):
          def __init__(self, name, breed):
              self.breed = breed

      print(Dog("Toto", "poodle").name)
    codeLanguage: 'python'
    # check: error "AttributeError"
    options:
      - id: 'a'
        text: 'It stops with `AttributeError`.'
      - id: 'b'
        text: 'It shows `Toto`.'
      - id: 'c'
        text: 'It shows `None`.'
      - id: 'd'
        text: 'It stops with `NameError`.'
    correctOptionId: 'a'
    explanation: >-
      The overriding `__init__` does not call `super().__init__(name)`, so the
      `name` attribute is never created.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Which of these relationships is better modeled with composition?'
    options:
      - id: 'a'
        text: 'A manager is an employee.'
      - id: 'b'
        text: 'A square is a shape.'
      - id: 'c'
        text: 'A cat is an animal.'
      - id: 'd'
        text: 'A car has an engine.'
    correctOptionId: 'd'
    explanation: >-
      Composition expresses "has a": the car keeps an engine as an attribute and
      delegates to it. Inheritance expresses "is a".
  - kind: 'true-false'
    id: 'q4'
    prompt: 'To loop over objects and call `sound()` on each, their classes do not need a common base class.'
    correctAnswer: true
    explanation: >-
      With duck typing it is enough for each object to have the method needed.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      from dataclasses import dataclass

      @dataclass
      class Book:
          title: str
          pages: int = 0

      print(Book("Fictions"))
    codeLanguage: 'python'
    # check: output "Book(title='Fictions', pages=0)"
    options:
      - id: 'a'
        text: '`Book(''Fictions'', 0)`'
      - id: 'b'
        text: '`Book(title=''Fictions'', pages=0)`'
      - id: 'c'
        text: '`Book(title=''Fictions'')`'
      - id: 'd'
        text: '`Fictions 0`'
    correctOptionId: 'b'
    explanation: >-
      `@dataclass` generates a `__repr__` with the class name and every field,
      including those using their default.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program show?'
    code: |-
      from dataclasses import dataclass

      @dataclass
      class Point:
          x: int
          y: int

      a = Point(1, 2)
      b = Point(1, 2)
      print(a == b, a is b)
    codeLanguage: 'python'
    # check: output "True False"
    options:
      - id: 'a'
        text: '`True False`'
      - id: 'b'
        text: '`True True`'
      - id: 'c'
        text: '`False False`'
      - id: 'd'
        text: '`False True`'
    correctOptionId: 'a'
    explanation: >-
      The dataclass generates an `__eq__` that compares the fields. `is` asks
      whether it is the same object, and there are two.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What happens when this program runs?'
    code: |-
      from dataclasses import dataclass

      @dataclass(frozen=True)
      class Version:
          major: int

      v = Version(3)
      v.major = 4
      print(v.major)
    codeLanguage: 'python'
    # check: error "FrozenInstanceError"
    options:
      - id: 'a'
        text: 'It shows `4`.'
      - id: 'b'
        text: 'It shows `3`.'
      - id: 'c'
        text: 'It stops with `ValueError`.'
      - id: 'd'
        text: 'It stops with `FrozenInstanceError`.'
    correctOptionId: 'd'
    explanation: >-
      `frozen=True` forbids reassigning attributes and reports it with
      `FrozenInstanceError`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'An annotation such as `age: int` in a dataclass makes Python reject a string when the object is created.'
    correctAnswer: false
    explanation: >-
      Python does not check annotated types at run time. To validate, you can use
      `__post_init__`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'How do you declare an empty list field that is different in each instance?'
    options:
      - id: 'a'
        text: '`tags: list = []`'
      - id: 'b'
        text: '`tags = []`'
      - id: 'c'
        text: '`tags: list = field(default_factory=list)`'
      - id: 'd'
        text: '`tags: list = field(default=[])`'
    correctOptionId: 'c'
    explanation: >-
      `default_factory` calls `list` for each instance. A list as a default value
      is rejected with `ValueError`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program show?'
    code: |-
      from dataclasses import dataclass

      @dataclass
      class Grade:
          value: int

          def __post_init__(self):
              if self.value > 10:
                  self.value = 10

      print(Grade(15).value, Grade(7).value)
    codeLanguage: 'python'
    # check: output "10 7"
    options:
      - id: 'a'
        text: '`15 7`'
      - id: 'b'
        text: '`10 7`'
      - id: 'c'
        text: '`10 10`'
      - id: 'd'
        text: '`15 10`'
    correctOptionId: 'b'
    explanation: >-
      `__post_init__` runs after the generated `__init__` and can adjust or
      validate the fields.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'With `@dataclass(order=True)`, comparisons follow the order in which the fields were declared.'
    correctAnswer: true
    explanation: >-
      The first field is compared first and, if equal, the next one.
---
