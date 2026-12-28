---
course: 'cpp'
lesson: 'funciones-y-referencias'
slug: 'cronometro-en-varios-archivos'
title: 'Training stopwatch split into files'
description: 'Program split into header and source that tidies up times in minutes and seconds and computes what is left to reach a goal.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Separate declarations into a header and definitions into a source file.'
  - 'Choose between passing by value, by reference and by constant reference.'
  - 'Use a default argument.'
requirements:
  - 'Create duration.hpp with #pragma once, duration.cpp with the definitions and main.cpp with the main function.'
  - 'The function void normalize(int& minutes, int& seconds) moves the spare seconds into minutes, leaving fewer than 60 seconds.'
  - 'The function int in_seconds(int minutes, int seconds = 0) returns the total in seconds.'
  - 'The function void show(const std::string& label, int minutes, int seconds) writes the label, a colon and the values with min and s.'
  - 'In main start from 3 minutes and 135 seconds: show Recorded, normalize, show Adjusted, and then Total:, 10 min goal: and Remaining: in seconds.'
  - 'The output matches the example exactly.'
  - 'It compiles without warnings with g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp duration.cpp -o program.'
exampleOutput: |
  $ ./program
  Recorded: 3 min 135 s
  Adjusted: 5 min 15 s
  Total: 315 s
  10 min goal: 600 s
  Remaining: 285 s
extensionChallenges:
  - 'Overload show so that it takes only the label and the total seconds.'
  - 'Read the recorded time from the keyboard.'
deliveryTips:
  - 'Your own headers are included with quotes and standard ones with angle brackets.'
  - 'If you compile only main.cpp, the linker will say the definitions are missing.'
---

## Context

A swimming club writes times down as the watch shows them, sometimes with more than 59 seconds. It wants a program that tidies them up and says what is left to reach the goal of the session.

## Instructions

1. Write the three files. This is the starting point of `duration.hpp`:

   ```cpp
   #pragma once
   #include <string>

   // declare the three functions here
   ```

2. Compile with the command of the course. The program must **compile without warnings**:

   ```bash
   g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp duration.cpp -o program
   ```

3. Run it and compare with the example output.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] `normalize` modifies the variables of `main`.
- [ ] The label is received by constant reference.
- [ ] It compiles without warnings with `-std=c++20 -Wall -Wextra -Wpedantic`.
