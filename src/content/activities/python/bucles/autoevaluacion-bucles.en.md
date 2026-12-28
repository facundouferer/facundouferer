---
course: 'python'
lesson: 'bucles'
slug: 'autoevaluacion-bucles'
title: 'Self-assessment: Loops'
description: 'Ten questions about while, for and range, counters and accumulators, break, continue, nested loops and the else of a loop.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this program show?'
    code: |-
      counter = 3

      while counter > 0:
          print(counter, end=" ")
          counter -= 1
    codeLanguage: 'python'
    # check: output "3 2 1"
    options:
      - id: 'a'
        text: '`3 2 1 0`'
      - id: 'b'
        text: '`2 1 0`'
      - id: 'c'
        text: '`3 2 1`'
      - id: 'd'
        text: '`3 3 3`, without ever stopping'
    correctOptionId: 'c'
    explanation: >-
      The condition is checked before each pass. When `counter` reaches 0,
      `0 > 0` is false and the loop ends without showing it.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program show?'
    code: |-
      for number in range(2, 8, 2):
          print(number, end=" ")
    codeLanguage: 'python'
    # check: output "2 4 6"
    options:
      - id: 'a'
        text: '`2 4 6`'
      - id: 'b'
        text: '`2 4 6 8`'
      - id: 'c'
        text: '`2 3 4 5 6 7`'
      - id: 'd'
        text: '`4 6 8`'
    correctOptionId: 'a'
    explanation: >-
      `range(2, 8, 2)` starts at 2, steps by 2 and never includes the end limit.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`range(5)` generates the numbers from 1 to 5.'
    correctAnswer: false
    explanation: >-
      It generates 0 to 4: it starts at 0 and excludes the limit.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'This program was meant to add 1, 2 and 3. What does it actually show?'
    code: |-
      for number in range(1, 4):
          total = 0
          total += number

      print(total)
    codeLanguage: 'python'
    # check: output "3"
    options:
      - id: 'a'
        text: '`6`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: '`3`'
    correctOptionId: 'd'
    explanation: >-
      The accumulator is reset on every pass, so at the end it only holds the
      last number. `total = 0` must go before the `for`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      for number in range(1, 10):
          if number % 2 == 0:
              continue
          if number > 5:
              break
          print(number, end=" ")
    codeLanguage: 'python'
    # check: output "1 3 5"
    options:
      - id: 'a'
        text: '`1 2 3 4 5`'
      - id: 'b'
        text: '`1 3 5`'
      - id: 'c'
        text: '`1 3 5 7`'
      - id: 'd'
        text: '`2 4`'
    correctOptionId: 'b'
    explanation: >-
      `continue` skips the even numbers. On reaching 7, `break` ends the loop
      before showing it.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'This program shows `Not found`.'
    code: |-
      for letter in "sun":
          if letter == "a":
              print("Found")
              break
      else:
          print("Not found")
    codeLanguage: 'python'
    # check: prints "Not found"
    correctAnswer: true
    explanation: >-
      The `else` of a loop runs when the loop ends without hitting `break`, and
      no letter of `sun` is `a`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program show?'
    code: |-
      amount = 0

      for letter in "cacao":
          if letter in "aeiou":
              amount += 1

      print(amount)
    codeLanguage: 'python'
    # check: output "3"
    options:
      - id: 'a'
        text: '`3`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`1`'
    correctOptionId: 'a'
    explanation: >-
      The loop walks the string letter by letter and counts the vowels: `a`, `a`
      and `o`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'This loop never ends. Why?'
    code: |-
      lives = 3

      while lives > 0:
          print(lives)
    codeLanguage: 'python'
    # check: skip "intentional infinite loop"
    options:
      - id: 'a'
        text: 'Because `while` always needs an `else`.'
      - id: 'b'
        text: 'Because the condition should use `>=`.'
      - id: 'c'
        text: 'Because nothing inside the block changes `lives`.'
      - id: 'd'
        text: 'Because `print` resets the variable.'
    correctOptionId: 'c'
    explanation: >-
      Something inside the block must bring the condition closer to being false,
      for example `lives -= 1`. You stop it with `Ctrl+C`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program show?'
    code: |-
      for row in range(1, 3):
          for column in range(1, 4):
              if column == 2:
                  break
              print(f"{row}{column}", end=" ")
    codeLanguage: 'python'
    # check: output "11 21"
    options:
      - id: 'a'
        text: '`11`'
      - id: 'b'
        text: '`11 13 21 23`'
      - id: 'c'
        text: '`11 12 21 22`'
      - id: 'd'
        text: '`11 21`'
    correctOptionId: 'd'
    explanation: >-
      `break` leaves only the inner loop. The outer one goes on with row 2, where
      the inner loop starts again.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`while True` always produces an infinite loop, even with a `break` inside.'
    correctAnswer: false
    explanation: >-
      `break` leaves the loop. It is a common pattern to repeat until a valid
      answer is given.
---
