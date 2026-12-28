---
title: 'Variables and types'
course: 'csharp'
slug: 'variables-y-tipos'
description: 'Declare variables, choose among integers, decimals, booleans, characters and strings, use var and const, interpolate text and convert types.'
order: 2
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/introduccion-a-csharp-y-dotnet) you printed fixed texts. A useful program needs to **store data**, change it and combine it. That is what variables are for, and in C# each one has a type that the compiler checks before the program runs.

## Objectives

- Declare, assign and reassign variables.
- Choose among `int`, `long`, `double`, `decimal`, `bool`, `char` and `string`.
- Use `var` and `const` sensibly.
- Build text with interpolation and formatting.
- Convert values from one numeric type to another.

## Declaring and assigning

A **variable** is a name bound to a value. You declare it with the type, the name and usually an initial value:

```csharp
int age = 21;
Console.WriteLine(age);

age = 22;
Console.WriteLine(age);
```

Output:

```text
21
22
```

The `=` sign is an **assignment**: it stores the value on the right into the variable on the left. The type never changes: after `int age`, you cannot store text in `age`. This is **static typing**, and many mistakes show up at compile time instead of while the program is already in use.

By convention, local variables use `camelCase`: `totalPrice`, `studentCount`.

## The basic types

| Type | Holds | Example |
| --- | --- | --- |
| `int` | 32-bit integers (about ±2100 million) | `42` |
| `long` | 64-bit integers | `8000000000L` |
| `double` | numbers with decimals, approximate | `3.14` |
| `decimal` | exact base-10 decimal numbers | `19.99m` |
| `bool` | true or false | `true` |
| `char` | a single character | `'A'` |
| `string` | text | `"Hello"` |

Suffixes state the type of a literal: `L` for `long`, `f` for `float` (less precise than `double`) and `m` for `decimal`. You can separate digits with `_` to read them more easily.

```csharp
long population = 8_100_000_000L;
double temperature = 36.6;
bool active = true;
char initial = 'M';
string city = "Lima";

Console.WriteLine(population);
Console.WriteLine(temperature);
Console.WriteLine(active);
Console.WriteLine(initial);
Console.WriteLine(city);
```

Output:

```text
8100000000
36.6
True
M
Lima
```

## `decimal` for money

`double` uses base 2 and cannot represent fractions such as 0.1 exactly. `decimal` works in base 10:

```csharp
double a = 0.1;
double b = 0.2;
Console.WriteLine(a + b);

decimal price = 0.1m;
decimal surcharge = 0.2m;
Console.WriteLine(price + surcharge);
```

Output:

```text
0.30000000000000004
0.3
```

For money amounts always use `decimal`. Use `double` for measurements and scientific calculations, where an approximation is acceptable and speed matters.

The decimal separator shown depends on the system **culture**: on a computer set to Spanish (Argentina or Spain) you will see `0,3`. In code, however, you always write a dot. The outputs in this course use a dot.

## `var` and `const`

With `var`, the compiler infers the type from the initial value. The variable still has a fixed type:

```csharp
var quantity = 3;          // int
var name = "Keyboard";     // string
const decimal TaxRate = 0.21m;

Console.WriteLine(name);
Console.WriteLine(quantity);
Console.WriteLine(TaxRate);
```

Output:

```text
Keyboard
3
0.21
```

Use `var` when the type is obvious to the reader. `const` declares a value known at compile time that cannot change; by convention it is written in `PascalCase`.

## String interpolation

Putting `$` before a string lets you insert values between braces. A format goes after `:`:

```csharp
var product = "Monitor";
int units = 4;
decimal price = 149.5m;

Console.WriteLine($"Product: {product}");
Console.WriteLine($"Units: {units}");
Console.WriteLine($"Price: {price:F2}");
Console.WriteLine($"Code: {units:D3}");
```

Output:

```text
Product: Monitor
Units: 4
Price: 149.50
Code: 004
```

`F2` shows two decimals and `D3` pads an integer up to three digits.

## Conversions

Moving to a wider type is automatic, because no information is lost. Moving to a narrower or different one requires an explicit conversion, with the type in parentheses:

```csharp
int whole = 7;
double widened = whole;
double measure = 9.8;
int truncated = (int)measure;
decimal amount = 12.5m;
double approximate = (double)amount;

Console.WriteLine(widened);
Console.WriteLine(truncated);
Console.WriteLine(approximate);
```

Output:

```text
7
9
12.5
```

`(int)` **truncates**: it drops the decimals, it does not round. Between `decimal` and `double` the conversion must also be explicit. Turning text into a number is a different operation, which you will see in the next lesson.

## Common mistakes

- **Forgetting the `m` suffix.** `decimal total = 19.99;` does not compile, because `19.99` is a `double`.
- **Using a variable before assigning it.** The compiler rejects it.
- **Mixing up `'a'` and `"a"`.** The first is a `char`; the second is a `string`.
- **Forgetting the `$`.** Without it, `"{price}"` is printed as is, braces included.
- **Believing `var` allows changing types.** The type is fixed at the declaration.

## Summary

- Every variable has a type that does not change.
- `int` for whole numbers, `double` for measurements and `decimal` for money.
- `var` infers the type; `const` prevents changing the value.
- `$"{value:F2}"` inserts and formats; the decimal separator depends on the culture.
- Conversions that may lose data are written explicitly.

## Practice exercises

### Exercise 1: a book card

Declare the title, page count, price and availability of a book with suitable types and print one line per item. The price must show two decimals.

<details><summary>Show solution</summary>

```csharp
string title = "Learning C#";
int pages = 320;
decimal price = 25m;
bool available = true;

Console.WriteLine($"Title: {title}");
Console.WriteLine($"Pages: {pages}");
Console.WriteLine($"Price: {price:F2}");
Console.WriteLine($"Available: {available}");
```

Output:

```text
Title: Learning C#
Pages: 320
Price: 25.00
Available: True
```

</details>

### Exercise 2: truncate and keep

Store `23.9` in a `double`, convert it to `int` and print both values.

<details><summary>Show solution</summary>

```csharp
double original = 23.9;
int wholePart = (int)original;

Console.WriteLine($"Original: {original}");
Console.WriteLine($"Whole: {wholePart}");
```

Output:

```text
Original: 23.9
Whole: 23
```

The original variable does not change: the conversion produces a new value.

</details>

### Exercise 3: swap values

Swap the contents of two integer variables, `left` and `right`, using a third one.

<details><summary>Show solution</summary>

```csharp
int left = 10;
int right = 20;

int temporary = left;
left = right;
right = temporary;

Console.WriteLine($"{left} and {right}");
```

Output:

```text
20 and 10
```

</details>
