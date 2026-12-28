---
course: 'csharp'
lesson: 'condicionales-y-switch'
slug: 'boleteria-del-cine'
title: 'Neighborhood cinema box office'
description: 'A program that validates the age and the screen, picks the movie with switch and computes the price with a switch expression.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 35
objectives:
  - 'Validate input with TryParse and if.'
  - 'Pick a price with a switch expression and relational patterns.'
  - 'Perform several actions per case with a switch statement.'
requirements:
  - 'Ask Age: and Screen (1 to 3): and read both with int.TryParse.'
  - 'If a value is not a number or the age is negative, print Invalid data.'
  - 'The base price is 3000 under 12, 3500 from 65 and 6000 otherwise, using a switch expression.'
  - 'Screens 1, 2 and 3 show The lighthouse trip, Night of comets and The quiet island; screen 3 adds 500 to the price. Any other shows No such screen and a total of 0.'
  - 'The fare is reduced under 12 or from 65, and regular otherwise, using ?:.'
  - 'With age 70 and screen 3 the output matches the example.'
exampleOutput: |
  $ dotnet run cinema.cs
  Age: 70
  Screen (1 to 3): 3
  Movie: The quiet island
  Fare: reduced
  Total: $ 4000
extensionChallenges:
  - 'Add a discount of 1000 if the day typed is Wednesday.'
  - 'Show a different message for children under 4, who get in free.'
deliveryTips:
  - 'Each section of the switch statement ends with break.'
  - 'Order the patterns of the switch expression so that none hides another and close with _.'
---

## Context

The neighborhood cinema charges by age and screen. The program asks the questions and shows the purchase summary.

## Instructions

1. Create `cinema.cs` from this skeleton:

   ```csharp
   Console.Write("Age: ");
   bool ageOk = int.TryParse(Console.ReadLine(), out int age);
   // ask for the screen

   if (/* wrong data */ false)
   {
       Console.WriteLine("Invalid data");
   }
   else
   {
       // price, movie, fare and summary
   }
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run cinema.cs
   ```

3. Try age 70 and screen 3, age 10 and screen 1 (total 3000) and text as the age.

## Evaluation criteria

- [ ] With 70 and 3 the output matches the example.
- [ ] The price uses a switch expression and the movie a switch statement.
- [ ] Invalid data is reported without the program failing.
