---
course: 'cpp'
lesson: 'punteros-y-memoria'
slug: 'vitrina-de-puntajes'
title: 'Record showcase of an arcade'
description: 'Program that finds the record of each room with a pointer, rewards it through the pointer and handles the room with no scores using nullptr.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Return a pointer to an element of a vector, or nullptr if there is none.'
  - 'Modify data through a pointer.'
  - 'Check the pointer before dereferencing it, without using new or delete.'
requirements:
  - 'Write int* find_highest(std::vector<int>& scores) that returns the address of the highest score, or nullptr if the vector is empty.'
  - 'The search loop uses a reference (int&), so the address of a copy is not returned.'
  - 'Write void reward(const std::string& name, std::vector<int>& scores), which shows Showcase, the name and a colon.'
  - 'If there is no record show no scores; otherwise show record and its value, add 50 through the pointer and show with bonus and the new value.'
  - 'In main use room A with 120, 340 and 210 and an empty room B, and at the end show Final room A: with the three scores.'
  - 'The output matches the example exactly.'
  - 'It compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  Showcase A: record 340, with bonus 390
  Showcase B: no scores
  Final room A: 120 390 210
extensionChallenges:
  - 'Write a function that returns a pointer to the lowest score and add 10 to it.'
  - 'Take the vector by constant reference in a second search and return a const int*.'
deliveryTips:
  - 'The pointer stops being valid if the vector changes size.'
  - 'There is no memory to free: the pointer only observes elements of the vector.'
---

## Context

An arcade keeps the scores of each room and every night rewards the record. Some rooms had no games and the program must not fail with them.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   // find the record and reward it

   int main() {
       std::vector<int> room_a{120, 340, 210};
       std::vector<int> room_b{};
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
- [ ] The bonus is stored in the original vector.
- [ ] The empty room dereferences no pointer.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
