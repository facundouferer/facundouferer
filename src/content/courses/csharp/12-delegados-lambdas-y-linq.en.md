---
title: 'Delegates, lambdas and LINQ'
course: 'csharp'
slug: 'delegados-lambdas-y-linq'
description: 'Pass behavior as data with delegates and lambdas, and query collections with LINQ while understanding deferred execution.'
order: 12
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/colecciones-y-genericos) you stored data in collections. Filtering, sorting and summarizing it with loops repeats the same structure every time and only the **rule** changes. If you could pass the rule as a value, you would write the traversal only once. Delegates, lambdas and **LINQ** make that possible.

## Objectives

- Use delegates and the `Func`, `Action` and `Predicate` types.
- Write lambda expressions and understand captures.
- Filter, transform, sort and group with LINQ.
- Explain deferred execution.

## Delegates and lambdas

A **delegate** is a type that represents methods with a given signature. A **lambda** is a method without a name: parameters, `=>` and body.

```csharp
Operation add = (a, b) => a + b;
Console.WriteLine(Apply(add, 6, 7));
Console.WriteLine(Apply((a, b) => a * b, 6, 7));

static int Apply(Operation op, int a, int b) => op(a, b);

delegate int Operation(int a, int b);
```

Output:

```text
13
42
```

You almost never need to declare your own type, because ready-made generics exist:

- `Func<T, TResult>`: takes values and returns one (the last type is the result).
- `Action<T>`: takes values and returns nothing.
- `Predicate<T>`: takes a value and returns `bool`.

```csharp
Func<int, int> square = x => x * x;
Action<string> notify = text => Console.WriteLine($"Notice: {text}");
Predicate<int> isEven = n => n % 2 == 0;

int minimum = 10;
Func<int, bool> exceeds = x => x > minimum;

Console.WriteLine(square(9));
notify("saved");
Console.WriteLine(isEven(7));
minimum = 3;
Console.WriteLine(exceeds(5));
```

Output:

```text
81
Notice: saved
False
True
```

The lambda `exceeds` **captures** the variable `minimum`, not its value at that moment: that is why it uses `3`.

## LINQ

LINQ adds methods to sequences. Each one takes a lambda, and they chain together:

```csharp
var products = new List<Product>
{
    new("Keyboard", "peripherals", 25m),
    new("Monitor", "screens", 180m),
    new("Mouse", "peripherals", 12m),
    new("Projector", "screens", 320m)
};

var cheap = products
    .Where(p => p.Price < 100m)
    .OrderBy(p => p.Price)
    .Select(p => p.Name);

Console.WriteLine(string.Join(", ", cheap));
Console.WriteLine(products.Sum(p => p.Price));
Console.WriteLine(products.Any(p => p.Price > 300m));
Console.WriteLine(products.All(p => p.Price > 20m));
Console.WriteLine(products.MaxBy(p => p.Price)?.Name);
Console.WriteLine(products.FirstOrDefault(p => p.Name == "Cable")?.Name ?? "none");

foreach (var group in products.GroupBy(p => p.Category))
{
    Console.WriteLine($"{group.Key}: {group.Count()} ({group.Sum(p => p.Price)})");
}

class Product
{
    public Product(string name, string category, decimal price)
    {
        Name = name;
        Category = category;
        Price = price;
    }

    public string Name { get; }
    public string Category { get; }
    public decimal Price { get; }
}
```

Output:

```text
Mouse, Keyboard
537
True
False
Projector
none
peripherals: 2 (37)
screens: 2 (500)
```

`new(...)` leaves out the type because the list already states it. `Where` filters, `Select` transforms, `OrderBy` sorts and `GroupBy` groups. `First` throws an exception if it finds nothing; `FirstOrDefault` returns the default value (here, `null`).

There is also **query syntax**, similar to SQL, which the compiler translates into those methods:

```csharp
int[] numbers = [5, 2, 8, 1];

var evens = from n in numbers
            where n % 2 == 0
            orderby n
            select n * 10;

Console.WriteLine(string.Join(" ", evens));
```

Output:

```text
20 80
```

## Deferred execution

`Where`, `Select` and `OrderBy` **run nothing** when you write them: they describe the query. It runs when you traverse it, and **every time** you traverse it:

```csharp
var numbers = new List<int> { 1, 2, 3 };
var larger = numbers.Where(n => n > 1);
var copy = numbers.Where(n => n > 1).ToList();

numbers.Add(10);

Console.WriteLine(string.Join(" ", larger));
Console.WriteLine(string.Join(" ", copy));
Console.WriteLine(larger.Count());
```

Output:

```text
2 3 10
2 3
3
```

`ToList()` and `ToArray()` run immediately and keep the result. `Count`, `Sum` and `First` also run it. Materialize when you are going to reuse the result or when computing it is expensive.

## More useful operators

`ThenBy` breaks ties of a previous order, `ToDictionary` builds a dictionary from two lambdas, and `Skip` with `Take` let you take a page of results:

```csharp
string[] cities = ["Lima", "Quito", "Cali", "Bogotá"];

var sorted = cities
    .OrderBy(c => c.Length)
    .ThenBy(c => c);
var lengths = cities.ToDictionary(c => c, c => c.Length);

Console.WriteLine(string.Join(", ", sorted));
Console.WriteLine(lengths["Quito"]);
Console.WriteLine(string.Join(", ", cities.Skip(1).Take(2)));
```

Output:

```text
Cali, Lima, Quito, Bogotá
5
Quito, Cali
```

None of these operators modifies the original array: each step produces a new sequence. `ToDictionary` does run immediately and throws an exception if two elements produce the same key.

## Common mistakes

- **Forgetting the query is deferred** and being surprised by changes.
- **Traversing an expensive query many times** without `ToList()`.
- **Using `First` when there may be no result.**
- **Capturing a changing variable** by accident.
- **Chaining so much** that nobody understands the query: split it into named variables.

## Summary

- Delegates let you treat methods as values; `Func` and `Action` cover almost everything.
- Lambdas capture variables.
- LINQ filters, transforms, sorts and groups.
- Most queries are evaluated when traversed.

## Practice exercises

### Exercise 1: long names

Get in uppercase the names with more than three letters, sorted alphabetically.

<details><summary>Show solution</summary>

```csharp
string[] names = ["Ann", "Marcus", "Bert", "Lucy", "Eve"];

var result = names
    .Where(n => n.Length > 3)
    .OrderBy(n => n)
    .Select(n => n.ToUpper());

Console.WriteLine(string.Join(", ", result));
```

Output:

```text
BERT, LUCY, MARCUS
```

</details>

### Exercise 2: statistics

Compute the average, the maximum and how many passed (60 or more) in `[55, 90, 72, 48]`.

<details><summary>Show solution</summary>

```csharp
int[] grades = [55, 90, 72, 48];

Console.WriteLine($"{grades.Average():F2}");
Console.WriteLine(grades.Max());
Console.WriteLine(grades.Count(n => n >= 60));
```

Output:

```text
66.25
90
2
```

</details>

### Exercise 3: group by initial

Group words by their first letter and print how many there are of each.

<details><summary>Show solution</summary>

```csharp
string[] words = ["sun", "map", "sea", "moon", "river"];

foreach (var group in words.GroupBy(w => w[0]).OrderBy(g => g.Key))
{
    Console.WriteLine($"{group.Key}: {group.Count()}");
}
```

Output:

```text
m: 2
r: 1
s: 2
```

</details>
