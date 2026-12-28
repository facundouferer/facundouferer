---
course: 'cpp'
lesson: 'estructuras-y-clases'
slug: 'pedidos-de-pizzeria'
title: 'Till of a pizzeria'
description: 'Program with an enum class for sizes, a struct for each order and a class that protects the money in the till.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Model closed options with enum class and data with struct.'
  - 'Protect an invariant with private data.'
  - 'Mark as const the functions that only query.'
requirements:
  - 'Define enum class Size with small, medium and large, and struct Order with flavor and size.'
  - 'Order has int price() const, which returns 6, 9 or 12 with a switch.'
  - 'The class Register keeps the total and the sales private; bool charge(const Order& order, int payment) rejects a payment below the price and changes nothing.'
  - 'The orders are a large margherita, a medium onion and a small neapolitan, with payments 20, 5 and 6.'
  - 'For each order show the flavor, the price in parentheses, a colon and change with its value or not enough money.'
  - 'At the end show Sales: and Total in register:.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  margherita (12): change 8
  onion (9): not enough money
  neapolitan (6): change 0
  Sales: 2
  Total in register: 18
extensionChallenges:
  - 'Add a family size and check that the compiler warns you if you forget its price.'
  - 'Count how many payments were rejected.'
deliveryTips:
  - 'Do not put a default in the switch: that way the compiler can warn you about a forgotten value.'
  - 'The total must only change inside charge.'
---

## Context

The pizzeria wants a till that accepts no incomplete payments and does not allow the total to be changed by hand.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   // define Size, Order and Register

   int main() {
       // load the orders and payments and charge them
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
- [ ] The total and the sales are private.
- [ ] An insufficient payment does not modify the till.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
