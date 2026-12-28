---
course: 'python'
lesson: 'variables-y-tipos-de-datos'
slug: 'autoevaluacion-variables-y-tipos-de-datos'
title: 'Self-assessment: Variables and data types'
description: 'Ten questions about assignment, valid names, the basic types, f-strings and type conversion.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this program show?'
    code: |-
      price = 100
      previous = price
      price = 150
      print(previous, price)
    codeLanguage: 'python'
    # check: output "100 150"
    options:
      - id: 'a'
        text: '`100 150`'
      - id: 'b'
        text: '`150 150`'
      - id: 'c'
        text: '`100 100`'
      - id: 'd'
        text: '`150 100`'
    correctOptionId: 'a'
    explanation: >-
      With `previous = price`, `previous` now refers to the value 100.
      Reassigning `price` moves only that label to another value.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Which is a valid variable name that also follows the Python convention?'
    options:
      - id: 'a'
        text: '`2nd_price`'
      - id: 'b'
        text: '`total price`'
      - id: 'c'
        text: '`total_price`'
      - id: 'd'
        text: '`class`'
    correctOptionId: 'c'
    explanation: >-
      `total_price` is in `snake_case`. A name cannot start with a digit or
      contain spaces, and `class` is a reserved word.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`age` and `Age` are two names for the same variable.'
    correctAnswer: false
    explanation: >-
      Python is case sensitive, so they are two different variables.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program show?'
    code: |-
      discount = None
      print(type(discount))
    codeLanguage: 'python'
    # check: output "<class 'NoneType'>"
    options:
      - id: 'a'
        text: '`<class ''str''>`'
      - id: 'b'
        text: '`<class ''bool''>`'
      - id: 'c'
        text: '`<class ''int''>`'
      - id: 'd'
        text: '`<class ''NoneType''>`'
    correctOptionId: 'd'
    explanation: >-
      `None` stands for the absence of a value and has its own type, `NoneType`.
      It is not zero, empty text or `False`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      total = 1234.5
      print(f"Total: ${total:.2f}")
    codeLanguage: 'python'
    # check: output "Total: $1234.50"
    options:
      - id: 'a'
        text: '`Total: $1234.5`'
      - id: 'b'
        text: '`Total: $1234.50`'
      - id: 'c'
        text: '`Total: ${total:.2f}`'
      - id: 'd'
        text: '`Total: $12.34`'
    correctOptionId: 'b'
    explanation: >-
      The `.2f` format shows two decimals. The `$` sign is outside the braces, so
      it is printed as is.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'This program shows `10`.'
    code: |-
      print(int(9.99))
    codeLanguage: 'python'
    # check: prints "9"
    correctAnswer: false
    explanation: >-
      `int` does not round: it drops the decimal part and gives `9`. Use `round`
      to round.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What happens when this program runs?'
    code: |-
      quantity = int("3.5")
      print(quantity)
    codeLanguage: 'python'
    # check: error "ValueError"
    options:
      - id: 'a'
        text: 'It shows `3`.'
      - id: 'b'
        text: 'It shows `4`.'
      - id: 'c'
        text: 'It stops with `ValueError`.'
      - id: 'd'
        text: 'It shows `3.5`.'
    correctOptionId: 'c'
    explanation: >-
      The text `"3.5"` does not represent an integer, so `int` cannot convert it.
      `int` drops the decimals of a `float`, not of a string.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program show?'
    code: |-
      print(bool(""), bool("0"), bool(0))
    codeLanguage: 'python'
    # check: output "False True False"
    options:
      - id: 'a'
        text: '`False True False`'
      - id: 'b'
        text: '`False False False`'
      - id: 'c'
        text: '`True True False`'
      - id: 'd'
        text: '`False True True`'
    correctOptionId: 'a'
    explanation: >-
      The empty string and the number zero give `False`. `"0"` is a string with
      one character, so it is not empty and gives `True`.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'If `units` is 4, `f"{units=}"` produces the text `units=4`.'
    correctAnswer: true
    explanation: >-
      The `=` inside the braces shows the name and the value, handy for checking
      what a variable holds.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program show?'
    code: |-
      city = "Salta"
      print("I live in {city}")
    codeLanguage: 'python'
    # check: output "I live in {city}"
    options:
      - id: 'a'
        text: '`I live in Salta`'
      - id: 'b'
        text: '`I live in city`'
      - id: 'c'
        text: '`I live in "Salta"`'
      - id: 'd'
        text: '`I live in {city}`'
    correctOptionId: 'd'
    explanation: >-
      The `f` before the quotes is missing. Without it this is a plain string and
      the braces are shown as they are.
---
