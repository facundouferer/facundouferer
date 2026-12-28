---
course: 'python'
lesson: 'tipado-y-pruebas'
slug: 'carrito-con-pruebas'
title: 'Tested shopping cart'
description: 'A shopping cart with type hints in its own module and automated tests with unittest.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 60
objectives:
  - 'Annotate parameters, return values and collections.'
  - 'Write tests with setUp for normal cases, limits and errors.'
  - 'Keep the logic apart from the screen output.'
requirements:
  - 'cart.py defines Cart with add, total with an optional discount and most_expensive, which returns str or None.'
  - 'A price that is not positive or a discount outside 0 to 100 raise ValueError.'
  - 'main.py produces the output of the example.'
  - 'test_cart.py tests the empty cart, the discount and invalid data, and every test passes.'
exampleOutput: |
  $ python3 main.py
  Empty: 0.00 None
  Total: 5400.00
  With 10%: 4860.00
  Most expensive: cheese
  Rejected: the price must be positive
extensionChallenges:
  - 'Check the annotations with mypy installed in a virtual environment.'
  - 'Add a method to remove products and write its test first.'
deliveryTips:
  - 'Use assertAlmostEqual for decimals.'
  - 'The class must not print or use input.'
---

## Context

Before changing a shopping cart it pays to have tests that warn you when something breaks.

## Instructions

1. Create `cart.py`, `main.py` and `test_cart.py` in the same folder. Start from these tests:

   ```python
   import unittest

   from cart import Cart


   class CartTests(unittest.TestCase):
       def setUp(self):
           self.cart = Cart()

       # tests: empty, discount and invalid data


   if __name__ == "__main__":
       unittest.main()
   ```

2. In `main.py`, show the total and most expensive item of the empty cart; add bread (900) and cheese (4500); show the total, the total with 10% and the most expensive; try to add salt with price 0.
3. Run the program and the tests:

   ```bash
   python3 main.py
   python3 -m unittest
   ```

## Evaluation criteria

- [ ] The output matches the example.
- [ ] `python3 -m unittest` ends with `OK`.
- [ ] The functions have annotations.
- [ ] Errors are tested with `assertRaises`.
