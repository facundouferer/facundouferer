---
title: 'Variables and data types'
course: 'python'
slug: 'variables-y-tipos-de-datos'
description: 'Store values in variables, recognize the int, float, str, bool and None types, convert between them and build text with f-strings.'
order: 2
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/introduccion) you showed fixed text on screen. The problem is that, if a piece of data repeats or changes, you have to rewrite it everywhere. **Variables** solve that: they give a value a name so you can reuse it.

## Objectives

- Assign values to variables and reassign them.
- Choose clear and valid names.
- Recognize the basic types: `int`, `float`, `str`, `bool` and `NoneType`.
- Convert values from one type to another.
- Combine text and data with **f-strings**.

## Variables and assignment

The `=` sign means **assignment**: the name on the left now refers to the value on the right.

```python
product = "Keyboard"
price = 25000
print(product)
print(price)

price = 27500
print(price)
```

Output:

```text
Keyboard
25000
27500
```

You do not declare the variable or state its type: it is created by the first assignment. Think of the name as a **label** stuck on a value, not as a box. When you reassign `price`, the label moves to another value.

## Names

A name may contain letters, digits and underscores, but it cannot start with a digit, contain spaces or be a reserved word such as `for` or `class`. Python is case sensitive: `age` and `Age` are two different variables.

The language convention is `snake_case` for variables (`total_price`) and upper case for constants (`TAX = 0.21`). Python does not stop you from changing a constant: upper case is a note for the reader.

## Basic types

Every value has a **type**, which determines what you can do with it. The `type` function shows it.

```python
units = 3
weight = 1.75
name = "Monitor"
available = True
discount = None

print(type(units))
print(type(weight))
print(type(name))
print(type(available))
print(type(discount))
```

Output:

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
```

- `int`: whole numbers, with no practical size limit. You can group thousands with underscores: `1_000_000`.
- `float`: numbers with decimals. They are written with a **dot**, not a comma.
- `str`: strings of text.
- `bool`: only `True` or `False`, capitalized.
- `None`: represents the absence of a value, something like "there is no data yet".

Python uses **dynamic typing**: a variable may later refer to a value of another type. That is possible, but best avoided because it is confusing. It also uses **strong typing**: it does not mix incompatible types on its own.

## f-strings

An **f-string** is a string with an `f` before the quotes. Anything you put between braces is replaced by its value.

```python
product = "Mouse"
price = 8499.5
units = 4

print(f"Product: {product}")
print(f"There are {units} units of {product} left")
print(f"Price: ${price:.2f}")
print(f"{units=}")
```

Output:

```text
Product: Mouse
There are 4 units of Mouse left
Price: $8499.50
units=4
```

After `:` you can state the format: `.2f` shows two decimals. The form `{units=}` prints the name and the value, very handy to inspect what a variable holds.

The `len` function returns the number of characters in a string:

```python
city = "Rosario"
print(f"{city} has {len(city)} letters")
```

Output:

```text
Rosario has 7 letters
```

## Type conversion

`int`, `float`, `str` and `bool` create a new value of the requested type.

```python
age_text = "31"
age = int(age_text)
height = float("1.68")
code = str(450)

print(type(age), type(height), type(code))
print(int(9.99))
print(float(7))
print(round(9.99))
print(bool(0), bool(""), bool("hello"))
```

Output:

```text
<class 'int'> <class 'float'> <class 'str'>
9
7.0
10
False False True
```

Note that `int(9.99)` **does not round**: it drops the decimal part. To round, use `round`. `bool` returns `False` for zero, the empty string and `None`, and `True` for almost everything else.

Not every conversion is possible: `int("twelve")` stops the program with `ValueError`, and so does `int("3.5")`, because the text is not a whole number.

## Common mistakes

- **Using a variable before assigning it:** it produces `NameError`.
- **Forgetting the `f`:** `"Hello {name}"` shows the braces as they are.
- **Writing decimals with a comma:** `price = 2,5` does not give a decimal number but two values grouped together.
- **Quoting a number** you want to calculate with: `"31"` is text.
- **Writing `true` or `none`:** they are `True` and `None`.
- **Naming a variable after a Python function** (`print`, `type`, `len`): that function becomes unreachable.

## Summary

- `=` binds a name to a value; the variable is created when assigned.
- The basic types are `int`, `float`, `str`, `bool` and `None`.
- `type` shows the type and `len` the length of a string.
- f-strings insert values and let you format them.
- `int`, `float`, `str` and `bool` convert values; not every text can be converted.

In the next lesson, **Operators and input**, you will do calculations and ask the person using the program for information.

## Practice exercises

### Exercise 1: a book record

Store the title, author, year and price of a book and show them with f-strings, with the price with two decimals.

<details><summary>Show solution</summary>

```python
title = "Hopscotch"
author = "Julio Cortazar"
year = 1963
price = 18900.0

print(f"{title}, by {author} ({year})")
print(f"Price: ${price:.2f}")
```

Output:

```text
Hopscotch, by Julio Cortazar (1963)
Price: $18900.00
```

</details>

### Exercise 2: predict the types

What type does each value have: `"8"`, `8`, `8.0`, `False`?

<details><summary>Show solution</summary>

```python
print(type("8"))
print(type(8))
print(type(8.0))
print(type(False))
```

Output:

```text
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```

Quotes turn anything into text, and the decimal point makes a number a `float`.

</details>

### Exercise 3: convert a price

You have `price_text = "1499.90"`. Convert it to a number, then show the whole part and the rounded value.

<details><summary>Show solution</summary>

```python
price_text = "1499.90"
price = float(price_text)
print(f"Whole: {int(price)}")
print(f"Rounded: {round(price)}")
```

Output:

```text
Whole: 1499
Rounded: 1500
```

</details>

### Exercise 4: swap values

You have `first = "A"` and `second = "B"`. Swap their values using a helper variable.

<details><summary>Show solution</summary>

```python
first = "A"
second = "B"

helper = first
first = second
second = helper

print(f"{first=}, {second=}")
```

Output:

```text
first='B', second='A'
```

Without the helper variable you would lose the original value of `first` at the first reassignment.

</details>
