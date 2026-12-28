---
course: 'python'
lesson: 'listas-y-tuplas'
slug: 'autoevaluacion-listas-y-tuplas'
title: 'Self-assessment: Lists and tuples'
description: 'Eleven questions about indexes and slices, list methods, sorting, loops with enumerate and zip, aliases and tuples.'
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
      colors = ["red", "green", "blue"]
      print(colors[1], colors[-1])
    codeLanguage: 'python'
    # check: output "green blue"
    options:
      - id: 'a'
        text: '`red blue`'
      - id: 'b'
        text: '`green blue`'
      - id: 'c'
        text: '`green green`'
      - id: 'd'
        text: '`red green`'
    correctOptionId: 'b'
    explanation: >-
      Indexes start at 0, so `[1]` is the second element. Negative ones count from
      the end: `[-1]` is the last.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program show?'
    code: |-
      numbers = [10, 20, 30, 40, 50]
      print(numbers[1:4])
    codeLanguage: 'python'
    # check: output "[20, 30, 40]"
    options:
      - id: 'a'
        text: '`[10, 20, 30]`'
      - id: 'b'
        text: '`[20, 30, 40, 50]`'
      - id: 'c'
        text: '`[10, 20, 30, 40]`'
      - id: 'd'
        text: '`[20, 30, 40]`'
    correctOptionId: 'd'
    explanation: >-
      The slice `[1:4]` takes indexes 1, 2 and 3: the end is not included.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program show?'
    code: |-
      tasks = ["wash", "sweep"]
      tasks.append("cook")
      tasks.insert(0, "shop")
      tasks.remove("sweep")
      tasks.pop()
      print(tasks)
    codeLanguage: 'python'
    # check: output "['shop', 'wash']"
    options:
      - id: 'a'
        text: '`[''shop'', ''wash'']`'
      - id: 'b'
        text: '`[''wash'', ''cook'']`'
      - id: 'c'
        text: '`[''shop'', ''cook'']`'
      - id: 'd'
        text: '`[''wash'', ''shop'']`'
    correctOptionId: 'a'
    explanation: >-
      `append` adds at the end, `insert(0, ...)` at the start, `remove` deletes by
      value and `pop` with no index removes the last one, which is `cook`.
  - kind: 'true-false'
    id: 'q4'
    prompt: '`sorted(grades)` leaves the `grades` list sorted.'
    correctAnswer: false
    explanation: >-
      `sorted` returns a sorted copy and does not touch the original.
      `grades.sort()` is the one that sorts the list itself.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      grades = [8, 5, 9]
      grades = grades.sort()
      print(grades)
    codeLanguage: 'python'
    # check: output "None"
    options:
      - id: 'a'
        text: '`[5, 8, 9]`'
      - id: 'b'
        text: '`[8, 5, 9]`'
      - id: 'c'
        text: '`None`'
      - id: 'd'
        text: '`[9, 8, 5]`'
    correctOptionId: 'c'
    explanation: >-
      `sort` sorts the list and returns `None`. Assigning that result back to
      `grades` loses the list.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program show?'
    code: |-
      a = [1, 2]
      b = a
      c = a.copy()
      b.append(3)
      print(a, c)
    codeLanguage: 'python'
    # check: output "[1, 2, 3] [1, 2]"
    options:
      - id: 'a'
        text: '`[1, 2] [1, 2]`'
      - id: 'b'
        text: '`[1, 2, 3] [1, 2]`'
      - id: 'c'
        text: '`[1, 2, 3] [1, 2, 3]`'
      - id: 'd'
        text: '`[1, 2] [1, 2, 3]`'
    correctOptionId: 'b'
    explanation: >-
      `b = a` does not copy: both names point to the same list. `c` is another
      list, created before the `append`.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'This program shows `[[7], [0]]`: changing the copy also changed the original.'
    code: |-
      original = [[0], [0]]
      duplicate = original.copy()
      duplicate[0][0] = 7
      print(original)
    codeLanguage: 'python'
    # check: prints "[[7], [0]]"
    correctAnswer: true
    explanation: >-
      The copy is shallow: the outer list is new, but the inner lists are still
      shared.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program show?'
    code: |-
      first, *rest = (5, 6, 7)
      print(first, rest)
    codeLanguage: 'python'
    # check: output "5 [6, 7]"
    options:
      - id: 'a'
        text: '`5 [6, 7]`'
      - id: 'b'
        text: '`5 (6, 7)`'
      - id: 'c'
        text: '`5 6`'
      - id: 'd'
        text: '`[5, 6] 7`'
    correctOptionId: 'a'
    explanation: >-
      Unpacking gives the first value to `first`, and the name with `*` receives
      the rest in a list.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What happens when this program runs?'
    code: |-
      point = (4, 7)
      point[0] = 1
      print(point)
    codeLanguage: 'python'
    # check: error "TypeError"
    options:
      - id: 'a'
        text: 'It shows `(1, 7)`.'
      - id: 'b'
        text: 'It shows `(4, 7)`.'
      - id: 'c'
        text: 'It stops with `IndexError`.'
      - id: 'd'
        text: 'It stops with `TypeError`.'
    correctOptionId: 'd'
    explanation: >-
      Tuples are immutable: you cannot assign an element. Index 0 exists, so it is
      not an `IndexError`.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`("only")` creates a one-element tuple.'
    correctAnswer: false
    explanation: >-
      The comma is what makes a tuple: you need `("only",)`. Without it, this is a
      string in parentheses.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'What does this program show?'
    code: |-
      names = ["Anna", "Luke"]
      scores = [9, 7]

      for position, (name, score) in enumerate(zip(names, scores), start=1):
          print(f"{position}{name}{score}", end=" ")
    codeLanguage: 'python'
    # check: output "1Anna9 2Luke7"
    options:
      - id: 'a'
        text: '`0Anna9 1Luke7`'
      - id: 'b'
        text: '`1Anna7 2Luke9`'
      - id: 'c'
        text: '`1Anna9 2Luke7`'
      - id: 'd'
        text: '`1Anna9 1Luke7`'
    correctOptionId: 'c'
    explanation: >-
      `zip` pairs the elements at the same position and `enumerate` numbers each
      pair starting at 1.
---
