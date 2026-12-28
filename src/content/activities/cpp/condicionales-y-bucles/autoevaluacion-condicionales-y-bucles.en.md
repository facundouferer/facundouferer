---
course: 'cpp'
lesson: 'condicionales-y-bucles'
slug: 'autoevaluacion-condicionales-y-bucles'
title: 'Self-assessment: Conditionals and loops'
description: 'Twelve questions on conditions, if and switch, while, do while and for, break and continue, and input validation.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Which condition is true only when `x` is between 1 and 10, both included?'
    options:
      - id: 'a'
        text: '`x >= 1 && x <= 10`'
      - id: 'b'
        text: '`x >= 1 || x <= 10`'
      - id: 'c'
        text: '`x > 1 && x < 10`'
      - id: 'd'
        text: '`x == 1 && x == 10`'
    correctOptionId: 'a'
    explanation: >-
      Both comparisons must hold at once, hence `&&`. With `||` every number
      satisfies it, and with `>` and `<` both 1 and 10 are left out.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'In `a && b`, if `a` is false, `b` is not evaluated.'
    correctAnswer: true
    explanation: >-
      `&&` and `||` evaluate left to right and stop as soon as the result is
      decided.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "Passed"
    code: |-
      #include <iostream>

      int main() {
          const int grade{9};

          if (grade >= 6) {
              std::cout << "Passed\n";
          } else if (grade >= 9) {
              std::cout << "Excellent\n";
          } else {
              std::cout << "Failed\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Excellent`'
      - id: 'b'
        text: '`Passed` and `Excellent`'
      - id: 'c'
        text: '`Passed`'
      - id: 'd'
        text: '`Failed`'
    correctOptionId: 'c'
    explanation: >-
      Only the first branch whose condition is true runs. For `Excellent` to be
      reachable, `grade >= 9` must be asked first.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program print?'
    # check: output "even"
    code: |-
      #include <iostream>

      int main() {
          const int n{8};

          std::cout << (n % 2 == 0 ? "even" : "odd") << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`odd`'
      - id: 'b'
        text: '`even`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'b'
    explanation: >-
      The conditional operator `condition ? a : b` yields `a` when the condition
      is true. The remainder of 8 by 2 is 0.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program print?'
    # check: output "middle"
    code: |-
      #include <iostream>

      int main() {
          const int option{2};

          switch (option) {
              case 1:
                  std::cout << "one\n";
                  break;
              case 2:
              case 3:
                  std::cout << "middle\n";
                  break;
              default:
                  std::cout << "other\n";
                  break;
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Nothing: `case 2` has no statements of its own.'
      - id: 'b'
        text: 'Only `other`.'
      - id: 'c'
        text: '`middle` and then `other`.'
      - id: 'd'
        text: 'Only `middle`.'
    correctOptionId: 'd'
    explanation: >-
      Two consecutive labels, such as `case 2` and `case 3`, share the same
      code, and `break` leaves the `switch` before reaching `default`.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'A `do while` runs its body at least once, even if the condition is false from the start.'
    correctAnswer: true
    explanation: >-
      `do while` checks the condition at the end of each pass. `while`, on the
      other hand, checks it before.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "4"
    code: |-
      #include <iostream>

      int main() {
          int n{1};
          int passes{0};

          while (n < 10) {
              n *= 2;
              ++passes;
          }
          std::cout << passes << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3`'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`16`'
    correctOptionId: 'b'
    explanation: >-
      `n` goes through 2, 4, 8 and 16: that is four passes. With `n` equal to 16
      the condition is false. The value shown is `passes`, not `n`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program print?'
    # check: output "1 2 4 5 "
    code: |-
      #include <iostream>

      int main() {
          for (int i{1}; i <= 8; ++i) {
              if (i == 3) {
                  continue;
              }
              if (i == 6) {
                  break;
              }
              std::cout << i << ' ';
          }
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 2`'
      - id: 'b'
        text: '`1 2 4 5 7 8`'
      - id: 'c'
        text: '`1 2 4 5`'
      - id: 'd'
        text: '`1 2 3 4 5`'
    correctOptionId: 'c'
    explanation: >-
      `continue` skips only the pass for 3 and `break` ends the loop on reaching
      6.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'The variable `i` declared in `for (int i{0}; i < 3; ++i)` can be used after the loop.'
    correctAnswer: false
    explanation: >-
      `i` only exists inside the loop: that is its scope. To use it afterwards
      it would have to be declared before the `for`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'The user types `4 6 stop 8`. What does the program print?'
    # check: output "10"
    # check-stdin: "4 6 stop 8\n"
    code: |-
      #include <iostream>

      int main() {
          int sum{0};
          int value{};

          while (std::cin >> value) {
              sum += value;
          }
          std::cout << sum << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`18`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`8`'
      - id: 'd'
        text: '`10`'
    correctOptionId: 'd'
    explanation: >-
      `std::cin >> value` is false when it cannot read a number, so the loop
      ends at `stop` and the 8 that follows is never read.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'This program does not compile when warnings are treated as errors. What is the underlying problem?'
    # check: error "parentheses"
    code: |-
      #include <iostream>

      int main() {
          int state{5};

          if (state = 0) {
              std::cout << "off\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`=` (assignment) was written where `==` (comparison) was meant.'
      - id: 'b'
        text: 'An `else` is missing after the `if`.'
      - id: 'c'
        text: 'An `int` cannot be used inside an `if`.'
      - id: 'd'
        text: '`state` should be `const`.'
    correctOptionId: 'a'
    explanation: >-
      `state = 0` assigns 0 and uses that value as the condition, which turns
      out false. The compiler warns because it is almost always a mistake.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'How many asterisks does `for (int i{0}; i < 5; ++i)` print when its body is a `std::cout` of one asterisk?'
    options:
      - id: 'a'
        text: '4'
      - id: 'b'
        text: '5'
      - id: 'c'
        text: '6'
      - id: 'd'
        text: 'Infinitely many'
    correctOptionId: 'b'
    explanation: >-
      `i` takes the values 0, 1, 2, 3 and 4: five passes. With `i <= 5` there
      would be six; that is the off-by-one mistake.
---
