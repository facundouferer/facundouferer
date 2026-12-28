---
course: 'cpp'
lesson: 'estructuras-y-clases'
slug: 'autoevaluacion-estructuras-y-clases'
title: 'Self-assessment: Structs and classes'
description: 'Twelve questions on struct, enum class, const member functions, private access, invariants and how to organize a type.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What is the only difference between `struct` and `class` in C++?'
    options:
      - id: 'a'
        text: 'A `struct` cannot have member functions.'
      - id: 'b'
        text: 'The default access: public in a `struct` and private in a `class`.'
      - id: 'c'
        text: 'A `class` cannot have public data.'
      - id: 'd'
        text: 'A `struct` can be copied and a `class` cannot.'
    correctOptionId: 'b'
    explanation: >-
      Both accept data, functions and `public` and `private` sections. Using
      `struct` for plain data is only a convention.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "Eraser 4"
    code: |-
      #include <iostream>
      #include <string>

      struct Product {
          std::string name{};
          int stock{};
      };

      int main() {
          Product p{"Eraser", 7};
          p.stock -= 3;

          std::cout << p.name << ' ' << p.stock << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Eraser 7`'
      - id: 'b'
        text: '`name stock`'
      - id: 'c'
        text: '`Eraser 3`'
      - id: 'd'
        text: '`Eraser 4`'
    correctOptionId: 'd'
    explanation: >-
      The braces initialize the members in order and `.` accesses them: 7 minus
      3 is 4.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "0"
    code: |-
      #include <iostream>

      struct Score {
          int goals{};
      };

      int main() {
          const Score s{};

          std::cout << s.goals << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: 'An indeterminate value.'
      - id: 'd'
        text: 'Nothing: it does not compile without a value for `goals`.'
    correctOptionId: 'a'
    explanation: >-
      The empty braces of the member are its default initializer, so it never
      holds an indeterminate value.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'If `p` is a pointer to a `struct`, `p->price` is equivalent to `(*p).price`.'
    correctAnswer: true
    explanation: >-
      `->` is the short form of dereferencing the pointer and accessing the
      member.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'This program does not compile. Why?'
    # check: error "Color"
    code: |-
      enum class Color { red, green };

      int main() {
          int number{0};
          number = Color::green;
          return number;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Because `green` is written without the type name.'
      - id: 'b'
        text: 'Because an `enum class` needs a `default`.'
      - id: 'c'
        text: 'Because an `enum class` value is not converted to `int` by itself.'
      - id: 'd'
        text: 'Because `number` must be `const`.'
    correctOptionId: 'c'
    explanation: >-
      The values of an `enum class` belong to their own type. That is one of the
      reasons they are better than bare numbers.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Only member functions marked `const` can be called on a constant object.'
    correctAnswer: true
    explanation: >-
      A `const` member function promises not to modify the object. The others
      could change it, so they are not allowed.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'This program does not compile. Which change is the right one?'
    # check: error "read"
    code: |-
      #include <iostream>

      class Counter {
      public:
          int read() { return value_; }

      private:
          int value_{3};
      };

      int main() {
          const Counter c{};
          std::cout << c.read() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Declare `int read() const`.'
      - id: 'b'
        text: 'Move `read` to the `private` section.'
      - id: 'c'
        text: 'Declare `value_` as `public`.'
      - id: 'd'
        text: 'Change `class` to `enum class`.'
    correctOptionId: 'a'
    explanation: >-
      `c` is constant and `read` does not promise to leave it untouched. Every
      function that only queries should be marked `const`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program print?'
    # check: output "no\n20"
    code: |-
      #include <iostream>

      class Box {
      public:
          bool take(int amount) {
              if (amount > total_) {
                  return false;
              }
              total_ -= amount;
              return true;
          }
          int total() const { return total_; }

      private:
          int total_{50};
      };

      int main() {
          Box box{};
          if (!box.take(60)) {
              std::cout << "no\n";
          }
          box.take(30);
          std::cout << box.total() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`no` and `50`'
      - id: 'b'
        text: '`no` and `20`'
      - id: 'c'
        text: '`no` and `-40`'
      - id: 'd'
        text: 'Only `20`.'
    correctOptionId: 'b'
    explanation: >-
      The first withdrawal is rejected without touching the total and prints
      `no`. The second one is valid and leaves 20.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Why make the data of a class with rules private?'
    options:
      - id: 'a'
        text: 'So that the program uses less memory.'
      - id: 'b'
        text: 'So that every change goes through functions that enforce the rules.'
      - id: 'c'
        text: 'So that the data can never change.'
      - id: 'd'
        text: 'So that all objects share the same data.'
    correctOptionId: 'b'
    explanation: >-
      With public data anyone could break an invariant. Private data does
      change, but only through the interface of the class.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program print?'
    # check: output "1 0"
    code: |-
      #include <iostream>

      class Counter {
      public:
          void increment() { ++value_; }
          int value() const { return value_; }

      private:
          int value_{0};
      };

      int main() {
          Counter a{};
          Counter b{};
          a.increment();

          std::cout << a.value() << ' ' << b.value() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 1`'
      - id: 'b'
        text: '`0 0`'
      - id: 'c'
        text: '`1 0`'
      - id: 'd'
        text: '`0 1`'
    correctOptionId: 'c'
    explanation: >-
      Each object has its own data: incrementing `a` does not change `b`.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'A member function cannot read the private data of another object of its own class.'
    correctAnswer: false
    explanation: >-
      It can: protection is per class, not per object.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'The class `Account` declares `double balance() const;`. How is it defined outside the class, in the `.cpp`?'
    options:
      - id: 'a'
        text: '`double balance() const { return balance_; }`'
      - id: 'b'
        text: '`double Account.balance() const { return balance_; }`'
      - id: 'c'
        text: '`double Account->balance() const { return balance_; }`'
      - id: 'd'
        text: '`double Account::balance() const { return balance_; }`'
    correctOptionId: 'd'
    explanation: >-
      The type name goes in front with `::`, and the `const` is kept. Without
      that prefix it would be a free function that knows nothing about
      `balance_`.
---
