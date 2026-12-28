---
title: 'Methods'
course: 'csharp'
slug: 'metodos'
description: 'Split a program into methods with parameters and return values, use optional and named parameters, out, ref, scope and recursion.'
order: 6
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/bucles) you repeated statements. But when the same logic shows up in several places, copying and pasting it multiplies mistakes. A **method** gives a name to a block of code so you can use it as many times as you like.

## Objectives

- Declare and call methods with parameters.
- Return results with `return`.
- Use optional parameters, named arguments, `out` and `ref`.
- Understand variable scope.
- Write a simple recursive method.

## Declaring and calling

In a file with top-level statements, methods are written as **local functions**: in the same file, before or after using them.

```csharp
Greet("Anna");
Greet("Luke");

void Greet(string name)
{
    Console.WriteLine($"Hello, {name}.");
}
```

Output:

```text
Hello, Anna.
Hello, Luke.
```

`void` means it returns nothing. `name` is a **parameter**; `"Anna"` is the **argument**. By convention methods are named in `PascalCase` and with a verb.

## Returning a value

The return type goes before the name and `return` hands over the result, ending the method as well:

```csharp
int Add(int a, int b)
{
    return a + b;
}

bool IsEven(int n) => n % 2 == 0;

int result = Add(4, 9);
Console.WriteLine(result);
Console.WriteLine(IsEven(result));
```

Output:

```text
13
False
```

When the body is a single expression you can use `=>`. Computing and printing are different responsibilities: a method that returns a value is more reusable than one that only prints it.

## Passing by value, `ref` and `out`

By default, a method receives a **copy** of the value for types such as `int`. Changing the parameter does not affect the original variable. With `ref` you work on the original variable; with `out` the method fills it in, as `TryParse` does:

```csharp
void Double(int value) => value *= 2;
void DoubleOriginal(ref int value) => value *= 2;

void Divide(int a, int b, out int quotient, out int remainder)
{
    quotient = a / b;
    remainder = a % b;
}

int n = 5;
Double(n);
Console.WriteLine(n);
DoubleOriginal(ref n);
Console.WriteLine(n);

Divide(17, 5, out int q, out int r);
Console.WriteLine($"{q} remainder {r}");
```

Output:

```text
5
10
3 remainder 2
```

A method must assign all its `out` parameters before ending. Use `ref` and `out` only when needed.

## Optional parameters and named arguments

A parameter with a default value can be omitted, and named arguments make clear what each one means:

```csharp
decimal Total(decimal price, int units = 1, decimal discount = 0m) =>
    price * units * (1m - discount);

Console.WriteLine($"{Total(20m):F2}");
Console.WriteLine($"{Total(20m, 3):F2}");
Console.WriteLine($"{Total(20m, discount: 0.25m):F2}");
```

Output:

```text
20.00
60.00
15.00
```

Optional parameters go last.

## Scope

Each method has its own variables. A local function can read top-level variables, which creates hidden dependencies. If you mark it `static`, the compiler prevents that and everything must come in through parameters:

```csharp
decimal taxRate = 0.21m;

static decimal WithTax(decimal amount, decimal rate) => amount * (1m + rate);

Console.WriteLine($"{WithTax(100m, taxRate):F2}");
```

Output:

```text
121.00
```

## Overloading

Several methods with the same name and different parameters form an **overload**; `Console.WriteLine` is an example, since it accepts text, numbers and more. Local functions **cannot** be overloaded: each one needs a different name. You will declare your own overloads inside classes, in the lesson "Classes and objects".

## Recursion

A method can call itself. It needs a **base case** that stops the calls:

```csharp
int Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);

Console.WriteLine(Factorial(5));
```

Output:

```text
120
```

Without a base case, calls pile up until the stack is exhausted and the program ends.

## Composing methods

A program reads better when each method does a single thing and higher-level ones combine the others:

```csharp
static double Average(int a, int b, int c) => (a + b + c) / 3.0;

static string Grade(double average) => average >= 6 ? "passed" : "failed";

static void Report(string student, int a, int b, int c)
{
    double average = Average(a, b, c);
    Console.WriteLine($"{student}: {average:F1} ({Grade(average)})");
}

Report("Anna", 8, 7, 9);
Report("Bob", 4, 6, 5);
```

Output:

```text
Anna: 8.0 (passed)
Bob: 5.0 (failed)
```

`Report` does not know how the average is computed or what the passing grade is. If the rule changes, you edit a single method. A good hint to extract one is needing a comment to explain what a group of lines does: that comment is usually its name. On the other hand, if a method needs too many parameters, it is probably doing more than one task.

## Common mistakes

- **Forgetting `return`** on some path of a method that is not `void`.
- **Expecting the original variable to change** when passing it by value.
- **Ignoring the returned value:** `Add(1, 2);` computes and throws it away.
- **Declaring two local functions with the same name:** it does not compile.
- **Recursion without a base case.**

## Summary

- A method has a name, parameters and a return type.
- `return` hands back the result; `=>` shortens single-expression bodies.
- Integers are passed by copy; `ref` and `out` share the variable.
- Optional parameters and argument names make calls clearer.
- `static` functions avoid hidden dependencies.

## Practice exercises

### Exercise 1: largest of three

Write a method that returns the largest of three integers.

<details><summary>Show solution</summary>

```csharp
int Largest(int a, int b, int c)
{
    int largest = a;
    if (b > largest)
    {
        largest = b;
    }
    if (c > largest)
    {
        largest = c;
    }
    return largest;
}

Console.WriteLine(Largest(8, 21, 13));
```

Output:

```text
21
```

</details>

### Exercise 2: validate a number

Create a `TryRead` method that returns `true` and hands back a positive integer through `out`.

<details><summary>Show solution</summary>

<!-- check: stdin "12\n" -->

```csharp
bool TryRead(out int number) =>
    int.TryParse(Console.ReadLine(), out number) && number > 0;

if (TryRead(out int value))
{
    Console.WriteLine($"Accepted: {value}");
}
else
{
    Console.WriteLine("Invalid");
}
```

Output:

```text
Accepted: 12
```

</details>

### Exercise 3: recursive sum

Use recursion to compute the sum of the numbers from 1 to `n`.

<details><summary>Show solution</summary>

```csharp
int SumUpTo(int n) => n <= 0 ? 0 : n + SumUpTo(n - 1);

Console.WriteLine(SumUpTo(100));
```

Output:

```text
5050
```

</details>
