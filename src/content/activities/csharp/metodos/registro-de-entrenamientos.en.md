---
course: 'csharp'
lesson: 'metodos'
slug: 'registro-de-entrenamientos'
title: 'Workout log'
description: 'A program that logs activities with methods that use optional parameters, ref and out.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Split a program into methods with a single responsibility.'
  - 'Accumulate with ref and return two results with out.'
  - 'Use optional parameters and named arguments.'
requirements:
  - 'Write Points(minutes, intensity = 1), which returns minutes times intensity.'
  - 'Write Log, which takes the activity, minutes, a ref accumulator and an optional intensity, adds the minutes and prints the activity line.'
  - 'Write Split, which turns total minutes into hours and minutes through two out parameters.'
  - 'Log Jogging 35 min, Cycling 80 min and Swimming 45 min with intensity 3, passed by name.'
  - 'All three methods are static.'
  - 'The output matches the example exactly.'
exampleOutput: |
  $ dotnet run workouts.cs
  Jogging: 35 min, 35 points
  Cycling: 80 min, 80 points
  Swimming: 45 min, 135 points
  Total time: 2 h 40 min
extensionChallenges:
  - 'Add a method that returns the longer of two activities.'
  - 'Log a fourth activity and check the total time.'
deliveryTips:
  - 'ref is written both in the declaration and in the call.'
  - 'A static method cannot see the program variables: everything comes in through parameters.'
---

## Context

Someone who trains wants to note each session and know how much time it adds up to. The repeated logic goes into methods.

## Instructions

1. Create `workouts.cs` from this skeleton:

   ```csharp
   int totalMinutes = 0;

   // calls to Log, Split and the total time line

   static int Points(int minutes, int intensity = 1)
   {
       return 0; // complete
   }

   // Log and Split
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run workouts.cs
   ```

3. Check that 160 minutes show as 2 h 40 min.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] ref, out, an optional parameter and a named argument are used.
- [ ] The methods are static and depend on no outer variables.
