---
course: 'cpp'
lesson: 'constructores-y-raii'
slug: 'turnos-de-laboratorio'
title: 'Shifts of a lab'
description: 'Program where each shift opens in the constructor and closes by itself in the destructor, to watch the order of construction and destruction.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Write constructors with initializer lists and delegation.'
  - 'Predict when each destructor runs.'
  - 'Apply the rule of zero with a std::vector member.'
requirements:
  - 'The class Shift takes person and minutes; if the minutes are not positive it uses 15. When built it shows Open shift of, the person and the minutes in parentheses.'
  - 'An explicit constructor that takes only the person delegates to the previous one with 30 minutes.'
  - 'The destructor shows Close shift of and the person.'
  - 'Store the readings in a private std::vector<int>, with void record(int value) and count() const.'
  - 'In main first create the shift of Ada. Then call a function practice that opens the shift of Bruno with -5 minutes, records 7 and 9 and shows Readings:.'
  - 'Next, in an inner block, open the shift of Carla with 10 minutes and show its readings; outside the block show End of day.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  Open shift of Ada (30 min)
  Open shift of Bruno (15 min)
  Readings: 2
  Close shift of Bruno
  Open shift of Carla (10 min)
  Readings: 0
  Close shift of Carla
  End of day
  Close shift of Ada
extensionChallenges:
  - 'Show in the destructor how many readings the shift had.'
  - 'Add another shift after Ada and predict the closing order before running.'
deliveryTips:
  - 'Do not call the destructor by hand: it runs by itself on leaving the block.'
  - 'Write the initializer list in the same order as you declare the members.'
---

## Context

In a shared lab, nobody must forget to close their shift. If closing lives in the destructor, it always happens.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <string>
   #include <vector>

   class Shift {
       // constructors, destructor and members
   };

   int main() {
       // open the shifts as the instructions say
       return 0;
   }
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program
   ```

3. Before running, write down the order in which you expect the closings and compare.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The members are initialized in the constructor list.
- [ ] There is no `new` or `delete`.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
