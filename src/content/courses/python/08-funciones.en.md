---
title: 'Functions'
course: 'python'
slug: 'funciones'
description: 'Define functions with parameters and return values, use defaults and variable arguments, and understand variable scope.'
order: 8
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/diccionarios-y-conjuntos) you wrote the same counting or adding pattern several times. Copying code multiplies every mistake. A **function** names a block so you can use it as often as you like and fix it in a single place.

## Objectives

- Define functions with `def`, parameters and `return`.
- Use positional, keyword and default arguments.
- Accept a variable number of arguments.
- Understand local and global scope.
- Avoid the mutable default value trap.
- Pass functions around as data and write `lambda`.

## Defining and calling

```python
def greet(name):
    """Return a greeting for the given person."""
    return f"Hello, {name}"

message = greet("Anna")
print(message)
print(greet("Luke"))
```

Output:

```text
Hello, Anna
Hello, Luke
```

`name` is a **parameter**; `"Anna"` is the **argument** it receives. The string under `def` is the **docstring**, the documentation that `help(greet)` shows. Defining a function does not run it: you must call it with parentheses.

## return

`return` ends the function and hands back a value. Without `return`, the result is `None`. Do not confuse returning with showing.

```python
def show_double(n):
    print(n * 2)

def divide(a, b):
    if b == 0:
        return None
    return a // b, a % b

result = show_double(4)
print(result)

quotient, remainder = divide(17, 5)
print(quotient, remainder)
print(divide(1, 0))
```

Output:

```text
8
None
3 2
None
```

To return several values, `return a, b` builds a tuple that you can unpack.

## Keyword and default arguments

```python
def final_price(price, tax=0.21, discount=0):
    discounted = price * (1 - discount)
    return round(discounted * (1 + tax), 2)

print(final_price(1000))
print(final_price(1000, 0.105))
print(final_price(1000, discount=0.10))
```

Output:

```text
1210.0
1105.0
1089.0
```

**Positional** arguments are assigned by order and **keyword** ones (`discount=0.10`) by name, which makes the call clearer. Parameters with a default go after the required ones.

`*args` collects the extra positional arguments in a tuple, and `**kwargs` the named ones in a dictionary:

```python
def summary(title, *values, **options):
    separator = options.get("separator", ", ")
    text = ""
    for value in values:
        if text:
            text += separator
        text += str(value)
    return f"{title}: {text}"

print(summary("Grades", 7, 9, 10))
print(summary("Grades", 7, 9, separator=" | "))
```

Output:

```text
Grades: 7, 9, 10
Grades: 7 | 9
```

## Variable scope

A variable created inside a function is **local**: it does not exist outside. The function can read global variables, but assigning inside creates a local one.

```python
total = 100

def compute():
    total = 5
    return total

print(compute())
print(total)
```

Output:

```text
5
100
```

`global total` exists to modify the outer one, but it is usually better to receive data as parameters and return results.

Mutable objects you receive are **not copied**: if the function modifies a list, the change is visible outside.

## The mutable default value trap

The default value is evaluated **only once**, when the function is defined. If it is a list, all calls share the same one:

```python
def add_wrong(item, items=[]):
    items.append(item)
    return items

def add_right(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_wrong("a"))
print(add_wrong("b"))
print(add_right("a"))
print(add_right("b"))
```

Output:

```text
['a']
['a', 'b']
['a']
['b']
```

Use `None` as a marker and create the list inside.

## Functions as values and lambda

A function is a value: it can be passed to another one. `lambda` creates a small function made of a single expression.

```python
def price_of(product):
    return product[1]

products = [("keyboard", 30), ("cable", 5), ("monitor", 200)]

print(sorted(products, key=price_of))
print(max(products, key=lambda p: p[1]))
```

Output:

```text
[('cable', 5), ('keyboard', 30), ('monitor', 200)]
('monitor', 200)
```

Note that `price_of` is passed without parentheses: you hand over the function, not its result.

## Designing a good function

A good name is usually a verb that says what it does: `compute_total`, `find_user`, `is_valid`. If you need the word "and" to describe it, it is probably two functions. Prefer receiving everything it needs as parameters and returning the result instead of printing it: that way you can combine it with others, reuse it in another program and check its behavior. Keep `input` and `print` in the part of the code that talks to the person.

## Common mistakes

- **Forgetting `return`** and getting `None`.
- **Forgetting the parentheses when calling:** `greet` is the function; `greet("x")` runs it.
- **Using a list or dictionary as a default value.**
- **Trying to use a local variable outside:** `NameError`.
- **Functions that do too much.** One function, one task.

## Summary

- `def` defines, `return` hands back and without it the result is `None`.
- There are positional, keyword and default arguments, `*args` and `**kwargs`.
- Variables created inside are local.
- Default values are evaluated once.
- Functions are values and `lambda` creates short ones.

In the next lesson, **Strings and comprehensions**, you will process text and build collections in one line.

## Practice exercises

### Exercise 1: is it even

Write `is_even(n)` that returns a boolean.

<details><summary>Show solution</summary>

```python
def is_even(n):
    return n % 2 == 0

print(is_even(10), is_even(7))
```

Output:

```text
True False
```

</details>

### Exercise 2: safe average

Write `average(*numbers)` that returns `0` when it receives nothing.

<details><summary>Show solution</summary>

```python
def average(*numbers):
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

print(average(8, 9, 10))
print(average())
```

Output:

```text
9.0
0
```

</details>

### Exercise 3: count a letter

Write `count(text, letter="a")` that counts the occurrences of a letter.

<details><summary>Show solution</summary>

```python
def count(text, letter="a"):
    total = 0
    for character in text:
        if character == letter:
            total += 1
    return total

print(count("banana"))
print(count("banana", letter="n"))
```

Output:

```text
3
2
```

</details>

### Exercise 4: sort by length

Sort `["kiwi", "melon", "fig"]` from the shortest word to the longest.

<details><summary>Show solution</summary>

```python
fruits = ["kiwi", "melon", "fig"]
print(sorted(fruits, key=len))
```

Output:

```text
['fig', 'kiwi', 'melon']
```

`len` is already a function, so you can pass it directly as `key`.

</details>
