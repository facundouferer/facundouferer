---
course: 'python'
lesson: 'tipado-y-pruebas'
slug: 'autoevaluacion-tipado-y-pruebas'
title: 'Self-assessment: Type hints and testing'
description: 'Eleven questions about type hints, type checkers, tests with unittest, setUp and what is worth testing.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this program show?'
    code: |-
      def double(number: int) -> int:
          return number * 2

      print(double("ok"))
    codeLanguage: 'python'
    # check: output "okok"
    options:
      - id: 'a'
        text: 'A `TypeError` because of the annotation'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`ok 2`'
      - id: 'd'
        text: '`okok`'
    correctOptionId: 'd'
    explanation: >-
      Python does not check annotations at run time: the string is repeated with
      `*`.
  - kind: 'true-false'
    id: 'q2'
    prompt: '`mypy` can point out a wrong type without you running the program.'
    correctAnswer: true
    explanation: >-
      A checker such as `mypy` or `pyright` analyzes the code and its annotations
      before execution.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does `-> float | None` mean in a function definition?'
    options:
      - id: 'a'
        text: 'It returns either a `float` or `None`.'
      - id: 'b'
        text: 'It receives an optional `float`.'
      - id: 'c'
        text: 'It turns `None` into a `float`.'
      - id: 'd'
        text: 'It never returns any value.'
    correctOptionId: 'a'
    explanation: >-
      The arrow describes the return value and `|` separates the possible types. A
      checker makes you handle the `None` case.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Which annotation describes a dictionary such as `{"bread": 4}`?'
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
      In `dict` the first type is that of the keys and the second that of the
      values.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'How many tests does `unittest` run in this file?'
    code: |-
      import unittest

      class Tests(unittest.TestCase):
          def test_add(self):
              self.assertEqual(1 + 1, 2)

          def check_subtract(self):
              self.assertEqual(2 - 1, 1)

      if __name__ == "__main__":
          unittest.main()
    codeLanguage: 'python'
    # check: run
    options:
      - id: 'a'
        text: 'None'
      - id: 'b'
        text: 'One'
      - id: 'c'
        text: 'Two'
      - id: 'd'
        text: 'Three'
    correctOptionId: 'b'
    explanation: >-
      Only methods whose name starts with `test_` are run. `check_subtract` is
      ignored.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'This test fails. Which assertion fits this case?'
    code: |-
      import unittest

      class Tests(unittest.TestCase):
          def test_add(self):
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
      Decimals are stored approximately. `assertAlmostEqual` compares with a
      tolerance.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`setUp` runs only once, before all the tests of the class.'
    correctAnswer: false
    explanation: >-
      It runs before every test, so that they do not depend on each other.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'In the output of `unittest`, what does an `E` mean?'
    options:
      - id: 'a'
        text: 'A test that passed.'
      - id: 'b'
        text: 'An assertion that did not hold.'
      - id: 'c'
        text: 'An unexpected exception during the test.'
      - id: 'd'
        text: 'A test with no assertion at all.'
    correctOptionId: 'c'
    explanation: >-
      `.` is a passing test, `F` an assertion failure and `E` an error caused by
      an unexpected exception.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What is the result of this test?'
    code: |-
      import unittest

      def divide(a, b):
          if b == 0:
              raise ValueError("zero divisor")
          return a / b

      class Tests(unittest.TestCase):
          def test_zero(self):
              with self.assertRaises(ValueError):
                  divide(1, 0)

      if __name__ == "__main__":
          unittest.main()
    codeLanguage: 'python'
    # check: run
    options:
      - id: 'a'
        text: 'It fails, because an exception is raised.'
      - id: 'b'
        text: 'It passes, because the expected exception was raised.'
      - id: 'c'
        text: 'It errors, because an `except` is missing.'
      - id: 'd'
        text: 'It does not run, because it has no `assertEqual`.'
    correctOptionId: 'b'
    explanation: >-
      `assertRaises` checks that the block raises that exception: if it does, the
      test succeeds.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`python -m unittest` runs the tests of the `test_*.py` files of the project.'
    correctAnswer: true
    explanation: >-
      With no other arguments, it looks for the test files and runs them all.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'You found a bug in a function. According to the lesson, what should you do first?'
    options:
      - id: 'a'
        text: 'Fix it and delete the old tests.'
      - id: 'b'
        text: 'Add annotations so that Python prevents it.'
      - id: 'c'
        text: 'Test again only the case that already works.'
      - id: 'd'
        text: 'Write a test that reproduces it and see it fail.'
    correctOptionId: 'd'
    explanation: >-
      The failing test confirms the problem; then you fix it and it is protected
      against coming back.
---
