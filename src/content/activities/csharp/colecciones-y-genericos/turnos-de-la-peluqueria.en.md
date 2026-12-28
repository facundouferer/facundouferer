---
course: 'csharp'
lesson: 'colecciones-y-genericos'
slug: 'turnos-de-la-peluqueria'
title: 'Hair salon appointments'
description: 'A program that serves appointments in arrival order and summarizes the till using Queue, Dictionary, HashSet, Stack, List and a generic method.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Choose the right collection for each need.'
  - 'Look up prices with TryGetValue.'
  - 'Write a generic method.'
requirements:
  - 'The appointments, in a Queue<string>, are Anna:cut, Bruno:color, Carla:cut, Anna:styling and Darius:cut.'
  - 'The prices, in a Dictionary, are cut 8000 and color 15000.'
  - 'Serve the queue with Dequeue and split each appointment with Split.'
  - 'If the service has a price, add it, print the line and store the name in a HashSet and in a Stack; otherwise add it to a pending list as Name (service).'
  - 'Write the generic method Last<T> that returns the top of a stack without removing it.'
  - 'The output matches the example exactly.'
exampleOutput: |
  $ dotnet run appointments.cs
  Anna: cut $ 8000
  Bruno: color $ 15000
  Carla: cut $ 8000
  Darius: cut $ 8000
  Day's takings: $ 39000
  Different customers: 4
  Last served: Darius
  No price: Anna (styling)
extensionChallenges:
  - 'Count how many times each service was sold with another Dictionary.'
  - 'Show the people served from last to first by emptying the stack.'
deliveryTips:
  - 'Peek looks at the top; Pop also removes it.'
  - 'The HashSet counts different customers even if someone comes back.'
---

## Context

The salon serves in arrival order. At closing time it wants to know how much it charged, how many different people came and which requests had no price loaded.

## Instructions

1. Create `appointments.cs` from this skeleton:

   ```csharp
   var appointments = new Queue<string>(["Anna:cut", "Bruno:color", "Carla:cut", "Anna:styling", "Darius:cut"]);

   // prices and helper collections

   while (appointments.Count > 0)
   {
       string[] parts = appointments.Dequeue().Split(':');
       // serve or leave pending
   }

   // summary and generic method
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run appointments.cs
   ```

3. Add the price of styling and see how the till and pending list change; then remove it.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The dictionary is not read with a possibly missing key without TryGetValue.
- [ ] Last is generic.
