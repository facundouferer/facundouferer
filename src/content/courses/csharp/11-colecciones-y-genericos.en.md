---
title: 'Collections and generics'
course: 'csharp'
slug: 'colecciones-y-genericos'
description: 'Use List, Dictionary, HashSet, Queue and Stack, and write your own generic methods and classes with constraints.'
order: 11
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/excepciones-y-nulabilidad) you protected your program from failures. One problem from the arrays lesson remains: their size is fixed and they cannot look things up by key. **Generic collections** grow on their own, and **generics** let you write code that works with many types without losing safety.

## Objectives

- Manage data with `List<T>`.
- Associate keys and values with `Dictionary<TKey, TValue>`.
- Choose `HashSet<T>`, `Queue<T>` or `Stack<T>` according to the problem.
- Write generic methods and classes with constraints.

## `List<T>`

`T` is the type of the elements: `List<int>`, `List<string>`. The list grows and shrinks:

```csharp
List<string> tasks = ["study", "read"];
tasks.Add("practice");
tasks.Insert(0, "plan");
tasks.Remove("read");

Console.WriteLine(tasks.Count);
Console.WriteLine(tasks.Contains("study"));
Console.WriteLine(string.Join(", ", tasks));

tasks.Sort();
Console.WriteLine(tasks[0]);
```

Output:

```text
3
True
plan, study, practice
plan
```

`Count` is the current number of items; in arrays it is called `Length`. Do not add or remove items inside a `foreach` over the same list: it throws `InvalidOperationException`.

## `Dictionary<TKey, TValue>`

It looks things up by **key** quickly. Keys do not repeat:

```csharp
var stock = new Dictionary<string, int>
{
    ["pencil"] = 10,
    ["notebook"] = 4
};

stock["pencil"] -= 3;
stock["eraser"] = 8;

if (stock.TryGetValue("ruler", out int quantity))
{
    Console.WriteLine(quantity);
}
else
{
    Console.WriteLine("No rulers");
}

foreach (var (product, units) in stock)
{
    Console.WriteLine($"{product}: {units}");
}
```

Output:

```text
No rulers
pencil: 7
notebook: 4
eraser: 8
```

`var (product, units)` splits each pair into key and value. Reading a missing key with `stock["ruler"]` throws `KeyNotFoundException`; use `TryGetValue`. The traversal order is **not guaranteed**: do not depend on it.

## Other collections

```csharp
var tags = new HashSet<string> { "web", "api", "web" };
Console.WriteLine(tags.Count);
Console.WriteLine(tags.Add("api"));

var line = new Queue<string>();
line.Enqueue("Anna");
line.Enqueue("Bob");
Console.WriteLine(line.Dequeue());

var history = new Stack<string>();
history.Push("home");
history.Push("help");
Console.WriteLine(history.Pop());
```

Output:

```text
2
False
Anna
help
```

`HashSet` rejects duplicates (`Add` returns `false`), `Queue` keeps arrival order and `Stack` hands back the last item that went in first.

## Your own generics

A type parameter between `<>` makes a method or class work with any type. The compiler infers it at the call:

```csharp
var numberBox = new Box<int>(5);
var textBox = new Box<string>("hello");
Console.WriteLine($"{numberBox.Content} {textBox.Content}");

Console.WriteLine(Larger(3, 9));
Console.WriteLine(Larger("pear", "apple"));

static T Larger<T>(T a, T b) where T : IComparable<T> =>
    a.CompareTo(b) >= 0 ? a : b;

class Box<T>
{
    public Box(T content) => Content = content;
    public T Content { get; }
}
```

Output:

```text
5 hello
9
pear
```

The **constraint** `where T : IComparable<T>` requires the type to know how to compare itself, which is why we can call `CompareTo`. Without a constraint, you can only use on `T` what every object has. Other constraints: `class`, `struct` or `new()`.

## Lists of objects

Collections accept your own classes. To remove several elements according to a rule, walk by index **from the end**: that way, deleting one does not shift the positions you still have to check.

```csharp
var cart = new List<Item>
{
    new Item("bread", 2m),
    new Item("coffee", 8m),
    new Item("sugar", 1m)
};

for (int i = cart.Count - 1; i >= 0; i--)
{
    if (cart[i].Price < 2m)
    {
        cart.RemoveAt(i);
    }
}

decimal total = 0m;
foreach (Item item in cart)
{
    total += item.Price;
}
Console.WriteLine($"{cart.Count} products, total {total}");

class Item
{
    public Item(string name, decimal price)
    {
        Name = name;
        Price = price;
    }

    public string Name { get; }
    public decimal Price { get; }
}
```

Output:

```text
2 products, total 10
```

## How to choose

| You need | Collection |
| --- | --- |
| Elements ordered by position | `List<T>` |
| To find a value by a key | `Dictionary<TKey, TValue>` |
| To know if something is there, no repeats | `HashSet<T>` |
| To serve in arrival order | `Queue<T>` |
| To undo the latest first | `Stack<T>` |

`Dictionary` and `HashSet` find elements in nearly constant time, while `List.Contains` checks them one by one. With little data you will not notice; with thousands of lookups you will. Before choosing, ask which operation you will perform most often.

When a method only needs to traverse data, it can take `IEnumerable<T>`, the interface shared by arrays and collections. That way it accepts any of them without writing several versions.

## Common mistakes

- **Modifying a collection while traversing it.**
- **Reading a key that does not exist** without `TryGetValue`.
- **Using `Add` with a repeated key:** it throws `ArgumentException`; `dictionary[key] = value` replaces it.
- **Depending on the order** of a `Dictionary` or `HashSet`.
- **Using a list to search by key** when a dictionary is clearer.

## Summary

- `List<T>` is the general-purpose collection.
- `Dictionary` associates unique keys with values.
- `HashSet`, `Queue` and `Stack` solve specific needs.
- Generics reuse code with safe types and constraints.

## Practice exercises

### Exercise 1: count letters

Count how many times each letter of `"banana"` appears.

<details><summary>Show solution</summary>

```csharp
var counts = new Dictionary<char, int>();

foreach (char letter in "banana")
{
    counts.TryGetValue(letter, out int current);
    counts[letter] = current + 1;
}

foreach (var (letter, times) in counts)
{
    Console.WriteLine($"{letter}: {times}");
}
```

Output:

```text
b: 1
a: 3
n: 2
```

When the key is missing, `current` stays at `0`.

</details>

### Exercise 2: no repeats

Remove the duplicates from `[3, 1, 3, 2, 1]` and print the result sorted.

<details><summary>Show solution</summary>

```csharp
var unique = new HashSet<int>([3, 1, 3, 2, 1]);
var list = new List<int>(unique);
list.Sort();
Console.WriteLine(string.Join(" ", list));
```

Output:

```text
1 2 3
```

</details>

### Exercise 3: generic last

Write `Last<T>` that returns the last element of a list and throws `InvalidOperationException` if it is empty.

<details><summary>Show solution</summary>

```csharp
Console.WriteLine(Last<int>([4, 5, 6]));

static T Last<T>(List<T> list)
{
    if (list.Count == 0)
    {
        throw new InvalidOperationException("The list is empty");
    }
    return list[^1];
}
```

Output:

```text
6
```

</details>
