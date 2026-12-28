---
course: 'csharp'
lesson: 'excepciones-y-nulabilidad'
slug: 'maquina-expendedora'
title: 'Soda vending machine'
description: 'A program that processes text orders, tells each kind of failure apart with exceptions and remembers the last error in a nullable value.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Catch specific exceptions, each with its own message.'
  - 'Create and throw a custom exception.'
  - 'Represent a value that may be missing with string? and ??.'
requirements:
  - 'The orders are "3", "two", "0", "9" and "2" and the machine starts with 6 cans.'
  - 'Machine.Sell rejects quantities of zero or less with ArgumentOutOfRangeException.ThrowIfNegativeOrZero.'
  - 'If stock is not enough, it stores the message only N left in LastError (string?) and throws OutOfStockException, which inherits from Exception.'
  - 'The loop catches FormatException, ArgumentOutOfRangeException and OutOfStockException separately and prints delivered, not a number, invalid quantity or the message.'
  - 'At the end it prints the cans left and the last error, or none if it is null.'
  - 'The output matches the example exactly.'
exampleOutput: |
  $ dotnet run vending.cs
  Order 3: delivered
  Order two: not a number
  Order 0: invalid quantity
  Order 9: only 3 left
  Order 2: delivered
  Cans left: 1
  Last error: only 3 left
extensionChallenges:
  - 'Add a finally that counts the processed orders.'
  - 'Try a single valid order and check that the last error is none.'
deliveryTips:
  - 'int.Parse throws FormatException on a text such as two.'
  - 'The message passed to base(message) is read later with e.Message.'
---

## Context

A vending machine receives orders typed by hand. It cannot stop at the first error: it has to report each problem and go on.

## Instructions

1. Create `vending.cs` from this skeleton:

   ```csharp
   string[] orders = ["3", "two", "0", "9", "2"];
   var machine = new Machine(6);

   foreach (string order in orders)
   {
       // convert, sell and catch each failure
   }

   // summary

   class Machine
   {
       public Machine(int stock) => Stock = stock;

       public int Stock { get; private set; }

       // complete
   }
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run vending.cs
   ```

3. Temporarily remove a catch and see how the program stops.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] There is no bare catch of Exception and no empty catch.
- [ ] The last error uses string? and ??.
