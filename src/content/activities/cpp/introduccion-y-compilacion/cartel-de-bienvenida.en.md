---
course: 'cpp'
lesson: 'introduccion-y-compilacion'
slug: 'cartel-de-bienvenida'
title: 'Welcome sign for a fair'
description: 'Program that shows the entrance sign of a book fair and lets C++ compute the opening hours and the price of an offer.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 25
objectives:
  - 'Write a complete program with main that shows several lines with std::cout.'
  - 'Tell apart text between quotes from a calculation the program performs.'
  - 'Compile with warnings enabled and fix the errors that appear.'
requirements:
  - 'Show, in this order, the lines === Book Fair === and Hours: 10 to 18.'
  - 'Show Hours open: 8, computing the 8 with 18 - 10 outside the quotes.'
  - 'Show 3 books x 4 = 12, computing the 12 with 3 * 4 outside the quotes.'
  - 'End with the line Free entry.'
  - 'Use std:: before cout, without using namespace std;, and include at least one comment.'
  - 'It compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  === Book Fair ===
  Hours: 10 to 18
  Hours open: 8
  3 books x 4 = 12
  Free entry
extensionChallenges:
  - 'Add a frame of = signs above and below the sign.'
  - 'Show the takings from 25 offers sold, computed by the program.'
deliveryTips:
  - 'If the compiler points at a line, check the previous one too: a semicolon is often missing.'
  - 'What you write between quotes is shown as is, numbers included.'
---

## Context

The book fair needs a sign for the screen at the entrance. Hours and offers change every year, so the program should do the math, not you.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>

   int main() {
       // show the sign, line by line
       return 0;
   }
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program
   ```

3. Run it and compare line by line with the example output.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The numbers 8 and 12 come from a calculation, not from text.
- [ ] `using namespace std;` does not appear.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
