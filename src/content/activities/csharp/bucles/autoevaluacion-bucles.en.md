---
course: 'csharp'
lesson: 'bucles'
slug: 'autoevaluacion-bucles'
title: 'Self-assessment: Loops'
description: 'Eleven questions about while, do while, for and foreach, accumulators, break and continue, nested loops and off-by-one errors.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "0"
    prompt: 'What does this program print?'
    code: |-
      int n = 10;
      int rounds = 0;

      while (n < 5)
      {
          rounds++;
          n++;
      }

      Console.WriteLine(rounds);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`10`'
    correctOptionId: 'c'
    explanation: >-
      `while` checks the condition before each round. `10 < 5` is false from the
      start, so the block never runs.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'The block of a `do while` runs at least once, even if the condition is false.'
    correctAnswer: true
    explanation: >-
      `do while` checks the condition after the block. That makes it natural for
      asking for a value until it is valid.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "2 4 6 8 "
    prompt: 'What does this program print?'
    code: |-
      for (int i = 2; i < 10; i += 2)
      {
          Console.Write($"{i} ");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`2 4 6 8`'
      - id: 'b'
        text: '`2 4 6 8 10`'
      - id: 'c'
        text: '`4 6 8 10`'
      - id: 'd'
        text: '`2 3 4 5 6 7 8 9`'
    correctOptionId: 'a'
    explanation: >-
      `i` starts at 2 and moves in steps of 2. When it reaches 10, `10 < 10` is
      false and the loop ends without printing it.
  - kind: 'single-choice'
    id: 'q4'
    # check: prints "4"
    prompt: 'This program should add 1 through 4, which is 10, but it prints `4`. What is the error?'
    code: |-
      for (int i = 1; i <= 4; i++)
      {
          int sum = 0;
          sum += i;
          if (i == 4)
          {
              Console.WriteLine(sum);
          }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'The condition should be `i < 4` instead of `i <= 4`.'
      - id: 'b'
        text: 'The counter should start at 0 instead of 1.'
      - id: 'c'
        text: 'A `continue` is missing after adding.'
      - id: 'd'
        text: '`sum` is declared inside the loop and resets on every round.'
    correctOptionId: 'd'
    explanation: >-
      The accumulator must be declared and initialized before the `for`. Inside,
      every round starts again from 0 and only the last value is left.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "3"
    prompt: 'What does this program print?'
    code: |-
      string word = "banana";
      int count = 0;

      foreach (char letter in word)
      {
          if (letter == 'a')
          {
              count++;
          }
      }

      Console.WriteLine(count);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`6`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'b'
    explanation: >-
      `foreach` visits the six characters one by one and the counter only goes
      up on the three `a`s.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "1\n2\n4"
    prompt: 'What does this program print?'
    code: |-
      for (int n = 1; n <= 10; n++)
      {
          if (n == 3)
          {
              continue;
          }
          if (n == 5)
          {
              break;
          }
          Console.WriteLine(n);
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`, `2` and `3`'
      - id: 'b'
        text: '`1`, `2`, `4` and `5`'
      - id: 'c'
        text: '`1`, `2` and `4`'
      - id: 'd'
        text: '`1` and `2`'
    correctOptionId: 'c'
    explanation: >-
      `continue` skips only the round for 3. At 5, `break` leaves the loop
      before reaching the `WriteLine`.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'A `break` inside the inner loop also ends the outer loop.'
    correctAnswer: false
    explanation: >-
      `break` only leaves the closest loop. The outer one goes on with its next
      round.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "##\n##\n##"
    prompt: 'What does this program print?'
    code: |-
      for (int row = 1; row <= 3; row++)
      {
          for (int col = 1; col <= 2; col++)
          {
              Console.Write('#');
          }
          Console.WriteLine();
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Three lines with `##` each.'
      - id: 'b'
        text: 'Two lines with `###` each.'
      - id: 'c'
        text: 'One line with `######`.'
      - id: 'd'
        text: 'Six lines with `#` each.'
    correctOptionId: 'a'
    explanation: >-
      The inner loop completes its two rounds on each round of the outer one,
      and `WriteLine` ends the line three times.
  - kind: 'true-false'
    id: 'q9'
    # check: output "End 3"
    prompt: 'This program prints `End 0`.'
    code: |-
      int i;

      for (i = 0; i < 3; i++);

      Console.WriteLine($"End {i}");
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      The `;` is the empty body of the `for`, which still does its three rounds.
      When it ends, `i` is 3 and `End 3` is printed.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'You must read lines until `exit` is typed, without knowing how many there will be, and read at least one. Which loop states the intent best?'
    options:
      - id: 'a'
        text: '`for` with a fixed counter'
      - id: 'b'
        text: '`foreach` over a string'
      - id: 'c'
        text: 'Two nested `for`s'
      - id: 'd'
        text: '`do while`'
    correctOptionId: 'd'
    explanation: >-
      The body must run once before what was read can be checked, and the number
      of rounds is not known.
  - kind: 'true-false'
    id: 'q11'
    # check: output "7"
    prompt: 'This program prints `7`.'
    code: |-
      int number = 124;
      int sum = 0;

      while (number > 0)
      {
          sum += number % 10;
          number /= 10;
      }

      Console.WriteLine(sum);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `% 10` takes the last digit and `/= 10` removes it: 4 + 2 + 1 = 7. The
      loop ends when `number` reaches 0.
---
