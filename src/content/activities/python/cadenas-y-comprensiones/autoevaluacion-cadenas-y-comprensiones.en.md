---
course: 'python'
lesson: 'cadenas-y-comprensiones'
slug: 'autoevaluacion-cadenas-y-comprensiones'
title: 'Self-assessment: Strings and comprehensions'
description: 'Eleven questions about string methods, split and join, f-string formatting, comprehensions and generators.'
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
      greeting = "hello"
      greeting.upper()
      print(greeting, greeting.upper())
    codeLanguage: 'python'
    # check: output "hello HELLO"
    options:
      - id: 'a'
        text: '`hello HELLO`'
      - id: 'b'
        text: '`HELLO HELLO`'
      - id: 'c'
        text: '`hello hello`'
      - id: 'd'
        text: '`HELLO hello`'
    correctOptionId: 'a'
    explanation: >-
      Strings are immutable: `upper` returns a new one. The first call discards
      the result and `greeting` does not change.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program show?'
    code: |-
      text = "  red hat  "
      print(f"[{text.strip().replace('a', 'o').replace('e', 'o')}]")
    codeLanguage: 'python'
    # check: output "[rod hot]"
    options:
      - id: 'a'
        text: '`[  rod hot  ]`'
      - id: 'b'
        text: '`[rod hat]`'
      - id: 'c'
        text: '`[rod hot]`'
      - id: 'd'
        text: '`[rodhot]`'
    correctOptionId: 'c'
    explanation: >-
      `strip` removes only the spaces at both ends, and each `replace` changes
      every occurrence.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What happens when this program runs?'
    code: |-
      numbers = [1, 2, 3]
      print("-".join(numbers))
    codeLanguage: 'python'
    # check: error "TypeError"
    options:
      - id: 'a'
        text: 'It shows `1-2-3`.'
      - id: 'b'
        text: 'It shows `123`.'
      - id: 'c'
        text: 'It shows `6`.'
      - id: 'd'
        text: 'It stops with `TypeError`.'
    correctOptionId: 'd'
    explanation: >-
      `join` only accepts strings. Convert first, for example with
      `"-".join(str(n) for n in numbers)`.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'With no arguments, `split()` splits on any amount of whitespace and leaves no empty strings.'
    correctAnswer: true
    explanation: >-
      `"  one   two ".split()` gives `['one', 'two']`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      print(f"{9500:,.2f} {0.25:.1%}")
    codeLanguage: 'python'
    # check: output "9,500.00 25.0%"
    options:
      - id: 'a'
        text: '`9500.00 0.25%`'
      - id: 'b'
        text: '`9,500.00 25.0%`'
      - id: 'c'
        text: '`9,500 25%`'
      - id: 'd'
        text: '`9500,00 0.3%`'
    correctOptionId: 'b'
    explanation: >-
      `,` separates thousands, `.2f` fixes two decimals and `.1%` multiplies by a
      hundred, keeps one decimal and adds `%`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program show?'
    code: |-
      print([n * 10 for n in range(1, 6) if n % 2 == 1])
    codeLanguage: 'python'
    # check: output "[10, 30, 50]"
    options:
      - id: 'a'
        text: '`[20, 40]`'
      - id: 'b'
        text: '`[10, 20, 30, 40, 50]`'
      - id: 'c'
        text: '`[1, 3, 5]`'
      - id: 'd'
        text: '`[10, 30, 50]`'
    correctOptionId: 'd'
    explanation: >-
      The `if` at the end keeps the odd numbers (1, 3 and 5) and the expression at
      the front multiplies them by 10.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program show?'
    code: |-
      print(["high" if n > 5 else "low" for n in [3, 8]])
    codeLanguage: 'python'
    # check: output "['low', 'high']"
    options:
      - id: 'a'
        text: '`[''low'', ''high'']`'
      - id: 'b'
        text: '`[''high'']`'
      - id: 'c'
        text: '`[''high'', ''low'']`'
      - id: 'd'
        text: '`[8]`'
    correctOptionId: 'a'
    explanation: >-
      `a if c else b` before the `for` does not filter: it picks a value for each
      element, so the list keeps two.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program show?'
    code: |-
      words = ["sun", "table", "sun"]
      print({w: len(w) for w in words})
    codeLanguage: 'python'
    # check: output "{'sun': 3, 'table': 5}"
    options:
      - id: 'a'
        text: '`{''sun'': 2, ''table'': 1}`'
      - id: 'b'
        text: '`{''sun'': 3, ''table'': 5}`'
      - id: 'c'
        text: '`{''sun'': 3, ''table'': 5, ''sun'': 3}`'
      - id: 'd'
        text: '`[3, 5, 3]`'
    correctOptionId: 'b'
    explanation: >-
      It is a dictionary comprehension: each word is a key and its length the
      value. Keys are not repeated.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'The second line of output of this program is `[2, 4]`.'
    code: |-
      doubles = (n * 2 for n in [1, 2])
      print(list(doubles))
      print(list(doubles))
    codeLanguage: 'python'
    # check: prints "[2, 4]\n[]"
    correctAnswer: false
    explanation: >-
      A generator is used up after one pass: the second conversion gives `[]`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program show?'
    code: |-
      ages = [15, 22, 30]
      print(any(a < 18 for a in ages), all(a < 18 for a in ages))
    codeLanguage: 'python'
    # check: output "True False"
    options:
      - id: 'a'
        text: '`False False`'
      - id: 'b'
        text: '`True True`'
      - id: 'c'
        text: '`True False`'
      - id: 'd'
        text: '`False True`'
    correctOptionId: 'c'
    explanation: >-
      `any` needs at least one element to meet the condition and `all` needs every
      one. Only 15 is under 18.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`strip("ab")` removes from the ends only the exact sequence `ab`.'
    correctAnswer: false
    explanation: >-
      It removes from the ends any of those characters, in any order and amount.
---
