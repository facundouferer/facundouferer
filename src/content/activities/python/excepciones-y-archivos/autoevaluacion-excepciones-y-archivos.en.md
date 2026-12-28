---
course: 'python'
lesson: 'excepciones-y-archivos'
slug: 'autoevaluacion-excepciones-y-archivos'
title: 'Self-assessment: Exceptions and files'
description: 'Eleven questions about try, except, else, finally and raise, reading and writing files with with, and paths with pathlib.'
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
      try:
          print("A")
          number = int("two")
          print("B")
      except ValueError:
          print("C")
      print("D")
    codeLanguage: 'python'
    # check: output "A\nC\nD"
    options:
      - id: 'a'
        text: '`A`, `B` and `D`'
      - id: 'b'
        text: '`A`, `C` and `D`'
      - id: 'c'
        text: '`A` and `C`'
      - id: 'd'
        text: '`C` and `D`'
    correctOptionId: 'b'
    explanation: >-
      When `int` fails, the rest of the `try` is skipped and the `except` runs.
      Then the program goes on.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program show?'
    code: |-
      try:
          total = 10 / 2
      except ZeroDivisionError:
          print("error")
      else:
          print(total)
      finally:
          print("end")
    codeLanguage: 'python'
    # check: output "5.0\nend"
    options:
      - id: 'a'
        text: '`5.0` and `end`'
      - id: 'b'
        text: '`error` and `end`'
      - id: 'c'
        text: 'Only `5.0`'
      - id: 'd'
        text: 'Only `end`'
    correctOptionId: 'a'
    explanation: >-
      There was no exception, so `else` runs, and `finally` always runs.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'The `finally` block runs only when there was an exception.'
    correctAnswer: false
    explanation: >-
      `finally` always runs. The one that runs only without an exception is
      `else`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program show?'
    code: |-
      def withdraw(balance, amount):
          if amount > balance:
              raise ValueError("insufficient funds")
          return balance - amount

      try:
          print(withdraw(100, 40))
          print(withdraw(100, 500))
      except ValueError as error:
          print(error)
    codeLanguage: 'python'
    # check: output "60\ninsufficient funds"
    options:
      - id: 'a'
        text: '`60` and `-400`'
      - id: 'b'
        text: 'Only `insufficient funds`'
      - id: 'c'
        text: '`60` and `ValueError`'
      - id: 'd'
        text: '`60` and `insufficient funds`'
    correctOptionId: 'd'
    explanation: >-
      The second call raises the exception, which travels up to the `except`.
      Printing the object shows its message.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Why should you avoid an `except:` with no type?'
    options:
      - id: 'a'
        text: 'Because Python does not allow writing it.'
      - id: 'b'
        text: 'Because it only catches `ValueError`.'
      - id: 'c'
        text: 'Because it also catches and hides programming errors.'
      - id: 'd'
        text: 'Because it prevents using `finally` in the same statement.'
    correctOptionId: 'c'
    explanation: >-
      A bare `except:` catches anything, even `Ctrl+C`. Catch specific types
      instead.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Which `open` mode adds lines at the end of a file without erasing its content?'
    options:
      - id: 'a'
        text: '`"w"`'
      - id: 'b'
        text: '`"a"`'
      - id: 'c'
        text: '`"r"`'
      - id: 'd'
        text: '`"x"`'
    correctOptionId: 'b'
    explanation: >-
      `"a"` appends. `"w"` replaces the content, `"r"` only reads and `"x"` fails
      if the file already exists.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`file.write("bread")` adds a line break automatically.'
    correctAnswer: false
    explanation: >-
      `write` writes exactly what it receives: you add the `\n` yourself.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program show?'
    code: |-
      with open("list.txt", "w", encoding="utf-8") as file:
          file.write("bread")

      with open("list.txt", "w", encoding="utf-8") as file:
          file.write("coffee")

      with open("list.txt", encoding="utf-8") as file:
          print(file.read())
    codeLanguage: 'python'
    # check: output "coffee"
    options:
      - id: 'a'
        text: '`coffee`'
      - id: 'b'
        text: '`bread`'
      - id: 'c'
        text: '`breadcoffee`'
      - id: 'd'
        text: '`bread` and `coffee` on two lines'
    correctOptionId: 'a'
    explanation: >-
      Mode `"w"` replaces the previous content every time the file is opened.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program show?'
    code: |-
      from pathlib import Path

      path = Path("data") / "grades.txt"
      print(path.name, path.suffix, path.stem)
    codeLanguage: 'python'
    # check: output "grades.txt .txt grades"
    options:
      - id: 'a'
        text: '`data/grades.txt .txt data`'
      - id: 'b'
        text: '`grades txt grades.txt`'
      - id: 'c'
        text: '`grades.txt .txt grades`'
      - id: 'd'
        text: '`grades.txt txt data`'
    correctOptionId: 'c'
    explanation: >-
      `name` is the last part of the path, `suffix` the extension with its dot and
      `stem` the name without it.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'If `missing.txt` does not exist, this program shows `empty` without stopping.'
    code: |-
      from pathlib import Path

      try:
          text = Path("missing.txt").read_text(encoding="utf-8")
      except FileNotFoundError:
          text = "empty"

      print(text)
    codeLanguage: 'python'
    # check: prints "empty"
    correctAnswer: true
    explanation: >-
      Reading raises `FileNotFoundError`, the `except` catches it and assigns the
      fallback text.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'What does this program show?'
    code: |-
      from pathlib import Path

      path = Path("figures.txt")
      path.write_text("5\n7\n", encoding="utf-8")
      lines = path.read_text(encoding="utf-8").splitlines()
      print(sum(int(line) for line in lines), len(lines))
    codeLanguage: 'python'
    # check: output "12 2"
    options:
      - id: 'a'
        text: '`57 2`'
      - id: 'b'
        text: '`12 3`'
      - id: 'c'
        text: '`12 4`'
      - id: 'd'
        text: '`12 2`'
    correctOptionId: 'd'
    explanation: >-
      `splitlines` gives `['5', '7']`, with no extra empty line. Each string
      is converted with `int` before adding.
---
