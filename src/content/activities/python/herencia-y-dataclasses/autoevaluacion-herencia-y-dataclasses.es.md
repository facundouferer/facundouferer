---
course: 'python'
lesson: 'herencia-y-dataclasses'
slug: 'autoevaluacion-herencia-y-dataclasses'
title: 'Autoevaluación: Herencia y dataclasses'
description: 'Once preguntas sobre subclases y super, polimorfismo, composición y clases de datos con dataclass.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Empleado:
          def pago(self):
              return 100

          def informe(self):
              return f"Cobra {self.pago()}"

      class Gerente(Empleado):
          def pago(self):
              return super().pago() + 50

      print(Gerente().informe())
    codeLanguage: 'python'
    # check: output "Cobra 150"
    options:
      - id: 'a'
        text: '`Cobra 100`'
      - id: 'b'
        text: '`Cobra 50`'
      - id: 'c'
        text: '`Cobra 150`'
      - id: 'd'
        text: '`Cobra 250`'
    correctOptionId: 'c'
    explanation: >-
      `informe` es heredado, pero llama al `pago` del objeto, que es el redefinido.
      `super().pago()` aporta los 100 de la base.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      class Animal:
          def __init__(self, nombre):
              self.nombre = nombre

      class Perro(Animal):
          def __init__(self, nombre, raza):
              self.raza = raza

      print(Perro("Toto", "caniche").nombre)
    codeLanguage: 'python'
    # check: error "AttributeError"
    options:
      - id: 'a'
        text: 'Se detiene con `AttributeError`.'
      - id: 'b'
        text: 'Muestra `Toto`.'
      - id: 'c'
        text: 'Muestra `None`.'
      - id: 'd'
        text: 'Se detiene con `NameError`.'
    correctOptionId: 'a'
    explanation: >-
      El `__init__` redefinido no llama a `super().__init__(nombre)`, así que el
      atributo `nombre` nunca se crea.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Cuál de estas relaciones conviene modelar con composición?'
    options:
      - id: 'a'
        text: 'Un gerente es un empleado.'
      - id: 'b'
        text: 'Un cuadrado es una figura.'
      - id: 'c'
        text: 'Un gato es un animal.'
      - id: 'd'
        text: 'Un auto tiene un motor.'
    correctOptionId: 'd'
    explanation: >-
      La composición expresa «tiene un»: el auto guarda un motor como atributo y
      delega en él. La herencia expresa «es un».
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Para recorrer objetos y llamar a `sonido()` en cada uno, sus clases no necesitan heredar de una base común.'
    correctAnswer: true
    explanation: >-
      Con *duck typing* basta con que cada objeto tenga el método que se
      necesita.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      from dataclasses import dataclass

      @dataclass
      class Libro:
          titulo: str
          paginas: int = 0

      print(Libro("Ficciones"))
    codeLanguage: 'python'
    # check: output "Libro(titulo='Ficciones', paginas=0)"
    options:
      - id: 'a'
        text: '`Libro(''Ficciones'', 0)`'
      - id: 'b'
        text: '`Libro(titulo=''Ficciones'', paginas=0)`'
      - id: 'c'
        text: '`Libro(titulo=''Ficciones'')`'
      - id: 'd'
        text: '`Ficciones 0`'
    correctOptionId: 'b'
    explanation: >-
      `@dataclass` genera un `__repr__` con el nombre de la clase y todos los
      campos, incluidos los que usan su valor por defecto.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      from dataclasses import dataclass

      @dataclass
      class Punto:
          x: int
          y: int

      a = Punto(1, 2)
      b = Punto(1, 2)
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
      La dataclass genera un `__eq__` que compara los campos. `is` pregunta si es
      el mismo objeto, y son dos.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué ocurre al ejecutar este programa?'
    code: |-
      from dataclasses import dataclass

      @dataclass(frozen=True)
      class Version:
          mayor: int

      v = Version(3)
      v.mayor = 4
      print(v.mayor)
    codeLanguage: 'python'
    # check: error "FrozenInstanceError"
    options:
      - id: 'a'
        text: 'Muestra `4`.'
      - id: 'b'
        text: 'Muestra `3`.'
      - id: 'c'
        text: 'Se detiene con `ValueError`.'
      - id: 'd'
        text: 'Se detiene con `FrozenInstanceError`.'
    correctOptionId: 'd'
    explanation: >-
      `frozen=True` impide reasignar atributos y lo informa con
      `FrozenInstanceError`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Una anotación como `edad: int` en una dataclass hace que Python rechace un texto al crear el objeto.'
    correctAnswer: false
    explanation: >-
      Python no verifica los tipos anotados al ejecutar. Para validar se puede
      usar `__post_init__`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Cómo se declara un campo de lista vacía, distinta en cada instancia?'
    options:
      - id: 'a'
        text: '`etiquetas: list = []`'
      - id: 'b'
        text: '`etiquetas = []`'
      - id: 'c'
        text: '`etiquetas: list = field(default_factory=list)`'
      - id: 'd'
        text: '`etiquetas: list = field(default=[])`'
    correctOptionId: 'c'
    explanation: >-
      `default_factory` llama a `list` para cada instancia. Un valor por defecto
      de lista se rechaza con `ValueError`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa?'
    code: |-
      from dataclasses import dataclass

      @dataclass
      class Nota:
          valor: int

          def __post_init__(self):
              if self.valor > 10:
                  self.valor = 10

      print(Nota(15).valor, Nota(7).valor)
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
      `__post_init__` se ejecuta después del `__init__` generado y puede ajustar o
      validar los campos.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Con `@dataclass(order=True)`, las comparaciones siguen el orden en que se declararon los campos.'
    correctAnswer: true
    explanation: >-
      Primero se compara el primer campo y, si es igual, el siguiente.
---
