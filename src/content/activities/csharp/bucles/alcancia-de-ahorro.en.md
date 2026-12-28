---
course: 'csharp'
lesson: 'bucles'
slug: 'alcancia-de-ahorro'
title: 'Piggy bank with savings bar'
description: 'A program that reads deposits until 0, discards invalid ones and shows the count, total, largest deposit and a progress bar.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Read data repeatedly until an exit condition.'
  - 'Accumulate, count and find a maximum inside a loop.'
  - 'Use break, continue and a for to draw a bar.'
requirements:
  - 'Ask Deposit (0 to finish): with Console.Write before each read.'
  - 'If the input is not a number or is negative, print Invalid amount and ask again without counting it.'
  - 'A 0 ends the loop.'
  - 'At the end print the number of valid deposits, the total saved and the largest deposit.'
  - 'The Progress line shows one # for every 100 saved, using a for.'
  - 'With the inputs 500, hello, 1200, -3, 300 and 0 the output matches the example.'
exampleOutput: |
  $ dotnet run piggybank.cs
  Deposit (0 to finish): 500
  Deposit (0 to finish): hello
  Invalid amount
  Deposit (0 to finish): 1200
  Deposit (0 to finish): -3
  Invalid amount
  Deposit (0 to finish): 300
  Deposit (0 to finish): 0
  Deposits: 3
  Total saved: 2000
  Largest deposit: 1200
  Progress: ####################
extensionChallenges:
  - 'Add a goal of 3000 and show how much is missing.'
  - 'Also show the smallest deposit.'
deliveryTips:
  - 'The accumulator and the maximum are declared outside the loop.'
  - 'total / 100 is an integer division: it gives the number of full hundreds.'
---

## Context

You want to keep track of what you put into a piggy bank. The program takes one deposit after another until you type 0.

## Instructions

1. Create `piggybank.cs` from this skeleton:

   ```csharp
   int total = 0;
   // counter and maximum

   while (true)
   {
       Console.Write("Deposit (0 to finish): ");
       // read, validate, leave or add
       break;
   }

   // summary and progress bar
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run piggybank.cs
   ```

3. Type, in order, 500, hello, 1200, -3, 300 and 0.

## Evaluation criteria

- [ ] With those inputs the output matches the example.
- [ ] Invalid inputs are neither counted nor added.
- [ ] The bar is drawn with a for.
