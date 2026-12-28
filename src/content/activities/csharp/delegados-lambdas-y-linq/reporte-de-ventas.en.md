---
course: 'csharp'
lesson: 'delegados-lambdas-y-linq'
slug: 'reporte-de-ventas'
title: 'Daily sales report'
description: 'A program that filters, sorts, adds up and groups a shops sales with lambdas and LINQ.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Store a calculation in a Func and reuse it.'
  - 'Chain Where, OrderByDescending and Select.'
  - 'Group and summarize with GroupBy, Sum, Count and MaxBy.'
requirements:
  - 'The sales (product, category, units, price) are: Tea grocery 3 2500; Notebook stationery 5 1200; Rice grocery 2 1100; Pencil stationery 12 300; Oil grocery 1 4200.'
  - 'Define a Func that computes the amount (units times price).'
  - 'Featured sales are those with an amount of 4000 or more, from high to low, with the format Product ($ amount).'
  - 'Print the total and the product with the most units sold.'
  - 'Print each category, sorted by name, with its number of sales and its sum.'
  - 'The output matches the example exactly and uses no loops to filter or add.'
exampleOutput: |
  $ dotnet run report.cs
  Featured: Tea ($ 7500), Notebook ($ 6000), Oil ($ 4200)
  Total: $ 23500
  Best seller: Pencil
  grocery: 3 sales, $ 13900
  stationery: 2 sales, $ 9600
extensionChallenges:
  - 'Show the two smallest sales with OrderBy and Take.'
  - 'Use ToDictionary to look up the amount by product.'
deliveryTips:
  - 'A Func<Sale, int> can be passed straight to Sum and OrderByDescending.'
  - 'The only foreach walks the groups to print them.'
---

## Context

A general store wants a quick summary at the end of the day. The questions are queries over a list, which is what LINQ is for.

## Instructions

1. Create `report.cs` from this skeleton:

   ```csharp
   var sales = new List<Sale>
   {
       new("Tea", "grocery", 3, 2500),
       // complete the others
   };

   // amount, featured, total, best seller and categories

   class Sale
   {
       // properties and constructor
   }
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run report.cs
   ```

3. Change the minimum to 1000 and see more sales appear without touching the query.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The amount is defined only once.
- [ ] Filtering, sorting, adding and grouping use LINQ.
