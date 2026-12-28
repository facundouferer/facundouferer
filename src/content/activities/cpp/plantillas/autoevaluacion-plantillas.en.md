---
course: 'cpp'
lesson: 'plantillas'
slug: 'autoevaluacion-plantillas'
title: 'Self-assessment: Templates'
description: 'Twelve questions on function and class templates, type deduction, value parameters, concepts and instantiation.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What problem do templates solve?'
    options:
      - id: 'a'
        text: 'Writing code once that works with different types.'
      - id: 'b'
        text: 'Choosing at run time which version of a virtual function to call.'
      - id: 'c'
        text: 'Freeing dynamic memory automatically.'
      - id: 'd'
        text: 'Moving declarations into a `.cpp` to compile faster.'
    correctOptionId: 'a'
    explanation: >-
      The type becomes a parameter. Choosing at run time is the job of virtual
      functions and freeing memory, of RAII.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "7 z"
    code: |-
      #include <iostream>

      template <typename T>
      const T& maximum(const T& a, const T& b) {
          return (a < b) ? b : a;
      }

      int main() {
          std::cout << maximum(7, 2) << ' ' << maximum('a', 'z') << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 a`'
      - id: 'b'
        text: '`7 a`'
      - id: 'c'
        text: '`7 z`'
      - id: 'd'
        text: '`2 z`'
    correctOptionId: 'c'
    explanation: >-
      The compiler deduces `T` as `int` in the first call and as `char` in the
      second. In both cases it returns the larger one.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'This program does not compile. Why?'
    # check: error "maximum"
    code: |-
      template <typename T>
      T maximum(T a, T b) {
          return (a < b) ? b : a;
      }

      int main() {
          return maximum(3, 4.5) > 0 ? 0 : 1;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`<` cannot be used between numbers.'
      - id: 'b'
        text: '`T` cannot be deduced: one argument is `int` and the other `double`.'
      - id: 'c'
        text: 'A template cannot return a value.'
      - id: 'd'
        text: '`T` can only be a user-defined type.'
    correctOptionId: 'b'
    explanation: >-
      There are two candidates for `T`. It is solved by stating the type, as in
      `maximum<double>(3, 4.5)`.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'This program prints `4.5`.'
    # check: prints "4.5"
    code: |-
      #include <iostream>

      template <typename T>
      T maximum(T a, T b) {
          return (a < b) ? b : a;
      }

      int main() {
          std::cout << maximum<double>(3, 4.5) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    correctAnswer: true
    explanation: >-
      `<double>` fixes `T`, so the 3 is converted to `double` and nothing has to
      be deduced.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program print?'
    # check: output "2 1"
    code: |-
      #include <iostream>
      #include <vector>

      template <typename T>
      class Stack {
      public:
          void push(T value) { data_.push_back(value); }
          void pop() { data_.pop_back(); }
          const T& top() const { return data_.back(); }

      private:
          std::vector<T> data_{};
      };

      int main() {
          Stack<int> stack{};
          stack.push(1);
          stack.push(2);
          std::cout << stack.top() << ' ';
          stack.pop();
          std::cout << stack.top() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 2`'
      - id: 'b'
        text: '`1 1`'
      - id: 'c'
        text: '`2 2`'
      - id: 'd'
        text: '`2 1`'
    correctOptionId: 'd'
    explanation: >-
      The top is the last element pushed, 2. After popping it, 1 remains.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Templates are usually defined in full in the header, because the compiler needs to see the definition to generate each version.'
    correctAnswer: true
    explanation: >-
      If the definition stays in another `.cpp`, using it from outside produces
      a link error.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "4"
    code: |-
      #include <array>
      #include <cstddef>
      #include <iostream>

      template <std::size_t N>
      std::size_t length(const std::array<int, N>&) {
          return N;
      }

      int main() {
          const std::array<int, 4> a{9, 9};
          std::cout << length(a) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2`'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`9`'
      - id: 'd'
        text: '`18`'
    correctOptionId: 'b'
    explanation: >-
      `N` is a template parameter that is a value: it is part of the type
      `std::array<int, 4>`, even though only two elements were written.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'This program does not compile. What is the cause?'
    # check: error "is_even"
    code: |-
      #include <concepts>

      template <std::integral T>
      bool is_even(T n) {
          return n % 2 == 0;
      }

      int main() {
          return is_even(2.5) ? 0 : 1;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`double` does not satisfy the concept `std::integral`.'
      - id: 'b'
        text: 'A concept cannot be used in a function that returns `bool`.'
      - id: 'c'
        text: 'You must always write `is_even<double>`.'
      - id: 'd'
        text: '`<vector>` is not included.'
    correctOptionId: 'a'
    explanation: >-
      The concept states the requirement in the signature and the message says
      that the type does not meet it, instead of failing inside the body.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'A template generates code even if it is never used with any type.'
    correctAnswer: false
    explanation: >-
      By itself it generates no code. Each combination of arguments used
      produces an instantiation.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'When is inheritance with virtual functions a better choice than a template?'
    options:
      - id: 'a'
        text: 'When the type is known at compile time and the algorithm is the same.'
      - id: 'b'
        text: 'When different types must be mixed in one collection while the program runs.'
      - id: 'c'
        text: 'When the parameter is a number known at compile time.'
      - id: 'd'
        text: 'When you want the compiler to generate one version per type.'
    correctOptionId: 'b'
    explanation: >-
      Virtual functions choose the version during execution. The other options
      describe situations that belong to templates.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'What does `void show(const auto& x)` mean?'
    options:
      - id: 'a'
        text: '`x` can change type during the function.'
      - id: 'b'
        text: 'The function only accepts numbers.'
      - id: 'c'
        text: 'It is a short way of writing a template.'
      - id: 'd'
        text: '`x` is copied before being used.'
    correctOptionId: 'c'
    explanation: >-
      Each argument type produces its own instantiation. Inside each one, the
      type of `x` is fixed and it is received by constant reference.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'What does this program print?'
    # check: output "10 abab"
    code: |-
      #include <concepts>
      #include <iostream>
      #include <string>

      template <typename T>
      concept Addable = requires(T a, T b) {
          { a + b } -> std::convertible_to<T>;
      };

      template <Addable T>
      T twice(const T& x) {
          return x + x;
      }

      int main() {
          std::cout << twice(5) << ' ' << twice(std::string{"ab"}) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`10 ab`'
      - id: 'b'
        text: '`55 abab`'
      - id: 'c'
        text: '`10 abab`'
      - id: 'd'
        text: '`25 abab`'
    correctOptionId: 'c'
    explanation: >-
      Both types allow `a + b`: with `int` it adds (10) and with `std::string`
      it concatenates (`abab`).
---
