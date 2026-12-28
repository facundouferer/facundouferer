---
course: 'cpp'
lesson: 'contenedores-y-algoritmos'
slug: 'resultados-de-carrera'
title: 'Results of a neighborhood race'
description: 'Program that sorts the arrivals, counts runners per club and computes the average with the library algorithms.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Sort with std::ranges::sort and a lambda.'
  - 'Count by key with std::map and gather unique values with std::set.'
  - 'Use std::accumulate and std::count_if.'
requirements:
  - 'The struct Arrival has name, club and seconds.'
  - 'The data is Lola (North) 312, Ivan (South) 298, Mora (North) 305, Teo (East) 341 and Juli (South) 327, in that order.'
  - 'Sort from the shortest to the longest time and show place, a dot, name, club in parentheses and seconds.'
  - 'Show each club with its count, in alphabetical order.'
  - 'Show Clubs: with the number of distinct clubs and Average: with the average of seconds, computed with std::accumulate.'
  - 'Show Under 320: with how many took less than 320, using std::count_if and a lambda that captures the limit.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  1. Ivan (South) 298
  2. Mora (North) 305
  3. Lola (North) 312
  4. Juli (South) 327
  5. Teo (East) 341
  East: 1
  North: 2
  South: 2
  Clubs: 3
  Average: 316.6
  Under 320: 3
extensionChallenges:
  - 'Show only the first two of each club.'
  - 'Convert each time into minutes and seconds.'
deliveryTips:
  - 'The sort comparator must use < and not <=.'
  - 'Traversing a std::map already yields the clubs in order.'
---

## Context

The committee of a neighborhood race notes the arrivals in the order the sheets turn up and needs to publish the ranking and a summary per club.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <algorithm>
   #include <iostream>
   #include <map>
   #include <numeric>
   #include <set>
   #include <string>
   #include <vector>

   struct Arrival {
       std::string name;
       std::string club;
       int seconds;
   };

   int main() {
       // load, sort, show and summarize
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
- [ ] The order comes from an algorithm, not from typing the data already sorted.
- [ ] The count per club uses a `std::map`.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
