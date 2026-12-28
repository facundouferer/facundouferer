---
course: 'python'
lesson: 'operadores-y-entrada-de-datos'
slug: 'division-de-la-cuenta'
title: 'Split the bill'
description: 'A program that asks for a bill total and the number of people, adds the tip and splits it with floor division and remainder.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 30
objectives:
  - 'Read data with input and convert it to integers.'
  - 'Split an amount with the // and % operators.'
  - 'Get a boolean from a comparison.'
requirements:
  - 'Ask for the total and the number of people as integers.'
  - 'The tip is 10% of the total, computed with floor division.'
  - 'Show what each person pays and what is left to split.'
  - 'The last line shows the result of comparing the remainder with zero, without typing True or False by hand.'
exampleOutput: |
  $ python3 programa.py
  Bill total: 15750
  People: 4

  Tip: $1575
  Total with tip: $17325
  Each person pays: $4331
  Left to split: $1
  Exact split: False
extensionChallenges:
  - 'Also ask for the tip percentage.'
  - 'Also show the result of the division with / and two decimals.'
deliveryTips:
  - 'input returns text: without int you cannot calculate.'
  - 'Try 100 and 4 people to see an exact split.'
---

## Context

A group of friends wants to split a dinner bill, tip included, and know whether any money is left unassigned.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   total = int(input("Bill total: "))
   people = int(input("People: "))
   print()

   # compute the tip and the total with tip
   # split it among the people
   # show the results
   ```

2. Run it with `python3 programa.py` and type `15750` and `4`.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example for those inputs.
- [ ] The split uses `//` and `%`.
- [ ] The final comparison produces the boolean.
- [ ] With 100 and 4 the split is exact.
