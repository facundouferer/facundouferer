---
course: 'python'
lesson: 'introduccion'
slug: 'cartelera-del-cine'
title: 'Cinema billboard'
description: 'A program that shows a cinema billboard using only print, its sep and end options, and comments.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 20
objectives:
  - 'Show text on screen with several print calls.'
  - 'Control separators and line endings with sep and end.'
  - 'Document the program with comments.'
requirements:
  - 'The header shows the cinema name between two lines of 30 equals signs.'
  - 'The release date is shown with a single print from three strings separated by slashes.'
  - 'The showtimes are shown on one line, separated by a vertical bar with a space on each side.'
  - 'The output matches the example exactly, including the empty line.'
exampleOutput: |
  $ python3 programa.py
  ==============================
  CENTRAL CINEMA
  ==============================
  Movie: The journey
  Release: 15/03/2027
  Showtimes: 18:00 | 20:30 | 23:00

  See you there!
extensionChallenges:
  - 'Add a second movie with its own showtimes.'
  - 'Write the two lines of equals signs in a different style and see what changes.'
deliveryTips:
  - 'If something lands on its own line and should not, check the value of end.'
  - 'An empty print() produces the blank line.'
---

## Context

A small cinema wants to show its billboard in the terminal. There is nothing to calculate: the challenge is producing the requested format.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   # Cinema billboard
   # 1. header
   # 2. movie and release date
   # 3. showtimes
   # 4. empty line and goodbye
   ```

2. Run it with:

   ```bash
   python3 programa.py
   ```

3. Compare your output with the example, line by line.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The date and the showtimes are built with `sep`.
- [ ] At least one line uses `end` to continue on the same line.
- [ ] The file has comments explaining each part.
