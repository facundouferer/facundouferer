---
title: 'Introduction to Python'
course: 'python'
slug: 'introduccion'
description: 'Learn what Python is, install it, run your first programs and read the errors that show up most often at the start.'
order: 1
lang: 'en'
published: true
---

This is the starting point of the course, so there is no previous lesson. The problem it solves is concrete: how to go from never having written a Python program to having one running on your computer and understanding what happened when you ran it.

## Objectives

- Explain what Python is and what it is used for.
- Install Python 3.12 or newer and check the version.
- Use the interactive interpreter and run a `.py` file.
- Show text on screen with `print`.
- Write comments and read an error message without panic.

## What Python is

Python is a general purpose programming language: it is used to automate tasks, build websites and web services, analyze data, write command line tools and work on artificial intelligence. It stands out for its readable syntax, which looks a lot like instructions written in English.

It is usually called an **interpreted** language: you write a text file and a program called the **interpreter** reads and runs it, with no compilation step for you to do by hand. Internally, the interpreter translates your code into an intermediate format (bytecode) before running it, but that happens automatically.

## Installing Python

This course uses **Python 3.12 or newer**.

- **Windows:** download the installer from [python.org](https://www.python.org/downloads/) and tick the option that adds Python to `PATH`.
- **macOS:** use the python.org installer or, if you have Homebrew, `brew install python`.
- **Linux:** many distributions ship it already; if the version is old, install a newer one with the package manager.

To check it, open a terminal and type:

```bash
python3 --version
```

You should see something like `Python 3.12.4`. On Windows the command is usually `python` or `py`. In the rest of the course we write `python3`; use whichever works on your system.

## The interactive interpreter

If you run `python3` with nothing else, the **REPL** appears (read, evaluate, print, loop). You will see the `>>>` symbol: each line you type runs when you press Enter.

```text
>>> print("Hello")
Hello
>>> 7
7
```

The REPL is ideal for trying a quick idea. To leave, type `exit()`. Nothing you do there is saved, which is why real programs are written in files.

## Your first program

Create a file called `hello.py` with this content:

```python
print("Hello, world")
print("I am learning Python")
```

Output:

```text
Hello, world
I am learning Python
```

Run it from the folder where you saved it:

```bash
python3 hello.py
```

`print` is a **function**: a ready made action that you invoke with parentheses. Whatever you write between the parentheses is what the function receives. Text between quotes is called a **string** and is shown as is, without the quotes. You can use single or double quotes, as long as you open and close with the same one.

Instructions run **in order**, from top to bottom, one per line. You do not need to end lines with a semicolon.

## More than one value in print

`print` accepts several values separated by commas and shows them with a space in between. Two options change that: `sep` sets what goes between values and `end` what is written at the end (a line break by default).

```python
print("Monday", "Tuesday", "Wednesday")
print("2026", "12", "27", sep="-")
print("Loading", end="... ")
print("done")
print()
print("Empty lines separate blocks of output")
```

Output:

```text
Monday Tuesday Wednesday
2026-12-27
Loading... done

Empty lines separate blocks of output
```

A `print()` with nothing inside prints a blank line.

## Comments and indentation

Everything after `#` on a line is a **comment**: Python ignores it. Use it to explain *why* you do something, not to repeat what the code already says.

```python
# Report header
print("Sales of the day")  # title visible to the user
# print("This line is disabled")
print("End")
```

Output:

```text
Sales of the day
End
```

In Python, the spaces at the beginning of a line (**indentation**) have meaning: they delimit blocks of code, as you will see later. For now, all your lines must start in the first column.

## Reading an error

Errors are a normal part of programming. This program is wrong on purpose:

<!-- check: skip -->
```python
print("First line")
print("The quotes are not closed)
```

When you run it, Python shows the file name, the line number and the error type, in this case `SyntaxError`. Since the problem is one of syntax, the interpreter does not even run the first line: before starting, it checks that the whole file is well written.

Other errors appear only **during** execution. If you write `prin("Hello")`, the syntax is valid, but Python reports `NameError` because it knows nothing called `prin`. The practical rule: read the **last line** of the message, which says what happened, then look for the line number.

## Common mistakes

- **Forgetting the parentheses:** `print "Hello"` is Python 2 syntax and fails in Python 3.
- **Mixing quotes:** `"Hello'` does not close the string.
- **Misspelling a name:** `Print` is not the same as `print`; Python is case sensitive.
- **Leaving spaces at the start of a line:** it produces `IndentationError`.
- **Naming your file like a Python module** (for example `random.py`): later it will cause confusing errors.

## Summary

- Python is a general purpose language with readable syntax; this course uses version 3.12 or newer.
- The REPL is for experiments; `.py` files keep programs.
- `print` shows values, with `sep` and `end` to control the format.
- `#` starts a comment and indentation has meaning.
- The error message tells you the line and the kind of problem.

In the next lesson, **Variables and data types**, you will store values to reuse them.

## Practice exercises

### Exercise 1: introduction card

Write a program that shows your name, your city and a hobby, each on its own line, with a line of dashes before and after.

<details><summary>Show solution</summary>

```python
print("--------------------")
print("Name: Lucy")
print("City: Cordoba")
print("Hobby: photography")
print("--------------------")
```

Output:

```text
--------------------
Name: Lucy
City: Cordoba
Hobby: photography
--------------------
```

</details>

### Exercise 2: a date with a separator

Use a single `print` to show `27/12/2026` from three separate strings.

<details><summary>Show solution</summary>

```python
print("27", "12", "2026", sep="/")
```

Output:

```text
27/12/2026
```

</details>

### Exercise 3: everything on one line

With three calls to `print`, show `one, two, three` on a single line.

<details><summary>Show solution</summary>

```python
print("one", end=", ")
print("two", end=", ")
print("three")
```

Output:

```text
one, two, three
```

The first two calls replace the line break with a comma and a space.

</details>

### Exercise 4: find the error

Why does `print("Total", sep=-)` fail?

<details><summary>Show solution</summary>

`sep` needs a value, and a lone dash is not one: the text must be in quotes. Also, with a single value the separator is never visible.

```python
print("Total", "final", sep="-")
```

Output:

```text
Total-final
```

</details>
