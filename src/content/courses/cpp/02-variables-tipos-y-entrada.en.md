---
title: 'Variables, types and input'
course: 'cpp'
slug: 'variables-tipos-y-entrada'
description: 'Store data with types, brace-initialize it, use const and auto, and read what the user types with std::cin and std::getline.'
order: 2
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/introduccion-y-compilacion) you compiled programs that always show the same thing. The problem now is different: remembering data, operating on it and receiving it from the user.

## Objectives

- Declare variables of basic types and brace-initialize them.
- Use `const` and `auto` sensibly.
- Operate on numbers and convert between types explicitly.
- Read numbers, words and whole lines.

## Variables and types

A **variable** is a named, typed piece of memory. The type determines which values it accepts and which operations are possible. The most common ones:

| Type | Stores | Example |
| --- | --- | --- |
| `int` | whole numbers | `42` |
| `double` | numbers with decimals | `3.5` |
| `char` | one character | `'A'` |
| `bool` | true or false | `true` |
| `std::string` | text | `"hello"` |

```cpp
#include <iostream>
#include <string>

int main() {
    int age{30};
    double height{1.68};
    char initial{'M'};
    bool active{true};
    std::string city{"Lima"};

    std::cout << initial << ", " << age << " years, " << height << " m\n";
    std::cout << city << ", active: " << active << '\n';
    return 0;
}
```

Output:

```text
M, 30 years, 1.68 m
Lima, active: 1
```

By default a `bool` is shown as `1` or `0`.

## Brace initialization

`int age{30};` is called **brace initialization**. Its advantage over `int age = 30;` is that it rejects conversions that lose information:

<!-- check: skip -->
```cpp
int main() {
    int total{3.9};  // error: the decimals would be lost
    return total;
}
```

The program above is wrong on purpose: the compiler rejects it. With `=`, on the other hand, `3.9` is silently truncated to `3`.

Empty braces give a known initial value: `int counter{};` is `0`. With no initialization at all, a local `int` has an indeterminate value and reading it is a serious error. **Always initialize.**

## `const` and `auto`

`const` declares a value that will not change. If you try to modify it, the code does not compile, and the reader knows it in advance.

`auto` asks the compiler to deduce the type from the initial value. The type is still fixed. Use it when the type is obvious or very long.

```cpp
#include <iostream>

int main() {
    const double tax{0.21};
    const auto price = 200.0;       // double
    auto quantity = 3;              // int
    quantity = quantity + 1;

    const double total{price * quantity * (1.0 + tax)};
    std::cout << "Total: " << total << '\n';
    return 0;
}
```

Output:

```text
Total: 968
```

## Operations and conversions

The operators are `+`, `-`, `*`, `/` and `%` (remainder). If both operands are integers, the division is **also integer**. To get decimals, convert one of them with `static_cast`, an explicit conversion that is easy to search for.

```cpp
#include <iostream>

int main() {
    const int points{17};
    const int games{5};

    std::cout << points / games << '\n';
    std::cout << points % games << '\n';
    std::cout << static_cast<double>(points) / games << '\n';
    return 0;
}
```

Output:

```text
3
2
3.4
```

To modify a variable you have the short forms `+=`, `-=`, `*=`, `/=`, plus `++` and `--`, which add or subtract one.

Types have a limited range. If an `int` goes past its maximum, the behavior is **undefined**: the standard guarantees nothing. For very large numbers there is `long long`.

## Reading data

`std::cin >> variable` reads a value and converts it to the type of the variable. It stops at whitespace, so it is good for numbers and single words. For a whole line use `std::getline`.

<!-- check: stdin "Ana Torres\n25 1.70\n" -->
```cpp
#include <iostream>
#include <string>

int main() {
    std::string name{};
    int age{};
    double height{};

    std::cout << "Full name: ";
    std::getline(std::cin, name);
    std::cout << "Age and height: ";
    std::cin >> age >> height;

    std::cout << '\n' << name << " will be " << age + 1 << " next year.\n";
    std::cout << "Height: " << height << " m\n";
    return 0;
}
```

Output:

```text
Full name: Age and height:
Ana Torres will be 26 next year.
Height: 1.7 m
```

That output corresponds to the inputs `Ana Torres` and `25 1.70`; what the user types is not part of it.

If the user types letters where a number is expected, the read fails. You will learn to detect that in the next lesson.

## Common mistakes

- **Not initializing.** The value is unpredictable; use braces.
- **Expecting decimals from `7 / 2`.** The result is `3`.
- **Reading a name with spaces with `>>`.** It only takes the first word.
- **Using `getline` after `>>`.** The line break is still pending and `getline` reads an empty line. Use `std::getline(std::cin >> std::ws, text)` to skip leading whitespace.

```cpp
#include <iostream>
#include <string>

int main() {
    int age{};
    std::string city{};
    std::cin >> age;
    std::getline(std::cin >> std::ws, city);
    std::cout << city << " (" << age << ")\n";
    return 0;
}
```

## Summary

- Every variable has a fixed type; brace-initialize it.
- `const` protects values that do not change; `auto` deduces the type.
- Integer division drops decimals; `static_cast` converts explicitly.
- `>>` reads up to whitespace and `std::getline` reads the whole line.

## Practice exercises

### Exercise 1: rectangle area

Read the base and height and show the area.

<details><summary>Show solution</summary>

<!-- check: stdin "4.5 2\n" -->
```cpp
#include <iostream>

int main() {
    double base{};
    double height{};
    std::cin >> base >> height;
    std::cout << "Area: " << base * height << '\n';
    return 0;
}
```

Output:

```text
Area: 9
```

</details>

### Exercise 2: minutes and seconds

Convert an amount of seconds into minutes and seconds.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

int main() {
    const int total{200};
    std::cout << total / 60 << " min " << total % 60 << " s\n";
    return 0;
}
```

Output:

```text
3 min 20 s
```

</details>

### Exercise 3: average

Compute the average of the integer grades 7, 8 and 8 with decimals.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

int main() {
    const int sum{7 + 8 + 8};
    const double average{sum / 3.0};
    std::cout << average << '\n';
    return 0;
}
```

Output:

```text
7.66667
```

Dividing by `3.0` (a `double`) converts `sum` to `double`. `std::cout` shows six significant digits by default.

</details>
