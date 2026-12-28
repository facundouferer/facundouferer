---
course: 'cpp'
lesson: 'punteros-inteligentes'
slug: 'central-de-sensores'
title: 'Sensor hub of a warehouse'
description: 'Program that creates different sensors with a unique_ptr factory and watches shared data with shared_ptr and weak_ptr.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Store polymorphic objects with a single owner.'
  - 'Write a factory function that returns a unique_ptr.'
  - 'Count owners with shared_ptr and detect that an object no longer exists with weak_ptr.'
requirements:
  - 'The struct Sensor has a virtual destructor and a pure void report() const; Thermometer (degrees) and Door (open or not) derive from it.'
  - 'report() writes one line: Thermometer shows Temperature and its degrees; Door shows Door open or Door closed.'
  - 'std::unique_ptr<Sensor> create(char type) returns a Thermometer of 22 degrees for t; for another letter, a Door, open only if the letter is o.'
  - 'Traverse the text toc, create each sensor, store it in a vector of unique_ptr and call report() on each one.'
  - 'In a block create the text Warehouse with make_shared, make a second copy of the shared_ptr, keep a weak_ptr outside the block and show Owners of Warehouse: with use_count().'
  - 'After the block show Place released if the weak_ptr expired, or Place in use.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  Temperature 22
  Door open
  Door closed
  Owners of Warehouse: 2
  Place released
extensionChallenges:
  - 'Add a smoke sensor and its letter in the factory.'
  - 'Write a function that takes const Sensor& and calls report().'
deliveryTips:
  - 'Mark each report() of the derived types with override.'
  - 'Do not write delete: each smart pointer frees what it owns.'
---

## Context

The hub of a warehouse builds its sensor list from a code of letters and shows the name of the place on a panel that must not keep it alive.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <iostream>
   #include <memory>
   #include <string>
   #include <vector>

   struct Sensor {
       // virtual destructor and pure report
   };

   // define Thermometer, Door and the factory

   int main() {
       // create the sensors and show the reports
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
- [ ] Neither `new` nor `delete` appears.
- [ ] The `weak_ptr` adds no owners.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
