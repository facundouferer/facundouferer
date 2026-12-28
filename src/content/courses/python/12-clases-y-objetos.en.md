---
title: 'Classes and objects'
course: 'python'
slug: 'clases-y-objetos'
description: 'Model entities with classes, attributes and methods, customize their representation and protect their data with properties.'
order: 12
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/modulos-y-entornos-virtuales) you spread functions across modules. But when data travels loose in dictionaries and the rules live in separate functions, it is easy to break it. A **class** joins data and behavior into a new type.

## Objectives

- Define classes with `__init__`, attributes and methods.
- Create objects and understand `self`.
- Tell instance attributes from class attributes.
- Implement `__str__`, `__repr__` and `__eq__`.
- Validate data with properties.

## Class, object and self

A **class** is a mold and an **object** (or instance) is something created from that mold.

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("the amount must be positive")
        self.balance += amount

anna = Account("Anna", 100)
luke = Account("Luke")

anna.deposit(50)
print(anna.owner, anna.balance)
print(luke.owner, luke.balance)
```

Output:

```text
Anna 150
Luke 0
```

`__init__` runs when the object is created and sets up its **attributes**. `self` is the object being worked on: in `anna.deposit(50)`, Python passes `anna` as `self`. Each instance has its own values. By convention, class names use `PascalCase`.

## Class and instance attributes

An attribute defined in the class body is **shared** by all instances.

```python
class User:
    total = 0

    def __init__(self, name):
        self.name = name
        self.roles = []
        User.total += 1

a = User("a")
b = User("b")
a.roles.append("admin")

print(User.total)
print(a.roles, b.roles)
```

Output:

```text
2
['admin'] []
```

If `roles = []` were in the class body, every user would share the same list. Data that belongs to each object is created in `__init__`.

## Representing and comparing

Methods with double underscores (*dunder*) integrate your objects with Python.

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __repr__(self):
        return f"Point(x={self.x}, y={self.y})"

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

p = Point(1, 2)
print(p)
print(repr(p))
print([p])
print(p == Point(1, 2), p is Point(1, 2))
```

Output:

```text
(1, 2)
Point(x=1, y=2)
[Point(x=1, y=2)]
True False
```

`__str__` is the text for people and `__repr__` for programmers (lists use it). Without `__eq__`, `==` is only true for the very same object. `isinstance` checks the type, and `NotImplemented` tells Python this comparison does not apply. When you define `__eq__` without `__hash__`, instances can no longer be dictionary keys or set elements.

## Properties and encapsulation

Python has no truly private attributes. A leading underscore (`_balance`) means "internal use". `@property` lets you read as an attribute something that goes through a method, and validate assignments.

```python
class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("negative price")
        self._price = value

    @property
    def price_with_tax(self):
        return round(self._price * 1.21, 2)

book = Product("Book", 100)
book.price = 200
print(book.price, book.price_with_tax)

try:
    book.price = -1
except ValueError as error:
    print(error)
```

Output:

```text
200 242.0
negative price
```

The line `self.price = price` in `__init__` also goes through validation. The `@name` syntax is a **decorator**: it wraps the function that follows. `price_with_tax` has no *setter*, so it is read only.

Do not write getters and setters out of habit: start with plain attributes and move to properties when you need rules.

## When a class pays off

A class is worth it when several pieces of data always travel together and there are rules they must obey, or when you are going to create many objects with the same shape and behavior. If you only need to transform a value, a function is simpler. If you only need to group values with no rules, a dictionary or a tuple may be enough. Before writing a class, ask yourself what responsibility each object will have and which operations it must offer: those will be its methods, and the data they need will be its attributes.

## Common mistakes

- **Forgetting `self`** in the parameters of a method or when accessing an attribute.
- **Using a list as a class attribute** expecting it to be individual.
- **Calling `self.price` inside its own getter:** infinite recursion.
- **Writing `_init_`** with a single underscore on each side.
- **Creating a class for everything:** sometimes a function or a dictionary is enough.

## Summary

- A class defines a type; each object has its attributes.
- `__init__` initializes and `self` is the current instance.
- Class attributes are shared.
- `__str__`, `__repr__` and `__eq__` integrate objects.
- `@property` validates without changing how you use it.

In the next lesson, **Inheritance and dataclasses**, you will reuse classes and write less repeated code.

## Practice exercises

### Exercise 1: rectangle

Create `Rectangle` with width and height and an `area` method.

<details><summary>Show solution</summary>

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

print(Rectangle(3, 4).area())
```

Output:

```text
12
```

</details>

### Exercise 2: counter

Create `Counter` with an `add` method and a `__str__`.

<details><summary>Show solution</summary>

```python
class Counter:
    def __init__(self):
        self.value = 0

    def add(self):
        self.value += 1

    def __str__(self):
        return f"Counter: {self.value}"

c = Counter()
c.add()
c.add()
print(c)
```

Output:

```text
Counter: 2
```

</details>

### Exercise 3: temperature

Create a class with `celsius` and a read only `fahrenheit` property.

<details><summary>Show solution</summary>

```python
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

print(Temperature(100).fahrenheit)
```

Output:

```text
212.0
```

</details>

### Exercise 4: library

Create `Shelf` that stores books and shows how many it has with `len`.

<details><summary>Show solution</summary>

```python
class Shelf:
    def __init__(self):
        self.books = []

    def add(self, title):
        self.books.append(title)

    def __len__(self):
        return len(self.books)

shelf = Shelf()
shelf.add("Fictions")
print(len(shelf))
```

Output:

```text
1
```

`__len__` makes `len` work with your class.

</details>
