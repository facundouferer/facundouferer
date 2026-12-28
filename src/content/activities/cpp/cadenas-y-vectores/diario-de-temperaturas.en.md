---
course: 'cpp'
lesson: 'cadenas-y-vectores'
slug: 'diario-de-temperaturas'
title: 'Temperature log of a city'
description: 'Program that stores temperatures in a vector and builds a report with the highest, the average and the warm days.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Fill a vector from the input and traverse it with the range-based for.'
  - 'Build a filtered vector from another one.'
  - 'Pass a collection to a function by constant reference.'
requirements:
  - 'Show City: and read the whole line; show Temperatures: and read integers while the read succeeds.'
  - 'If no temperature was entered, show No data and end.'
  - 'Write double average(const std::vector<int>& values), which divides the sum by the count without integer division.'
  - 'Show Report for followed by the city and, in parentheses, its number of letters with size().'
  - 'Show Readings:, Highest: and Average:.'
  - 'Store the temperatures of 27 or more in another vector and show them on the Warm days: line, in input order.'
  - 'With the input Salta and 21 30 18 33 27 end, the output matches the example exactly.'
  - 'It compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  City: Salta
  Temperatures: 21 30 18 33 27 end
  Report for Salta (5 letters)
  Readings: 5
  Highest: 33
  Average: 25.8
  Warm days: 30 33 27
extensionChallenges:
  - 'Also show the lowest and its difference with the highest.'
  - 'Allow several cities to be entered, one after another.'
deliveryTips:
  - 'Check empty() before using front() or back().'
  - 'Convert with static_cast before dividing so the decimals are not lost.'
---

## Context

A school weather station notes one temperature a day. At the end of the week it wants a short report about its city.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   int main() {
       std::string city{};
       std::vector<int> temperatures{};
       // read the data

       // calculate and show the report
       return 0;
   }
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program
   ```

3. Run it with the example input. Also try with no numbers, typing only `end`.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] With no temperatures, no element of the vector is accessed.
- [ ] The average function does not copy the vector.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
