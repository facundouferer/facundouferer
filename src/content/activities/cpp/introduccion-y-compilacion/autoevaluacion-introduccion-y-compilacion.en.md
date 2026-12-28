---
course: 'cpp'
lesson: 'introduccion-y-compilacion'
slug: 'autoevaluacion-introduccion-y-compilacion'
title: 'Self-assessment: Introduction and compilation'
description: 'Twelve questions on what a compiler does, compiling with warnings, the parts of a minimal program, output and the most common errors.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'C++ is a compiled language. What does that mean?'
    options:
      - id: 'a'
        text: 'The program is translated line by line while it runs.'
      - id: 'b'
        text: 'A compiler translates the whole program into machine instructions before it runs.'
      - id: 'c'
        text: 'The text editor turns the file into an executable when you save it.'
      - id: 'd'
        text: 'Data types are only checked once the program is already running.'
    correctOptionId: 'b'
    explanation: >-
      The compiler translates the whole program and checks that the types are
      consistent before it runs. The editor is only for writing the text.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What do the options `-Wall -Wextra -Wpedantic` do when compiling?'
    options:
      - id: 'a'
        text: 'They select the C++20 standard.'
      - id: 'b'
        text: 'They name the executable file.'
      - id: 'c'
        text: 'They enable warnings about suspicious or non-standard code.'
      - id: 'd'
        text: 'They fix the errors in the code automatically.'
    correctOptionId: 'c'
    explanation: >-
      They enable warnings, which fix nothing: they point at possible problems.
      The standard is chosen with `-std=c++20` and the executable name with
      `-o`.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'A compiler warning stops the executable from being built.'
    correctAnswer: false
    explanation: >-
      A warning does not stop the program from being built, but it almost
      always points at a real problem. An error is what stops the build.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program print?'
    # check: output "2 + 3 = 5"
    code: |-
      #include <iostream>

      int main() {
          std::cout << "2 + 3 = " << 2 + 3 << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 + 3 = 5`'
      - id: 'b'
        text: '`5 = 5`'
      - id: 'c'
        text: '`2 + 3 = 2 + 3`'
      - id: 'd'
        text: '`2 + 3 = 23`'
    correctOptionId: 'a'
    explanation: >-
      What is between quotes is shown as written, and `2 + 3` without quotes is
      computed before being shown.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Where does the execution of a C++ program start?'
    options:
      - id: 'a'
        text: 'On the first line of the file, whatever it is.'
      - id: 'b'
        text: 'On the line `#include <iostream>`.'
      - id: 'c'
        text: 'At the first comment.'
      - id: 'd'
        text: 'In the `main` function.'
    correctOptionId: 'd'
    explanation: >-
      `int main()` is the main function: execution starts there. The
      `#include` only brings in tools from the standard library.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'This program does not compile. Why?'
    # check: error "cout"
    code: |-
      #include <iostream>

      int main() {
          cout << "Hello" << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Because `std::` is missing before `cout`.'
      - id: 'b'
        text: 'Because the text must go between single quotes.'
      - id: 'c'
        text: 'Because `main` cannot show text.'
      - id: 'd'
        text: 'Because `using namespace main;` is missing.'
    correctOptionId: 'a'
    explanation: >-
      `cout` lives in the `std` namespace, so without `std::` the compiler
      reports that the name is not declared.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'The course avoids `using namespace std;` because it pulls in many names at once, which may clash with yours.'
    correctAnswer: true
    explanation: >-
      The reader also stops knowing where each name comes from. Writing
      `std::cout` is short and unambiguous.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'What does this program print?'
    # check: output "One Two\nThree"
    code: |-
      #include <iostream>

      int main() {
          std::cout << "One " << "Two" << '\n';
          // std::cout << "Zero" << '\n';
          std::cout << "Three" << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`One Two`, `Zero` and `Three`, on three lines.'
      - id: 'b'
        text: '`One Two Three`, on a single line.'
      - id: 'c'
        text: '`One Two` on one line and `Three` on another.'
      - id: 'd'
        text: '`One`, `Two` and `Three`, on three lines.'
    correctOptionId: 'c'
    explanation: >-
      The line starting with `//` is a comment and the compiler ignores it.
      Only `'\n'` produces line breaks, not each `<<`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'This program does not compile. What is the error?'
    # check: error "return"
    code: |-
      #include <iostream>

      int main() {
          std::cout << "Done" << '\n'
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'The braces of `main` are not needed.'
      - id: 'b'
        text: 'A `;` is missing at the end of the `std::cout` line.'
      - id: 'c'
        text: '`return 0;` must come before the `std::cout`.'
      - id: 'd'
        text: '`#include <iostream>` needs a `;` at the end.'
    correctOptionId: 'b'
    explanation: >-
      Every statement ends with `;`. The compiler often points at the next
      line, so check the previous one too. `#include` takes no `;`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'If the build fails, running the program may launch the old version, because no new executable was produced.'
    correctAnswer: true
    explanation: >-
      It is a common mistake: the previous executable is still in the folder.
      Fix the first error and compile again before running.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Which of these commands compiles `hello.cpp` as C++20, enables warnings and creates an executable called `hello`?'
    options:
      - id: 'a'
        text: '`g++ -std=c++20 -Wall -Wextra -Wpedantic hello -o hello.cpp`'
      - id: 'b'
        text: '`g++ -std=c++20 hello.cpp -Wall -Wextra -Wpedantic`'
      - id: 'c'
        text: '`./hello.cpp -std=c++20 -Wall -Wextra -Wpedantic`'
      - id: 'd'
        text: '`g++ -std=c++20 -Wall -Wextra -Wpedantic hello.cpp -o hello`'
    correctOptionId: 'd'
    explanation: >-
      The source file is `hello.cpp` and `-o hello` names the executable.
      Without `-o`, the executable is not called `hello`. Then you run it with
      `./hello`.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'Which compiler do the Apple command line tools include on macOS?'
    options:
      - id: 'a'
        text: 'MSVC'
      - id: 'b'
        text: 'Clang'
      - id: 'c'
        text: 'MSYS2'
      - id: 'd'
        text: 'Visual Studio'
    correctOptionId: 'b'
    explanation: >-
      `xcode-select --install` installs those tools, which include Clang and
      its `clang++` command. MSVC is the Visual Studio compiler.
---
