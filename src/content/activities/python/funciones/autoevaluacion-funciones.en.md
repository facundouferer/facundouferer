---
course: 'python'
lesson: 'funciones'
slug: 'autoevaluacion-funciones'
title: 'Self-assessment: Functions'
description: 'Eleven questions about def and return, kinds of arguments, variable scope, mutable default values and lambda.'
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
      def double(n):
          print(n * 2)

      result = double(3)
      print(result)
    codeLanguage: 'python'
    # check: output "6\nNone"
    options:
      - id: 'a'
        text: '`6` and then `6`'
      - id: 'b'
        text: '`6` and then `None`'
      - id: 'c'
        text: 'Only `6`'
      - id: 'd'
        text: 'Only `None`'
    correctOptionId: 'b'
    explanation: >-
      The function shows 6, but it has no `return`, so it returns `None`. Showing
      is not the same as returning.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'Defining a function with `def` runs its block once right away.'
    correctAnswer: false
    explanation: >-
      Defining only creates the function. The block runs when you call it with
      parentheses.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program show?'
    code: |-
      def total(price, shipping=500, discount=0):
          return price + shipping - discount

      print(total(1000, discount=200))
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
      `shipping` uses its default, 500, and `discount` is passed by name:
      1000 + 500 - 200.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program show?'
    code: |-
      def summary(title, *values):
          return f"{title}: {len(values)} {sum(values)}"

      print(summary("Grades", 7, 9))
    codeLanguage: 'python'
    # check: output "Grades: 2 16"
    options:
      - id: 'a'
        text: '`Grades: 2 16`'
      - id: 'b'
        text: '`Grades: 3 16`'
      - id: 'c'
        text: '`Grades: 1 7`'
      - id: 'd'
        text: '`Grades: 2 9`'
    correctOptionId: 'a'
    explanation: >-
      `title` takes the first argument and `*values` gathers the rest in the tuple
      `(7, 9)`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      points = 10

      def reset():
          points = 0
          return points

      print(reset(), points)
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
      Assigning inside the function creates a local variable. The global one is
      still 10.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program show?'
    code: |-
      def add(x, items=[]):
          items.append(x)
          return items

      add(1)
      print(add(2))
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
      The default value is created only once, when the function is defined, and
      the calls share the list. Use `None` as a marker to avoid it.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'This program shows `[1, 2]`: the function changed the outer list.'
    code: |-
      def extend_it(items):
          items.append(2)

      data = [1]
      extend_it(data)
      print(data)
    codeLanguage: 'python'
    # check: prints "[1, 2]"
    correctAnswer: true
    explanation: >-
      Mutable objects are not copied when passed as arguments: the parameter and
      `data` refer to the same list.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program show?'
    code: |-
      items = [("a", 3), ("b", 1), ("c", 2)]
      print(min(items, key=lambda pair: pair[1]))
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
      The `lambda` says to compare by the second value, but `min` returns the
      whole element.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'In `sorted(products, key=price_of)`, why is `price_of` written without parentheses?'
    options:
      - id: 'a'
        text: 'Because you pass the function, not the result of calling it.'
      - id: 'b'
        text: 'Because one-parameter functions are called without parentheses.'
      - id: 'c'
        text: 'Because `key` turns the name into a text string.'
      - id: 'd'
        text: 'Because `sorted` defines the function again before using it.'
    correctOptionId: 'a'
    explanation: >-
      A function is a value and can be passed to another one. `sorted` calls it
      later, once per element.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program show?'
    code: |-
      def configure(**options):
          return options.get("mode", "light"), len(options)

      print(configure(size=12))
    codeLanguage: 'python'
    # check: output "('light', 1)"
    options:
      - id: 'a'
        text: '`(''light'', 0)`'
      - id: 'b'
        text: '`(12, 1)`'
      - id: 'c'
        text: '`(''light'', 1)`'
      - id: 'd'
        text: '`(None, 1)`'
    correctOptionId: 'c'
    explanation: >-
      `**options` receives the named arguments in a dictionary. It has no `mode`
      key, so `get` gives the default.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Parameters with a default value must be written before the required ones.'
    correctAnswer: false
    explanation: >-
      It is the other way round: required ones first, then those with a default.
---
