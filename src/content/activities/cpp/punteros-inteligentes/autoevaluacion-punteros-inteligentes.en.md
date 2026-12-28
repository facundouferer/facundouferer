---
course: 'cpp'
lesson: 'punteros-inteligentes'
slug: 'autoevaluacion-punteros-inteligentes'
title: 'Self-assessment: Smart pointers'
description: 'Twelve questions on unique_ptr and make_unique, owned polymorphism, observing without owning, shared_ptr, weak_ptr and how to choose.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does a `std::unique_ptr` express?'
    options:
      - id: 'a'
        text: 'Ownership shared among several owners.'
      - id: 'b'
        text: 'Exclusive ownership: a single owner that destroys the object when it disappears.'
      - id: 'c'
        text: 'Observing an object without extending its life.'
      - id: 'd'
        text: 'A pointer that must be freed with `delete`.'
    correctOptionId: 'b'
    explanation: >-
      `unique_ptr` applies RAII to a pointer. Sharing is the job of `shared_ptr`
      and observing that of `weak_ptr`.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "use\nfree\nend"
    code: |-
      #include <iostream>
      #include <memory>

      struct Resource {
          ~Resource() { std::cout << "free\n"; }
      };

      int main() {
          {
              const auto r = std::make_unique<Resource>();
              std::cout << "use\n";
          }
          std::cout << "end\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`use`, `end` and `free`'
      - id: 'b'
        text: '`use` and `end`; the object is never freed.'
      - id: 'c'
        text: '`use`, `free` and `end`'
      - id: 'd'
        text: '`free`, `use` and `end`'
    correctOptionId: 'c'
    explanation: >-
      The owner is a local variable of the inner block: on leaving it, the
      object is destroyed with no `delete` in sight.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'This program does not compile. Why?'
    # check: error "unique_ptr"
    code: |-
      #include <memory>

      int main() {
          const auto a = std::make_unique<int>(3);
          const auto b = a;
          return *b;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Because a `unique_ptr` cannot be copied: there would be two owners.'
      - id: 'b'
        text: 'Because `make_unique` does not accept an `int`.'
      - id: 'c'
        text: 'Because `*b` is not allowed on a smart pointer.'
      - id: 'd'
        text: 'Because a `delete a.get();` is missing.'
    correctOptionId: 'a'
    explanation: >-
      Copying is forbidden so that the owner stays unique. Ownership can be
      transferred, but not copied.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'To store objects of different derived types with a single owner you can use a `std::vector<std::unique_ptr<Base>>`.'
    correctAnswer: true
    explanation: >-
      The vector frees the objects when it is destroyed. `Base` needs a virtual
      destructor.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program print?'
    # check: output "20"
    code: |-
      #include <iostream>
      #include <memory>

      void double_it(int& n) {
          n *= 2;
      }

      int main() {
          const auto box = std::make_unique<int>(10);
          double_it(*box);

          std::cout << *box << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`20`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: 'Nothing: a `const` `unique_ptr` stops the integer from being modified.'
    correctOptionId: 'b'
    explanation: >-
      `const` stops the pointer from changing, not the pointed integer. The
      function receives only the object, without taking ownership.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program print?'
    # check: output "empty"
    code: |-
      #include <iostream>
      #include <memory>

      int main() {
          auto n = std::make_unique<int>(4);
          n.reset();

          std::cout << (n ? "has data" : "empty") << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`has data`'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`empty`'
    correctOptionId: 'd'
    explanation: >-
      `reset()` destroys the object and leaves the pointer empty, which is false
      in a condition.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "3 2"
    code: |-
      #include <iostream>
      #include <memory>

      int main() {
          const auto a = std::make_shared<int>(1);
          auto b = a;
          {
              const auto c = a;
              std::cout << a.use_count() << ' ';
          }
          std::cout << a.use_count() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 1`'
      - id: 'b'
        text: '`3 3`'
      - id: 'c'
        text: '`3 2`'
      - id: 'd'
        text: '`1 1`'
    correctOptionId: 'c'
    explanation: >-
      Inside the block there are three owners: `a`, `b` and `c`. On leaving it,
      `c` disappears and two remain.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'A `std::weak_ptr` adds an owner and keeps the observed object alive.'
    correctAnswer: false
    explanation: >-
      `weak_ptr` observes without adding owners. To use the object you call
      `lock()`, which returns an empty `shared_ptr` if it no longer exists.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Two objects point at each other with `shared_ptr`. What problem appears?'
    options:
      - id: 'a'
        text: 'The owner count never reaches zero and there is a leak.'
      - id: 'b'
        text: 'The objects are destroyed too early.'
      - id: 'c'
        text: 'The program does not compile.'
      - id: 'd'
        text: 'Each object is freed twice.'
    correctOptionId: 'a'
    explanation: >-
      Each one keeps the other alive. One of the two relationships should be a
      `weak_ptr` or another way of observing.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'A function only reads an object that someone else manages, and the object always exists. Which parameter fits?'
    options:
      - id: 'a'
        text: '`std::unique_ptr<T>` by value'
      - id: 'b'
        text: '`std::shared_ptr<T>` by value'
      - id: 'c'
        text: '`const T&`'
      - id: 'd'
        text: '`std::weak_ptr<T>`'
    correctOptionId: 'c'
    explanation: >-
      To just use an object you pass a reference. Taking a `unique_ptr` by value
      means that the function keeps the object.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'The pointer returned by `get()` must be freed with `delete` when you are done with it.'
    correctAnswer: false
    explanation: >-
      The smart pointer is still the owner. Doing `delete ptr.get()` causes a
      double free.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'In which case is a `unique_ptr` needed and a local variable is not enough?'
    options:
      - id: 'a'
        text: 'When you want the object destroyed on leaving the block.'
      - id: 'b'
        text: 'When the concrete type of the object is decided at run time.'
      - id: 'c'
        text: 'When the object has `const` member functions.'
      - id: 'd'
        text: 'When the object is an `int` that does not change.'
    correctOptionId: 'b'
    explanation: >-
      Local variables are already destroyed by themselves and are simpler.
      Dynamic memory is justified if the object must outlive the block, its type
      is decided at run time or it may not exist.
---
