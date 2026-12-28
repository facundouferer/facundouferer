---
title: 'Exceptions and nullability'
course: 'csharp'
slug: 'excepciones-y-nulabilidad'
description: 'Handle errors with try, catch, finally and throw, release resources with using, and avoid null references with C# nullable types.'
order: 10
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/herencia-e-interfaces) you designed hierarchies and contracts. Several lessons mentioned that "the program stops with an error", and you have seen the `?` of `string?`. Now we solve both: **what to do when something fails** and **how to express that a value may be missing**.

## Objectives

- Catch exceptions with `try`, `catch` and `finally`.
- Throw your own and platform exceptions with `throw`.
- Release resources with `using`.
- Use nullable types and the `?.`, `??` and `??=` operators.

## Catching exceptions

An **exception** is an object that describes a failure. If nobody catches it, the program ends. Risky code goes in `try`, the handling in `catch`:

```csharp
string[] inputs = ["12", "twelve", "0"];

foreach (string text in inputs)
{
    try
    {
        int divisor = int.Parse(text);
        Console.WriteLine(120 / divisor);
    }
    catch (FormatException)
    {
        Console.WriteLine($"Not a number: {text}");
    }
    catch (DivideByZeroException)
    {
        Console.WriteLine("Cannot divide by zero");
    }
    finally
    {
        Console.WriteLine("Attempt finished");
    }
}
```

Output:

```text
10
Attempt finished
Not a number: twelve
Attempt finished
Cannot divide by zero
Attempt finished
```

Catch **specific types**, from the most specific to the most general. `finally` runs whether or not there was a failure. For expected errors, such as badly typed text, `TryParse` is still better.

## Throwing exceptions

With `throw` you announce that you cannot do what was asked. The types `ArgumentException`, `ArgumentOutOfRangeException` and `InvalidOperationException` cover the usual cases, and you can create your own by inheriting from `Exception`:

```csharp
var account = new Account(100m);

try
{
    account.Withdraw(250m);
}
catch (InsufficientBalanceException e)
{
    Console.WriteLine(e.Message);
}

try
{
    account.Withdraw(-5m);
}
catch (ArgumentOutOfRangeException e)
{
    Console.WriteLine(e.ParamName);
}

class InsufficientBalanceException : Exception
{
    public InsufficientBalanceException(string message) : base(message)
    {
    }
}

class Account
{
    private decimal balance;

    public Account(decimal initial) => balance = initial;

    public void Withdraw(decimal amount)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(amount);

        if (amount > balance)
        {
            throw new InsufficientBalanceException($"Available balance: {balance}");
        }
        balance -= amount;
    }
}
```

Output:

```text
Available balance: 100
amount
```

`ThrowIfNegativeOrZero` is a helper that validates and throws. To **rethrow** inside a `catch`, write `throw;`, which keeps the original trace; `throw e;` resets it. A filter such as `catch (Exception e) when (e.Message.Contains("x"))` only catches if the condition is true.

## `using` and `IDisposable`

Some objects hold resources that must be released (files, connections). They implement `IDisposable`, and `using` calls `Dispose` when leaving the block, even if an exception happened:

```csharp
using (var session = new Session("report"))
{
    Console.WriteLine("Working");
}
Console.WriteLine("Outside the block");

class Session : IDisposable
{
    private readonly string name;

    public Session(string name)
    {
        this.name = name;
        Console.WriteLine($"Open {name}");
    }

    public void Dispose() => Console.WriteLine($"Close {name}");
}
```

Output:

```text
Open report
Working
Close report
Outside the block
```

There is also the form without braces, `using var session = ...;`, which releases at the end of the current block.

## Nullable reference types

With nullability enabled, `string` means "there is always text" and `string?` means "it may be `null`". The compiler warns if you use a possibly missing value without checking it. These are warnings, not run-time guarantees.

```csharp
string? nickname = null;

Console.WriteLine(nickname?.Length ?? 0);
nickname ??= "No nickname";
Console.WriteLine(nickname);

string? city = Find("Anna");
if (city is not null)
{
    Console.WriteLine(city.ToUpper());
}
Console.WriteLine(Find("Eve") ?? "Unknown");

string? Find(string name) => name == "Anna" ? "Cusco" : null;
```

Output:

```text
0
No nickname
CUSCO
Unknown
```

- `?.` accesses only if the object is not `null`.
- `??` gives an alternative value.
- `??=` assigns only if the variable is `null`.
- `is null` / `is not null` check; after checking, the compiler knows there is a value.

The `!` operator (`nickname!.Length`) tells the compiler "trust me". If you are wrong, you get a `NullReferenceException`; avoid it.

Value types use the same syntax: `int? age = null;`, with `age.HasValue` and `age.Value`.

## Where to catch?

Catch an exception only where you can **do something useful** with it: ask for another value, use a fallback, add context or inform the user. If a method does not know how to recover, it is better to let the exception travel up to its caller.

The caught object offers valuable information: `Message` describes the problem, `GetType().Name` gives its class and `StackTrace` shows the chain of calls. Log those details for debugging, but do not show them raw to users. When you wrap an exception in one of your own, pass the original as the second argument of the base constructor (`innerException`) so the cause is not lost.

Also tell apart the two kinds of failure. **Programming errors**, such as a badly computed index or a null reference, are fixed in the code. **Expected situations of the environment**, such as a missing file, are handled with `catch`.

## Common mistakes

- **Empty `catch`:** it hides failures.
- **Catching `Exception` everywhere:** you lose information about the cause.
- **Using exceptions for the normal flow** of a program.
- **Silencing null warnings with `!`.**
- **Forgetting `using`** on `IDisposable` objects.

## Summary

- `try`/`catch`/`finally` separate the normal path from the error path.
- `throw` rejects invalid requests; keep the trace with `throw;`.
- `using` releases resources.
- `T?` says a value may be missing; `?.`, `??` and `??=` handle it.

## Practice exercises

### Exercise 1: invalid position

Access position 5 of a three-element array and print a message instead of failing.

<details><summary>Show solution</summary>

```csharp
int[] data = [1, 2, 3];
int position = 5;

try
{
    Console.WriteLine(data[position]);
}
catch (IndexOutOfRangeException)
{
    Console.WriteLine("Invalid position");
}
```

Output:

```text
Invalid position
```

In real code, check `position < data.Length`: it is clearer than catching.

</details>

### Exercise 2: validate the name

Create a method that throws `ArgumentException` if the name is empty, and catch it.

<details><summary>Show solution</summary>

```csharp
try
{
    Register("");
}
catch (ArgumentException e)
{
    Console.WriteLine(e.ParamName);
}

void Register(string name)
{
    ArgumentException.ThrowIfNullOrWhiteSpace(name);
    Console.WriteLine($"Registered: {name}");
}
```

Output:

```text
name
```

</details>

### Exercise 3: safe length

Print the length of a `string?` that is `null`, or `-1` if it is missing.

<details><summary>Show solution</summary>

```csharp
string? text = null;
int length = text?.Length ?? -1;
Console.WriteLine(length);
```

Output:

```text
-1
```

</details>
