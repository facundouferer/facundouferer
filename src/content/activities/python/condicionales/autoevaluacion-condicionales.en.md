---
course: 'python'
lesson: 'condicionales'
slug: 'autoevaluacion-condicionales'
title: 'Self-assessment: Conditionals'
description: 'Ten questions about if, elif and else, indentation, chained comparisons, truthiness, the conditional expression and match.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this program show?'
    code: |-
      stock = 0

      if stock > 0:
          print("Available")
          print("Sell")
      print("Close")
    codeLanguage: 'python'
    # check: output "Close"
    options:
      - id: 'a'
        text: '`Sell` and `Close`'
      - id: 'b'
        text: '`Close`'
      - id: 'c'
        text: '`Available`, `Sell` and `Close`'
      - id: 'd'
        text: 'Nothing'
    correctOptionId: 'b'
    explanation: >-
      The two indented lines form the `if` block, which does not run. The last
      line is not indented and always runs.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program show?'
    code: |-
      grade = 9

      if grade >= 4:
          print("Retake")
      elif grade >= 6:
          print("Passed")
      elif grade >= 9:
          print("Outstanding")
    codeLanguage: 'python'
    # check: output "Retake"
    options:
      - id: 'a'
        text: '`Outstanding`'
      - id: 'b'
        text: '`Passed`'
      - id: 'c'
        text: '`Retake`'
      - id: 'd'
        text: '`Retake`, `Passed` and `Outstanding`'
    correctOptionId: 'c'
    explanation: >-
      Only the first true branch runs, and 9 already meets `grade >= 4`.
      Conditions should go from the most demanding to the most general.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'In an `if`/`elif`/`else` chain, every branch whose condition is true runs.'
    correctAnswer: false
    explanation: >-
      Conditions are checked top to bottom and only the first true one runs. With
      several separate `if` statements, several blocks could run.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program show?'
    code: |-
      age = 70
      is_member = False

      if 18 <= age < 65 and not is_member:
          print("Standard fare")
      else:
          print("Reduced fare")
    codeLanguage: 'python'
    # check: output "Reduced fare"
    options:
      - id: 'a'
        text: '`Reduced fare`'
      - id: 'b'
        text: '`Standard fare`'
      - id: 'c'
        text: '`Standard fare` and `Reduced fare`'
      - id: 'd'
        text: 'A `SyntaxError` for chaining comparisons'
    correctOptionId: 'a'
    explanation: >-
      `18 <= age < 65` is valid and false here, because 70 is not less than 65.
      So the `else` runs.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'This program shows `No nickname`.'
    code: |-
      nickname = ""

      if nickname:
          print(nickname)
      else:
          print("No nickname")
    codeLanguage: 'python'
    # check: prints "No nickname"
    correctAnswer: true
    explanation: >-
      The empty string counts as false in an `if`, so the `else` runs.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '`points` may be `None` (no data) or a number, including 0. Which condition detects only the missing data?'
    options:
      - id: 'a'
        text: '`if not points:`'
      - id: 'b'
        text: '`if points = None:`'
      - id: 'c'
        text: '`if points == 0:`'
      - id: 'd'
        text: '`if points is None:`'
    correctOptionId: 'd'
    explanation: >-
      `not points` is also true when it is 0, which is valid data. `is None` asks
      specifically for `None`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program show?'
    code: |-
      user = "admin"
      password = "abc"

      if user == "admin":
          if password == "xyz":
              print("Access")
          else:
              print("Wrong password")
      else:
          print("Unknown")
    codeLanguage: 'python'
    # check: output "Wrong password"
    options:
      - id: 'a'
        text: '`Access`'
      - id: 'b'
        text: '`Wrong password`'
      - id: 'c'
        text: '`Unknown`'
      - id: 'd'
        text: '`Wrong password` and `Unknown`'
    correctOptionId: 'b'
    explanation: >-
      The outer condition is true and the inner one false, so the inner `else`
      runs.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program show?'
    code: |-
      balance = -5
      status = "up to date" if balance >= 0 else "in debt"
      print(status)
    codeLanguage: 'python'
    # check: output "in debt"
    options:
      - id: 'a'
        text: '`up to date`'
      - id: 'b'
        text: '`False`'
      - id: 'c'
        text: '`in debt`'
      - id: 'd'
        text: '`-5`'
    correctOptionId: 'c'
    explanation: >-
      The conditional expression picks a value: since `-5 >= 0` is false, it
      takes the one after `else`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program show?'
    code: |-
      command = "exit"

      match command:
          case "help":
              print("Commands")
          case "quit" | "exit":
              print("Goodbye")
          case _:
              print("Unknown")
    codeLanguage: 'python'
    # check: output "Goodbye"
    options:
      - id: 'a'
        text: '`Goodbye`'
      - id: 'b'
        text: '`Unknown`'
      - id: 'c'
        text: '`Goodbye` and `Unknown`'
      - id: 'd'
        text: '`Commands`'
    correctOptionId: 'a'
    explanation: >-
      `|` joins alternatives in one case. The `_` case only applies when no other
      one matches.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'This program shows `Weekend` even though `day` is `"monday"`.'
    code: |-
      day = "monday"

      if day == "saturday" or "sunday":
          print("Weekend")
    codeLanguage: 'python'
    # check: prints "Weekend"
    correctAnswer: true
    explanation: >-
      The condition reads as `(day == "saturday") or "sunday"`, and a non-empty
      string is true. The right way is to compare `day` on both sides.
---
