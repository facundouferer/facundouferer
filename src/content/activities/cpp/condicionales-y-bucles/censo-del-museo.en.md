---
course: 'cpp'
lesson: 'condicionales-y-bucles'
slug: 'censo-del-museo'
title: 'Museum visitor census'
description: 'Program that reads ages until a word arrives, classifies the visitors, computes the takings and draws a chart of asterisks.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Read an unknown amount of data with while (std::cin >> x).'
  - 'Classify with if and else if and skip invalid values with continue.'
  - 'Repeat an output with a for.'
requirements:
  - 'Show Ages: and read integers while the read succeeds.'
  - 'If an age is negative, show Ignored age: followed by the value and do not count it.'
  - 'Count as children those under 18, as adults those from 18 to 64 and as seniors those from 65.'
  - 'Admission costs 0 for children, 10 for adults and 5 for seniors; accumulate the takings.'
  - 'At the end show Children:, Adults:, Seniors:, Collected: and Adult chart: with one asterisk per adult, drawn with a for.'
  - 'With the input 8 25 70 -3 16 40 end, the output matches the example exactly.'
  - 'It compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  Ages: 8 25 70 -3 16 40 end
  Ignored age: -3
  Children: 2
  Adults: 2
  Seniors: 1
  Collected: 25
  Adult chart: **
extensionChallenges:
  - 'Show the highest age recorded.'
  - 'If no valid age was entered, show No visitors instead of the summary.'
deliveryTips:
  - 'The final word makes the read fail, and that is what ends the loop.'
  - 'Watch the limits: 18 is an adult and 65 is a senior.'
---

## Context

The museum notes down each visitor's age at the door. At closing time it wants to know how many people of each group came in and how much it collected.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>

   int main() {
       int age{};
       // counters and takings

       std::cout << "Ages: ";
       // read and classify

       // show the summary
       return 0;
   }
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program
   ```

3. Run it with the example input. Also try `18 65 end`.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] Negative ages do not affect the counters.
- [ ] The chart is drawn with a loop.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
