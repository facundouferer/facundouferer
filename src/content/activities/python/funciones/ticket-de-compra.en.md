---
course: 'python'
lesson: 'funciones'
slug: 'ticket-de-compra'
title: 'Purchase receipt'
description: 'A program that builds a purchase receipt with functions, default arguments, *args and **kwargs.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Split a calculation into functions with return.'
  - 'Use default parameters and keyword arguments.'
  - 'Receive a variable number of arguments.'
requirements:
  - 'subtotal receives price and quantity, with quantity 1 by default.'
  - 'apply_discount receives an amount and a percentage, 0 by default, and uses floor division.'
  - 'purchase_total adds any number of subtotals with *args.'
  - 'show_receipt receives a title and shows each value received in **kwargs.'
exampleOutput: |
  $ python3 programa.py
  --- Receipt ---
  bread: 1800
  milk: 3600
  cheese: 4500
  --- Summary ---
  gross: 9900
  final: 8910
  Saved: 990
extensionChallenges:
  - 'Add a function that finds the most expensive product using key and lambda.'
  - 'Add a currency parameter with a default value to show_receipt.'
deliveryTips:
  - 'Calculation functions return; they do not print.'
  - 'Parameters with a default value go last.'
---

## Context

A grocery store wants to stop repeating the same sums on every sale.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   def subtotal(price, quantity=1):
       pass


   # apply_discount, purchase_total and show_receipt

   # purchase: 2 breads at 900, 3 milks at 1200 and 1 cheese at 4500
   # apply a 10% discount and show receipt, summary and savings
   ```

   `pass` only holds the place of the block: replace it.

2. Run it with `python3 programa.py`.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The calculation functions use `return`.
- [ ] At least one keyword argument is used.
- [ ] No global variable is changed inside the functions.
