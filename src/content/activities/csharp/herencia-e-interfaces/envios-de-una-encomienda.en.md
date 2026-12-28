---
course: 'csharp'
lesson: 'herencia-e-interfaces'
slug: 'envios-de-una-encomienda'
title: 'Parcel office shipments'
description: 'A program that computes the cost of envelopes, boxes and fragile parcels with an abstract class, inheritance and an interface.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Define an abstract class and derived classes that implement its method.'
  - 'Extend behavior with base.'
  - 'Walk different objects polymorphically.'
requirements:
  - 'Shipment is abstract, has Code, an abstract Cost and a virtual Summary with the format code (Type): $ cost, using GetType().Name.'
  - 'Envelope costs 900. Box costs 1500 plus 300 per kilo. Fragile inherits from Box, costs 700 more and appends " - handle with care" to the summary using base.'
  - 'The IInsurable interface declares Insurance(); only Fragile implements it, at 250 per kilo.'
  - 'Create envelope A1, box B2 of 4 kg and fragile C3 of 2 kg.'
  - 'Print the summaries walking a Shipment[], then the insurances walking an IInsurable[] and finally the total (shipments plus insurance).'
  - 'The output matches the example exactly.'
exampleOutput: |
  $ dotnet run shipments.cs
  A1 (Envelope): $ 900
  B2 (Box): $ 2700
  C3 (Fragile): $ 2800 - handle with care
  Insurance: $ 500
  Total to charge: $ 6900
extensionChallenges:
  - 'Add a registered envelope class that inherits from Envelope and adds 400.'
  - 'Mark Fragile as sealed.'
deliveryTips:
  - 'override needs the base method to be virtual or abstract.'
  - 'The Kilos property can be protected so the derived class can use it.'
---

## Context

A parcel office charges differently for each kind of package, but wants to walk all of them with the same code.

## Instructions

1. Create `shipments.cs` from this skeleton:

   ```csharp
   // create the three shipments, print them and add up the total

   interface IInsurable
   {
       int Insurance();
   }

   abstract class Shipment
   {
       public Shipment(string code) => Code = code;

       public string Code { get; }

       // complete
   }

   // Envelope, Box and Fragile
   ```

2. Run the program from the terminal:

   ```bash
   dotnet run shipments.cs
   ```

3. Check that the total is 6900: 900 + 2700 + 2800 of shipments and 500 of insurance.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The total is computed by walking the arrays, without asking each shipment its type.
- [ ] Fragile reuses the Box calculation with base.
