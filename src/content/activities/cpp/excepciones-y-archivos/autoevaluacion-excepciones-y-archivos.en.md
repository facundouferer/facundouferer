---
course: 'cpp'
lesson: 'excepciones-y-archivos'
slug: 'autoevaluacion-excepciones-y-archivos'
title: 'Self-assessment: Exceptions and files'
description: 'Twelve questions on throw, try and catch, standard and custom exceptions, stack unwinding, and reading and writing files.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What happens when a `throw` runs?'
    options:
      - id: 'a'
        text: 'A message is shown and the function continues on the next line.'
      - id: 'b'
        text: 'The normal flow is abandoned and control jumps to the first compatible `catch`.'
      - id: 'c'
        text: 'The function returns zero.'
      - id: 'd'
        text: 'The program always ends, even if there is a `catch`.'
    correctOptionId: 'b'
    explanation: >-
      The `catch` can be in the same function or in one that called it. The
      program ends only if nobody catches.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "A\nC\nD"
    code: |-
      #include <iostream>
      #include <stdexcept>

      int main() {
          try {
              std::cout << "A\n";
              throw std::runtime_error{"failure"};
              std::cout << "B\n";
          } catch (const std::runtime_error&) {
              std::cout << "C\n";
          }
          std::cout << "D\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`A`, `B`, `C` and `D`'
      - id: 'b'
        text: '`A` and `C`'
      - id: 'c'
        text: '`A`, `C` and `D`'
      - id: 'd'
        text: '`C` and `D`'
    correctOptionId: 'c'
    explanation: >-
      `throw` jumps to the `catch`, so `B` is not printed. After handling the
      error, the program continues after the `try`/`catch` block.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "close caught"
    code: |-
      #include <iostream>
      #include <stdexcept>

      struct Record {
          ~Record() { std::cout << "close "; }
      };

      void fail_now() {
          const Record record{};
          throw std::runtime_error{"x"};
      }

      int main() {
          try {
              fail_now();
          } catch (const std::exception&) {
              std::cout << "caught\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`caught close`'
      - id: 'b'
        text: '`caught`, because the destructor never runs.'
      - id: 'c'
        text: '`close`, because the `catch` does not catch a `runtime_error`.'
      - id: 'd'
        text: '`close caught`'
    correctOptionId: 'd'
    explanation: >-
      Before entering the `catch`, the local objects of the blocks being left
      are destroyed. `runtime_error` derives from `std::exception`.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Exceptions should be caught by constant reference.'
    correctAnswer: true
    explanation: >-
      Catching by value copies the exception and may slice it if it is of a
      derived type.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program print?'
    # check: output "range"
    code: |-
      #include <iostream>
      #include <stdexcept>
      #include <vector>

      int main() {
          const std::vector<int> v{1, 2};
          try {
              std::cout << v.at(2) << '\n';
          } catch (const std::out_of_range&) {
              std::cout << "range\n";
          } catch (const std::exception&) {
              std::cout << "other\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`range`'
      - id: 'b'
        text: '`other`'
      - id: 'c'
        text: '`range` and `other`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'a'
    explanation: >-
      Index 2 does not exist, so `at` throws `std::out_of_range`. Only the first
      compatible `catch` runs.
  - kind: 'true-false'
    id: 'q6'
    prompt: '`catch` blocks should be ordered from the most general to the most specific.'
    correctAnswer: false
    explanation: >-
      It is the other way round. If `std::exception` goes first, it also catches
      the derived types and the specific `catch` blocks are never reached.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "missing 30"
    code: |-
      #include <iostream>
      #include <stdexcept>
      #include <string>

      class Missing : public std::runtime_error {
      public:
          explicit Missing(int n)
              : std::runtime_error{"missing " + std::to_string(n)} {}
      };

      int main() {
          try {
              throw Missing{30};
          } catch (const std::runtime_error& error) {
              std::cout << error.what() << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`30`'
      - id: 'b'
        text: '`Missing`'
      - id: 'c'
        text: '`missing 30`'
      - id: 'd'
        text: 'Nothing: a `catch` of `runtime_error` does not catch a `Missing`.'
    correctOptionId: 'c'
    explanation: >-
      `Missing` is a `std::runtime_error` by inheritance, and `what()` returns
      the text the base received.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'When is a file opened with `std::ofstream out{path};` closed?'
    options:
      - id: 'a'
        text: 'Only when the program ends.'
      - id: 'b'
        text: 'When `out` is destroyed, for example on leaving its block.'
      - id: 'c'
        text: 'Never, unless `delete` is called.'
      - id: 'd'
        text: 'After each `<<`.'
    correctOptionId: 'b'
    explanation: >-
      File streams apply RAII: their destructor closes the file.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program print?'
    # check: output "two"
    code: |-
      #include <fstream>
      #include <iostream>
      #include <string>

      int main() {
          {
              std::ofstream out{"note.txt"};
              out << "one\n";
          }
          {
              std::ofstream out{"note.txt"};
              out << "two\n";
          }
          std::ifstream in{"note.txt"};
          std::string line{};
          while (std::getline(in, line)) {
              std::cout << line << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`one` and `two`'
      - id: 'b'
        text: '`one`'
      - id: 'c'
        text: '`two`'
      - id: 'd'
        text: 'Nothing.'
    correctOptionId: 'c'
    explanation: >-
      Opening an `ofstream` erases the previous contents. To append at the end
      you use `std::ios::app`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program print if `absent.txt` does not exist?'
    # check: output "could not open"
    code: |-
      #include <fstream>
      #include <iostream>

      int main() {
          std::ifstream in{"absent.txt"};
          if (!in) {
              std::cout << "could not open\n";
              return 0;
          }
          std::cout << "opened\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`could not open`'
      - id: 'b'
        text: '`opened`'
      - id: 'c'
        text: 'Nothing: an exception is thrown automatically.'
      - id: 'd'
        text: 'Nothing: `ifstream` creates the file and ends.'
    correctOptionId: 'a'
    explanation: >-
      The stream is left in an error state and is false in an `if`. It throws
      nothing by itself, which is why opening must be checked.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'A destructor must not throw exceptions.'
    correctAnswer: true
    explanation: >-
      Destructors also run during stack unwinding, and they should only release
      things without throwing.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'What happens if a function marked `noexcept` lets an exception escape?'
    options:
      - id: 'a'
        text: 'The exception is ignored and the program continues.'
      - id: 'b'
        text: 'The program ends.'
      - id: 'c'
        text: 'The first `catch` of the caller handles it.'
      - id: 'd'
        text: 'The function returns a default value.'
    correctOptionId: 'b'
    explanation: >-
      `noexcept` is a promise. If it is broken, the program ends instead of
      propagating the exception.
---
