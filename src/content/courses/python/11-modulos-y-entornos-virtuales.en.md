---
title: 'Modules and virtual environments'
course: 'python'
slug: 'modulos-y-entornos-virtuales'
description: 'Import the standard library, split your program into modules, isolate dependencies with venv and install packages with pip.'
order: 11
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/excepciones-y-archivos) you used `pathlib` through an `import` without dwelling on it. When a program grows, a single file becomes unmanageable and external libraries show up. **Modules** organize code and **virtual environments** isolate the dependencies of each project.

## Objectives

- Import modules with the different forms of `import`.
- Get to know some useful modules of the standard library.
- Create your own modules and understand `__name__`.
- Create a virtual environment and install packages with `pip`.

## Ways to import

A **module** is a Python file with functions, classes and variables that you can reuse.

```python
import math
import statistics as stats
from datetime import date, timedelta

print(math.sqrt(81))
print(math.ceil(4.2), math.floor(4.8))
print(stats.mean([7, 9, 10, 6]))

delivery = date(2026, 12, 27) + timedelta(days=10)
print(delivery)
```

Output:

```text
9.0
5 4
8
2027-01-06
```

- `import math` makes the module reachable by its name.
- `import statistics as stats` gives it an alias.
- `from datetime import date` brings in specific names.

Avoid `from module import *`: it floods the namespace and nobody knows where each thing comes from. Imports go at the top of the file.

## The standard library

Python includes many ready to use modules, with nothing to install.

```python
import json
import random
from collections import Counter

die = random.randint(1, 6)
print(1 <= die <= 6)

tally = Counter("mississippi")
print(tally.most_common(2))

data = {"name": "Anna", "languages": ["es", "en"]}
text = json.dumps(data, ensure_ascii=False)
print(text)
print(json.loads(text)["languages"][0])
```

Output:

```text
True
[('i', 4), ('s', 4)]
{"name": "Anna", "languages": ["es", "en"]}
es
```

`random` produces random values (with `random.seed` the sequence is repeatable; for passwords use `secrets`), `Counter` counts elements and `json` converts between objects and JSON text.

## Your own modules

Imagine this structure:

```text
project/
├── main.py
└── prices.py
```

The next two fragments are different files, which is why they are not run on their own. `prices.py`:

<!-- check: skip -->
```python
TAX = 0.21

def with_tax(price):
    return round(price * (1 + TAX), 2)
```

And `main.py`, in the same folder:

<!-- check: skip -->
```python
import prices

print(prices.with_tax(1000))
```

A **package** is a folder of modules, normally with an `__init__.py` file; you import it as `from shop.prices import with_tax`.

## The main block

When you import a module, Python runs all of its code. The `__name__` variable equals `"__main__"` only when the file is run directly.

```python
def with_tax(price):
    return round(price * 1.21, 2)

def main():
    print(with_tax(1000))
    print(__name__)

if __name__ == "__main__":
    main()
```

Output:

```text
1210.0
__main__
```

This way the file works as a program and also as a module, without printing anything when imported. If it were imported, `__name__` would be the module name.

## Virtual environments

Two projects may need different versions of the same library. A **virtual environment** is a folder with its own interpreter and its own packages. Run these commands in the terminal, inside the project folder:

```bash
python3 -m venv .venv
source .venv/bin/activate        # macOS and Linux
.venv\Scripts\Activate.ps1       # Windows PowerShell
```

Once activated, the terminal prompt shows `(.venv)` and `python` points to the one in the environment. To leave, run `deactivate`. Do not commit `.venv` to your repository: add it to `.gitignore`.

## Installing packages with pip

`pip` installs packages published on [PyPI](https://pypi.org).

```bash
python -m pip install requests
python -m pip list
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt
```

Using `python -m pip` guarantees you install into the active interpreter. `requirements.txt` records versions so someone else can reproduce the environment. Before installing, check the exact name: there are malicious packages with names similar to popular ones.

Tools such as `uv`, `Poetry` or `pipx` automate these tasks, but `venv` and `pip` ship with Python and are the foundation worth knowing.

## Common mistakes

- **Naming a file like a module** (`random.py`, `json.py`): it shadows the original.
- **Installing outside the environment** because you did not activate it.
- **`ModuleNotFoundError`:** the package is not installed in the interpreter you are running.
- **Circular imports:** two modules that import each other.
- **Running loose code on import** without the `__main__` block.

## Summary

- `import` reuses your own code and the standard library.
- `if __name__ == "__main__":` separates running from importing.
- `venv` isolates dependencies and `pip` installs them.
- `requirements.txt` lets you reproduce the environment.

In the next lesson, **Classes and objects**, you will create your own types that join data and behavior.

## Practice exercises

### Exercise 1: area of a circle

Use `math.pi` to compute the area of a circle of radius 3, with two decimals.

<details><summary>Show solution</summary>

```python
import math

radius = 3
print(f"{math.pi * radius ** 2:.2f}")
```

Output:

```text
28.27
```

</details>

### Exercise 2: days until a date

Compute how many days there are from December 27, 2026 to January 1, 2027.

<details><summary>Show solution</summary>

```python
from datetime import date

remaining = date(2027, 1, 1) - date(2026, 12, 27)
print(remaining.days)
```

Output:

```text
5
```

</details>

### Exercise 3: save as JSON

Save a task list in a JSON file and read it back.

<details><summary>Show solution</summary>

```python
import json
from pathlib import Path

path = Path("tasks.json")
tasks = ["study", "practice"]
path.write_text(json.dumps(tasks), encoding="utf-8")

loaded = json.loads(path.read_text(encoding="utf-8"))
print(loaded)
```

Output:

```text
['study', 'practice']
```

</details>

### Exercise 4: module with an entry point

Write a file with the function `greeting(name)` that only prints when run directly.

<details><summary>Show solution</summary>

```python
def greeting(name):
    return f"Hello, {name}"

if __name__ == "__main__":
    print(greeting("team"))
```

Output:

```text
Hello, team
```

Another file can use `greeting` without anything being printed on import.

</details>
