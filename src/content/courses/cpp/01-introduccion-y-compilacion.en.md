---
title: 'Introduction and compilation'
course: 'cpp'
slug: 'introduccion-y-compilacion'
description: 'Meet modern C++, install a compiler on Windows, macOS or Linux and compile your first program with warnings enabled.'
order: 1
lang: 'en'
published: true
---

This is the start of the course, so there is no previous lesson. The problem to solve is basic: you have a text written in C++ and you need to turn it into a program your computer can run. You do not need to have studied C or any other language.

## Objectives

- Understand what C++ is and what a compiler does.
- Install a compiler on Windows, macOS or Linux.
- Compile and run a program with `-std=c++20 -Wall -Wextra -Wpedantic`.
- Recognize the parts of a minimal program.
- Read a compiler error message.

## What C++ is

C++ is a **compiled**, **statically typed** language: before your program runs, another program (the compiler) translates all of it into machine instructions and checks that the data types are consistent. It is used in game engines, browsers, databases and systems where speed and resource control matter.

The language evolves through standards: C++11, C++17, C++20 and later ones. In this course we use **C++20** and the style known as modern C++.

## Installing a compiler

**Linux** (Debian or Ubuntu):

```bash
sudo apt install build-essential
g++ --version
```

On Fedora the package is `gcc-c++`.

**macOS:** the Apple command line tools include Clang.

```bash
xcode-select --install
clang++ --version
```

**Windows:** the most direct option for this course is MSYS2. Install it from its official site, open the **UCRT64** terminal and run:

```bash
pacman -S mingw-w64-ucrt-x86_64-gcc
g++ --version
```

You can also use WSL with Ubuntu and follow the Linux instructions. Visual Studio is another good choice, but its compiler (MSVC) uses different options: `/std:c++20 /W4`.

You also need a text editor: any one will do.

## Your first program

Create a file called `hello.cpp`:

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, C++" << '\n';
    return 0;
}
```

Output:

```text
Hello, C++
```

Each part has a reason:

- `#include <iostream>` brings in the input and output tools of the standard library.
- `int main()` is the main function: execution starts there.
- The braces `{ }` delimit its body.
- `std::cout` is the standard output (the screen) and `<<` sends data to it.
- `'\n'` is a line break.
- `return 0;` tells the system that everything ended well.
- Every statement ends with `;`.

### Why we write `std::`

The names of the standard library live in the `std` namespace. You will see code that starts with `using namespace std;` to avoid repeating it. We avoid that line: it pulls in hundreds of names at once, which may clash with yours, and the reader no longer knows where each one comes from. Writing `std::cout` is short and unambiguous.

## Compiling and running

In a terminal located in the folder of the file:

```bash
g++ -std=c++20 -Wall -Wextra -Wpedantic hello.cpp -o hello
./hello
```

On macOS you can write `clang++` instead of `g++`. On Windows the executable is called `hello.exe`.

- `-std=c++20` selects the standard.
- `-Wall -Wextra -Wpedantic` enable warnings about suspicious or non-standard code.
- `-o hello` names the executable.

A **warning** does not stop the program from being built, but it almost always points at a real problem. Get used to leaving the build with none.

## Chaining output and commenting

You can send several pieces of data with a single `std::cout`. **Comments** are notes the compiler ignores: `//` runs to the end of the line and `/* */` can span several lines.

```cpp
#include <iostream>

/* Program that shows text and a calculation. */
int main() {
    std::cout << "Language: " << "C++" << '\n';
    std::cout << "2 + 3 = " << 2 + 3 << '\n';  // computed before being shown
    return 0;
}
```

Output:

```text
Language: C++
2 + 3 = 5
```

What is between quotes is shown as written; `2 + 3` without quotes is computed.

## Common mistakes

- **Forgetting the `;`.** The compiler often points at the next line. Check the previous one too.
- **Writing `cout` without `std::`.** The error will say the name is not declared.
- **Confusing `'` with `"`.** `'\n'` is a single character; `"text"` is a string.
- **Running the old program.** If the build fails, no new executable is produced.
- **Reading only the last error.** Fix the first one and compile again: the others may be a consequence of it.

This program is wrong on purpose (a `;` is missing):

<!-- check: skip -->
```cpp
#include <iostream>

int main() {
    std::cout << "No semicolon" << '\n'
    return 0;
}
```

## Summary

- C++ is a compiled language: you write, compile and then run.
- We compile with `-std=c++20 -Wall -Wextra -Wpedantic`.
- Execution starts in `main`.
- `std::cout` and `<<` show data; we avoid `using namespace std;`.

## Practice exercises

### Exercise 1: introduction

Write a program that shows your name (or a made-up one) and the text `I am learning C++` on two separate lines.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

int main() {
    std::cout << "Ada" << '\n';
    std::cout << "I am learning C++" << '\n';
    return 0;
}
```

</details>

### Exercise 2: fixed calculator

Show the result of `12 * 4` together with the text of the operation, using a single `std::cout`.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

int main() {
    std::cout << "12 * 4 = " << 12 * 4 << '\n';
    return 0;
}
```

</details>

### Exercise 3: find the errors

Which two errors does `std::cout << 'Hello world' << '\n'` have?

<details><summary>Show solution</summary>

The text must go between double quotes, `"Hello world"`, and the final `;` is missing. Single quotes are for a single character.

```cpp
#include <iostream>

int main() {
    std::cout << "Hello world" << '\n';
    return 0;
}
```

</details>
