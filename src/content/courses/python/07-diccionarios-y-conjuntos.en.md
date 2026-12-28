---
title: 'Dictionaries and sets'
course: 'python'
slug: 'diccionarios-y-conjuntos'
description: 'Map keys to values with dictionaries, count and group data, and use sets to remove duplicates and compare groups.'
order: 7
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/listas-y-tuplas) you accessed data by position. But to find the phone number of a person you do not want to remember that it sits at index 37: you want to ask by **name**. **Dictionaries** solve that, and **sets** take care of elements without repetition.

## Objectives

- Create dictionaries and read, add, change and delete entries.
- Avoid `KeyError` with `in` and `get`.
- Walk through keys, values and pairs.
- Count and group information.
- Use sets and their operations.

## Dictionaries

A dictionary (`dict`) stores **key: value** pairs between braces.

```python
contact = {"name": "Martha", "phone": "351-555", "age": 41}

print(contact["name"])
contact["city"] = "Salta"
contact["age"] = 42
del contact["phone"]
print(contact)
print(len(contact))
```

Output:

```text
Martha
{'name': 'Martha', 'age': 42, 'city': 'Salta'}
3
```

Assigning to a new key adds it; assigning to an existing one replaces it. Keys do not repeat and must be **immutable**: strings, numbers or tuples, but not lists. Dictionaries keep insertion order.

## Keys that do not exist

Reading a missing key with brackets produces `KeyError`. There are two ways to avoid it:

```python
prices = {"bread": 900, "milk": 1200}

if "cheese" in prices:
    print(prices["cheese"])
else:
    print("No cheese")

print(prices.get("cheese"))
print(prices.get("cheese", 0))
print(prices.pop("bread"))
print(prices)
```

Output:

```text
No cheese
None
0
900
{'milk': 1200}
```

`get` returns `None`, or the default you give, without modifying the dictionary. `pop` removes the key and returns its value. `in` searches among the **keys**.

## Walking a dictionary

```python
stock = {"screws": 120, "nails": 0, "nuts": 45}

for product in stock:
    print(product, end=" ")
print()

for product, amount in stock.items():
    status = "ok" if amount > 0 else "restock"
    print(f"{product:<10} {amount:>4} {status}")

print(sum(stock.values()))
```

Output:

```text
screws nails nuts
screws      120 ok
nails         0 restock
nuts         45 ok
165
```

Walking the dictionary hands you keys; `items` hands you pairs and `values` the values. `<10` aligns to the left in ten spaces and `>4` to the right in four. Do not add or delete keys while walking it: Python stops it with `RuntimeError`.

## Counting and grouping

```python
word = "banana"
frequency = {}

for letter in word:
    frequency[letter] = frequency.get(letter, 0) + 1

print(frequency)

people = [("Anna", "Sales"), ("Luke", "Support"), ("Sol", "Sales")]
teams = {}

for name, area in people:
    teams.setdefault(area, []).append(name)

print(teams)
```

Output:

```text
{'b': 1, 'a': 3, 'n': 2}
{'Sales': ['Anna', 'Sol'], 'Support': ['Luke']}
```

`setdefault` returns the value of the key and, if it does not exist, first creates it with the one you pass.

Dictionaries can be nested and combined. `|` merges two of them, and for repeated keys the right one wins:

```python
base = {"theme": "light", "language": "en"}
user = {"theme": "dark"}
settings = base | user
print(settings)

address_book = {"Martha": {"city": "Salta"}}
print(address_book["Martha"]["city"])
```

Output:

```text
{'theme': 'dark', 'language': 'en'}
Salta
```

## Sets

A set is a collection **without duplicates** and without positions. Asking whether it contains an element is very fast.

```python
enrolled = ["anna", "luke", "anna", "sol"]
unique = set(enrolled)

print(len(enrolled), len(unique))
print("sol" in unique)

unique.add("paul")
unique.discard("luke")
print(sorted(unique))
```

Output:

```text
4 3
True
['anna', 'paul', 'sol']
```

Since a set guarantees no order, we use `sorted` to show it predictably. An empty set is created with `set()`, because `{}` is an empty dictionary.

The set theory operations are direct:

```python
frontend = {"anna", "luke", "sol"}
backend = {"luke", "paul"}

print(sorted(frontend | backend))
print(sorted(frontend & backend))
print(sorted(frontend - backend))
print(sorted(frontend ^ backend))
```

Output:

```text
['anna', 'luke', 'paul', 'sol']
['luke']
['anna', 'sol']
['anna', 'paul', 'sol']
```

They are union, intersection, difference and symmetric difference.

## Common mistakes

- **Reading a missing key with brackets:** use `get` or check with `in`.
- **Believing `{}` is a set:** it is a dictionary.
- **Using a list as a key:** it produces `TypeError`; use a tuple.
- **Depending on the order of a set.**
- **Forgetting that `b = a` creates an alias**, as with lists; use `a.copy()`.

## Summary

- A dictionary maps unique keys to values.
- `get`, `in`, `items`, `values`, `pop` and `setdefault` cover daily use.
- Counting and grouping are classic dictionary patterns.
- A set removes duplicates and offers union, intersection and difference.

In the next lesson, **Functions**, you will name blocks of code to reuse them.

## Practice exercises

### Exercise 1: total price

Given the price dictionary `{"bread": 900, "milk": 1200}` and the order `["bread", "bread", "milk"]`, compute the total.

<details><summary>Show solution</summary>

```python
prices = {"bread": 900, "milk": 1200}
order = ["bread", "bread", "milk"]
total = 0

for product in order:
    total += prices[product]

print(total)
```

Output:

```text
3000
```

</details>

### Exercise 2: votes

Count the votes in `["red", "blue", "red"]` and show the result.

<details><summary>Show solution</summary>

```python
votes = ["red", "blue", "red"]
tally = {}

for vote in votes:
    tally[vote] = tally.get(vote, 0) + 1

for color, amount in tally.items():
    print(f"{color}: {amount}")
```

Output:

```text
red: 2
blue: 1
```

</details>

### Exercise 3: absent students

With `roster = {"anna", "luke", "sol"}` and `present = {"sol", "anna"}`, show who was absent.

<details><summary>Show solution</summary>

```python
roster = {"anna", "luke", "sol"}
present = {"sol", "anna"}
print(sorted(roster - present))
```

Output:

```text
['luke']
```

</details>

### Exercise 4: invert a dictionary

Turn `{"ar": "Argentina", "uy": "Uruguay"}` into a dictionary from country to code.

<details><summary>Show solution</summary>

```python
countries = {"ar": "Argentina", "uy": "Uruguay"}
codes = {}

for code, country in countries.items():
    codes[country] = code

print(codes)
```

Output:

```text
{'Argentina': 'ar', 'Uruguay': 'uy'}
```

It only works without loss if the original values do not repeat.

</details>
