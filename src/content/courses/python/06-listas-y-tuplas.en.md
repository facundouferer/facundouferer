---
title: 'Lists and tuples'
course: 'python'
slug: 'listas-y-tuplas'
description: 'Group data in lists and tuples, access it by index and slices, sort, unpack and understand mutability and aliasing.'
order: 6
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/bucles) you repeated instructions, but each piece of data still needed its own variable. With forty grades that is unmanageable. **Lists** and **tuples** keep many values in order under a single name.

## Objectives

- Create lists and access their elements by index and slice.
- Add, remove, search and sort elements.
- Walk through lists, with `enumerate` and `zip` when needed.
- Tell mutable objects from immutable ones and avoid **aliasing** problems.
- Use tuples and unpacking.

## Creating and reading a list

```python
fruits = ["apple", "pear", "grape", "kiwi"]

print(fruits)
print(len(fruits))
print(fruits[0])
print(fruits[-1])
print(fruits[1:3])
print(fruits[:2])
print(fruits[::-1])
```

Output:

```text
['apple', 'pear', 'grape', 'kiwi']
4
apple
kiwi
['pear', 'grape']
['apple', 'pear']
['kiwi', 'grape', 'pear', 'apple']
```

Indexes start at `0` and negative ones count from the end. A **slice** `items[start:stop:step]` creates a new list and does not include `stop`. Asking for an index that does not exist produces `IndexError`.

## Modifying a list

```python
tasks = ["shop", "cook"]

tasks.append("clean")
tasks.insert(0, "wake up")
tasks[1] = "buy bread"
tasks.remove("cook")
last = tasks.pop()

print(tasks)
print(f"Removed: {last}")
print("wake up" in tasks)
print(tasks.index("buy bread"))
```

Output:

```text
['wake up', 'buy bread']
Removed: clean
True
1
```

`append` adds at the end, `insert` at a position, `remove` deletes the first occurrence of a value and `pop` removes and returns an element (the last one if you give no index).

## Sorting and walking

`sort` orders the list itself; `sorted` returns an ordered copy.

```python
grades = [7, 10, 4, 8]

print(sorted(grades))
print(grades)
grades.sort(reverse=True)
print(grades)
print(sum(grades), max(grades), min(grades))

for position, grade in enumerate(grades, start=1):
    print(f"{position}. {grade}")
```

Output:

```text
[4, 7, 8, 10]
[7, 10, 4, 8]
[10, 8, 7, 4]
29 10 4
1. 10
2. 8
3. 7
4. 4
```

`enumerate` hands you position and value. `zip` walks two sequences side by side:

```python
students = ["Anna", "Luke"]
scores = [9, 7]

for student, score in zip(students, scores):
    print(f"{student}: {score}")
```

Output:

```text
Anna: 9
Luke: 7
```

## Mutability and aliasing

Lists are **mutable**: they can be modified without creating another one. Strings and numbers are **immutable**. The important consequence is that assigning a list to another name **does not copy it**:

```python
original = [1, 2, 3]
alias = original
duplicate = original.copy()

alias.append(4)

print(original)
print(duplicate)
print(alias is original, duplicate is original)
```

Output:

```text
[1, 2, 3, 4]
[1, 2, 3]
True False
```

`alias` and `original` are two labels on the **same** list. `copy` (or `original[:]`) creates another one, but the copy is **shallow**: if the list contains lists, the inner ones are still shared.

```python
board = [[0, 0], [0, 0]]
duplicate = board.copy()
duplicate[0][0] = 9
print(board)
```

Output:

```text
[[9, 0], [0, 0]]
```

For the same reason, `[[0] * 2] * 3` repeats the same row three times. Create the rows with a loop:

```python
rows = []
for _ in range(3):
    rows.append([0] * 2)
rows[0][0] = 1
print(rows)
```

Output:

```text
[[1, 0], [0, 0], [0, 0]]
```

The name `_` says you do not care about the value of the round.

## Tuples and unpacking

A **tuple** is an immutable sequence, written with parentheses. It suits data that belongs together and must not change, such as a coordinate.

```python
point = (4, 7)
x, y = point
print(x, y)

x, y = y, x
print(x, y)

first, *rest = [10, 20, 30]
print(first, rest)

single = ("only",)
print(type(single))
```

Output:

```text
4 7
7 4
10 [20, 30]
<class 'tuple'>
```

What makes a tuple is the **comma**, not the parentheses; that is why a one element tuple has a trailing comma. Trying `point[0] = 1` produces `TypeError`.

## Common mistakes

- **Believing `b = a` copies the list.** Both names point to the same object.
- **Writing `items = items.sort()`.** `sort` returns `None` and you lose the list.
- **Deleting elements while walking the same list:** elements get skipped. Build a new list.
- **Using the index `len(items)`:** the last one is `len(items) - 1`.

## Summary

- Lists are mutable sequences; tuples are immutable.
- Indexes start at 0 and slices create copies.
- `append`, `insert`, `remove`, `pop` and `sort` modify the list.
- Assigning does not copy; `copy` makes a shallow copy.
- Unpacking spreads the elements over several names.

In the next lesson, **Dictionaries and sets**, you will look data up by a key instead of a position.

## Practice exercises

### Exercise 1: average

Compute the average of `[8, 6, 9, 5]` and count how many grades are above it.

<details><summary>Show solution</summary>

```python
grades = [8, 6, 9, 5]
average = sum(grades) / len(grades)
above = 0

for grade in grades:
    if grade > average:
        above += 1

print(average, above)
```

Output:

```text
7.0 2
```

</details>

### Exercise 2: no repeats

From `[3, 1, 3, 2, 1]` create a list without duplicates that keeps the order.

<details><summary>Show solution</summary>

```python
numbers = [3, 1, 3, 2, 1]
unique = []

for number in numbers:
    if number not in unique:
        unique.append(number)

print(unique)
```

Output:

```text
[3, 1, 2]
```

</details>

### Exercise 3: protect the original

Sort a copy of `prices = [500, 100, 300]` in ascending order without altering the list.

<details><summary>Show solution</summary>

```python
prices = [500, 100, 300]
ordered = sorted(prices)
print(prices)
print(ordered)
```

Output:

```text
[500, 100, 300]
[100, 300, 500]
```

`sorted` creates a new list; `sort` would have changed `prices`.

</details>

### Exercise 4: the most expensive

Given `[("bread", 900), ("milk", 1200)]`, show the most expensive product.

<details><summary>Show solution</summary>

```python
products = [("bread", 900), ("milk", 1200)]
best_name, best_price = products[0]

for name, price in products:
    if price > best_price:
        best_name, best_price = name, price

print(f"{best_name}: {best_price}")
```

Output:

```text
milk: 1200
```

</details>
