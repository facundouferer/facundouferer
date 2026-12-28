---
course: 'cpp'
lesson: 'copia-y-movimiento'
slug: 'pizarra-de-trazos'
title: 'A board that is copied and moved'
description: 'Class that manages its strokes by hand and applies the rule of five so that copies are independent and moving empties the source.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 60
objectives:
  - 'Apply the rule of five to a class that manages a resource.'
  - 'Check that a copy is independent.'
  - 'Move a resource leaving the source in a safe state.'
requirements:
  - 'The class Board stores a std::string* created with new in the constructor and frees it in the destructor.'
  - 'Define the copy constructor, the move constructor with std::exchange and noexcept, and an assignment that takes its parameter by value and swaps.'
  - 'Offer draw(char), which does nothing if the board has no resource; text() const, which returns empty text in that case; and empty() const.'
  - 'A function show writes the name, a colon and the strokes in square brackets, or no board.'
  - 'Draw / and o on original; copy it and draw x on the copy; show both. Move original into target and show target and original.'
  - 'Assign copy to original, draw + on original and show original and copy.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  original: [/o]
  copy: [/ox]
  target: [/o]
  original: no board
  original: [/ox+]
  copy: [/ox]
extensionChallenges:
  - 'Replace the raw pointer with std::unique_ptr and see which operations are no longer needed.'
  - 'Show a message in each special operation to see when it is called.'
deliveryTips:
  - 'The copy must create a new text, not copy the pointer.'
  - 'After moving, the source can be used again only because you assign it another value.'
---

## Context

A drawing app duplicates boards and also hands them over from one window to another. The two gestures must behave differently.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <string>
   #include <utility>

   class Board {
   public:
       // the five operations and the interface

   private:
       std::string* strokes_;
   };

   int main() {
       // follow the steps of the instructions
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
- [ ] The five operations are defined.
- [ ] No object frees the same text twice.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
