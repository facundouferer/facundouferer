---
course: 'cpp'
lesson: 'herencia-y-polimorfismo'
slug: 'cotizador-de-envios'
title: 'Shipping quote tool'
description: 'Program with an abstract base class and two kinds of shipment that each compute their cost their own way.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Define an abstract interface with pure virtual functions.'
  - 'Implement derived classes with override.'
  - 'Traverse different objects through pointers to the base.'
requirements:
  - 'The class Shipment stores the destination, has a virtual destructor and the pure functions cost() and type(), both const.'
  - 'Ground takes destination and kilometers; it costs 100 plus 2 per kilometer and its type is ground.'
  - 'Air takes destination and kilos; it costs 500 plus 40 per kilo and its type is air.'
  - 'In main create a Ground to Rosario (300 km), an Air to Ushuaia (5 kilos) and a Ground to Cordoba (700 km).'
  - 'Store const Shipment* pointers in a vector and, for each one, show destination, type in square brackets and cost.'
  - 'At the end show Total: with the sum of the costs.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  Rosario [ground]: 700
  Ushuaia [air]: 700
  Cordoba [ground]: 1500
  Total: 2900
extensionChallenges:
  - 'Add a bicycle shipment without modifying the loop that traverses them.'
  - 'Show which shipment is the most expensive.'
deliveryTips:
  - 'Write override on each replaced function so the compiler checks the signature.'
  - 'Do not pass shipments by value: they would be sliced.'
---

## Context

A courier company quotes shipments by land and by air. Tomorrow it may add another way, and the listing should not change.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   class Shipment {
       // destination, virtual destructor and pure functions
   };

   // define Ground and Air

   int main() {
       // create the shipments and show the quote
       return 0;
   }
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program
   ```

3. Run it and compare with the example output.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The loop does not tell types apart with `if` or `switch`.
- [ ] The base has a virtual destructor.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
