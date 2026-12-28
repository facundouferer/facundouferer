---
course: 'cpp'
lesson: 'punteros-y-memoria'
slug: 'autoevaluacion-punteros-y-memoria'
title: 'Self-assessment: Pointers and memory'
description: 'Twelve questions on addresses, pointers and nullptr, pointers to const, arrays, dynamic memory and the mistakes of manual new and delete.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'In `int* p{&total};`, what does the `&` operator do?'
    options:
      - id: 'a'
        text: 'It copies the value of `total` into `p`.'
      - id: 'b'
        text: 'It gets the address of `total`.'
      - id: 'c'
        text: 'It frees the memory of `total`.'
      - id: 'd'
        text: 'It turns `total` into a constant.'
    correctOptionId: 'b'
    explanation: >-
      `&` gets the address of the object and the pointer stores it. To access
      the pointed object you use `*`.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "8 8"
    code: |-
      #include <iostream>

      int main() {
          int level{3};
          int* p{&level};
          *p = *p + 5;

          std::cout << level << ' ' << *p << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3 8`'
      - id: 'b'
        text: '`3 3`'
      - id: 'c'
        text: '`8 8`'
      - id: 'd'
        text: '`8 3`'
    correctOptionId: 'c'
    explanation: >-
      `*p` is the object `level` itself, not a copy: after modifying it, both
      accesses see 8.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'This program prints `no data`.'
    # check: prints "no data"
    code: |-
      #include <iostream>

      int main() {
          const int* current{nullptr};

          if (current == nullptr) {
              std::cout << "no data\n";
          } else {
              std::cout << *current << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    correctAnswer: true
    explanation: >-
      `nullptr` means it points at nothing. Since it is checked before
      dereferencing, the first branch runs safely.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'This program does not compile. Why?'
    # check: error "read-only"
    code: |-
      int main() {
          int stock{5};
          const int* view{&stock};
          *view = 6;
          return stock;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Because `stock` was not declared `const`.'
      - id: 'b'
        text: 'Because a pointer to `const` cannot store addresses.'
      - id: 'c'
        text: 'Because `return` cannot return `stock`.'
      - id: 'd'
        text: 'Because the object cannot be modified through a `const int*`.'
    correctOptionId: 'd'
    explanation: >-
      `const int*` lets you read the `int`, but not change it through that
      pointer. The object itself does not need to be `const`.
  - kind: 'true-false'
    id: 'q5'
    prompt: '`int* const p` is a pointer that cannot change what it points at.'
    correctAnswer: true
    explanation: >-
      There the `const` protects the pointer. In `const int*`, on the other
      hand, it protects the pointed `int`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'When is a pointer a better choice than a reference?'
    options:
      - id: 'a'
        text: 'When there may be no object to point at.'
      - id: 'b'
        text: 'When there is always an object and it will not change.'
      - id: 'c'
        text: 'When the whole object must be copied.'
      - id: 'd'
        text: 'When the object is an `int`.'
    correctOptionId: 'a'
    explanation: >-
      A reference always names an object and cannot be rebound. A pointer can be
      `nullptr` or move on to point at another object.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "6 8 10"
    code: |-
      #include <iostream>

      int main() {
          const int data[4]{2, 6, 8, 10};
          const int* p{data};
          p = p + 1;

          std::cout << *p << ' ' << p[1] << ' ' << *(p + 2) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 6 8`'
      - id: 'b'
        text: '`3 6 8`'
      - id: 'c'
        text: '`6 8 10`'
      - id: 'd'
        text: '`6 6 8`'
    correctOptionId: 'c'
    explanation: >-
      After advancing, `p` points at 6. `p[1]` is the next element and
      `*(p + 2)` is two positions further on.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'How long does an object created with `new` live?'
    options:
      - id: 'a'
        text: 'Until the block where the pointer was declared ends.'
      - id: 'b'
        text: 'Until it is freed with `delete`.'
      - id: 'c'
        text: 'Until the next call to `new`.'
      - id: 'd'
        text: 'Until the pointer is made to point elsewhere.'
    correctOptionId: 'b'
    explanation: >-
      Dynamic memory is not freed by itself. If the pointer disappears or moves
      elsewhere without a `delete`, there is a leak.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What problem does this function have when `limit` is greater than 100?'
    # check: compile
    code: |-
      bool process(int limit) {
          int* buffer{new int[100]{}};
          if (limit > 100) {
              return false;
          }
          delete[] buffer;
          return true;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'A double free.'
      - id: 'b'
        text: 'It does not compile: an `else` is missing.'
      - id: 'c'
        text: 'It dereferences a null pointer.'
      - id: 'd'
        text: 'A memory leak: it leaves without reaching the `delete[]`.'
    correctOptionId: 'd'
    explanation: >-
      Every `new` requires its `delete` on every possible path. The early
      `return` leaves the array unfreed.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What is the problem with this program?'
    # check: skip "undefined behavior: double delete"
    code: |-
      int main() {
          int* p{new int{1}};
          int* q{p};
          delete p;
          delete q;
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'The same object is freed twice: undefined behavior.'
      - id: 'b'
        text: 'There is a leak because `q` is never freed.'
      - id: 'c'
        text: 'It does not compile because two pointers cannot share an address.'
      - id: 'd'
        text: 'None: each pointer has its own object and its own `delete`.'
    correctOptionId: 'a'
    explanation: >-
      Copying a pointer copies the address, not the object: there is a single
      `new` and two `delete`s.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Memory reserved with `new int[10]` is freed with `delete`, without brackets.'
    correctAnswer: false
    explanation: >-
      Arrays use `new[]` and `delete[]`. Mixing them is one of the mistakes of
      manual management.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'What kind of variable is `b` in `int* a, b;`?'
    options:
      - id: 'a'
        text: 'A pointer to `int`, like `a`.'
      - id: 'b'
        text: 'A reference to `a`.'
      - id: 'c'
        text: 'An `int`.'
      - id: 'd'
        text: 'An array of `int`.'
    correctOptionId: 'c'
    explanation: >-
      The `*` belongs only to `a`. That is why it is better to declare one
      variable per line.
---
