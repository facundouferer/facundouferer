---
course: 'csharp'
lesson: 'clases-y-objetos'
slug: 'alquiler-de-bicicletas'
title: 'Bike rental'
description: 'A program with a Bike class that encapsulates who rented it, its kilometers and a static rental counter.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Design a class with private state and externally read-only properties.'
  - 'Return a bool when an operation cannot be done.'
  - 'Use a static member shared by all objects.'
requirements:
  - 'The Bike class has Code (read-only), Kilometers (private set), a private field with the customer and a static TotalRentals.'
  - 'Rent(name) returns false if it is already rented; otherwise it stores the customer, counts the rental and returns true.'
  - 'GiveBack(distance) adds the kilometers if positive and frees the bike.'
  - 'Status() returns the code, free or rented by the customer, and the kilometers.'
  - 'Create B-01 and B-02 and run: Martha rents B-01, Diego tries B-01, Diego rents B-02, B-01 is given back with 12 km and Sophie rents B-01.'
  - 'Print the result of each rental, both statuses and the total; the output matches the example.'
exampleOutput: |
  $ dotnet run bikes.cs
  True
  False
  True
  True
  B-01: rented by Sophie, 12 km
  B-02: rented by Diego, 0 km
  Total rentals: 3
extensionChallenges:
  - 'Add an overload of GiveBack with no parameter that uses 0 km.'
  - 'Prevent creating a bike with an empty code.'
deliveryTips:
  - 'The private field can use "" to mean the bike is free.'
  - 'Methods and classes are declared after the top-level statements.'
---

## Context

A rental station needs to know which bikes are free and how much they were used, without the rest of the code being able to force changes on that data.

## Instructions

1. Create `bikes.cs` from this skeleton:

   ```csharp
   var city = new Bike("B-01");
   var trail = new Bike("B-02");

   // rentals, return, statuses and total

   class Bike
   {
       public Bike(string code) => Code = code;

       public string Code { get; }

       // complete
   }
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run bikes.cs
   ```

3. Try assigning Kilometers from outside and see the compile error; then remove the line.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] State only changes through the methods of the class.
- [ ] The rental total is a static member.
