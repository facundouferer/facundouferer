---
course: 'cpp'
lesson: 'variables-tipos-y-entrada'
slug: 'autoevaluacion-variables-tipos-y-entrada'
title: 'Self-assessment: Variables, types and input'
description: 'Twelve questions on types, brace initialization, const and auto, integer division, static_cast and reading with std::cin and std::getline.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Which type fits a price with decimals, such as `3.5`?'
    options:
      - id: 'a'
        text: '`int`'
      - id: 'b'
        text: '`char`'
      - id: 'c'
        text: '`double`'
      - id: 'd'
        text: '`bool`'
    correctOptionId: 'c'
    explanation: >-
      `double` stores numbers with decimals. `int` only takes whole numbers,
      `char` one character and `bool` true or false.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "A 1"
    code: |-
      #include <iostream>

      int main() {
          char letter{'A'};
          bool active{true};

          std::cout << letter << ' ' << active << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`A 1`'
      - id: 'b'
        text: '`A true`'
      - id: 'c'
        text: '`65 1`'
      - id: 'd'
        text: '`letter active`'
    correctOptionId: 'a'
    explanation: >-
      A `char` is shown as a character and, by default, a `bool` is shown as `1`
      or `0`, not as `true` or `false`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What happens when this program is compiled?'
    # check: error "3.9"
    code: |-
      int main() {
          int total{3.9};
          return total;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'It compiles and `total` is 3.'
      - id: 'b'
        text: 'It does not compile: braces reject the conversion that would lose the decimals.'
      - id: 'c'
        text: 'It compiles and `total` is 4, because it is rounded.'
      - id: 'd'
        text: 'It compiles and `total` becomes a `double`.'
    correctOptionId: 'b'
    explanation: >-
      Brace initialization rejects conversions that lose information. With
      `int total = 3.9;` the value would be silently truncated to 3.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'The declaration `int counter{};` leaves `counter` with the value `0`.'
    correctAnswer: true
    explanation: >-
      Empty braces give a known initial value. With no initialization at all, a
      local `int` would have an indeterminate value.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'This program does not compile. Why?'
    # check: error "limit"
    code: |-
      int main() {
          const int limit{10};
          limit = 20;
          return limit;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Because `limit` must be initialized with `=`.'
      - id: 'b'
        text: 'Because `return` cannot return a constant.'
      - id: 'c'
        text: 'Because an `int` variable cannot hold 20.'
      - id: 'd'
        text: 'Because `limit` is `const` and cannot be modified.'
    correctOptionId: 'd'
    explanation: >-
      `const` declares a value that will not change. Trying to assign another
      one is a compile error.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'A variable declared with `auto` can change its type when another value is assigned to it.'
    correctAnswer: false
    explanation: >-
      `auto` only asks the compiler to deduce the type from the initial value.
      After that, the type is still fixed.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "3\n2"
    code: |-
      #include <iostream>

      int main() {
          const int candies{14};
          const int kids{4};

          std::cout << candies / kids << '\n';
          std::cout << candies % kids << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3.5` and `2`'
      - id: 'b'
        text: '`4` and `2`'
      - id: 'c'
        text: '`3` and `2`'
      - id: 'd'
        text: '`3` and `0.5`'
    correctOptionId: 'c'
    explanation: >-
      Between two integers the division is integer: 14 / 4 is 3, with no
      rounding. `%` gives the remainder, which is 2.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program print?'
    # check: output "4.5"
    code: |-
      #include <iostream>

      int main() {
          const int sum{9};
          const int count{2};

          std::cout << static_cast<double>(sum) / count << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`4`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`4.0`'
      - id: 'd'
        text: '`4.5`'
    correctOptionId: 'd'
    explanation: >-
      `static_cast<double>` converts `sum` before dividing, so the division is
      no longer integer.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'The user types `Ana Torres` and presses Enter. What does the program print?'
    # check: output "Ana"
    # check-stdin: "Ana Torres\n"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          std::string name{};
          std::cin >> name;
          std::cout << name << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Ana`'
      - id: 'b'
        text: '`Ana Torres`'
      - id: 'c'
        text: '`Torres`'
      - id: 'd'
        text: 'An empty line.'
    correctOptionId: 'a'
    explanation: >-
      `>>` stops at whitespace, so it only takes the first word. To read the
      whole line you use `std::getline`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'With the input `25`, Enter and then `Lima`, this program shows an empty city. How is it fixed?'
    # check: prints " (25)"
    # check-stdin: "25\nLima\n"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          int age{};
          std::string city{};
          std::cin >> age;
          std::getline(std::cin, city);
          std::cout << city << " (" << age << ")\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'By declaring `age` as `std::string`.'
      - id: 'b'
        text: 'By using `std::getline(std::cin >> std::ws, city);`.'
      - id: 'c'
        text: 'By declaring `city` with `auto`.'
      - id: 'd'
        text: 'By printing `city` after `age`.'
    correctOptionId: 'b'
    explanation: >-
      After `>>` the line break is still pending and `getline` reads an empty
      line. `std::ws` skips that whitespace before reading.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'If an `int` goes past its maximum value, C++ guarantees that it starts again from the minimum.'
    correctAnswer: false
    explanation: >-
      Going past the maximum of an `int` is undefined behavior: the standard
      guarantees nothing. For very large numbers there is `long long`.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'What does this program print?'
    # check: output "17"
    code: |-
      #include <iostream>

      int main() {
          int points{10};
          points += 5;
          points *= 2;
          points /= 4;
          ++points;
          points += 9;

          std::cout << points << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`16`'
      - id: 'b'
        text: '`18`'
      - id: 'c'
        text: '`17`'
      - id: 'd'
        text: '`17.5`'
    correctOptionId: 'c'
    explanation: >-
      Step by step: 15, 30, 7 (integer division of 30 by 4), 8 with `++` and 17
      after adding 9.
---
