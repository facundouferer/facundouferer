---
course: 'csharp'
lesson: 'arreglos-y-cadenas'
slug: 'tabla-de-posiciones'
title: 'Tournament standings'
description: 'A program that shows teams and scores stored in arrays, sorts a copy and gets the podium, champion and last place.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Walk two related arrays with a for.'
  - 'Sort a copy without changing the original.'
  - 'Use ranges, indexes from the end and string methods.'
requirements:
  - 'Store the teams Pumas, Foxes, Hawks and Wolves and the points 18, 25, 11 and 22 in two parallel arrays.'
  - 'Print each team in upper case followed by its points.'
  - 'Sort a copy of the points from high to low with Array.Sort and Array.Reverse.'
  - 'The podium is the first three of the copy, joined with " | ".'
  - 'Get the champion and the last with Array.IndexOf on the original array.'
  - 'The output matches the example exactly.'
exampleOutput: |
  $ dotnet run tournament.cs
  PUMAS: 18
  FOXES: 25
  HAWKS: 11
  WOLVES: 22
  Scores from high to low: 25, 22, 18, 11
  Podium: 25 | 22 | 18
  Champion: Foxes
  Last: Hawks
extensionChallenges:
  - 'Show the point difference between the first and the last.'
  - 'Build the table in a StringBuilder and print it all at once.'
deliveryTips:
  - 'points[..] creates the copy; points without a range would be the same reference.'
  - '^1 is the last element of the sorted copy.'
---

## Context

The club tournament is over and the table has to be published. Teams and points come in two lists that share positions.

## Instructions

1. Create `tournament.cs` from this skeleton:

   ```csharp
   string[] teams = ["Pumas", "Foxes", "Hawks", "Wolves"];
   int[] points = [18, 25, 11, 22];

   // print each team

   // sort a copy and print scores, podium, champion and last
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run tournament.cs
   ```

3. Change a score and check that champion and last change on their own.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The original array is not sorted.
- [ ] Champion and last are computed, not typed by hand.
