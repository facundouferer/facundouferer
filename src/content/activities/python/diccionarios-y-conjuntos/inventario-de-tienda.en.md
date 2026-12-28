---
course: 'python'
lesson: 'diccionarios-y-conjuntos'
slug: 'inventario-de-tienda'
title: 'Shop inventory'
description: 'A program that processes sales against an inventory, counts what was sold with a dictionary and compares groups with sets.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Update a dictionary from a list of sales.'
  - 'Count with get.'
  - 'Compare catalog and orders with set difference.'
requirements:
  - 'A sale is recorded only if the product is in the inventory and there is stock left; otherwise show Not available.'
  - 'Each sale takes one unit off and is counted in the dictionary of sold products.'
  - 'The final inventory shows the name in 8 spaces and the amount right aligned in 3.'
  - 'Show the products without sales and the orders that are not in the catalog, sorted.'
exampleOutput: |
  $ python3 programa.py
  Not available: coffee
  tea        7
  sugar      2
  rice       0
  pasta      7
  Sold: {'tea': 3, 'sugar': 2}
  Without sales: ['pasta', 'rice']
  Ordered but not listed: ['coffee']
extensionChallenges:
  - 'Show the products with fewer than 3 units.'
  - 'Restock 10 units of every sold out product.'
deliveryTips:
  - 'Check the key with in before reading it.'
  - 'Use sorted to show sets in a predictable way.'
---

## Context

A corner shop wants to process the orders of the day and see how its inventory ended up.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   stock = {"tea": 10, "sugar": 4, "rice": 0, "pasta": 7}
   sales = ["tea", "sugar", "tea", "coffee", "sugar", "tea"]

   # process each sale
   # show the final inventory
   # show the summaries
   ```

2. Run it with `python3 programa.py`.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] No `KeyError` is raised.
- [ ] The count uses a dictionary.
- [ ] The comparisons use sets.
