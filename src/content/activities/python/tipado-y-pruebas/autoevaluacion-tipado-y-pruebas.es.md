---
course: 'python'
lesson: 'tipado-y-pruebas'
slug: 'autoevaluacion-tipado-y-pruebas'
title: 'Autoevaluación: Tipado y pruebas'
description: 'Once preguntas sobre anotaciones de tipo, verificadores, pruebas con unittest, setUp y qué conviene probar.'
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
      def doble(numero: int) -> int:
          return numero * 2

      print(doble("ok"))
    codeLanguage: 'python'
    # check: output "okok"
    options:
      - id: 'a'
        text: 'Un `TypeError` por la anotación'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`ok 2`'
      - id: 'd'
        text: '`okok`'
    correctOptionId: 'd'
    explanation: >-
      Python no comprueba las anotaciones al ejecutar: la cadena se repite con
      `*`.
  - kind: 'true-false'
    id: 'q2'
    prompt: '`mypy` puede señalar un tipo incorrecto sin que tengas que ejecutar el programa.'
    correctAnswer: true
    explanation: >-
      Un verificador como `mypy` o `pyright` analiza el código y sus anotaciones
      antes de la ejecución.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué indica `-> float | None` en la definición de una función?'
    options:
      - id: 'a'
        text: 'Que devuelve un `float` o bien `None`.'
      - id: 'b'
        text: 'Que recibe un `float` opcional.'
      - id: 'c'
        text: 'Que convierte `None` en un `float`.'
      - id: 'd'
        text: 'Que nunca devuelve ningún valor.'
    correctOptionId: 'a'
    explanation: >-
      La flecha describe el retorno y `|` separa los tipos posibles. Un
      verificador te obliga a contemplar el caso `None`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué anotación describe un diccionario como `{"pan": 4}`?'
    options:
      - id: 'a'
        text: '`list[str, int]`'
      - id: 'b'
        text: '`dict[int, str]`'
      - id: 'c'
        text: '`dict[str, int]`'
      - id: 'd'
        text: '`tuple[str, int]`'
    correctOptionId: 'c'
    explanation: >-
      En `dict` el primer tipo es el de las claves y el segundo el de los valores.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Cuántas pruebas ejecuta `unittest` en este archivo?'
    code: |-
      import unittest

      class Pruebas(unittest.TestCase):
          def test_suma(self):
              self.assertEqual(1 + 1, 2)

          def comprobar_resta(self):
              self.assertEqual(2 - 1, 1)

      if __name__ == "__main__":
          unittest.main()
    codeLanguage: 'python'
    # check: run
    options:
      - id: 'a'
        text: 'Ninguna'
      - id: 'b'
        text: 'Una'
      - id: 'c'
        text: 'Dos'
      - id: 'd'
        text: 'Tres'
    correctOptionId: 'b'
    explanation: >-
      Solo se ejecutan los métodos cuyo nombre empieza con `test_`.
      `comprobar_resta` se ignora.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Esta prueba falla. ¿Qué aserción conviene usar para este caso?'
    code: |-
      import unittest

      class Pruebas(unittest.TestCase):
          def test_suma(self):
              self.assertEqual(0.1 + 0.2, 0.3)

      if __name__ == "__main__":
          unittest.main()
    codeLanguage: 'python'
    # check: error "AssertionError"
    options:
      - id: 'a'
        text: '`assertAlmostEqual`'
      - id: 'b'
        text: '`assertTrue`'
      - id: 'c'
        text: '`assertRaises`'
      - id: 'd'
        text: '`assertFalse`'
    correctOptionId: 'a'
    explanation: >-
      Los decimales se guardan de forma aproximada. `assertAlmostEqual` compara
      con una tolerancia.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`setUp` se ejecuta una sola vez antes de todas las pruebas de la clase.'
    correctAnswer: false
    explanation: >-
      Se ejecuta antes de cada prueba, para que no dependan entre sí.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'En la salida de `unittest`, ¿qué indica una `E`?'
    options:
      - id: 'a'
        text: 'Una prueba superada.'
      - id: 'b'
        text: 'Una aserción que no se cumplió.'
      - id: 'c'
        text: 'Una excepción inesperada durante la prueba.'
      - id: 'd'
        text: 'Una prueba sin ninguna aserción.'
    correctOptionId: 'c'
    explanation: >-
      `.` es una prueba superada, `F` un fallo de aserción y `E` un error por una
      excepción inesperada.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué resultado tiene esta prueba?'
    code: |-
      import unittest

      def dividir(a, b):
          if b == 0:
              raise ValueError("divisor cero")
          return a / b

      class Pruebas(unittest.TestCase):
          def test_cero(self):
              with self.assertRaises(ValueError):
                  dividir(1, 0)

      if __name__ == "__main__":
          unittest.main()
    codeLanguage: 'python'
    # check: run
    options:
      - id: 'a'
        text: 'Falla, porque se lanza una excepción.'
      - id: 'b'
        text: 'Pasa, porque se lanzó la excepción esperada.'
      - id: 'c'
        text: 'Da error, porque falta un `except`.'
      - id: 'd'
        text: 'No se ejecuta, porque no usa `assertEqual`.'
    correctOptionId: 'b'
    explanation: >-
      `assertRaises` comprueba que el bloque lance esa excepción: si la lanza, la
      prueba es exitosa.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`python -m unittest` ejecuta las pruebas de los archivos `test_*.py` del proyecto.'
    correctAnswer: true
    explanation: >-
      Sin más argumentos, busca los archivos de prueba y los ejecuta todos.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Encontraste un error en una función. Según la lección, ¿qué conviene hacer primero?'
    options:
      - id: 'a'
        text: 'Corregirlo y borrar las pruebas viejas.'
      - id: 'b'
        text: 'Agregar anotaciones para que Python lo impida.'
      - id: 'c'
        text: 'Probar de nuevo solo el caso que ya funciona.'
      - id: 'd'
        text: 'Escribir una prueba que lo reproduzca y ver que falla.'
    correctOptionId: 'd'
    explanation: >-
      Con la prueba en rojo confirmas el problema; después lo corriges y queda
      protegido contra volver a aparecer.
---
