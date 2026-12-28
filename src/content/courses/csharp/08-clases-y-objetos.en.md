---
title: 'Classes and objects'
course: 'csharp'
slug: 'clases-y-objetos'
description: 'Model data and behavior with classes: fields, properties, constructors, encapsulation, overloading and static members.'
order: 8
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/arreglos-y-cadenas) you grouped many values of the same type. But the data of a bank account differ from one another (owner, balance) and also have rules. **Classes** gather in a single type the data and the operations that protect it.

## Objectives

- Define classes and create objects.
- Declare properties and constructors.
- Encapsulate state and validate changes.
- Write methods and overloads.
- Use static members.

## Class and object

A **class** is the mould; an **object** (or instance) is each thing created from it with `new`. In a file with top-level statements, type declarations go **after** them:

```csharp
var book = new Book("Hopscotch", 600);
book.Read(150);
book.Read(50);
Console.WriteLine(book.Describe());

class Book
{
    public string Title { get; }
    public int Pages { get; }
    public int PagesRead { get; private set; }

    public Book(string title, int pages)
    {
        Title = title;
        Pages = pages;
    }

    public void Read(int amount)
    {
        PagesRead += amount;
    }

    public string Describe() => $"{Title}: {PagesRead}/{Pages} pages";
}
```

Output:

```text
Hopscotch: 200/600 pages
```

The **constructor** has the name of the class, declares no return type and leaves the object in a valid state.

## Properties and encapsulation

A **property** is used like data, but it controls how that data is read and written:

- `{ get; set; }` allows reading and changing.
- `{ get; }` can only be assigned in the constructor.
- `{ get; private set; }` can be read from outside, but only the class changes it.
- `{ get; init; }` is assigned when the object is created and stays fixed afterwards.

**Encapsulating** means hiding the state and offering operations that respect the rules. Here nobody can set a negative balance:

```csharp
var account = new Account("Lucy") { Nickname = "savings" };
account.Deposit(100m);

Console.WriteLine(account.Withdraw(500m));
Console.WriteLine(account.Withdraw(30m));
Console.WriteLine($"{account.Owner} ({account.Nickname}): {account.Balance:F2}");

class Account
{
    private decimal balance;

    public Account(string owner) => Owner = owner;

    public string Owner { get; }
    public string Nickname { get; init; } = "no nickname";
    public decimal Balance => balance;

    public void Deposit(decimal amount)
    {
        if (amount > 0m)
        {
            balance += amount;
        }
    }

    public bool Withdraw(decimal amount)
    {
        if (amount <= 0m || amount > balance)
        {
            return false;
        }
        balance -= amount;
        return true;
    }
}
```

Output:

```text
False
True
Lucy (savings): 70.00
```

`balance` is a private **field**: a variable that belongs to each object. `Balance` is a computed read-only property. The braces after `new Account(...)` are an **object initializer**.

## Overloading and `this`

A class can have several constructors or methods with the same name if their parameters differ. `this` refers to the current object, and `: this(...)` makes one constructor call another:

```csharp
var a = new Rectangle(3, 4);
var b = new Rectangle(5);

Console.WriteLine(a.Area());
Console.WriteLine(b.Area());
Console.WriteLine(a.Area(2));

class Rectangle
{
    private readonly int width;
    private readonly int height;

    public Rectangle(int width, int height)
    {
        this.width = width;
        this.height = height;
    }

    public Rectangle(int side) : this(side, side)
    {
    }

    public int Area() => width * height;
    public int Area(int copies) => Area() * copies;
}
```

Output:

```text
12
25
24
```

`readonly` prevents reassigning a field after the constructor.

## References and static members

Like arrays, objects are handled by **reference**: assigning them does not copy them. A `static` member belongs to the class, not to each object:

```csharp
var one = new Counter();
var two = one;
two.Increment();
var three = new Counter();

Console.WriteLine(one.Value);
Console.WriteLine(three.Value);
Console.WriteLine(Counter.Created);

class Counter
{
    public static int Created { get; private set; }
    public int Value { get; private set; }

    public Counter() => Created++;

    public void Increment() => Value++;
}
```

Output:

```text
1
0
2
```

Two objects were created, not three: `one` and `two` point to the same one.

## Common mistakes

- **Forgetting `new`** when creating an object.
- **Making fields public** and losing control over changes.
- **Not initializing a `string` property** in the constructor: the compiler warns.
- **Believing `b = a` creates a copy.**
- **Writing classes before the top-level statements:** it does not compile.

## Summary

- A class defines data and behavior; `new` creates objects.
- Properties control access and the constructor guarantees a valid initial state.
- `private` protects the state.
- Overloading allows several signatures with the same name.
- `static` belongs to the class.

## Practice exercises

### Exercise 1: circle

Create a `Circle` class with a read-only radius and a method that returns the area.

<details><summary>Show solution</summary>

```csharp
var circle = new Circle(2);
Console.WriteLine($"{circle.Area():F2}");

class Circle
{
    public Circle(double radius) => Radius = radius;

    public double Radius { get; }

    public double Area() => Math.PI * Radius * Radius;
}
```

Output:

```text
12.57
```

</details>

### Exercise 2: traffic light

Create a class with a color and an `Advance` method that goes from red to green, to yellow and back to red.

<details><summary>Show solution</summary>

```csharp
var light = new TrafficLight();

for (int i = 0; i < 4; i++)
{
    Console.Write($"{light.Color} ");
    light.Advance();
}
Console.WriteLine();

class TrafficLight
{
    public string Color { get; private set; } = "red";

    public void Advance()
    {
        Color = Color switch
        {
            "red" => "green",
            "green" => "yellow",
            _ => "red"
        };
    }
}
```

Output:

```text
red green yellow red 
```

</details>

### Exercise 3: inventory

Define `Product` with a name and a stock that only the class can write, with a `Sell` method that rejects amounts larger than the stock.

<details><summary>Show solution</summary>

```csharp
var mouse = new Product("Mouse", 3);

Console.WriteLine(mouse.Sell(5));
Console.WriteLine(mouse.Sell(2));
Console.WriteLine(mouse.Stock);

class Product
{
    public Product(string name, int stock)
    {
        Name = name;
        Stock = stock;
    }

    public string Name { get; }
    public int Stock { get; private set; }

    public bool Sell(int amount)
    {
        if (amount <= 0 || amount > Stock)
        {
            return false;
        }
        Stock -= amount;
        return true;
    }
}
```

Output:

```text
False
True
1
```

</details>
