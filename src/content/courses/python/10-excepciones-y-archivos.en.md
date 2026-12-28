---
title: 'Exceptions and files'
course: 'python'
slug: 'excepciones-y-archivos'
description: 'Handle errors with try and except, raise your own and read and write text files with with, pathlib and UTF-8.'
order: 10
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/cadenas-y-comprensiones) you transformed text and collections. Two problems remain: an invalid piece of data **stops** the program, and everything you compute **is lost** when it ends. **Exceptions** and **files** solve them.

## Objectives

- Catch specific exceptions with `try` and `except`.
- Use `else`, `finally` and `raise`.
- Read and write files with `with` and state the encoding.
- Work with paths through `pathlib`.

## What an exception is

When something fails during execution, Python **raises** an exception. If nobody catches it, the program ends and shows a *traceback*. The most common ones are `ValueError`, `TypeError`, `KeyError`, `IndexError`, `ZeroDivisionError` and `FileNotFoundError`.

```python
for text in ["42", "forty"]:
    try:
        number = int(text)
        print(f"Double: {number * 2}")
    except ValueError:
        print(f"{text!r} is not a number")

print("The program goes on")
```

Output:

```text
Double: 84
'forty' is not a number
The program goes on
```

If something inside `try` fails, execution jumps to the matching `except`. `!r` shows the value with its quotes.

## Several cases, else and finally

```python
def divide(a, b):
    try:
        result = int(a) / int(b)
    except ZeroDivisionError:
        print("Cannot divide by zero")
    except ValueError as error:
        print(f"Invalid data: {error}")
    else:
        print(f"Result: {result}")
    finally:
        print("Operation finished")

divide("10", "4")
divide("10", "0")
divide("x", "2")
```

Output:

```text
Result: 2.5
Operation finished
Cannot divide by zero
Operation finished
Invalid data: invalid literal for int() with base 10: 'x'
Operation finished
```

`else` runs only if there was no exception and `finally` always. `as error` gives access to the exception object. Catch **specific types**: a bare `except:` also traps programming errors and even `Ctrl+C`, and hides them.

## Raising exceptions

With `raise` you signal that a function cannot do its job.

```python
def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("the amount must be positive")
    if amount > balance:
        raise ValueError("insufficient funds")
    return balance - amount

try:
    print(withdraw(500, 200))
    print(withdraw(500, 900))
except ValueError as error:
    print(f"Error: {error}")
```

Output:

```text
300
Error: insufficient funds
```

The exception travels up through the calls until it finds an `except`. Catch it where you can do something useful.

## Files with with and pathlib

`from pathlib import Path` brings from the standard library the class that handles paths; `import` is explained in the lesson **Modules and virtual environments**. `with` closes the file automatically, even if there is an error.

```python
from pathlib import Path

path = Path("shopping.txt")

with open(path, "w", encoding="utf-8") as file:
    file.write("bread\n")
    file.write("café\n")

with open(path, "a", encoding="utf-8") as file:
    file.write("jalapeño\n")

with open(path, encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        print(number, line.strip())
```

Output:

```text
1 bread
2 café
3 jalapeño
```

The main modes are `"r"` (read, the default), `"w"` (create or **replace**), `"a"` (append at the end) and `"x"` (create and fail if it exists). Always state `encoding="utf-8"`: otherwise the encoding depends on the system and accented letters may break.

`write` does not add the line break; you add it. Walking the file reads it line by line, without loading all of it into memory.

## Direct operations with Path

```python
from pathlib import Path

folder = Path("data")
folder.mkdir(exist_ok=True)
path = folder / "grades.txt"

path.write_text("7\n9\n10\n", encoding="utf-8")

grades = [int(line) for line in path.read_text(encoding="utf-8").splitlines()]
print(grades)
print(path.name, path.suffix, path.stem)
print(path.exists(), (folder / "other.txt").exists())
```

Output:

```text
[7, 9, 10]
grades.txt .txt grades
True False
```

The `/` operator joins parts of a path in a way that works on any system. Relative paths are resolved from the folder where you **run** the program.

## Files that may not exist

```python
from pathlib import Path

try:
    content = Path("config.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    content = "theme=light"
    print("No configuration; using the default")

print(content)
```

Output:

```text
No configuration; using the default
theme=light
```

Trying and catching the error is usually better than asking first with `exists`, because the file may change between the two steps.

## Common mistakes

- **Using `except:` or `except Exception:` for everything** and hiding failures.
- **Putting too much code inside `try`.**
- **Opening with `"w"` a file you wanted to keep:** it gets emptied.
- **Forgetting `encoding="utf-8"`.**
- **Using `pass` in an `except`** without explaining why it is ignored.

## Summary

- `try`/`except` handles specific failures; `else` and `finally` complete the flow.
- `raise` signals that something cannot be done.
- `with open(...)` closes the file by itself.
- `pathlib.Path` joins paths and reads or writes text.
- Always state the encoding.

In the next lesson, **Modules and virtual environments**, you will split code into files and install libraries without mess.

## Practice exercises

### Exercise 1: safe conversion

Write `to_int(text, default=0)` that returns the default when conversion fails.

<details><summary>Show solution</summary>

```python
def to_int(text, default=0):
    try:
        return int(text)
    except ValueError:
        return default

print(to_int("15"), to_int("fifteen"), to_int("x", -1))
```

Output:

```text
15 0 -1
```

</details>

### Exercise 2: ask until valid

Ask for an age until you get a number. Try `abc` and `30`.

<details><summary>Show solution</summary>

<!-- check: stdin "abc\n30" -->
```python
while True:
    try:
        age = int(input("Age: "))
        print()
        break
    except ValueError:
        print()
        print("Type a whole number")

print(f"Recorded age: {age}")
```

Output:

```text
Age:
Type a whole number
Age:
Recorded age: 30
```

</details>

### Exercise 3: add up a file

Write three amounts to `expenses.txt`, one per line, and add them.

<details><summary>Show solution</summary>

```python
from pathlib import Path

path = Path("expenses.txt")
path.write_text("1200\n350\n450\n", encoding="utf-8")

with open(path, encoding="utf-8") as file:
    total = sum(int(line) for line in file)

print(total)
```

Output:

```text
2000
```

</details>

### Exercise 4: validate a price

Write `check_price(price)` that raises `ValueError` if it is negative, and show the message.

<details><summary>Show solution</summary>

```python
def check_price(price):
    if price < 0:
        raise ValueError(f"negative price: {price}")
    return price

try:
    check_price(-5)
except ValueError as error:
    print(error)
```

Output:

```text
negative price: -5
```

</details>
