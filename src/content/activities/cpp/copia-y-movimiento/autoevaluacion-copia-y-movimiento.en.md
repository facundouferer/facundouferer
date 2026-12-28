---
course: 'cpp'
lesson: 'copia-y-movimiento'
slug: 'autoevaluacion-copia-y-movimiento'
title: 'Self-assessment: Copy and move'
description: 'Twelve questions on copying and moving, std::move, rvalue references, the five special operations and the rules of zero and five.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does `std::move(a)` do by itself?'
    options:
      - id: 'a'
        text: 'It relocates the object to another memory address.'
      - id: 'b'
        text: 'It turns `a` into an expression that can be moved from.'
      - id: 'c'
        text: 'It destroys `a` immediately.'
      - id: 'd'
        text: 'It creates an independent copy of `a`.'
    correctOptionId: 'b'
    explanation: >-
      It moves nothing: it only lets the move constructor or the move assignment
      be chosen.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "2 3"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> a{1, 2};
          std::vector<int> b{a};
          b.push_back(3);

          std::cout << a.size() << ' ' << b.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3 3`'
      - id: 'b'
        text: '`0 3`'
      - id: 'c'
        text: '`2 2`'
      - id: 'd'
        text: '`2 3`'
    correctOptionId: 'd'
    explanation: >-
      `b{a}` copies: they are two independent vectors and adding to `b` does not
      change `a`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "1 6"
    code: |-
      #include <iostream>
      #include <memory>
      #include <utility>

      int main() {
          auto first = std::make_unique<int>(6);
          const auto second = std::move(first);

          std::cout << (first == nullptr) << ' ' << *second << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 6`'
      - id: 'b'
        text: '`0 6`'
      - id: 'c'
        text: '`1 0`'
      - id: 'd'
        text: '`6 6`'
    correctOptionId: 'a'
    explanation: >-
      `unique_ptr` is guaranteed to be null after being moved from. The true
      comparison is printed as 1.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'After moving a `std::string`, you can assume the original was left empty.'
    correctAnswer: false
    explanation: >-
      It is left valid but with an unspecified value: it can be destroyed or
      assigned another value, not assumed to contain anything. The guarantee of
      being null belongs to `unique_ptr`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program print?'
    # check: output "L R R"
    code: |-
      #include <iostream>
      #include <string>
      #include <utility>

      void kind_of(const std::string&) { std::cout << 'L'; }
      void kind_of(std::string&&) { std::cout << 'R'; }

      int main() {
          std::string s{"x"};
          kind_of(s);
          std::cout << ' ';
          kind_of(std::string{"y"});
          std::cout << ' ';
          kind_of(std::move(s));
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`L L R`'
      - id: 'b'
        text: '`L R R`'
      - id: 'c'
        text: '`R R R`'
      - id: 'd'
        text: '`L R L`'
    correctOptionId: 'b'
    explanation: >-
      `s` has a name: it is an lvalue. The temporary and `std::move(s)` are
      rvalues and go to the `&&` overload.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What are the five operations of the rule of five?'
    options:
      - id: 'a'
        text: 'Default constructor, destructor, copy, move and `swap`.'
      - id: 'b'
        text: 'Destructor, copy constructor, copy assignment, move constructor and move assignment.'
      - id: 'c'
        text: 'Constructor, destructor, `new`, `delete` and `std::move`.'
      - id: 'd'
        text: 'Copy constructor, move constructor, `get`, `reset` and destructor.'
    correctOptionId: 'b'
    explanation: >-
      A class that manages a resource by hand defines them. The default
      constructor is not part of the rule.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does `std::exchange(other.value_, nullptr)` return and do?'
    options:
      - id: 'a'
        text: 'It returns `nullptr` and frees the previous pointer.'
      - id: 'b'
        text: 'It swaps the two whole `Box` objects.'
      - id: 'c'
        text: 'It returns the previous pointer and leaves `nullptr` in the source.'
      - id: 'd'
        text: 'It returns a new copy of the pointed integer.'
    correctOptionId: 'c'
    explanation: >-
      The destination takes the resource and the source is left without it, so
      its destructor does not free it.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'This class defines a destructor, but not the copy operations. What is the risk of `Box b{a};`?'
    # check: skip "undefined behavior: double delete"
    code: |-
      class Box {
      public:
          Box() : value_{new int{1}} {}
          ~Box() { delete value_; }

      private:
          int* value_;
      };

      int main() {
          Box a{};
          Box b{a};
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Both objects own the same pointer and it is freed twice.'
      - id: 'b'
        text: 'It does not compile, because defining a destructor forbids copying.'
      - id: 'c'
        text: '`b` is left with a null pointer.'
      - id: 'd'
        text: 'None: the compiler copies the integer too.'
    correctOptionId: 'a'
    explanation: >-
      The generated copy copies the pointer, not the integer. Both destructors
      `delete` the same thing: undefined behavior.
  - kind: 'true-false'
    id: 'q9'
    prompt: '`std::move` on a `const` object ends up copying it.'
    correctAnswer: true
    explanation: >-
      Resources cannot be taken out of a constant object, so the copy is used.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'A function ends by returning its local variable `result`. What should be written?'
    options:
      - id: 'a'
        text: '`return std::move(result);`'
      - id: 'b'
        text: '`return &result;`'
      - id: 'c'
        text: '`return result;`'
      - id: 'd'
        text: '`delete result;`'
    correctOptionId: 'c'
    explanation: >-
      `return result;` already allows the copy to be avoided or a move. Adding
      `std::move` can prevent it.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Why should the move constructor be marked `noexcept`?'
    options:
      - id: 'a'
        text: 'Because without the mark the constructor does not compile.'
      - id: 'b'
        text: 'Because without that promise `std::vector` may prefer to copy when it grows.'
      - id: 'c'
        text: 'Because `noexcept` makes `std::move` unnecessary.'
      - id: 'd'
        text: 'Because that way the source object keeps its value.'
    correctOptionId: 'b'
    explanation: >-
      `noexcept` promises that the function throws no exceptions, and
      `std::vector` takes that promise into account when relocating elements.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'If a class only has `std::string` and `std::vector` members, its five operations should be written by hand.'
    correctAnswer: false
    explanation: >-
      This is the case of the rule of zero: those members already know how to be
      copied, moved and destroyed.
---
