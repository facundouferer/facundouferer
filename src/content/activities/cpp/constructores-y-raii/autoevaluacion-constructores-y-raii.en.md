---
course: 'cpp'
lesson: 'constructores-y-raii'
slug: 'autoevaluacion-constructores-y-raii'
title: 'Self-assessment: Constructors and RAII'
description: 'Twelve questions on constructors and initializer lists, explicit and = default, destructors, RAII and the rule of zero.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Which of these describes a constructor?'
    options:
      - id: 'a'
        text: 'It declares `void` as its return type.'
      - id: 'b'
        text: 'It has the name of the class and declares no return type.'
      - id: 'c'
        text: 'It is called by hand after creating the object.'
      - id: 'd'
        text: 'It runs when the object ceases to exist.'
    correctOptionId: 'b'
    explanation: >-
      The constructor runs by itself when the object is created. The one that
      runs at the end of its life is the destructor.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "1 8"
    code: |-
      #include <iostream>

      class Book {
      public:
          explicit Book(int pages) : pages_{pages > 0 ? pages : 1} {}
          int pages() const { return pages_; }

      private:
          int pages_;
      };

      int main() {
          const Book a{-20};
          const Book b{8};

          std::cout << a.pages() << ' ' << b.pages() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`-20 8`'
      - id: 'b'
        text: '`0 8`'
      - id: 'c'
        text: '`1 8`'
      - id: 'd'
        text: '`1 1`'
    correctOptionId: 'c'
    explanation: >-
      The initializer list fixes the invalid value: -20 is not greater than 0,
      so 1 is stored.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "A5 B1"
    code: |-
      #include <iostream>
      #include <string>

      class Card {
      public:
          Card(const std::string& name, int points)
              : name_{name}, points_{points} {}
          explicit Card(const std::string& name) : Card{name, 1} {}

          void show() const { std::cout << name_ << points_; }

      private:
          std::string name_;
          int points_;
      };

      int main() {
          const Card a{"A", 5};
          const Card b{"B"};
          a.show();
          std::cout << ' ';
          b.show();
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`A5 B1`'
      - id: 'b'
        text: '`A5 B0`'
      - id: 'c'
        text: '`A1 B1`'
      - id: 'd'
        text: '`A5 B5`'
    correctOptionId: 'a'
    explanation: >-
      The second constructor delegates to the first one and passes 1 as the
      points.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does `explicit` achieve in `explicit Book(const std::string& title);`?'
    options:
      - id: 'a'
        text: 'The constructor cannot be called from `main`.'
      - id: 'b'
        text: 'The title cannot be modified.'
      - id: 'c'
        text: 'The compiler also generates a default constructor.'
      - id: 'd'
        text: 'A text is not silently converted into a `Book`.'
    correctOptionId: 'd'
    explanation: >-
      Writing `Book b{text};` is still possible. What is prevented is the
      implicit conversion.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Members are initialized in the order they appear in the initializer list, not the order they are declared in.'
    correctAnswer: false
    explanation: >-
      The real order is the declaration order in the class. That is why the list
      is best written in that same order.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program print?'
    # check: output "+x+y-y-x"
    code: |-
      #include <iostream>

      class Trace {
      public:
          explicit Trace(char letter) : letter_{letter} { std::cout << '+' << letter_; }
          ~Trace() { std::cout << '-' << letter_; }

      private:
          char letter_;
      };

      int main() {
          const Trace x{'x'};
          const Trace y{'y'};
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`+x+y-x-y`'
      - id: 'b'
        text: '`+x+y-y-x`'
      - id: 'c'
        text: '`+x-x+y-y`'
      - id: 'd'
        text: '`+x+y`'
    correctOptionId: 'b'
    explanation: >-
      Both live until the end of `main` and are destroyed in the reverse order
      of construction: `y` first.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "one two end"
    code: |-
      #include <iostream>

      struct Notice {
          ~Notice() { std::cout << "two "; }
      };

      int main() {
          {
              const Notice notice{};
              std::cout << "one ";
          }
          std::cout << "end\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`two one end`'
      - id: 'b'
        text: '`one end two`'
      - id: 'c'
        text: '`one two end`'
      - id: 'd'
        text: '`one end`'
    correctOptionId: 'c'
    explanation: >-
      The destructor runs on leaving the inner block, before the line that
      prints `end`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'In RAII, the resource is acquired in the constructor and released in the destructor.'
    correctAnswer: true
    explanation: >-
      The resource is then tied to the life of a variable and is released
      whichever way the function exits.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Why are these two `= delete` lines written in a `Buffer` class that uses `new[]` in its constructor?'
    # check: compile
    code: |-
      class Buffer {
      public:
          Buffer() : data_{new int[4]{}} {}
          ~Buffer() { delete[] data_; }

          Buffer(const Buffer&) = delete;
          Buffer& operator=(const Buffer&) = delete;

      private:
          int* data_;
      };
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'To free the memory before the block ends.'
      - id: 'b'
        text: 'To stop two objects from believing they own the same memory.'
      - id: 'c'
        text: 'So that the compiler generates the copy automatically.'
      - id: 'd'
        text: 'To erase the contents of the array when it is copied.'
    correctOptionId: 'b'
    explanation: >-
      `= delete` forbids copying and assigning. With a member-by-member copy,
      both destructors would free the same memory.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'A class only has a `std::vector` and a `std::string` as members. What does the rule of zero say?'
    options:
      - id: 'a'
        text: 'Do not write a destructor or copy operations.'
      - id: 'b'
        text: 'Write a destructor that empties the vector.'
      - id: 'c'
        text: 'Initialize every member with zero.'
      - id: 'd'
        text: 'Never write any constructor.'
    correctOptionId: 'a'
    explanation: >-
      Those members already manage their resources. The rule does not forbid
      constructors that leave the object in a valid state.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`Book x();` creates a `Book` object called `x` using the default constructor.'
    correctAnswer: false
    explanation: >-
      That declares a function called `x` that returns a `Book`. To create the
      object you write `Book x{};`.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'This program does not compile. Which line keeps the constructor with no parameters?'
    # check: error "Point"
    code: |-
      class Point {
      public:
          explicit Point(int x) : x_{x} {}
          int x() const { return x_; }

      private:
          int x_{0};
      };

      int main() {
          const Point p{};
          return p.x();
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Point() = delete;`'
      - id: 'b'
        text: '`~Point() = default;`'
      - id: 'c'
        text: '`Point(const Point&) = default;`'
      - id: 'd'
        text: '`Point() = default;`'
    correctOptionId: 'd'
    explanation: >-
      Once you write your own constructor, the compiler stops generating the one
      with no parameters. `= default` asks for it again.
---
