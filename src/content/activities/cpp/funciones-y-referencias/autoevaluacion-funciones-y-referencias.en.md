---
course: 'cpp'
lesson: 'funciones-y-referencias'
slug: 'autoevaluacion-funciones-y-referencias'
title: 'Self-assessment: Functions and references'
description: 'Twelve questions on declaring and calling functions, passing by value, reference and constant reference, overloading and splitting into files.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does `void` mean as the return type of a function?'
    options:
      - id: 'a'
        text: 'The function takes no parameters.'
      - id: 'b'
        text: 'The function returns no value.'
      - id: 'c'
        text: 'The function returns zero.'
      - id: 'd'
        text: 'The function can be called only once.'
    correctOptionId: 'b'
    explanation: >-
      `void` means there is no result. Parameters go between the parentheses and
      are independent of the return type.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'This program does not compile. Why?'
    # check: error "twice"
    code: |-
      #include <iostream>

      int main() {
          std::cout << twice(4) << '\n';
          return 0;
      }

      int twice(int n) {
          return n * 2;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Because no function can be defined after `main`.'
      - id: 'b'
        text: 'Because `twice` has to be `void`.'
      - id: 'c'
        text: 'Because `twice` is used before being declared.'
      - id: 'd'
        text: 'Because a literal number cannot be passed as an argument.'
    correctOptionId: 'c'
    explanation: >-
      The compiler reads from top to bottom. Declaring `int twice(int n);`
      before `main` is enough; the definition can stay after it.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "15 5"
    code: |-
      #include <iostream>

      void add_ten(int n) {
          n += 10;
          std::cout << n << ' ';
      }

      int main() {
          int points{5};
          add_ten(points);
          std::cout << points << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`15 15`'
      - id: 'b'
        text: '`5 5`'
      - id: 'c'
        text: '`5 15`'
      - id: 'd'
        text: '`15 5`'
    correctOptionId: 'd'
    explanation: >-
      The parameter is passed by value: the function modifies and shows a copy
      (15), but `points` is still 5. To change it, the parameter would have to
      be `int&`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program print?'
    # check: output "0 7"
    code: |-
      #include <iostream>

      void move_all(int& source, int& target) {
          target += source;
          source = 0;
      }

      int main() {
          int box{4};
          int bag{3};
          move_all(box, bag);
          std::cout << box << ' ' << bag << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`0 7`'
      - id: 'b'
        text: '`4 3`'
      - id: 'c'
        text: '`4 7`'
      - id: 'd'
        text: '`0 3`'
    correctOptionId: 'a'
    explanation: >-
      Both parameters are references: the function works on the variables of
      `main`. It first adds 4 to `bag` and then sets `box` to 0.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'A reference can later be rebound so that it names another object.'
    correctAnswer: false
    explanation: >-
      A reference must be initialized and stays bound to that object. Assigning
      to it changes the value of the object, not which one it refers to.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'A function will only read a very long text. Which parameter fits best?'
    options:
      - id: 'a'
        text: '`std::string text`'
      - id: 'b'
        text: '`std::string& text`'
      - id: 'c'
        text: '`const std::string& text`'
      - id: 'd'
        text: '`const std::string text`'
    correctOptionId: 'c'
    explanation: >-
      `const std::string&` avoids the copy and promises not to modify the
      original. Without `&` the text is copied, and without `const` the function
      could change it.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'This program compiles and prints `Hello, Linus`.'
    # check: prints "Hello, Linus"
    code: |-
      #include <iostream>
      #include <string>

      void greet(const std::string& name) {
          std::cout << "Hello, " << name << '\n';
      }

      int main() {
          greet("Linus");
          return 0;
      }
    codeLanguage: 'cpp'
    correctAnswer: true
    explanation: >-
      A constant reference also accepts temporary values, such as the text
      `"Linus"`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'This program does not compile. What is the cause?'
    # check: error "name"
    code: |-
      #include <string>

      void change(const std::string& name) {
          name = "other";
      }

      int main() {
          std::string current{"Ada"};
          change(current);
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'A constant reference does not allow modifying the object.'
      - id: 'b'
        text: '`current` should be declared `const`.'
      - id: 'c'
        text: 'A `void` function cannot take references.'
      - id: 'd'
        text: 'A text cannot be assigned to a `std::string`.'
    correctOptionId: 'a'
    explanation: >-
      `const std::string&` is for reading without copying. To modify the
      original, the parameter must be `std::string&`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program print?'
    # check: output "9 12"
    code: |-
      #include <iostream>

      int area(int side) {
          return side * side;
      }

      int area(int base, int height) {
          return base * height;
      }

      int main() {
          std::cout << area(3) << ' ' << area(3, 4) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`9 9`'
      - id: 'b'
        text: '`9 12`'
      - id: 'c'
        text: '`6 7`'
      - id: 'd'
        text: '`12 12`'
    correctOptionId: 'b'
    explanation: >-
      This is overloading: the compiler picks the version according to the
      arguments. With one it computes the square; with two, base times height.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'What does this program print?'
    # check: output "25 21"
    code: |-
      #include <iostream>

      int total(int price, int shipping = 5) {
          return price + shipping;
      }

      int main() {
          std::cout << total(20) << ' ' << total(20, 1) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`20 21`'
      - id: 'b'
        text: '`25 25`'
      - id: 'c'
        text: '`25 26`'
      - id: 'd'
        text: '`25 21`'
    correctOptionId: 'd'
    explanation: >-
      The default value is used only when the argument is not passed. In the
      second call, `shipping` is 1 instead of 5.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'A project has `main.cpp`, `math.cpp` and `math.hpp`. What happens if only `main.cpp` is compiled?'
    options:
      - id: 'a'
        text: 'The linker reports that the functions of `math.cpp` are undefined.'
      - id: 'b'
        text: 'The header automatically brings in the definitions from `math.cpp`.'
      - id: 'c'
        text: 'The program is built, but the functions do nothing.'
      - id: 'd'
        text: 'The compiler looks by itself for the `.cpp` with the same name as the header.'
    correctOptionId: 'a'
    explanation: >-
      The header only declares. The definitions are in `math.cpp`, which must be
      compiled together with `main.cpp`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'It is safe for a function to return a reference to one of its local variables.'
    correctAnswer: false
    explanation: >-
      The local variable disappears when the function ends, so the reference
      would refer to something that no longer exists.
---
