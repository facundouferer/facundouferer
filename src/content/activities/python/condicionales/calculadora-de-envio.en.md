---
course: 'python'
lesson: 'condicionales'
slug: 'calculadora-de-envio'
title: 'Shipping calculator'
description: 'A program that computes a shipping cost from weight and destination with if, elif, match and a conditional expression.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 35
objectives:
  - 'Choose between ranges with if and elif.'
  - 'Choose between fixed options with match.'
  - 'Handle invalid cases without the program failing.'
requirements:
  - 'A weight of 0 or less shows Invalid weight. Up to 1 kg the base is 2000, up to 5 kg it is 3500 and above that 6000.'
  - 'A local destination pays the base, national twice and abroad five times. Any other text shows Unknown destination.'
  - 'If the total is 30000 or more, the insurance is free; otherwise charged. Use a conditional expression.'
  - 'Use is None to detect the unknown destination.'
exampleOutput: |
  $ python3 programa.py
  Weight in kg: 7
  Destination (local, national or abroad): national

  Base cost: $6000
  Total: $12000
  Insurance: charged
extensionChallenges:
  - 'Add a regional destination that pays three times the base.'
  - 'Ask whether the person is a member and apply a 10% discount.'
deliveryTips:
  - 'Order the weight conditions from the most restrictive to the most general.'
  - 'Test the exact limits: 0, 1 and 5 kg.'
---

## Context

A courier company charges according to the weight of the package and where it travels.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   weight = float(input("Weight in kg: "))
   destination = input("Destination (local, national or abroad): ")
   print()

   # validate the weight
   # pick the base by weight
   # compute the total by destination
   # show the result
   ```

2. Run it with `python3 programa.py` and type `7` and `national`.
3. Also try a weight of `0` and the destination `moon`.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The limits of 1 and 5 kg fall in the right range.
- [ ] The destination is resolved with `match`.
- [ ] Invalid inputs show their message and the program ends without an error.
