---
title: 'Strings and vectors'
course: 'cpp'
slug: 'cadenas-y-vectores'
description: 'Handle text with std::string, store growing collections with std::vector and traverse them with the range-based for.'
order: 5
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/funciones-y-referencias) you organized the code into functions. But each variable still held a single value. For a hundred grades you are not going to declare a hundred variables: you need a **collection**.

## Objectives

- Use the basic operations of `std::string`.
- Create, fill and traverse a `std::vector`.
- Tell `[]` apart from `at`.
- Pass collections to functions without copying them.

## `std::string`

You have already used strings. Besides holding text, they know their size, can be concatenated and compared, and let you search and extract parts. Positions start at `0`.

```cpp
#include <iostream>
#include <string>

int main() {
    std::string greeting{"Hello"};
    greeting += ", world";

    std::cout << greeting << " (" << greeting.size() << " characters)\n";
    std::cout << greeting[0] << '\n';
    std::cout << greeting.substr(7, 5) << '\n';

    const auto position = greeting.find("world");
    if (position != std::string::npos) {
        std::cout << "Found at " << position << '\n';
    }
    return 0;
}
```

Output:

```text
Hello, world (12 characters)
H
world
Found at 7
```

`substr(start, count)` copies a part. `find` returns `std::string::npos` if it finds nothing. Keep in mind that `size()` counts **bytes**: in UTF-8, an accented letter takes more than one.

## `std::vector`

A `std::vector<T>` is a sequence of elements of type `T` that can grow and frees its own memory.

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> grades{8, 6, 10};
    grades.push_back(7);
    grades[1] = 9;

    std::cout << "Count: " << grades.size() << '\n';
    std::cout << "First: " << grades.front() << ", last: " << grades.back() << '\n';

    grades.pop_back();
    std::cout << "Remaining: " << grades.size() << '\n';
    return 0;
}
```

Output:

```text
Count: 4
First: 8, last: 7
Remaining: 3
```

Watch out for braces and parentheses: `std::vector<int> v{5, 0};` has two elements (5 and 0), while `std::vector<int> v(5, 0);` has five zeros.

## `[]` versus `at`

`v[i]` checks nothing: if `i` is outside the vector, the behavior is **undefined**. `v.at(i)` does check and, if the index does not exist, stops the program with a clear error (you will see how to recover from it later, in *Exceptions and files*). Use `at` when the index comes from a source you do not control, or validate first:

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> v{10, 20, 30};
    const std::size_t index{3};

    if (index < v.size()) {
        std::cout << v.at(index) << '\n';
    } else {
        std::cout << "Index out of range\n";
    }
    return 0;
}
```

Output:

```text
Index out of range
```

`std::size_t` is the unsigned type for sizes and indexes.

## Range-based for

To visit every element you do not need indexes:

- `for (int x : v)` copies each element.
- `for (int& x : v)` lets you modify it.
- `for (const auto& x : v)` reads without copying.

```cpp
#include <iostream>
#include <string>
#include <vector>

void show(const std::vector<std::string>& names) {
    for (const auto& name : names) {
        std::cout << name << ' ';
    }
    std::cout << '\n';
}

int main() {
    std::vector<std::string> team{"ana", "beto", "caro"};
    for (auto& name : team) {
        name[0] = static_cast<char>(name[0] - 'a' + 'A');
    }
    show(team);
    return 0;
}
```

Output:

```text
Ana Beto Caro
```

The switch to uppercase works here because these are unaccented ASCII letters. Notice that `show` receives the vector by constant reference.

## Filling a vector from input

<!-- check: stdin "4 8 6\n" -->
```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<double> values{};
    double item{};
    while (std::cin >> item) {
        values.push_back(item);
    }

    if (values.empty()) {
        std::cout << "No data\n";
        return 0;
    }
    double sum{0.0};
    for (const double v : values) {
        sum += v;
    }
    std::cout << "Average: " << sum / static_cast<double>(values.size()) << '\n';
    return 0;
}
```

Output:

```text
Average: 6
```

## Common mistakes

- **Accessing out of range with `[]`.**
- **Using `front` or `back` on an empty vector.**
- **Looping with `i <= v.size()`.** The last valid index is `size() - 1`.
- **Subtracting with unsigned sizes.** `v.size() - 1` on an empty vector gives a huge number.
- **Adding elements inside a range-based for** over the same vector: the references become invalid.

## Summary

- `std::string` manages text and `std::vector` growing sequences.
- `at` checks the index; `[]` does not.
- The range-based for traverses without indexes; `const auto&` avoids copies.
- Pass collections by `const&` if you only read them.

## Practice exercises

### Exercise 1: the largest

Write a function that returns the largest value of a non-empty vector.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <vector>

int largest(const std::vector<int>& v) {
    int result{v.at(0)};
    for (const int x : v) {
        if (x > result) {
            result = x;
        }
    }
    return result;
}

int main() {
    std::cout << largest({3, 11, 7}) << '\n';
    return 0;
}
```

Output:

```text
11
```

</details>

### Exercise 2: reverse text

Build a string with the characters of `roma` in reverse order.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <string>

int main() {
    const std::string text{"roma"};
    std::string reversed{};
    for (const char c : text) {
        reversed = c + reversed;
    }
    std::cout << reversed << '\n';
    return 0;
}
```

Output:

```text
amor
```

</details>

### Exercise 3: keep even numbers

Create a new vector with only the even numbers of `{1, 2, 3, 4, 5, 6}`.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> all{1, 2, 3, 4, 5, 6};
    std::vector<int> evens{};
    for (const int n : all) {
        if (n % 2 == 0) {
            evens.push_back(n);
        }
    }
    for (const int n : evens) {
        std::cout << n << ' ';
    }
    std::cout << '\n';
    return 0;
}
```

Output:

```text
2 4 6
```

</details>
