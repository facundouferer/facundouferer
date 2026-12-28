---
course: 'python'
lesson: 'operadores-y-entrada-de-datos'
slug: 'autoevaluacion-operadores-y-entrada-de-datos'
title: 'Self-assessment: Operators and data input'
description: 'Ten questions about arithmetic operators, precedence, comparisons, logical operators, strings and reading data with input.'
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
      candies = 23
      people = 4
      print(candies // people, candies % people)
    codeLanguage: 'python'
    # check: output "5 3"
    options:
      - id: 'a'
        text: '`5.75 3`'
      - id: 'b'
        text: '`5 3`'
      - id: 'c'
        text: '`6 3`'
      - id: 'd'
        text: '`3 5`'
    correctOptionId: 'b'
    explanation: >-
      `//` is floor division (how many each person gets) and `%` is the remainder
      (how many are left): 4 times 5 is 20, with 3 left over.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'The `/` operator returns a `float` even when the division is exact.'
    correctAnswer: true
    explanation: >-
      `/` always produces a `float`: `10 / 2` gives `5.0`. To get an integer, use
      `//` between integers.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program show?'
    code: |-
      print(2 + 3 * 2 ** 2)
    codeLanguage: 'python'
    # check: output "14"
    options:
      - id: 'a'
        text: '`100`'
      - id: 'b'
        text: '`38`'
      - id: 'c'
        text: '`20`'
      - id: 'd'
        text: '`14`'
    correctOptionId: 'd'
    explanation: >-
      The power goes first (`2 ** 2` is 4), then the multiplication (12) and
      finally the addition (14).
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program show?'
    code: |-
      balance = 100
      balance += 50
      balance -= 30
      balance *= 2
      print(balance)
    codeLanguage: 'python'
    # check: output "240"
    options:
      - id: 'a'
        text: '`240`'
      - id: 'b'
        text: '`120`'
      - id: 'c'
        text: '`190`'
      - id: 'd'
        text: '`200`'
    correctOptionId: 'a'
    explanation: >-
      Each operator updates the current value: 100, then 150, then 120 and
      finally 240.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'This program shows `True`.'
    code: |-
      print(0.1 + 0.2 == 0.3)
    codeLanguage: 'python'
    # check: prints "False"
    correctAnswer: false
    explanation: >-
      Floats are stored in binary and the sum gives `0.30000000000000004`. That
      is why decimals should not be compared with `==`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program show?'
    code: |-
      age = 15
      has_permit = True
      print(age >= 18 or has_permit, age >= 18 and has_permit, not has_permit)
    codeLanguage: 'python'
    # check: output "True False False"
    options:
      - id: 'a'
        text: '`False False False`'
      - id: 'b'
        text: '`True True False`'
      - id: 'c'
        text: '`True False False`'
      - id: 'd'
        text: '`True False True`'
    correctOptionId: 'c'
    explanation: >-
      `age >= 18` is false. `or` needs one true side, `and` needs both, and
      `not True` is `False`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program show?'
    code: |-
      syllable = "ha"
      print(syllable * 3, "a" in syllable)
    codeLanguage: 'python'
    # check: output "hahaha True"
    options:
      - id: 'a'
        text: '`ha ha ha True`'
      - id: 'b'
        text: '`hahaha True`'
      - id: 'c'
        text: '`hahaha False`'
      - id: 'd'
        text: '`ha3 True`'
    correctOptionId: 'b'
    explanation: >-
      `*` repeats the string without adding spaces, and `in` asks whether one
      string is contained in another.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What type is the value returned by `input` when the person types `25`?'
    options:
      - id: 'a'
        text: '`int`'
      - id: 'b'
        text: '`float`'
      - id: 'c'
        text: '`bool`'
      - id: 'd'
        text: '`str`'
    correctOptionId: 'd'
    explanation: >-
      `input` always returns text. To calculate you have to convert it with `int`
      or `float`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'The person types `4` and then `5`. What does the program show?'
    code: |-
      first = input()
      second = input()
      print(first + second)
    codeLanguage: 'python'
    # check-stdin: "4\n5"
    # check: output "45"
    options:
      - id: 'a'
        text: '`45`'
      - id: 'b'
        text: '`9`'
      - id: 'c'
        text: '`4 5`'
      - id: 'd'
        text: 'It stops with `TypeError`.'
    correctOptionId: 'a'
    explanation: >-
      Both values are text and `+` joins them. To add them you would convert them
      with `int`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'The expression `age >= 18 and <= 65` is a valid way to check a range.'
    correctAnswer: false
    explanation: >-
      Each comparison needs both sides: `age >= 18 and age <= 65`. As written, it
      is a syntax error.
---
