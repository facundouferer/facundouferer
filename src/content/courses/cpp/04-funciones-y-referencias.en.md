---
title: 'Functions and references'
course: 'cpp'
slug: 'funciones-y-referencias'
description: 'Split the program into functions, pass arguments by value, reference or constant reference and separate code into files.'
order: 4
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/condicionales-y-bucles) all the code lived inside `main`. As it grows, it repeats itself and gets hard to read. **Functions** let you name a task, write it once and use it many times.

## Objectives

- Declare, define and call functions.
- Tell apart passing by value, by reference and by constant reference.
- Use overloading and default arguments.
- Split a program into a header file and a source file.

## Defining and calling

A function has a return type, a name, parameters and a body. `void` means it returns nothing.

```cpp
#include <iostream>

int maximum(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

void separator() {
    std::cout << "----\n";
}

int main() {
    separator();
    std::cout << maximum(3, 9) << '\n';
    separator();
    return 0;
}
```

Output:

```text
----
9
----
```

The compiler reads from top to bottom, so a function must be **declared** before it is used. You can declare its signature above, `int maximum(int a, int b);`, and define it after `main`.

## Passing by value

By default, the parameter is a **copy** of the argument. Modifying it does not affect the original, which is usually good for small types such as `int` or `double`.

## References

A **reference** (`int&`) is another name for an existing object. It must be initialized and cannot be rebound to another object. As a parameter, it lets the function modify the variable of the caller.

```cpp
#include <iostream>

void double_copy(int n) {
    n *= 2;
    std::cout << "copy: " << n << '\n';
}

void double_it(int& n) {
    n *= 2;
}

int main() {
    int balance{50};

    double_copy(balance);
    std::cout << balance << '\n';

    double_it(balance);
    std::cout << balance << '\n';
    return 0;
}
```

Output:

```text
copy: 100
50
100
```

## Constant reference

Copying a long text costs time and memory. `const std::string&` avoids the copy and promises not to modify the original. It is the usual way to receive large objects you will only read.

```cpp
#include <iostream>
#include <string>

void greet(const std::string& name) {
    std::cout << "Hello, " << name << '\n';
}

int main() {
    const std::string user{"Grace"};
    greet(user);
    greet("Linus");
    return 0;
}
```

Output:

```text
Hello, Grace
Hello, Linus
```

A constant reference also accepts temporary values, such as `"Linus"`. Never return a reference to a local variable: the variable disappears when the function ends.

## Overloading and default values

Several functions can share a name if their parameters differ (**overloading**). A parameter can also have a default value.

```cpp
#include <iostream>

int area(int side) {
    return side * side;
}

int area(int base, int height) {
    return base * height;
}

double with_tax(double price, double rate = 0.21) {
    return price * (1.0 + rate);
}

int main() {
    std::cout << area(4) << ' ' << area(4, 5) << '\n';
    std::cout << with_tax(100) << ' ' << with_tax(100, 0.1) << '\n';
    return 0;
}
```

Output:

```text
16 20
121 110
```

## Several files

In real projects declarations go in a **header** (`.hpp`) and definitions in a `.cpp`. `#pragma once` stops the header from being included twice in the same file; it is not part of the standard, but the usual compilers support it.

```cpp
// calculations.hpp
#pragma once

int square(int n);
```

```cpp
// calculations.cpp
#include "calculations.hpp"

int square(int n) {
    return n * n;
}
```

```cpp
// main.cpp
#include <iostream>
#include "calculations.hpp"

int main() {
    std::cout << square(12) << '\n';
    return 0;
}
```

They are compiled together, and the program shows `144`:

```bash
g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp calculations.cpp -o program
```

Your own headers are included with quotes; standard ones, with `< >`.

## Common mistakes

- **Forgetting `return`** in a function that returns a value: the behavior is undefined.
- **Believing a copy modifies the original.** If you need to modify it, use `&`.
- **Returning a reference to a local variable.**
- **Compiling only `main.cpp`** when there are several files: the linker reports an undefined reference.

## Summary

- A function groups a task with a name, parameters and a result.
- Value: copy. `T&`: modifies the original. `const T&`: reads without copying.
- Overloading tells functions apart by their parameters.
- The header declares and the `.cpp` defines.

## Practice exercises

### Exercise 1: is prime

Write `bool is_prime(int n)` and show the primes below 20.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

bool is_prime(int n) {
    if (n < 2) {
        return false;
    }
    for (int d{2}; d * d <= n; ++d) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}

int main() {
    for (int n{2}; n < 20; ++n) {
        if (is_prime(n)) {
            std::cout << n << ' ';
        }
    }
    std::cout << '\n';
    return 0;
}
```

Output:

```text
2 3 5 7 11 13 17 19
```

</details>

### Exercise 2: swap

Write a function that swaps two integers.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

void exchange(int& a, int& b) {
    const int temporary{a};
    a = b;
    b = temporary;
}

int main() {
    int x{1};
    int y{2};
    exchange(x, y);
    std::cout << x << ' ' << y << '\n';
    return 0;
}
```

Output:

```text
2 1
```

The library already offers `std::swap`; writing it once helps you understand references.

</details>

### Exercise 3: choose the signature

How would you declare a function that only counts the letters `a` in a long text?

<details><summary>Show solution</summary>

`int count_a(const std::string& text);` avoids copying the text and guarantees it is not modified. The result is small and is returned by value.

</details>
