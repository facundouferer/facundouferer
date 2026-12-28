---
course: 'csharp'
lesson: 'records-y-pattern-matching'
slug: 'robot-de-deposito'
title: 'Warehouse robot'
description: 'A program that reads commands with list patterns and moves a robot represented by an immutable record.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Model a position with a record and change it with with.'
  - 'Interpret commands with list patterns.'
  - 'Classify a position with property, positional and when patterns.'
requirements:
  - 'record Robot(int X, int Y); the start is (0, 0).'
  - 'The commands, in order, are: move 3 2; move -1 4; jump; return; move 5 0.'
  - 'move x y adds both values with with; return goes back to the start; any other command leaves the robot as it is.'
  - 'Zone returns base at (0, 0), northeast if X and Y are positive, on an axis if X or Y is 0 and another zone otherwise.'
  - 'After each command print the command, the robot and the zone in brackets; at the end say whether it is at the start by comparing records.'
  - 'The output matches the example exactly.'
exampleOutput: |
  $ dotnet run robot.cs
  move 3 2 -> Robot { X = 3, Y = 2 } [northeast]
  move -1 4 -> Robot { X = 2, Y = 6 } [northeast]
  jump -> Robot { X = 2, Y = 6 } [northeast]
  return -> Robot { X = 0, Y = 0 } [base]
  move 5 0 -> Robot { X = 5, Y = 0 } [on an axis]
  Back at the start?: False
extensionChallenges:
  - 'Add the turn command, which swaps X and Y.'
  - 'Count how many commands were unknown.'
deliveryTips:
  - 'string.Join(" ", command) rebuilds the command to print it.'
  - 'The order of the arms matters: base goes before on an axis.'
---

## Context

A warehouse robot receives commands as lists of words. Each command produces a new position without changing the previous one.

## Instructions

1. Create `robot.cs` from this skeleton:

   ```csharp
   var start = new Robot(0, 0);
   string[][] commands =
   [
       ["move", "3", "2"],
       // complete the others
   ];

   var robot = start;

   // walk the commands with a pattern switch

   record Robot(int X, int Y);
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run robot.cs
   ```

3. Add a command with a single coordinate and check that the robot does not move.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The record is never modified: each move creates a new one.
- [ ] Commands are interpreted with list patterns.
