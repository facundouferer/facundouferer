---
title: 'Conditionals and loops'
course: 'cpp'
slug: 'condicionales-y-bucles'
description: 'Make decisions with if and switch and repeat tasks with while, do while and for, validating user input.'
order: 3
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/variables-tipos-y-entrada) you read data and operated on it, but the program always ran the same lines, once each. Now you will solve two problems: **choosing** what to do depending on the data and **repeating** without copying code.

## Objectives

- Build conditions with comparison and logical operators.
- Choose paths with `if`, `else` and `switch`.
- Repeat with `while`, `do while` and `for`.
- Detect invalid input.

## Conditions

A condition is an expression that yields `true` or `false`. Values are compared with `==`, `!=`, `<`, `<=`, `>` and `>=`, and combined with `&&` (and), `||` (or) and `!` (not). `&&` and `||` evaluate left to right and stop as soon as the result is decided.

```cpp
#include <iostream>

int main() {
    const int age{20};
    const bool has_ticket{true};

    if (age < 18) {
        std::cout << "Underage\n";
    } else if (!has_ticket) {
        std::cout << "Ticket missing\n";
    } else {
        std::cout << "May enter\n";
    }
    return 0;
}
```

Output:

```text
May enter
```

Only **the first** branch whose condition is true runs. For a short choice between two values there is the conditional operator: `condition ? a : b`.

## `switch`

When you compare an integer or a character against several fixed values, `switch` is clearer than a chain of `if`.

```cpp
#include <iostream>

int main() {
    const char option{'b'};

    switch (option) {
        case 'a':
            std::cout << "Add\n";
            break;
        case 'b':
        case 'B':
            std::cout << "Remove\n";
            break;
        default:
            std::cout << "Unknown option\n";
            break;
    }
    return 0;
}
```

Output:

```text
Remove
```

`break` leaves the `switch`. Without it, execution continues into the next case. Two consecutive labels, such as `'b'` and `'B'`, share the same code.

## `while` and `do while`

`while` repeats **as long as** the condition is true and checks it before each pass. `do while` checks at the end, so it runs the body at least once.

```cpp
#include <iostream>

int main() {
    int number{4096};
    int digits{0};

    do {
        number /= 10;
        ++digits;
    } while (number != 0);

    std::cout << "Digits: " << digits << '\n';
    return 0;
}
```

Output:

```text
Digits: 4
```

We use `do while` because even `0` has one digit.

## Validating what the user types

A read can fail, and the expression `std::cin >> x` itself works as a condition: it is false if nothing could be read. This lets you read until the data runs out or something that is not a number appears.

<!-- check: stdin "10 20 5 end\n" -->
```cpp
#include <iostream>

int main() {
    int sum{0};
    int value{};

    while (std::cin >> value) {
        sum += value;
    }
    std::cout << "Sum: " << sum << '\n';
    return 0;
}
```

Output:

```text
Sum: 35
```

## `for`

`for` puts the start, the condition and the step in one line. It is the natural choice when you count repetitions.

```cpp
#include <iostream>

int main() {
    for (int i{1}; i <= 10; ++i) {
        if (i % 2 != 0) {
            continue;  // skip odd numbers
        }
        if (i > 8) {
            break;     // end the loop
        }
        std::cout << i << ' ';
    }
    std::cout << '\n';
    return 0;
}
```

Output:

```text
2 4 6 8
```

The variable `i` only exists inside the loop. Declare each variable in the smallest possible **scope**: the pair of braces where it is used.

## Common mistakes

- **Writing `=` instead of `==`.** `if (x = 0)` assigns; warnings usually catch it.
- **Forgetting `break` in a `switch`.** Execution falls into the next case.
- **Infinite loops.** If nothing changes the condition, the loop never ends. In a terminal you interrupt it with Ctrl+C.
- **Off-by-one errors.** `i < 10` makes one pass fewer than `i <= 10`.
- **Putting `;` after `if (...)` or `for (...)`.** The body ends up empty.

## Summary

- `if` chooses between paths by a condition; `switch` compares against constant values.
- `while` checks first; `do while`, afterwards; `for` is ideal for counting.
- `break` leaves and `continue` jumps to the next pass.
- `std::cin >> x` tells you whether the read succeeded.

## Practice exercises

### Exercise 1: even or odd

Read an integer, check that the read is valid and say whether it is even or odd.

<details><summary>Show solution</summary>

<!-- check: stdin "7\n" -->
```cpp
#include <iostream>

int main() {
    int n{};
    if (!(std::cin >> n)) {
        std::cout << "Invalid input\n";
        return 1;
    }
    std::cout << (n % 2 == 0 ? "Even" : "Odd") << '\n';
    return 0;
}
```

Output:

```text
Odd
```

</details>

### Exercise 2: multiplication table

Show the 7 times table from 1 to 5.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

int main() {
    for (int i{1}; i <= 5; ++i) {
        std::cout << "7 x " << i << " = " << 7 * i << '\n';
    }
    return 0;
}
```

Output:

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
```

</details>

### Exercise 3: factorial

Compute the factorial of 10 with a loop.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

int main() {
    long long factorial{1};
    for (int i{2}; i <= 10; ++i) {
        factorial *= i;
    }
    std::cout << factorial << '\n';
    return 0;
}
```

Output:

```text
3628800
```

`long long` gives some headroom: the factorial grows very fast and soon exceeds the range of `int`.

</details>
