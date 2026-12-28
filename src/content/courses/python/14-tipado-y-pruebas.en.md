---
title: 'Type hints and testing'
course: 'python'
slug: 'tipado-y-pruebas'
description: 'Document your functions with type hints, check them with a type checker and write automated tests with unittest.'
order: 14
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/herencia-y-dataclasses) you saw annotations such as `name: str` without going deeper. One problem typical of real projects remains: changing code without breaking what already worked. **Type hints** describe what each function expects and **automated tests** check that it delivers.

## Objectives

- Annotate parameters, return values and collections.
- Understand what Python checks and what an external tool checks.
- Write tests with `unittest`.
- Test normal cases, limits and errors.

## Type hints

```python
def final_price(price: float, tax: float = 0.21) -> float:
    return round(price * (1 + tax), 2)

def greet(name: str) -> None:
    print(f"Hello, {name}")

greet("Anna")
print(final_price(100))
```

Output:

```text
Hello, Anna
121.0
```

`name: str` describes the parameter and `-> None` the return value. They are **checkable documentation**: Python does not verify them at run time.

```python
def double(number: int) -> int:
    return number * 2

print(double("ha"))
```

Output:

```text
haha
```

The program runs and repeats the string. A type checker such as `mypy` or `pyright` (installed with `pip`) would report the error before running:

```bash
python -m pip install mypy
python -m mypy prices.py
```

## Collections and optional values

```python
def average(grades: list[int]) -> float | None:
    if not grades:
        return None
    return sum(grades) / len(grades)

stock: dict[str, int] = {"bread": 4}
point: tuple[int, int] = (2, 3)

result = average([8, 9])
if result is not None:
    print(f"{result:.1f}")
print(average([]), stock, point)
```

Output:

```text
8.5
None {'bread': 4} (2, 3)
```

`list[int]` states a list of whole numbers and `float | None` that it may return `None`; a checker forces you to handle it. Annotate at least the functions that others will use.

## Testing with unittest

A **test** runs your code and compares the result with the expected one. `unittest` ships with Python. Each case is a method whose name starts with `test_`, inside a subclass of `unittest.TestCase`.

```python
import unittest

def apply_discount(price: float, percent: float) -> float:
    if not 0 <= percent <= 100:
        raise ValueError("percent out of range")
    return price * (100 - percent) / 100

class DiscountTests(unittest.TestCase):
    def test_normal_discount(self):
        self.assertEqual(apply_discount(200, 25), 150)

    def test_limits(self):
        self.assertEqual(apply_discount(200, 0), 200)
        self.assertEqual(apply_discount(200, 100), 0)

    def test_invalid_percent(self):
        with self.assertRaises(ValueError):
            apply_discount(200, 101)

if __name__ == "__main__":
    unittest.main()
```

When you run the file, `unittest` reports something like this (the time varies):

```text
...
----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
```

Each dot is a passed test; an `F` is a failure and an `E` an unexpected exception. For decimals use `assertAlmostEqual`.

In a project, tests live in `test_*.py` files that import the code, and you run them all with:

```bash
python -m unittest
```

## Preparing data with setUp

`setUp` runs before **each** test, so they do not depend on one another.

```python
import unittest

class Cart:
    def __init__(self) -> None:
        self.items: list[float] = []

    def add(self, price: float) -> None:
        self.items.append(price)

    def total(self) -> float:
        return sum(self.items)

class CartTests(unittest.TestCase):
    def setUp(self):
        self.cart = Cart()

    def test_empty(self):
        self.assertEqual(self.cart.total(), 0)

    def test_sum(self):
        self.cart.add(10)
        self.cart.add(5)
        self.assertEqual(self.cart.total(), 15)

if __name__ == "__main__":
    unittest.main()
```

## A note on pytest

[pytest](https://docs.pytest.org) is a very popular alternative installed with `pip`. It lets you write `test_...` functions with a plain `assert` and shows detailed failures. What you learned about what to test applies just the same.

## What to test

Start with the rules that matter most: calculations, validations and decisions. For each one, think of a normal case, of the values right at the limit and of an input that must be rejected. When you find a bug, first write a test that reproduces it, check that it fails and only then fix it: that way the problem cannot come back unnoticed. Testing is easier when functions receive data and return results, without depending on `input`.

## Common mistakes

- **Believing annotations validate at run time.**
- **Testing only the happy path:** add limits, empty values and errors.
- **Tests that depend on order** or on shared data.
- **Naming a method without `test_`:** it does not run.
- **Calling your file `unittest.py`:** it shadows the module.

## Summary

- Annotations document types; `mypy` or `pyright` check them.
- `list[int]`, `dict[str, int]` and `X | None` cover the usual needs.
- `unittest` runs `test_` methods with assertions.
- `setUp` isolates each test.

With this you finish the course: you can now write, organize and test complete programs. The next step is to build a project of your own from start to finish.

## Practice exercises

### Exercise 1: annotate

Annotate a function that receives a list of names and returns how many there are for each initial.

<details><summary>Show solution</summary>

```python
def initials(names: list[str]) -> dict[str, int]:
    tally: dict[str, int] = {}
    for name in names:
        tally[name[0]] = tally.get(name[0], 0) + 1
    return tally

print(initials(["Anna", "Abel", "Sol"]))
```

Output:

```text
{'A': 2, 'S': 1}
```

</details>

### Exercise 2: test a function

Write tests for `is_even`.

<details><summary>Show solution</summary>

```python
import unittest

def is_even(n: int) -> bool:
    return n % 2 == 0

class IsEvenTests(unittest.TestCase):
    def test_even(self):
        self.assertTrue(is_even(4))

    def test_odd(self):
        self.assertFalse(is_even(7))

    def test_zero(self):
        self.assertTrue(is_even(0))

if __name__ == "__main__":
    unittest.main()
```

</details>

### Exercise 3: test errors

Test that `divide` raises `ValueError` with a zero divisor.

<details><summary>Show solution</summary>

```python
import unittest

def divide(a: float, b: float) -> float:
    if b == 0:
        raise ValueError("zero divisor")
    return a / b

class DivideTests(unittest.TestCase):
    def test_divides(self):
        self.assertAlmostEqual(divide(1, 3), 0.333, places=3)

    def test_zero(self):
        with self.assertRaises(ValueError):
            divide(1, 0)

if __name__ == "__main__":
    unittest.main()
```

</details>

### Exercise 4: test first

Define the cases for `is_palindrome` and then the function.

<details><summary>Show solution</summary>

```python
import unittest

def is_palindrome(text: str) -> bool:
    letters = "".join(text.casefold().split())
    return letters == letters[::-1]

class PalindromeTests(unittest.TestCase):
    def test_phrase(self):
        self.assertTrue(is_palindrome("Never odd or even"))

    def test_is_not(self):
        self.assertFalse(is_palindrome("Python"))

if __name__ == "__main__":
    unittest.main()
```

Writing the test first forces you to decide what the function must do.

</details>
