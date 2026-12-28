---
title: 'Strings and comprehensions'
course: 'python'
slug: 'cadenas-y-comprensiones'
description: 'Clean, split and join text, format with f-strings and build lists, dictionaries, sets and generators with comprehensions.'
order: 9
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/funciones) you organized code into functions. Two tasks show up in almost every program: **cleaning text** that arrives messy and **transforming collections**. The methods of `str` and **comprehensions** solve both with little code.

## Objectives

- Use indexes, slices and the most useful string methods.
- Split and join text with `split` and `join`.
- Format with f-strings.
- Build lists, dictionaries and sets with comprehensions.
- Use generator expressions.

## Strings are immutable

A string can be indexed and sliced like a list, but it **cannot be modified**. Every method returns a new string.

```python
word = "Python"
print(word[0], word[-1], word[1:4])

raw = "  Hello World  "
clean = raw.strip()
print(f"[{clean}]")
print(clean.lower())
print(clean.upper())
print(clean.replace("World", "team"))
print(clean.startswith("Hello"), clean.endswith("!"))
print(clean.find("World"), clean.count("o"))
print(f"[{raw}]")
```

Output:

```text
P n yth
[Hello World]
hello world
HELLO WORLD
Hello team
True False
6 2
[  Hello World  ]
```

`strip` removes the spaces at both ends, `find` returns the position or `-1`, and the original string stays the same. To compare ignoring case, convert both sides with `casefold`.

## split and join

`split` cuts a string and returns a list; `join` does the opposite.

```python
line = "anna;30;Mendoza"
fields = line.split(";")
print(fields)

phrase = "  one   two three "
print(phrase.split())

print(" - ".join(fields))
```

Output:

```text
['anna', '30', 'Mendoza']
['one', 'two', 'three']
anna - 30 - Mendoza
```

With no arguments, `split` separates on any amount of whitespace. `join` is called on the **separator** and only accepts strings.

## Formatting with f-strings

```python
for product, price, progress in [("Cable", 1234.5, 0.4), ("Monitor", 250000, 0.875)]:
    print(f"|{product:<8}|{price:>12,.2f}|{progress:^7.1%}|")

print(f"{7:03}")
```

Output:

```text
|Cable   |    1,234.50| 40.0% |
|Monitor |  250,000.00| 87.5% |
007
```

`<`, `>` and `^` align; `,` separates thousands; `.1%` multiplies by one hundred and adds the sign; `03` pads with zeros.

## List comprehensions

A comprehension builds a list by describing **what** it contains. It is equivalent to a loop with `append`.

```python
numbers = [1, 2, 3, 4, 5, 6]

squares = [n ** 2 for n in numbers]
evens = [n for n in numbers if n % 2 == 0]
labels = ["even" if n % 2 == 0 else "odd" for n in numbers[:3]]

print(squares)
print(evens)
print(labels)
```

Output:

```text
[1, 4, 9, 16, 25, 36]
[2, 4, 6]
['odd', 'even', 'odd']
```

The shape is `[expression for item in iterable if condition]`. The `if` at the end **filters**; the `a if c else b` at the front **chooses** the value.

You can combine them with text methods:

```python
raw_names = [" anna ", "", "LUKE", "  "]
names = [n.strip().title() for n in raw_names if n.strip()]
print(names)

matrix = [[1, 2], [3, 4]]
print([value for row in matrix for value in row])
```

Output:

```text
['Anna', 'Luke']
[1, 2, 3, 4]
```

The `for` clauses are read in the same order as nested loops. If the line becomes hard to read, use a normal loop.

## Dictionary and set comprehensions

```python
words = ["sun", "moon", "sea", "sun"]

lengths = {w: len(w) for w in words}
initials = {w[0] for w in words}

print(lengths)
print(sorted(initials))
```

Output:

```text
{'sun': 3, 'moon': 4, 'sea': 3}
['m', 's']
```

## Generator expressions

With parentheses you get a **generator**: it produces values one at a time, as they are requested, without storing a whole list. It is ideal inside `sum`, `max`, `any` or `all`.

```python
prices = [1200, 300, 4500]

print(sum(p for p in prices if p > 1000))
print(any(p > 4000 for p in prices))
print(all(p > 500 for p in prices))

generator = (p * 2 for p in prices)
print(list(generator))
print(list(generator))
```

Output:

```text
5700
True
False
[2400, 600, 9000]
[]
```

A generator gets **exhausted**: the second conversion is empty.

## Common mistakes

- **Expecting `text.upper()` to change `text`.** Reassign: `text = text.upper()`.
- **Joining numbers with `join`** without converting them with `str`.
- **Believing `strip("ab")` removes the substring `"ab"`:** it removes any of those characters from the ends.
- **Using comprehensions only for side effects**, such as printing; a `for` is the tool for that.
- **Walking a generator twice.**

## Summary

- Strings are immutable; their methods return copies.
- `split` and `join` convert between text and lists.
- f-strings align, round and separate thousands.
- Comprehensions transform and filter collections.
- Generators produce values on demand and get exhausted.

In the next lesson, **Exceptions and files**, you will make the program survive invalid data and save information.

## Practice exercises

### Exercise 1: palindrome

Write a function that says whether a phrase reads the same backwards, ignoring spaces and case.

<details><summary>Show solution</summary>

```python
def is_palindrome(phrase):
    letters = "".join(phrase.lower().split())
    return letters == letters[::-1]

print(is_palindrome("Never odd or even"))
print(is_palindrome("Hello"))
```

Output:

```text
True
False
```

</details>

### Exercise 2: initials

Turn `"maria elena walsh"` into `"M.E.W."`.

<details><summary>Show solution</summary>

```python
name = "maria elena walsh"
initials = "".join(f"{part[0].upper()}." for part in name.split())
print(initials)
```

Output:

```text
M.E.W.
```

</details>

### Exercise 3: who passed

From `{"Anna": 8, "Luke": 4, "Sol": 9}` get a dictionary with only those who have 6 or more.

<details><summary>Show solution</summary>

```python
grades = {"Anna": 8, "Luke": 4, "Sol": 9}
passed = {name: grade for name, grade in grades.items() if grade >= 6}
print(passed)
```

Output:

```text
{'Anna': 8, 'Sol': 9}
```

</details>

### Exercise 4: count words

Count how many times each word appears in `"Sun and sea and sun"`, ignoring case.

<details><summary>Show solution</summary>

```python
text = "Sun and sea and sun"
tally = {}

for word in text.casefold().split():
    tally[word] = tally.get(word, 0) + 1

print(tally)
```

Output:

```text
{'sun': 2, 'and': 2, 'sea': 1}
```

A loop is clearer than a comprehension here, because the dictionary is updated on every round.

</details>
