---
course: 'cpp'
lesson: 'variables-tipos-y-entrada'
slug: 'recibo-de-cafeteria'
title: 'Coffee shop receipt'
description: 'Program that reads the amount, the price and the customer name and builds a receipt with a service fee.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 35
objectives:
  - 'Store data with the right type and brace-initialize it.'
  - 'Read numbers with >> and a whole line with std::getline without losing data.'
  - 'Calculate with const, integer division and remainder.'
requirements:
  - 'Show Amount and price: and read an integer (coffees) and a decimal (price of each) with >>.'
  - 'Show Customer name: and read the whole line with std::getline(std::cin >> std::ws, customer).'
  - 'Declare as const the fee of 0.1, the subtotal (coffees times price) and the total (subtotal plus 10 %).'
  - 'Show the lines --- Receipt ---, Customer:, Subtotal: and Total with service: as in the example.'
  - 'The last line shows how many trays of 2 cups are filled (coffees / 2) and how many cups are left loose (coffees % 2).'
  - 'With the input 3 2.5 and Ana Ruiz, the output matches the example exactly.'
  - 'It compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  Amount and price: 3 2.5
  Customer name: Ana Ruiz
  --- Receipt ---
  Customer: Ana Ruiz
  Subtotal: 7.5
  Total with service: 8.25
  Full trays of cups: 1, loose: 1
extensionChallenges:
  - 'Also read the fee percentage as an integer and convert it with static_cast before calculating.'
  - 'Show the change for a payment typed by the user.'
deliveryTips:
  - 'After reading with >> a line break is pending: std::ws skips it before getline.'
  - 'Use double for the price; with int the decimals would be lost.'
---

## Context

A small coffee shop wants to stop doing sums by hand. Each receipt carries the buyer's name, the subtotal and the total with the service fee.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <string>

   int main() {
       // declare the variables and the fee
       // ask for the data
       // calculate and show the receipt
       return 0;
   }
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program
   ```

3. Run it with the example input. Also try a three-word name.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] A name with spaces is read whole.
- [ ] Values that do not change are `const`.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
