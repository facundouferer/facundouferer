---
title: 'Conditionals'
course: 'python'
slug: 'condicionales'
description: 'Make your program decide what to do with if, elif, else, conditional expressions and match, minding the indentation.'
order: 4
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/operadores-y-entrada-de-datos) comparisons gave you `True` or `False`, but the program always did the same thing. With **conditionals** it can choose which instructions to run depending on that answer.

## Objectives

- Write blocks with `if`, `elif` and `else`.
- Understand how indentation defines each block.
- Order conditions and nest them only when it adds clarity.
- Take advantage of truthiness and chained comparisons.
- Use the conditional expression and `match`.

## The if statement

```python
temperature = 31

if temperature > 28:
    print("It is hot")
    print("Remember to drink water")

print("End of report")
```

Output:

```text
It is hot
Remember to drink water
End of report
```

The `if` line ends with `:`. The **indented** lines below form the block and run only when the condition is true. The last line, not indented, always runs. The convention is to indent with **four spaces**; mixing tabs and spaces causes errors.

## else and elif

`else` covers the opposite case and `elif` adds more alternatives. They are evaluated from top to bottom and **only the first** true one runs.

```python
grade = 7

if grade >= 9:
    print("Outstanding")
elif grade >= 6:
    print("Passed")
elif grade >= 4:
    print("Must retake")
else:
    print("Failed")
```

Output:

```text
Passed
```

Order matters. If `grade >= 4` came first, a 9 would show "Must retake", because it also meets that condition. Go from the most demanding condition to the most general one.

This example asks for the data. If the person types `-3`:

<!-- check: stdin "-3" -->
```python
number = int(input("Number: "))
print()

if number > 0:
    print("Positive")
elif number < 0:
    print("Negative")
else:
    print("Zero")
```

Output:

```text
Number:
Negative
```

## Compound and chained conditions

You can use `and`, `or` and `not` inside the condition. Python also lets you chain comparisons as in mathematics.

```python
age = 34
is_member = False

if 18 <= age < 65 and not is_member:
    print("Standard fare")
else:
    print("Reduced fare")
```

Output:

```text
Standard fare
```

## Truthiness

An `if` accepts any value. `False`, `None`, `0`, `0.0` and the empty string are considered **false**; everything else counts as true.

```python
nickname = ""

if nickname:
    print(f"Hello, {nickname}")
else:
    print("You did not give a nickname")
```

Output:

```text
You did not give a nickname
```

To ask specifically about `None`, use `is None` or `is not None`, since `0` or `""` are also false but may be valid data.

## Nested conditionals

An `if` can live inside another one, with one more level of indentation.

```python
user = "admin"
password = "1234"

if user == "admin":
    if password == "secret":
        print("Access granted")
    else:
        print("Wrong password")
else:
    print("Unknown user")
```

Output:

```text
Wrong password
```

Many levels make code hard to follow. Often `and` or a chain of `elif` is clearer.

## Conditional expression and match

When you only choose between two **values**, there is a one line form:

```python
stock = 0
status = "available" if stock > 0 else "sold out"
print(status)
```

Output:

```text
sold out
```

`match` compares a value against several cases. The `_` case catches everything else and `|` joins alternatives.

```python
day = "saturday"

match day:
    case "saturday" | "sunday":
        print("Weekend")
    case "friday":
        print("Almost the weekend")
    case _:
        print("Working day")
```

Output:

```text
Weekend
```

For ranges (`grade >= 6`), `if`/`elif` is still more direct.

## Common mistakes

- **Forgetting the colon** at the end of `if`, `elif` or `else`.
- **Using `=` in the condition** instead of `==`; Python rejects it with `SyntaxError`.
- **Writing `if day == "saturday" or "sunday":`.** The string `"sunday"` is always true. Write `day == "saturday" or day == "sunday"`.
- **Using several separate `if` statements** when the options are exclusive: more than one could run.
- **Putting a condition on `else`:** `else` does not take one; that is what `elif` is for.

## Summary

- `if` runs an indented block when the condition is true.
- `elif` and `else` offer alternatives and only one branch runs.
- Comparisons can be chained and many empty values count as false.
- `a if condition else b` picks a value and `match` compares against cases.

In the next lesson, **Loops**, you will repeat instructions without copying them.

## Practice exercises

### Exercise 1: the larger of two numbers

With `a = 12` and `b = 30`, show which one is larger or whether they are equal.

<details><summary>Show solution</summary>

```python
a = 12
b = 30

if a > b:
    print(f"The larger one is {a}")
elif b > a:
    print(f"The larger one is {b}")
else:
    print("They are equal")
```

Output:

```text
The larger one is 30
```

</details>

### Exercise 2: discount by amount

Ask for the amount of a purchase: from 50000 there is a 10 % discount and from 100000 a 20 % one. Try `120000`.

<details><summary>Show solution</summary>

<!-- check: stdin "120000" -->
```python
amount = float(input("Amount: "))
print()

if amount >= 100000:
    discount = 0.20
elif amount >= 50000:
    discount = 0.10
else:
    discount = 0.0

print(f"Total to pay: ${amount * (1 - discount):.2f}")
```

Output:

```text
Amount:
Total to pay: $96000.00
```

The highest condition goes first.

</details>

### Exercise 3: leap year

A year is a leap year if it is divisible by 4 and not by 100, or if it is divisible by 400. Check `1900`.

<details><summary>Show solution</summary>

```python
year = 1900

if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
    print(f"{year} is a leap year")
else:
    print(f"{year} is not a leap year")
```

Output:

```text
1900 is not a leap year
```

</details>

### Exercise 4: commands

With `match`, answer the command stored in `command`: `help`, `quit` (or `exit`) and anything else.

<details><summary>Show solution</summary>

```python
command = "exit"

match command:
    case "help":
        print("Commands: help, quit")
    case "quit" | "exit":
        print("Goodbye")
    case _:
        print("Unknown command")
```

Output:

```text
Goodbye
```

</details>
