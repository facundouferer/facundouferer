---
title: 'Inheritance and dataclasses'
course: 'python'
slug: 'herencia-y-dataclasses'
description: 'Reuse code with inheritance and super, choose composition when it fits and define data classes with dataclass.'
order: 13
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/clases-y-objetos) you wrote independent classes, and many repeated attributes, `__init__`, `__repr__` and `__eq__`. **Inheritance** and **composition** let you reuse behavior, and **dataclasses** remove the mechanical code.

## Objectives

- Create subclasses and override methods.
- Call the base class with `super()`.
- Take advantage of polymorphism.
- Decide between inheritance and composition.
- Define data classes with `@dataclass`.

## Inheritance

A **subclass** receives the attributes and methods of its **base class** and can add to them or override them.

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def monthly_pay(self):
        return self.salary

    def describe(self):
        return f"{self.name}: ${self.monthly_pay()}"

class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def monthly_pay(self):
        return super().monthly_pay() + self.bonus

team = [Employee("Anna", 1000), Manager("Luke", 1500, 300)]

for person in team:
    print(person.describe())

print(isinstance(team[1], Employee))
```

Output:

```text
Anna: $1000
Luke: $1800
True
```

`super()` gives access to the base implementation: use it in `__init__` so you do not forget its attributes. `describe` did not change, but it calls the `monthly_pay` of each object. That is **polymorphism**: the same message produces the behavior of each type.

Python also allows several base classes; use that sparingly, because the lookup order gets complicated.

## Polymorphism without inheritance

In Python it is enough for an object to have the method that is needed (*duck typing*).

```python
class Duck:
    def sound(self):
        return "quack"

class Robot:
    def sound(self):
        return "beep"

for thing in [Duck(), Robot()]:
    print(thing.sound())
```

Output:

```text
quack
beep
```

## Composition

Inheritance expresses "**is a**"; composition expresses "**has a**". If you only want to reuse an ability, keep an object as an attribute and delegate to it.

```python
class Engine:
    def __init__(self, power):
        self.power = power

    def start(self):
        return f"{self.power} hp engine running"

class Car:
    def __init__(self, model, engine):
        self.model = model
        self.engine = engine

    def start(self):
        return f"{self.model}: {self.engine.start()}"

print(Car("Sedan", Engine(110)).start())
```

Output:

```text
Sedan: 110 hp engine running
```

A car *is* not an engine. Composition lets you swap the part without touching the hierarchy and is usually the more flexible option.

## dataclasses

The `@dataclass` decorator generates `__init__`, `__repr__` and `__eq__` from the fields. Each field is declared with an **annotation** (`name: str`), which is required here; Python does not check the type at run time. Annotations are studied in **Type hints and testing**.

```python
from dataclasses import dataclass, field

@dataclass
class Book:
    title: str
    author: str
    pages: int = 0
    tags: list = field(default_factory=list)

    def is_long(self):
        return self.pages > 300

a = Book("Hopscotch", "Cortazar", 600)
b = Book("Hopscotch", "Cortazar", 600)

print(a)
print(a == b, a is b)
print(a.is_long())
```

Output:

```text
Book(title='Hopscotch', author='Cortazar', pages=600, tags=[])
True False
True
```

`field(default_factory=list)` creates a new list per instance: it is the safe version of the mutable default value. Fields without a default go first.

## Useful options

```python
from dataclasses import FrozenInstanceError, asdict, dataclass

@dataclass(frozen=True, order=True)
class Version:
    major: int
    minor: int = 0

versions = [Version(3, 12), Version(3, 9), Version(2, 7)]
print(max(versions))
print(asdict(versions[0]))

try:
    versions[0].minor = 13
except FrozenInstanceError:
    print("It is immutable")
```

Output:

```text
Version(major=3, minor=12)
{'major': 3, 'minor': 12}
It is immutable
```

`frozen=True` forbids reassigning attributes (and lets you use the object as a key if its fields are immutable too), `order=True` adds comparisons following the order of the fields and `asdict` converts to a dictionary. To validate, define `__post_init__`, which runs after `__init__`.

## How to choose

For data that gets created, shown and compared, start with a dataclass. To change a behavior depending on the case, first consider passing in an object or a function (composition), and use inheritance when the subclass can replace the base anywhere without surprises. If a subclass needs to override methods so that they do nothing, or rejects arguments the base accepted, the "is a" relationship is probably false and a redesign is in order.

## Common mistakes

- **Forgetting `super().__init__()`:** base attributes are missing.
- **Inheriting only to reuse** a method: prefer composition.
- **Deep hierarchies** that are hard to follow.
- **Writing `tags: list = []`** in a dataclass: it raises `ValueError`.
- **Believing annotations validate data.**

## Summary

- A subclass inherits and overrides; `super()` reuses the base.
- Polymorphism lets you treat different objects the same way.
- Composition combines objects and is usually more flexible.
- `@dataclass` generates the repetitive code; `frozen` and `order` extend it.

In the next lesson, **Type hints and testing**, you will check that your code does what it promises.

## Practice exercises

### Exercise 1: shapes

Create `Shape` with `area` and two subclasses, `Square` and `Circle`.

<details><summary>Show solution</summary>

```python
import math

class Shape:
    def area(self):
        raise NotImplementedError

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return math.pi * self.radius ** 2

for shape in [Square(2), Circle(1)]:
    print(f"{shape.area():.2f}")
```

Output:

```text
4.00
3.14
```

</details>

### Exercise 2: product

Define a `Product` dataclass with a price and a `total(quantity)` method.

<details><summary>Show solution</summary>

```python
from dataclasses import dataclass

@dataclass
class Product:
    name: str
    price: float

    def total(self, quantity):
        return self.price * quantity

bread = Product("Bread", 900)
print(bread)
print(bread.total(3))
```

Output:

```text
Product(name='Bread', price=900)
2700
```

</details>

### Exercise 3: validation

Forbid creating a negative `Age` with `__post_init__`.

<details><summary>Show solution</summary>

```python
from dataclasses import dataclass

@dataclass
class Age:
    years: int

    def __post_init__(self):
        if self.years < 0:
            raise ValueError("negative age")

try:
    Age(-3)
except ValueError as error:
    print(error)
```

Output:

```text
negative age
```

</details>

### Exercise 4: notifier

Make `Order` receive a notifier with a `send` method (composition).

<details><summary>Show solution</summary>

```python
class Console:
    def send(self, message):
        print(f"Notice: {message}")

class Order:
    def __init__(self, notifier):
        self.notifier = notifier

    def confirm(self):
        self.notifier.send("order confirmed")

Order(Console()).confirm()
```

Output:

```text
Notice: order confirmed
```

You can replace `Console` with another class that has `send` without modifying `Order`.

</details>
