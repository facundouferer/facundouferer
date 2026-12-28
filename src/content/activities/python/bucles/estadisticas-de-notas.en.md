---
course: 'python'
lesson: 'bucles'
slug: 'estadisticas-de-notas'
title: 'Grade statistics'
description: 'A program that reads grades until a sentinel value and computes the count, average, passed grades and the highest one.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Repeat the reading with while True and break.'
  - 'Discard invalid data with continue.'
  - 'Use counters, accumulators and a maximum.'
requirements:
  - 'The value -1 ends the input. A grade below 1 or above 10 shows Grade out of range and is not counted.'
  - 'Passed grades are 6 or higher.'
  - 'The average is shown with two decimals; with no valid grades show No grades.'
  - 'The last line has one asterisk per valid grade, produced with for and range.'
exampleOutput: |
  $ python3 programa.py
  Grade (-1 to finish): 8
  Grade (-1 to finish): 4
  Grade (-1 to finish): 15
  Grade out of range
  Grade (-1 to finish): 10
  Grade (-1 to finish): 6
  Grade (-1 to finish): -1

  Valid grades: 4
  Average: 7.00
  Passed: 3
  Highest grade: 10
  ****
extensionChallenges:
  - 'Also show the lowest grade.'
  - 'Count how many grades were rejected.'
deliveryTips:
  - 'Initialize the counters before the loop.'
  - 'Check the sentinel before validating the range.'
---

## Context

A teacher enters the grades of a class without knowing in advance how many there are.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   count = 0
   # other counters and accumulators

   while True:
       grade = int(input("Grade (-1 to finish): "))
       # decide whether to finish, discard or count

   print()
   # show the summary
   ```

2. Run it with `python3 programa.py` and type `8`, `4`, `15`, `10`, `6` and `-1`.
3. Also try typing only `-1`.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The invalid grade does not affect the statistics.
- [ ] With no grades there is no division by zero.
- [ ] The asterisks come from a loop.
