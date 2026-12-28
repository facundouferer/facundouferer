---
course: 'csharp'
lesson: 'introduccion-a-csharp-y-dotnet'
slug: 'cartel-del-club-de-lectura'
title: 'Reading club sign'
description: 'A program that shows a reading club sign on the console by combining Write and WriteLine.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 25
objectives:
  - 'Write and run a single-file program with top-level statements.'
  - 'Choose between Console.Write and Console.WriteLine depending on whether the line should end.'
  - 'Show quotes inside a string.'
requirements:
  - 'The program starts with a comment saying what it is for.'
  - 'It prints three header lines: a row of 30 = signs, the line with two spaces followed by "Chapter" reading club and another row of 30 = signs.'
  - 'The Next meeting and Place lines are each built with a Console.Write for the label and a Console.WriteLine for the value.'
  - 'It ends with the line See you there!'
  - 'The output matches the example exactly.'
exampleOutput: |
  $ dotnet run sign.cs
  ==============================
    "Chapter" reading club
  ==============================
  Next meeting: Thursday at 7 pm
  Place: neighborhood library
  See you there!
extensionChallenges:
  - 'Add a line with the book of the month using two Write statements and one WriteLine.'
  - 'Convert the file into a project with dotnet project convert sign.cs and run it with dotnet run.'
deliveryTips:
  - 'Inside a string, a double quote is written as \" so that it does not close the text.'
  - 'Count the = signs and the spaces: the output must match character by character.'
---

## Context

The neighborhood reading club announces its meetings with a text sign. You will write it as a console program, so that changing the date is as simple as editing one line.

## Instructions

1. Create the file `sign.cs` from this skeleton:

   ```csharp
   // (describe here what the program does)
   Console.WriteLine("==============================");

   // club title

   // next meeting and place (Write + WriteLine)

   // farewell
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run sign.cs
   ```

3. Compare your output with the example, line by line.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] Labels and values are written with Write followed by WriteLine.
- [ ] The file has at least one comment and compiles without errors.
