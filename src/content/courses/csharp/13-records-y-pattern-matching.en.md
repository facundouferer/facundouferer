---
title: 'Records and pattern matching'
course: 'csharp'
slug: 'records-y-pattern-matching'
description: 'Model immutable data with records, value equality and with, and analyze the shape of data with advanced patterns in switch.'
order: 13
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/delegados-lambdas-y-linq) you wrote a `Product` class with a constructor and properties just to carry data. That is a lot of repetitive code, and two objects with the same data are considered different. **Records** solve both, and **pattern matching** lets you decide according to the shape of that data.

## Objectives

- Declare records and understand their value equality.
- Create variants with `with`.
- Use type, property, tuple and list patterns.
- Combine patterns with `and`, `or`, `not` and `when`.

## Records

A **positional record** is declared in one line. The compiler generates the constructor, init-only properties, `ToString` and equality:

```csharp
var a = new Point(2, 3);
var b = new Point(2, 3);

Console.WriteLine(a);
Console.WriteLine(a == b);
Console.WriteLine(ReferenceEquals(a, b));

var c = a with { Y = 10 };
Console.WriteLine(c);
Console.WriteLine(a);

var (x, y) = c;
Console.WriteLine(x + y);

record Point(int X, int Y);
```

Output:

```text
Point { X = 2, Y = 3 }
True
False
Point { X = 2, Y = 10 }
Point { X = 2, Y = 3 }
12
```

Two records are equal if their values match, even if they are different objects. `with` creates a **modified copy** without touching the original. Deconstruction splits its components.

If a record holds a collection, the reference to the collection is compared, not its elements, and `with` makes a shallow copy. A `record struct` is the value-type version. Use records for data and classes for objects with identity and changing state.

## Type and property patterns

With `is` and `switch` you can check the type and examine properties at the same time:

```csharp
object[] items =
[
    new Circle(2),
    new Rectangle(3, 3),
    new Rectangle(2, 5),
    "words",
    -4
];

foreach (var item in items)
{
    Console.WriteLine(Describe(item));
}

static string Describe(object o) => o switch
{
    Circle { Radius: > 1 } c => $"large circle of radius {c.Radius}",
    Circle => "small circle",
    Rectangle(var width, var height) when width == height => $"square of side {width}",
    Rectangle r => $"rectangle {r.Width} x {r.Height}",
    int and < 0 => "negative number",
    string { Length: > 0 } s => $"text of {s.Length} letters",
    _ => "something else"
};

record Circle(int Radius);
record Rectangle(int Width, int Height);
```

Output:

```text
large circle of radius 2
square of side 3
rectangle 2 x 5
text of 5 letters
negative number
```

- `Circle c` checks the type and declares a variable.
- `{ Radius: > 1 }` is a property pattern.
- `Rectangle(var width, var height)` is a positional pattern.
- `when` adds a condition a pattern cannot express, such as comparing two values with each other.

Order matters: specific arms go before general ones.

## Tuples and lists

A **tuple** groups values without declaring a type and lets you decide on several inputs at once:

```csharp
Console.WriteLine(Winner("rock", "scissors"));
Console.WriteLine(Summarize([]));
Console.WriteLine(Summarize([7]));
Console.WriteLine(Summarize([1, 2, 3, 4]));

static string Winner(string a, string b) => (a, b) switch
{
    _ when a == b => "draw",
    ("rock", "scissors") or ("scissors", "paper") or ("paper", "rock") => "first wins",
    _ => "second wins"
};

static string Summarize(int[] data) => data switch
{
    [] => "empty",
    [var single] => $"only {single}",
    [var first, .., var last] => $"from {first} to {last}"
};
```

Output:

```text
first wins
empty
only 7
from 1 to 4
```

In a **list pattern**, `..` stands for any number of elements.

## Nested patterns

Patterns can reach into properties of other properties with a dot, and combine with `and`, `or` and `not`. This lets you write business rules as a table:

```csharp
var order = new Order(new Customer("Anna", "PE"), 120m);

string shipping = order switch
{
    { Customer.Country: "PE" or "EC", Total: >= 100m } => "free",
    { Total: >= 500m } => "free",
    { Customer.Country: not "PE" } => "international",
    _ => "standard"
};

Console.WriteLine(shipping);
Console.WriteLine(order is { Total: > 0m });

record Customer(string Name, string Country);
record Order(Customer Customer, decimal Total);
```

Output:

```text
free
True
```

Every property pattern also checks that the object is not `null`. If the rules start depending on long calculations, move them into a method and use `when`: a `switch` is useful as long as you can read it at a glance.

## Common mistakes

- **Putting a general arm before** a specific one: the compiler flags the unreachable one.
- **Forgetting the default case.**
- **Expecting `with` to copy inner collections.**
- **Modifying a positional record:** its properties are init-only.
- **Using records for objects with identity**, where two with the same data must remain distinct.

## Summary

- A record offers value equality, `ToString` and `with` with little code.
- Patterns examine type and contents.
- Tuples and lists let you decide on combinations.
- `when` adds extra conditions.

## Practice exercises

### Exercise 1: update without mutating

Create a record `User(string Name, int Points)`, add 10 points with `with` and print both.

<details><summary>Show solution</summary>

```csharp
var before = new User("Anna", 40);
var after = before with { Points = before.Points + 10 };

Console.WriteLine(before);
Console.WriteLine(after);

record User(string Name, int Points);
```

Output:

```text
User { Name = Anna, Points = 40 }
User { Name = Anna, Points = 50 }
```

</details>

### Exercise 2: classify temperature

With relational patterns, classify into cold (below 10), mild (10 to 24) or warm.

<details><summary>Show solution</summary>

```csharp
static string Classify(int degrees) => degrees switch
{
    < 10 => "cold",
    >= 10 and < 25 => "mild",
    _ => "warm"
};

Console.WriteLine(Classify(4));
Console.WriteLine(Classify(18));
Console.WriteLine(Classify(31));
```

Output:

```text
cold
mild
warm
```

</details>

### Exercise 3: commands

Analyze `["add", "4", "5"]` with a list pattern and print the sum.

<details><summary>Show solution</summary>

```csharp
string[] command = ["add", "4", "5"];

string output = command switch
{
    ["add", var a, var b] => $"{int.Parse(a) + int.Parse(b)}",
    ["exit"] => "bye",
    _ => "unknown command"
};

Console.WriteLine(output);
```

Output:

```text
9
```

</details>
