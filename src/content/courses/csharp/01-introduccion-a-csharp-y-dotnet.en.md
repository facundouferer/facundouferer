---
title: 'Introduction to C# and .NET'
course: 'csharp'
slug: 'introduccion-a-csharp-y-dotnet'
description: 'What C# is, what .NET is, how to install the SDK, and how to write and run your first program with top-level statements.'
order: 1
lang: 'en'
published: true
---

This is the first lesson of the course, so there is no previous one to review. The problem we solve here is the very first one: going from a text file with instructions to a program that the computer runs. For that you need to know what **C#** is, what **.NET** is and which tools are involved.

## Objectives

- Tell the C# language apart from the .NET platform.
- Install the SDK and check that it works.
- Create and run a console project.
- Run a single file with `dotnet run`.
- Understand top-level statements and what `Main` is.

## C# and .NET are not the same thing

**C#** is the language: the words, punctuation and rules you use to write programs. **.NET** is the platform that lets you build and run them. It includes three pieces worth naming:

| Piece | What it does |
| --- | --- |
| SDK | Development tools: the `dotnet` command, the compiler and the templates |
| Runtime | The environment that runs the program and manages memory |
| Libraries | Ready-made code: console, files, collections, dates and much more |

The compiler does not translate your code directly into processor instructions. It first produces an **intermediate language** (IL), and the runtime turns it into machine code while the program runs. That is why the same code works on Windows, macOS and Linux. There is also ahead-of-time compilation (Native AOT), which generates machine code when you publish.

Besides C#, other languages such as F# use the same platform.

## Installing the SDK

This course uses **C# 14** with **.NET 10** or later. Download the SDK from [dotnet.microsoft.com/download](https://dotnet.microsoft.com/download), or use your system package manager:

```bash
# Windows
winget install Microsoft.DotNet.SDK.10

# macOS with Homebrew
brew install --cask dotnet-sdk

# Ubuntu (recent versions)
sudo apt install dotnet-sdk-10.0
```

Open a new terminal and verify the installation:

```bash
dotnet --version
```

You should see a number starting with `10` or a higher one.

## Your first project

A **project** is a folder with the code and the configuration of a program. Create one like this:

```bash
dotnet new console -o Greeting
cd Greeting
dotnet run
```

The first command generates the `Greeting` folder with two important files: `Greeting.csproj`, which describes the project (.NET version and options), and `Program.cs`, which holds the code. `dotnet run` compiles and runs it. The template prints `Hello, World!`.

Replace the contents of `Program.cs` with this:

```csharp
// My first program
Console.WriteLine("Hello, world");
Console.WriteLine("I am learning C#");
```

Output:

```text
Hello, world
I am learning C#
```

- `Console` represents the terminal.
- `WriteLine` writes a text and moves to the next line.
- Text goes between double quotes and is called a **string**.
- Every statement ends with a semicolon.
- Whatever follows `//` is a **comment**: the compiler ignores it. For several lines use `/* ... */`.

C# is case sensitive: `console.writeline` does not compile.

`Console.Write`, without `Line`, does not move to a new line:

```csharp
Console.Write("One, ");
Console.Write("two ");
Console.WriteLine("and three.");
Console.WriteLine("Done.");
```

Output:

```text
One, two and three.
Done.
```

## Running a single file

Since .NET 10 you do not need to create a project to try an idea. Save the code in a file, for example `app.cs`, and run it:

```bash
dotnet run app.cs
```

The SDK builds a temporary project behind the scenes. It is ideal for the examples in this course. When a program grows and has several files, a project is the better choice; you can turn a file into a project with `dotnet project convert app.cs`.

## Top-level statements and `Main`

Every program needs an **entry point**: the place where execution starts. In C# that point is a method called `Main`. It does not appear in the examples above because you used **top-level statements**: you write the statements directly in the file and the compiler generates `Main` for you. Only one file in a project can have them, and they run from top to bottom.

In projects and tutorials you will see the explicit form. You do not need to write it yet; `class` and `static` are explained in the lessons about classes and methods:

```csharp
class Program
{
    static void Main()
    {
        Console.WriteLine("Hello from Main");
    }
}
```

Output:

```text
Hello from Main
```

Braces `{ }` delimit blocks of code. Both forms produce the same kind of program.

One more detail: `Console` belongs to the `System` namespace. New projects have implicit `using` directives enabled, which add the most common namespaces; that is why you do not write `using System;`.

## Common mistakes

- **Forgetting the semicolon.** The compiler reports `CS1002: ; expected` with the affected line.
- **Writing `console` in lowercase.** The correct name is `Console`.
- **Using single quotes for text.** `'Hello'` does not compile: single quotes are for a single character.
- **Running `dotnet run` outside the project folder.** The SDK cannot find any `.csproj`.
- **Mixing up SDK and runtime.** With only the runtime you can run programs, but not compile them.

## Summary

- C# is the language; .NET is the platform with SDK, runtime and libraries.
- `dotnet new console` creates a project and `dotnet run` compiles and runs it.
- Since .NET 10, `dotnet run app.cs` runs a single file.
- Top-level statements save you from writing `Main`, which is still the entry point.
- `Console.WriteLine` moves to a new line; `Console.Write` does not.

## Practice exercises

### Exercise 1: introduce yourself

Print on three lines your name (or a made-up one), your city and why you want to learn C#.

<details><summary>Show solution</summary>

```csharp
Console.WriteLine("My name is Anna.");
Console.WriteLine("I live in Quito.");
Console.WriteLine("I want to build applications with C#.");
```

</details>

### Exercise 2: one line, several statements

Print `C# runs on .NET` using three separate statements, with no line breaks in between.

<details><summary>Show solution</summary>

```csharp
Console.Write("C# ");
Console.Write("runs on ");
Console.WriteLine(".NET");
```

Output:

```text
C# runs on .NET
```

</details>

### Exercise 3: fix the program

This program has three errors. Fix them.

<!-- check: skip -->

```csharp
console.WriteLine("Start")
Console.WriteLine('End');
```

<details><summary>Show solution</summary>

The block above is wrong on purpose: `console` must start with an uppercase letter, the semicolon is missing on the first line and the text goes between double quotes.

```csharp
Console.WriteLine("Start");
Console.WriteLine("End");
```

</details>
