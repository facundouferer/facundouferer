---
title: 'Operators and input'
course: 'python'
slug: 'operadores-y-entrada-de-datos'
description: 'Calculate with arithmetic operators, compare and combine conditions, work with text and ask the user for data with input.'
order: 3
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/variables-y-tipos-de-datos) you stored data in variables, but all of it was written in the code. Now you will solve two problems: **calculating** from that data and **asking** whoever runs the program for it.

## Objectives

- Use the arithmetic operators and know their precedence.
- Update variables with operators such as `+=`.
- Compare values and combine results with `and`, `or` and `not`.
- Operate on strings.
- Read data with `input` and convert it to the right type.

## Arithmetic operators

```python
a = 17
b = 5

print(f"Sum: {a + b}")
print(f"Difference: {a - b}")
print(f"Product: {a * b}")
print(f"Division: {a / b}")
print(f"Floor division: {a // b}")
print(f"Remainder: {a % b}")
print(f"Power: {b ** 2}")
```

Output:

```text
Sum: 22
Difference: 12
Product: 85
Division: 3.4
Floor division: 3
Remainder: 2
Power: 25
```

`/` always returns a `float`, even when the division is exact. `//` rounds **down** (with negatives, `-7 // 2` gives `-4`) and `%` gives the remainder. Together they help you share things out: 17 candies among 5 people are `17 // 5` each with `17 % 5` left over.

Dividing by zero stops the program with `ZeroDivisionError`.

## Precedence and augmented assignment

Power is solved first, then multiplication, division and remainder, and finally addition and subtraction. Parentheses change the order and also make your intent clearer.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)

balance = 1000
balance += 500
balance -= 200
balance *= 2
print(balance)
```

Output:

```text
14
20
2600
```

`balance += 500` is the same as `balance = balance + 500`. There are also `-=`, `*=`, `/=` and others.

`float` values are stored in binary and some decimals have no exact representation:

```python
total = 0.1 + 0.2
print(total)
print(round(total, 2))
print(total == 0.3)
```

Output:

```text
0.30000000000000004
0.3
False
```

That is why you should not compare decimals with `==`. Money is often handled in cents with whole numbers.

## Comparing and combining

Comparisons produce a `bool`: `==`, `!=`, `<`, `>`, `<=`, `>=`. They are combined with `and` (both true), `or` (at least one) and `not` (the opposite).

```python
age = 20
has_ticket = False

print(age >= 18)
print(age >= 18 and has_ticket)
print(age >= 18 or has_ticket)
print(not has_ticket)
```

Output:

```text
True
False
True
True
```

`and` and `or` evaluate from left to right and stop as soon as the result is known.

## Operators on text

`+` joins strings, `*` repeats them and `in` asks whether one is contained in another.

```python
first_name = "Anna"
last_name = "Gomez"
full_name = first_name + " " + last_name

print(full_name)
print("-" * 12)
print("Go" in full_name)
```

Output:

```text
Anna Gomez
------------
True
```

`+` does not mix types: `"Total: " + 5` produces `TypeError`. Use an f-string or `str(5)`.

## Reading data with input

`input` shows a message, waits for the person to type and press Enter, and returns what was typed **always as a `str`**. If you need a number, convert it.

If the person types `Lucy` and then `1995`:

<!-- check: stdin "Lucy\n1995" -->
```python
name = input("Name: ")
birth_year = int(input("Year of birth: "))
age = 2026 - birth_year
print()
print(f"{name}, in 2026 you turn {age}")
```

Output:

```text
Name: Year of birth:
Lucy, in 2026 you turn 31
```

In that output the two messages are stuck together because what you type, including Enter, is displayed by the terminal and not by the program. On your screen you will see each answer next to its question.

If the person types something that is not a number, `int` fails with `ValueError`. In the lesson **Exceptions and files** you will see how to handle it.

## Common mistakes

- **Forgetting to convert what `input` returns:** `"2" + "3"` is `"23"`, not `5`.
- **Confusing `=` with `==`:** the first assigns, the second compares.
- **Using `^` for powers:** in Python it is `**`; `^` is a different operation.
- **Writing `age >= 18 and <= 65`:** each comparison needs both sides.
- **Comparing `float` values with `==`** without rounding.

## Summary

- The arithmetic operators include `/`, `//`, `%` and `**`.
- Parentheses control precedence and `+=` updates a variable.
- Comparisons return `True` or `False` and combine with `and`, `or`, `not`.
- `+`, `*` and `in` also work on text.
- `input` returns text: convert it with `int` or `float`.

In the next lesson, **Conditionals**, the program will make decisions with those comparisons.

## Practice exercises

### Exercise 1: minutes to hours

Ask for a number of minutes and show it as hours and minutes. Try `135`.

<details><summary>Show solution</summary>

<!-- check: stdin "135" -->
```python
minutes = int(input("Minutes: "))
print()
print(f"{minutes // 60} h {minutes % 60} min")
```

Output:

```text
Minutes:
2 h 15 min
```

</details>

### Exercise 2: price with tax

Ask for a price and calculate the total with a 21 % tax. Try `1500`.

<details><summary>Show solution</summary>

<!-- check: stdin "1500" -->
```python
price = float(input("Price: "))
total = price * 1.21
print()
print(f"Total: ${total:.2f}")
```

Output:

```text
Price:
Total: $1815.00
```

</details>

### Exercise 3: is it even

Ask for a whole number and show `True` if it is even and `False` if not. Try `42`.

<details><summary>Show solution</summary>

<!-- check: stdin "42" -->
```python
number = int(input("Number: "))
print()
print(number % 2 == 0)
```

Output:

```text
Number:
True
```

A number is even when the remainder of dividing it by 2 is zero.

</details>

### Exercise 4: entry allowed

With `age = 16` and `accompanied = True`, work out whether the person may enter: they need to be 18 or older, or at least 13 and accompanied.

<details><summary>Show solution</summary>

```python
age = 16
accompanied = True

can_enter = age >= 18 or (age >= 13 and accompanied)
print(can_enter)
```

Output:

```text
True
```

The parentheses are not required here, because `and` is evaluated before `or`, but they remove any doubt.

</details>
