---
course: 'python'
lesson: 'variables-y-tipos-de-datos'
slug: 'ficha-de-producto'
title: 'Product sheet'
description: 'A program that converts data received as text and builds a product sheet with f-strings.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 25
objectives:
  - 'Keep data in variables with clear names.'
  - 'Convert text to float and int.'
  - 'Format the output with f-strings.'
requirements:
  - 'Start from the strings "18499.5" and "12" and convert them to numbers; do not type the converted numbers by hand.'
  - 'The price is shown with two decimals and also without decimals, using int.'
  - 'The number of letters of the name comes from len.'
  - 'Show the None value of the discount and the types of price and units.'
exampleOutput: |
  $ python3 programa.py
  Product: Headphones (10 letters)
  Price: $18499.50
  Price without decimals: $18499
  Units: 12
  Available: True
  Discount: None
  <class 'float'> <class 'int'>
extensionChallenges:
  - 'Show the price rounded with round and compare it with the result of int.'
  - 'Use the {price=} form to inspect what a variable holds.'
deliveryTips:
  - 'int drops decimals; it does not round.'
  - 'Decimals are written with a dot, not a comma.'
---

## Context

A shop receives its product data as text. Before showing it, the data has to be converted to the right type.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   product = "Headphones"
   price_text = "18499.5"
   units_text = "12"

   # convert the strings to numbers
   # keep whether it is available and the discount (none yet)
   # show the sheet with f-strings
   ```

2. Run it with `python3 programa.py`.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The numbers come from converting the strings.
- [ ] Every line with data uses f-strings.
- [ ] The price has exactly two decimals.
