---
course: 'csharp'
lesson: 'operadores-y-entrada-de-datos'
slug: 'reparto-de-alfajores'
title: 'Packing cookies into boxes'
description: 'A program that reads two amounts and works out full boxes, leftovers and how many are needed for another box, with integer division and remainder.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 30
objectives:
  - 'Read text with ReadLine and convert it with int.Parse.'
  - 'Apply integer division and remainder to a distribution.'
  - 'Show the result of a comparison.'
requirements:
  - 'Ask Cookies baked: and Cookies per box: with Console.Write, without ending the line.'
  - 'Read each value with int.Parse(Console.ReadLine() ?? ...).'
  - 'Compute the full boxes with / and the loose cookies with %.'
  - 'The amount needed for another box is the box size minus the loose cookies.'
  - 'The last line shows the result of checking whether there are at least 10 full boxes.'
  - 'With the inputs 137 and 12 the output matches the example.'
exampleOutput: |
  $ dotnet run boxes.cs
  Cookies baked: 137
  Cookies per box: 12
  Full boxes: 11
  Loose cookies: 5
  Needed for another box: 7
  Enough for 10 boxes?: True
extensionChallenges:
  - 'Also read the price per box and show the total takings.'
  - 'Use int.TryParse and show whether each input was valid.'
deliveryTips:
  - '137 divided by 12 between integers gives 11 with 5 left over.'
  - 'Print the comparison directly, without if: the result is a bool.'
---

## Context

A home bakery packs its batch into equal boxes. Before closing the day it wants to know how many full boxes it gets and what is left loose.

## Instructions

1. Create `boxes.cs` from this skeleton:

   ```csharp
   Console.Write("Cookies baked: ");
   string total = Console.ReadLine() ?? "0";

   // ask for the box size and convert both texts into numbers

   // compute and print the four lines
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run boxes.cs
   ```

3. Run it and type 137 and 12. Then try 24 and 12.

## Evaluation criteria

- [ ] With 137 and 12 the output matches the example.
- [ ] The calculations use / and %, with no hand-written values.
- [ ] The last line is the result of a comparison.
