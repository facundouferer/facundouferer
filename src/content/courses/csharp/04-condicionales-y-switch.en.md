---
title: 'Conditionals and switch'
course: 'csharp'
slug: 'condicionales-y-switch'
description: 'Make your program decide with if, else, the conditional operator, the switch statement and switch expressions.'
order: 4
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/operadores-y-entrada-de-datos) you obtained `bool` values by comparing and by using `TryParse`, but you could only print them. Here we take the next step: **running different code depending on a condition**.

## Objectives

- Write decisions with `if`, `else if` and `else`.
- Understand the scope of variables inside a block.
- Use the conditional operator `?:` in simple cases.
- Choose among several values with the `switch` statement.
- Compute a result with a `switch` expression.

## `if` and `else`

The condition goes in parentheses and must be a `bool`. The block between braces runs only if it is true; `else` covers the opposite case:

```csharp
int age = 16;

if (age >= 18)
{
    Console.WriteLine("Can vote");
}
else
{
    Console.WriteLine("Cannot vote yet");
}
```

Output:

```text
Cannot vote yet
```

Unlike other languages, C# does not accept a number as a condition: `if (1)` does not compile.

## Several alternatives

Chain `else if` when there are more than two paths. They are evaluated from top to bottom and only the first one that holds runs:

```csharp
int grade = 74;

if (grade >= 90)
{
    Console.WriteLine("Outstanding");
}
else if (grade >= 70)
{
    Console.WriteLine("Passed");
}
else
{
    Console.WriteLine("Must retake");
}
```

Output:

```text
Passed
```

Order matters: if `grade >= 70` came first, a 95 would never reach "Outstanding".

## Scope and input validation

A variable declared inside a block `{ }` exists only there. The apparent exception is the `out` variable: when it is declared in the condition of an `if`, it remains available afterwards.

<!-- check: stdin "42\n" -->

```csharp
if (int.TryParse(Console.ReadLine(), out int number))
{
    string parity = number % 2 == 0 ? "even" : "odd";
    Console.WriteLine($"{number} is {parity}");
}
else
{
    Console.WriteLine("That is not an integer");
}
```

Output:

```text
42 is even
```

The line with `?` and `:` uses the **conditional operator**: `condition ? valueIfTrue : valueIfFalse`. It produces a value, so it is useful to choose between two results. If you start nesting it, go back to `if`.

## The `switch` statement

When you compare one value against several constants, `switch` reads better:

```csharp
int option = 2;

switch (option)
{
    case 1:
        Console.WriteLine("Create");
        break;
    case 2:
    case 3:
        Console.WriteLine("Edit");
        break;
    default:
        Console.WriteLine("Unknown option");
        break;
}
```

Output:

```text
Edit
```

Each section ends with `break`; C# does not let you fall from a case with statements into the next one by accident. Consecutive labels, such as `case 2:` and `case 3:`, share the code. `default` catches everything else.

## `switch` expressions

If the goal is to **get a value**, the `switch` expression is more compact. The value goes before the `switch` keyword, each arm uses `=>` and arms are separated by commas:

```csharp
int day = 6;

string kind = day switch
{
    1 or 2 or 3 or 4 or 5 => "weekday",
    6 or 7 => "weekend",
    _ => "invalid number"
};

int score = 83;
char letter = score switch
{
    >= 90 => 'A',
    >= 80 => 'B',
    >= 70 => 'C',
    _ => 'D'
};

Console.WriteLine(kind);
Console.WriteLine(letter);
```

Output:

```text
weekend
B
```

`or` combines alternatives, `>= 90` is a relational pattern and `_` is the default case. Arms are evaluated in order. Always include `_`: if no pattern matches, the program stops with an error. The compiler warns when the expression does not cover every case.

## Which one to use?

- `if` for compound conditions or ranges involving several variables.
- `switch` as a statement when each case **does** several things.
- A `switch` expression when each case **produces** a value.

## Common mistakes

- **Writing `;` after the condition.** `if (x > 0);` leaves the `if` empty and the next block always runs.
- **Using `=` instead of `==`.** With integers it does not compile; with a `bool` it may go unnoticed.
- **Omitting braces.** Without them only the first statement depends on the `if`.
- **Forgetting `break`** in a `switch` section: the compiler reports an error.
- **Ordering ranges badly.** The widest arm first hides the others.

## Summary

- `if`, `else if` and `else` run the first true path.
- Variables of a block do not exist outside it.
- `?:` chooses between two values.
- `switch` organizes comparisons of a single value.
- A `switch` expression returns a result and needs to cover every case.

## Practice exercises

### Exercise 1: the larger of two

Given two integers, print the larger one or say they are equal.

<details><summary>Show solution</summary>

```csharp
int a = 14;
int b = 9;

if (a > b)
{
    Console.WriteLine($"The larger one is {a}");
}
else if (b > a)
{
    Console.WriteLine($"The larger one is {b}");
}
else
{
    Console.WriteLine("They are equal");
}
```

Output:

```text
The larger one is 14
```

</details>

### Exercise 2: ticket price

With a `switch` expression, compute the price by age: under 12 pays 5, from 12 to 64 pays 10 and from 65 on pays 6.

<details><summary>Show solution</summary>

```csharp
int age = 70;

decimal price = age switch
{
    < 12 => 5m,
    < 65 => 10m,
    _ => 6m
};

Console.WriteLine($"Price: {price}");
```

Output:

```text
Price: 6
```

</details>

### Exercise 3: calculator

Read an operator (`+` or `*`) and compute the result with 6 and 7. Warn if the operator is unknown.

<details><summary>Show solution</summary>

<!-- check: stdin "*\n" -->

```csharp
string operation = Console.ReadLine() ?? "";

switch (operation)
{
    case "+":
        Console.WriteLine(6 + 7);
        break;
    case "*":
        Console.WriteLine(6 * 7);
        break;
    default:
        Console.WriteLine("Invalid operator");
        break;
}
```

Output:

```text
42
```

`switch` also works with strings and is case sensitive.

</details>
