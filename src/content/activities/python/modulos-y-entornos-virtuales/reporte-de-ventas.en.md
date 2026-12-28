---
course: 'python'
lesson: 'modulos-y-entornos-virtuales'
slug: 'reporte-de-ventas'
title: 'Modular sales report'
description: 'A program split into two modules that counts sales with Counter, applies tax and produces JSON.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Move code into your own module and import it.'
  - 'Use Counter and json from the standard library.'
  - 'Guard the execution with the main block.'
requirements:
  - 'prices.py defines VAT as 0.21 and the with_vat function, without printing anything.'
  - 'main.py counts the sales with Counter and walks the result of most_common.'
  - 'Each line shows product, units and amount with tax with two decimals.'
  - 'The last line is the best selling product as JSON and the program runs from the main block.'
exampleOutput: |
  $ python3 main.py
  keyboard x3: $72600.00
  mouse x2: $21780.00
  cable x1: $3025.00
  [["keyboard", 3]]
extensionChallenges:
  - 'Create a virtual environment for the project and add .venv to .gitignore.'
  - 'Save the JSON to a file with pathlib.'
deliveryTips:
  - 'Both files go in the same folder.'
  - 'Do not name your files json.py or collections.py.'
---

## Context

A business wants a sales report in which the tax rule lives in its own module.

## Instructions

1. Create a folder with `prices.py` and `main.py`. In `main.py` start from this skeleton:

   ```python
   import prices


   def main():
       sales = ["keyboard", "mouse", "keyboard", "cable", "keyboard", "mouse"]
       price_list = {"keyboard": 20000, "mouse": 9000, "cable": 2500}
       # count, show each product and the JSON


   if __name__ == "__main__":
       main()
   ```

2. Run it from that folder with `python3 main.py`. No packages need to be installed.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The tax calculation is in `prices.py`.
- [ ] Importing `main.py` or `prices.py` prints nothing.
- [ ] Only the standard library is used.
