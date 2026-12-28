---
course: 'python'
lesson: 'diccionarios-y-conjuntos'
slug: 'autoevaluacion-diccionarios-y-conjuntos'
title: 'Self-assessment: Dictionaries and sets'
description: 'Eleven questions about keys and values, missing keys, looping, counting and set operations.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this program show?'
    code: |-
      record = {"name": "Martha", "age": 41}
      record["age"] = 42
      record["city"] = "Salta"
      print(len(record), record["age"])
    codeLanguage: 'python'
    # check: output "3 42"
    options:
      - id: 'a'
        text: '`4 42`'
      - id: 'b'
        text: '`3 41`'
      - id: 'c'
        text: '`3 42`'
      - id: 'd'
        text: '`2 42`'
    correctOptionId: 'c'
    explanation: >-
      Assigning to an existing key replaces its value and to a new one adds it.
      Keys are not repeated.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What happens when this program runs?'
    code: |-
      prices = {"bread": 900}
      print(prices["cheese"])
    codeLanguage: 'python'
    # check: error "KeyError"
    options:
      - id: 'a'
        text: 'It stops with `KeyError`.'
      - id: 'b'
        text: 'It shows `None`.'
      - id: 'c'
        text: 'It shows `0`.'
      - id: 'd'
        text: 'It stops with `IndexError`.'
    correctOptionId: 'a'
    explanation: >-
      Reading a missing key with brackets raises `KeyError`. To avoid it, use
      `get` or check first with `in`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program show?'
    code: |-
      prices = {"bread": 900}
      print(prices.get("cheese", 0), len(prices))
    codeLanguage: 'python'
    # check: output "0 1"
    options:
      - id: 'a'
        text: '`None 1`'
      - id: 'b'
        text: '`0 2`'
      - id: 'c'
        text: '`900 1`'
      - id: 'd'
        text: '`0 1`'
    correctOptionId: 'd'
    explanation: >-
      `get` returns the default you give and does not modify the dictionary.
  - kind: 'true-false'
    id: 'q4'
    prompt: '`"Anna" in agenda` looks for `"Anna"` among the values of the `agenda` dictionary.'
    correctAnswer: false
    explanation: >-
      `in` searches the keys. To search the values, use `agenda.values()`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      stock = {"nails": 0, "nuts": 45}

      for product, amount in stock.items():
          if amount == 0:
              print(product)
    codeLanguage: 'python'
    # check: output "nails"
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`nails`'
      - id: 'c'
        text: '`nuts`'
      - id: 'd'
        text: '`(''nails'', 0)`'
    correctOptionId: 'b'
    explanation: >-
      `items` yields pairs, unpacked here into `product` and `amount`. Only the
      name of the one with 0 is shown.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program show?'
    code: |-
      tally = {}

      for letter in "anana":
          tally[letter] = tally.get(letter, 0) + 1

      print(tally)
    codeLanguage: 'python'
    # check: output "{'a': 3, 'n': 2}"
    options:
      - id: 'a'
        text: '`{''a'': 3, ''n'': 2}`'
      - id: 'b'
        text: '`{''a'': 1, ''n'': 1}`'
      - id: 'c'
        text: '`{''n'': 2, ''a'': 3}`'
      - id: 'd'
        text: '`{''a'': 2, ''n'': 3}`'
    correctOptionId: 'a'
    explanation: >-
      Each pass adds 1 to the count of the letter, starting from 0. The
      dictionary keeps the insertion order of the keys: `a` first.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`{}` creates an empty set.'
    correctAnswer: false
    explanation: >-
      `{}` is an empty dictionary. The empty set is created with `set()`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program show?'
    code: |-
      base = {"theme": "light", "language": "en"}
      own = {"theme": "dark"}
      print(base | own)
    codeLanguage: 'python'
    # check: output "{'theme': 'dark', 'language': 'en'}"
    options:
      - id: 'a'
        text: '`{''theme'': ''light'', ''language'': ''en''}`'
      - id: 'b'
        text: '`{''theme'': ''dark''}`'
      - id: 'c'
        text: '`{''theme'': ''dark'', ''language'': ''en''}`'
      - id: 'd'
        text: '`{''language'': ''en''}`'
    correctOptionId: 'c'
    explanation: >-
      `|` merges the two dictionaries and, for a repeated key, the one on the
      right wins.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program show?'
    code: |-
      visits = ["anna", "sol", "anna", "anna"]
      print(len(visits), len(set(visits)))
    codeLanguage: 'python'
    # check: output "4 2"
    options:
      - id: 'a'
        text: '`4 4`'
      - id: 'b'
        text: '`4 2`'
      - id: 'c'
        text: '`2 2`'
      - id: 'd'
        text: '`4 1`'
    correctOptionId: 'b'
    explanation: >-
      A set keeps no duplicates: `anna` and `sol` remain. The original list does
      not change.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program show?'
    code: |-
      a = {1, 2, 3}
      b = {2, 3, 4}
      print(sorted(a - b))
    codeLanguage: 'python'
    # check: output "[1]"
    options:
      - id: 'a'
        text: '`[2, 3]`'
      - id: 'b'
        text: '`[1, 4]`'
      - id: 'c'
        text: '`[4]`'
      - id: 'd'
        text: '`[1]`'
    correctOptionId: 'd'
    explanation: >-
      The difference keeps the elements of `a` that are not in `b`. `[1, 4]` would
      be the symmetric difference, with `^`.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'A tuple such as `(3, 5)` can be used as a dictionary key.'
    correctAnswer: true
    explanation: >-
      Keys must be immutable, and a tuple of numbers is. A list, instead, raises
      `TypeError`.
---
