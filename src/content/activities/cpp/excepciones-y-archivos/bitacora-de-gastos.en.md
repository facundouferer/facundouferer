---
course: 'cpp'
lesson: 'excepciones-y-archivos'
slug: 'bitacora-de-gastos'
title: 'Expense log in a file'
description: 'Program that stores expenses in a file, rejects invalid amounts with a custom exception and handles a file that does not exist.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 55
objectives:
  - 'Write and read a text file checking that it opened.'
  - 'Define a custom exception derived from std::runtime_error.'
  - 'Catch by constant reference and keep running.'
requirements:
  - 'The class InvalidExpense derives from std::runtime_error and its message is invalid expense: followed by the item.'
  - 'record(path, item, amount) throws InvalidExpense if the amount is not positive; otherwise it appends a line with item and amount to the file.'
  - 'add_up(path) throws std::runtime_error with could not open and the path if it fails; otherwise it shows each expense with a dash and returns the total.'
  - 'At the start, empty expenses.txt by opening it with an ofstream without append mode.'
  - 'Try to record bread 1200, cinema 0 and ticket 800; for each one show recorded and the item, or the message of the exception.'
  - 'Add up expenses.txt and show Total:, then try to add up old.txt, which does not exist, showing the message of the exception.'
  - 'The output matches the example exactly and it compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program.'
exampleOutput: |
  $ ./program
  recorded bread
  invalid expense: cinema
  recorded ticket
  - bread: 1200
  - ticket: 800
  Total: 2000
  could not open old.txt
extensionChallenges:
  - 'Remove the line that empties the file and run twice to see the expenses pile up.'
  - 'Also reject an empty item.'
deliveryTips:
  - 'Compute the total into a variable before showing the label, so it does not mix with the lines of each expense.'
  - 'Items are a single word, so you can read them with >>.'
---

## Context

Someone wants to keep their expenses in a file so they are not lost when the program closes, without one badly entered value stopping it.

## Instructions

1. Write `program.cpp` starting from this skeleton:

   ```cpp
   #include <fstream>
   #include <iostream>
   #include <stdexcept>
   #include <string>

   // define the exception, record and add_up

   int main() {
       // empty the file, record and add up
       return 0;
   }
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic program.cpp -o program
   ```

3. Run it from a folder where `old.txt` does not exist and compare with the example output.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] An invalid expense is not written to the file and does not stop the program.
- [ ] Exceptions are caught by `const&`.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
