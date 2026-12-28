---
course: 'cpp'
lesson: 'herencia-y-polimorfismo'
slug: 'autoevaluacion-herencia-y-polimorfismo'
title: 'Self-assessment: Inheritance and polymorphism'
description: 'Twelve questions on derived classes, virtual and override, abstract classes, virtual destructors, object slicing and composition.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What relationship does `public` inheritance express, as in `class Manager : public Employee`?'
    options:
      - id: 'a'
        text: '"Has a": a manager contains an employee as a member.'
      - id: 'b'
        text: '"Is a": a manager is an employee.'
      - id: 'c'
        text: '"Uses a": a manager calls functions of some other employee.'
      - id: 'd'
        text: '"Copies a": a manager duplicates the data of an existing employee.'
    correctOptionId: 'b'
    explanation: >-
      The derived class gets the members of the base and can be used where the
      base is expected. For "has a", composition fits better.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "BD"
    code: |-
      #include <iostream>

      struct Base {
          Base() { std::cout << 'B'; }
      };

      struct Derived : Base {
          Derived() { std::cout << 'D'; }
      };

      int main() {
          const Derived d{};
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`DB`'
      - id: 'b'
        text: '`D`'
      - id: 'c'
        text: '`B`'
      - id: 'd'
        text: '`BD`'
    correctOptionId: 'd'
    explanation: >-
      The derived class builds its base part first and then runs its own
      constructor.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "meow"
    code: |-
      #include <iostream>

      struct Animal {
          virtual ~Animal() = default;
          virtual const char* voice() const { return "..."; }
      };

      struct Cat : Animal {
          const char* voice() const override { return "meow"; }
      };

      int main() {
          const Cat cat{};
          const Animal& a{cat};

          std::cout << a.voice() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`meow`'
      - id: 'b'
        text: '`...`'
      - id: 'c'
        text: '`... meow`'
      - id: 'd'
        text: '`Cat`'
    correctOptionId: 'a'
    explanation: >-
      `voice` is virtual, so through the reference to the base the version of
      the real type of the object, `Cat`, runs.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Here the function of the base is not `virtual`. What does the program print?'
    # check: output "base"
    code: |-
      #include <iostream>

      struct Base {
          const char* who() const { return "base"; }
      };

      struct Derived : Base {
          const char* who() const { return "derived"; }
      };

      int main() {
          const Derived d{};
          const Base& r{d};

          std::cout << r.who() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`derived`'
      - id: 'b'
        text: '`base` and `derived`'
      - id: 'c'
        text: '`base`'
      - id: 'd'
        text: 'Nothing: it does not compile without `override`.'
    correctOptionId: 'c'
    explanation: >-
      Without `virtual` there is no polymorphism: through a reference to the
      base the version of the base is always called.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'This program does not compile. What is the error?'
    # check: error "area"
    code: |-
      struct Shape {
          virtual ~Shape() = default;
          virtual int area() const = 0;
      };

      struct Square : Shape {
          int area() override { return 4; }
      };

      int main() {
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Shape` needs a constructor.'
      - id: 'b'
        text: '`const` is missing in `Square`: the signature does not match and `override` detects it.'
      - id: 'c'
        text: '`override` can only be used in the base class.'
      - id: 'd'
        text: 'A virtual function cannot return `int`.'
    correctOptionId: 'b'
    explanation: >-
      `override` asks the compiler to check that a virtual function is being
      replaced. Without `const` it is a different function.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Objects cannot be created from a class that has a pure virtual function.'
    correctAnswer: true
    explanation: >-
      A function with `= 0` is not implemented in the base, so the class is
      abstract. References and pointers to it can be used.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'If a derived object is destroyed with `delete` through a pointer to the base, the base must have a virtual destructor.'
    correctAnswer: true
    explanation: >-
      Without a virtual destructor the behavior is undefined. That is why a
      polymorphic base declares `virtual ~Base() = default;`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program print?'
    # check: output "A B"
    code: |-
      #include <iostream>

      struct Level {
          virtual ~Level() = default;
          virtual char letter() const { return 'A'; }
      };

      struct High : Level {
          char letter() const override { return 'B'; }
      };

      int main() {
          const High high{};
          const Level copy{high};
          const Level& alias{high};

          std::cout << copy.letter() << ' ' << alias.letter() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`B B`'
      - id: 'b'
        text: '`A A`'
      - id: 'c'
        text: '`A B`'
      - id: 'd'
        text: '`B A`'
    correctOptionId: 'c'
    explanation: >-
      `copy` is a `Level`: only the base part was copied (slicing). `alias`
      copies nothing and keeps the real type.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Who can access a `protected` member?'
    options:
      - id: 'a'
        text: 'Any part of the program.'
      - id: 'b'
        text: 'The class itself and its derived classes, but nothing else.'
      - id: 'c'
        text: 'Only the `main` function.'
      - id: 'd'
        text: 'Only classes that do not inherit from it.'
    correctOptionId: 'b'
    explanation: >-
      `protected` opens access to derived classes and keeps it closed to the
      rest of the code.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'A car has an engine. How should this be modeled?'
    options:
      - id: 'a'
        text: 'With `Car` derived from `Engine` through public inheritance.'
      - id: 'b'
        text: 'With `Engine` derived from `Car` through public inheritance.'
      - id: 'c'
        text: 'With a member of type `Engine` inside `Car`.'
      - id: 'd'
        text: 'By making the `Car` class abstract.'
    correctOptionId: 'c'
    explanation: >-
      It is a "has a" relationship: composition. Inheriting only to reuse code
      would say that a car is an engine.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Calling a virtual function from the constructor of the base runs the version of the derived class.'
    correctAnswer: false
    explanation: >-
      While the base is being built, the derived part does not exist yet, so its
      version is not called.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'What does this program print?'
    # check: output "8 27"
    code: |-
      #include <iostream>

      struct Operation {
          virtual ~Operation() = default;
          virtual int apply(int x) const = 0;
      };

      struct Twice : Operation {
          int apply(int x) const override { return x * 2; }
      };

      struct Cube : Operation {
          int apply(int x) const override { return x * x * x; }
      };

      void test_it(const Operation& op, int x) {
          std::cout << op.apply(x);
      }

      int main() {
          test_it(Twice{}, 4);
          std::cout << ' ';
          test_it(Cube{}, 3);
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`8 9`'
      - id: 'b'
        text: '`8 27`'
      - id: 'c'
        text: '`6 27`'
      - id: 'd'
        text: '`4 3`'
    correctOptionId: 'b'
    explanation: >-
      The same function `test_it` serves any operation: each object runs its own
      version of `apply`.
---
