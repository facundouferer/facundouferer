---
course: 'python'
lesson: 'modulos-y-entornos-virtuales'
slug: 'autoevaluacion-modulos-y-entornos-virtuales'
title: 'Self-assessment: Modules and virtual environments'
description: 'Eleven questions about the forms of import, the standard library, the main block, virtual environments and pip.'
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
      import math as m

      print(m.floor(6.9), m.ceil(6.1))
    codeLanguage: 'python'
    # check: output "6 7"
    options:
      - id: 'a'
        text: '`7 6`'
      - id: 'b'
        text: '`7 7`'
      - id: 'c'
        text: '`6 7`'
      - id: 'd'
        text: '`6 6`'
    correctOptionId: 'c'
    explanation: >-
      `floor` rounds down and `ceil` rounds up. `as m` gives the module an alias.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program show?'
    code: |-
      from datetime import date, timedelta

      print(date(2026, 12, 30) + timedelta(days=3))
    codeLanguage: 'python'
    # check: output "2027-01-02"
    options:
      - id: 'a'
        text: '`2027-01-02`'
      - id: 'b'
        text: '`2026-12-33`'
      - id: 'c'
        text: '`2026-01-02`'
      - id: 'd'
        text: '`2027-01-03`'
    correctOptionId: 'a'
    explanation: >-
      `timedelta` adds days following the calendar: December 31, then January 1
      and 2 of the next year.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`from module import *` is the recommended form because it makes clear where each name comes from.'
    correctAnswer: false
    explanation: >-
      It fills the namespace and hides where things come from. Import the module
      or specific names instead.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program show?'
    code: |-
      from collections import Counter

      print(Counter("banana").most_common(1))
    codeLanguage: 'python'
    # check: output "[('a', 3)]"
    options:
      - id: 'a'
        text: '`[(''b'', 1)]`'
      - id: 'b'
        text: '`[(''n'', 2)]`'
      - id: 'c'
        text: '`[(3, ''a'')]`'
      - id: 'd'
        text: '`[(''a'', 3)]`'
    correctOptionId: 'd'
    explanation: >-
      `most_common(1)` returns a list with the most frequent element and count
      pair.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      import json

      text = json.dumps({"x": [1, 2]})
      data = json.loads(text)
      print(type(text).__name__, data["x"][1])
    codeLanguage: 'python'
    # check: output "str 2"
    options:
      - id: 'a'
        text: '`dict 2`'
      - id: 'b'
        text: '`str 2`'
      - id: 'c'
        text: '`str 1`'
      - id: 'd'
        text: '`list 2`'
    correctOptionId: 'b'
    explanation: >-
      `dumps` turns the object into JSON text and `loads` turns it back into
      Python objects. Index 1 is the second element.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this file show when you run it directly?'
    code: |-
      if __name__ == "__main__":
          print("program", __name__)
      else:
          print("module", __name__)
    codeLanguage: 'python'
    # check: output "program __main__"
    options:
      - id: 'a'
        text: '`program __main__`'
      - id: 'b'
        text: '`module __main__`'
      - id: 'c'
        text: '`program main`'
      - id: 'd'
        text: 'It shows nothing.'
    correctOptionId: 'a'
    explanation: >-
      When run directly, `__name__` is `"__main__"` and the first branch is taken.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'If another file imports `prices.py`, inside that module `__name__` is `"prices"`.'
    correctAnswer: true
    explanation: >-
      When imported, `__name__` is the module name, so the code of the main block
      does not run.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Which command creates a virtual environment in the `.venv` folder?'
    options:
      - id: 'a'
        text: '`python3 -m pip .venv`'
      - id: 'b'
        text: '`source .venv/bin/activate`'
      - id: 'c'
        text: '`python3 -m venv .venv`'
      - id: 'd'
        text: '`python3 -m pip install .venv`'
    correctOptionId: 'c'
    explanation: >-
      The `venv` module creates the environment. `source .venv/bin/activate`
      activates it afterwards, on macOS or Linux.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What is the advantage of installing with `python -m pip install`?'
    options:
      - id: 'a'
        text: 'It installs the package in every interpreter on the machine.'
      - id: 'b'
        text: 'It installs into the same interpreter that is active.'
      - id: 'c'
        text: 'It creates and activates a virtual environment on its own.'
      - id: 'd'
        text: 'It checks that the package is not malicious.'
    correctOptionId: 'b'
    explanation: >-
      That way the `pip` used belongs to that `python`. It does not verify that a
      package is safe: check the name before installing.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'A program fails with `ModuleNotFoundError: No module named ''requests''`. What is the most likely cause?'
    options:
      - id: 'a'
        text: 'The `import` is at the top of the file.'
      - id: 'b'
        text: 'The `if __name__ == "__main__":` block is missing.'
      - id: 'c'
        text: 'Two modules of the project import each other.'
      - id: 'd'
        text: 'The package is not installed in the interpreter running it.'
    correctOptionId: 'd'
    explanation: >-
      `requests` is external. It usually happens after installing it outside the
      environment or not activating the environment before running.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'The `.venv` folder should be pushed to the repository so others can reproduce the environment.'
    correctAnswer: false
    explanation: >-
      `.venv` goes in `.gitignore`. To reproduce the environment you share
      `requirements.txt`.
---
