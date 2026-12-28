---
course: 'cpp'
lesson: 'cadenas-y-vectores'
slug: 'autoevaluacion-cadenas-y-vectores'
title: 'Self-assessment: Strings and vectors'
description: 'Twelve questions on std::string, std::vector, the difference between [] and at, the range-based for and passing collections.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does this program print?'
    # check: output "8 s"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          std::string text{"sun"};
          text += " & sea";

          std::cout << text.size() - 1 << ' ' << text[0] << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`9 s`'
      - id: 'b'
        text: '`8 s`'
      - id: 'c'
        text: '`8 u`'
      - id: 'd'
        text: '`6 s`'
    correctOptionId: 'b'
    explanation: >-
      `+=` concatenates and the result, `sun & sea`, has 9 characters counting
      the spaces; minus 1 is 8. Positions start at 0.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "gra"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          const std::string word{"program"};

          std::cout << word.substr(3, 3) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`ogr`'
      - id: 'b'
        text: '`gr`'
      - id: 'c'
        text: '`gra`'
      - id: 'd'
        text: '`ram`'
    correctOptionId: 'c'
    explanation: >-
      `substr(start, count)` copies 3 characters starting at position 3. The
      second number is a count, not the end position.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`find` returns `std::string::npos` when it does not find the text it looks for.'
    correctAnswer: true
    explanation: >-
      That is why the result is compared with `std::string::npos` before using
      the position.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program print?'
    # check: output "2 5"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          const std::vector<int> a{5, 0};
          const std::vector<int> b(5, 0);

          std::cout << a.size() << ' ' << b.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`5 5`'
      - id: 'b'
        text: '`2 2`'
      - id: 'c'
        text: '`5 2`'
      - id: 'd'
        text: '`2 5`'
    correctOptionId: 'd'
    explanation: >-
      With braces, the values are the elements: 5 and 0. With parentheses,
      `(5, 0)` means five elements with the value 0.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program print?'
    # check: output "1 9 3"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> v{1, 2};
          v.push_back(3);
          v.push_back(4);
          v.pop_back();
          v[1] = 9;

          std::cout << v.front() << ' ' << v.at(1) << ' ' << v.back() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 9 3`'
      - id: 'b'
        text: '`1 2 4`'
      - id: 'c'
        text: '`1 9 4`'
      - id: 'd'
        text: '`9 2 3`'
    correctOptionId: 'a'
    explanation: >-
      3 and 4 are added, `pop_back` removes the 4 and `v[1] = 9` replaces the
      second element, because indexes start at 0.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What is the difference between `v[i]` and `v.at(i)`?'
    options:
      - id: 'a'
        text: '`v[i]` counts from 1 and `v.at(i)` from 0.'
      - id: 'b'
        text: '`at` checks that the index exists; `[]` checks nothing.'
      - id: 'c'
        text: '`[]` grows the vector if the index does not exist; `at` does not.'
      - id: 'd'
        text: '`at` returns a copy of the whole vector.'
    correctOptionId: 'b'
    explanation: >-
      With an invalid index, `at` stops the program with a clear error, while
      `[]` has undefined behavior. Neither of them adds elements.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What is the problem with this program?'
    # check: skip "undefined behavior"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          const std::vector<int> v{7, 8, 9};

          for (std::size_t i{0}; i <= v.size(); ++i) {
              std::cout << v[i] << ' ';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'A `const` vector cannot be read with `[]`.'
      - id: 'b'
        text: 'The loop skips the first element.'
      - id: 'c'
        text: 'The last pass reads outside the vector: the behavior is undefined.'
      - id: 'd'
        text: 'It does not compile because `i` is not an `int`.'
    correctOptionId: 'c'
    explanation: >-
      The last valid index is `size() - 1`, so the condition must be
      `i < v.size()`. `std::size_t` is precisely the type of indexes.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program print?'
    # check: output "2 4 6"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> v{1, 2, 3};

          for (int& x : v) {
              x *= 2;
          }
          std::cout << v[0] << ' ' << v[1] << ' ' << v[2] << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 2 3`'
      - id: 'b'
        text: '`2 4 3`'
      - id: 'c'
        text: '`1 4 6`'
      - id: 'd'
        text: '`2 4 6`'
    correctOptionId: 'd'
    explanation: >-
      `int& x` is a reference to each element, so the vector changes. With
      `int x` a copy would be modified and you would see `1 2 3`.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'In `for (const auto& x : v)` each element is copied before being read.'
    correctAnswer: false
    explanation: >-
      The constant reference reads the element without copying it and without
      allowing changes. The one that copies is `for (int x : v)`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program print if no number arrives on the input?'
    # check: output "No data"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> values{};
          int item{};
          while (std::cin >> item) {
              values.push_back(item);
          }

          if (values.empty()) {
              std::cout << "No data\n";
          } else {
              std::cout << values.back() << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`No data`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: 'An empty line.'
      - id: 'd'
        text: 'Nothing: it stays in the loop forever.'
    correctOptionId: 'a'
    explanation: >-
      The read fails at once, the vector stays empty and `empty()` is true.
      Checking it avoids calling `back` on an empty vector.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'If `v` is empty, `v.size() - 1` is `-1`.'
    correctAnswer: false
    explanation: >-
      `size()` is an unsigned type, so the subtraction does not give a negative
      number but a huge one. Check `empty()` first.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'A function takes a `std::vector<std::string>` only to show it. How should the parameter be declared?'
    options:
      - id: 'a'
        text: '`std::vector<std::string> names`'
      - id: 'b'
        text: '`const std::vector<std::string>& names`'
      - id: 'c'
        text: '`std::vector<std::string>& names`'
      - id: 'd'
        text: '`std::string names`'
    correctOptionId: 'b'
    explanation: >-
      The constant reference avoids copying the whole collection and guarantees
      that it is not modified.
---
