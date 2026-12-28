---
course: 'cpp'
lesson: 'plantillas'
slug: 'registro-generico-de-marcas'
title: 'Generic record of sports marks'
description: 'Class template that stores marks of any comparable type, with a function restricted by a concept to add integers.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Write a class template and use it with three types.'
  - 'Write a function template that takes the record.'
  - 'Restrict a template with std::integral.'
requirements:
  - 'template <typename T> class Record keeps a private name and std::vector<T>, with add(T), name() const, values() const and highest() const.'
  - 'highest() traverses the values comparing with < and assumes there is at least one.'
  - 'report(const Record<T>&) shows the name, a colon, the count, the word marks, highest and the highest value.'
  - 'template <std::integral T> T sum(const std::vector<T>&) returns the sum.'
  - 'Load Jumps with 12, 31 and 7; Times with 9.8 and 10.4; Teams with lynx, wolf and puma (as std::string).'
  - 'Report the three records and show Sum of jumps:.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  Jumps: 3 marks, highest 31
  Times: 2 marks, highest 10.4
  Teams: 3 marks, highest wolf
  Sum of jumps: 50
extensionChallenges:
  - 'Try to add up the times and read the compiler message.'
  - 'Add lowest() to the template.'
deliveryTips:
  - 'The highest of a text is decided in alphabetical order.'
  - 'The full definition of the template goes in the same file that uses it or in a header.'
---

## Context

A club records jumps as integers, times as decimals and names of teams. It wants to write the record only once.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <concepts>
   #include <iostream>
   #include <string>
   #include <vector>

   template <typename T>
   class Record {
       // data and operations
   };

   // write report and sum

   int main() {
       // load the three records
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
- [ ] There is a single class for the three types.
- [ ] `sum` does not accept decimals.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
