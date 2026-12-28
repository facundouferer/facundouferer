---
course: 'csharp'
lesson: 'variables-y-tipos'
slug: 'ficha-de-pedido-de-libreria'
title: 'Bookstore order sheet'
description: 'A program that stores the data of an order in variables of the right type and shows it with interpolation and formatting.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 30
objectives:
  - 'Choose int, char, bool, double and string for each piece of data.'
  - 'Use const for a value that does not change.'
  - 'Format with interpolation and convert a double into an int.'
requirements:
  - 'Declare the store name, Lighthouse, with const.'
  - 'Store in variables: order 42, title Atlas of birds, section N (a char), 264 pages, price 18500 (int), home delivery false and 9.8 reading hours (double).'
  - 'Show the order number with five digits using the D5 format.'
  - 'Get the full hours with an explicit conversion to int.'
  - 'Each line is built with an interpolated string and the output matches the example exactly.'
exampleOutput: |
  $ dotnet run order.cs
  Lighthouse Books
  Order: 00042
  Title: Atlas of birds
  Section: N
  Pages: 264
  Price: $ 18500
  Home delivery: False
  Full reading hours: 9
extensionChallenges:
  - 'Add the discounted price as a decimal with the m suffix and show it with F2 (the separator depends on your system).'
  - 'Declare the title with var and explain in a comment which type is inferred.'
deliveryTips:
  - '(int) truncates: 9.8 becomes 9, not 10.'
  - 'A bool is shown as True or False.'
---

## Context

Lighthouse Books prints a sheet for every order. Each piece of data has a different type, and choosing it well prevents errors before the program runs.

## Instructions

1. Create `order.cs` from this skeleton:

   ```csharp
   // constant with the store name

   // order variables

   Console.WriteLine($"{/* complete */""} Books");
   // one interpolated line per piece of data
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run order.cs
   ```

3. Change the order number to 7 and check that it shows as 00007.

## Evaluation criteria

- [ ] Each piece of data uses the stated type and the store name is const.
- [ ] The order shows five digits and the full hours are 9.
- [ ] The output matches the example exactly.
