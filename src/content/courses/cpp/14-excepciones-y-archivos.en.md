---
title: 'Exceptions and files'
course: 'cpp'
slug: 'excepciones-y-archivos'
description: 'Report and handle errors with exceptions, and read and write files with streams that close themselves thanks to RAII.'
order: 14
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/contenedores-y-algoritmos) you processed data in memory, which is lost when the program ends. Also, what does a function do when it cannot do its job? We close the course with **errors** and **files**.

## Objectives

- Throw and catch standard exceptions.
- Define your own exception.
- Understand stack unwinding and RAII.
- Write and read text files.

## Exceptions

`throw` raises an error and leaves the normal flow. Execution jumps to the first compatible `catch`, in this function or in one that called it. Catch **by constant reference**.

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

double average(const std::vector<int>& v) {
    if (v.empty()) {
        throw std::invalid_argument{"there is no data"};
    }
    double sum{0};
    for (const int x : v) {
        sum += x;
    }
    return sum / static_cast<double>(v.size());
}

int main() {
    try {
        std::cout << average({4, 6}) << '\n';
        std::cout << average({}) << '\n';
    } catch (const std::invalid_argument& error) {
        std::cout << "Error: " << error.what() << '\n';
    }
    return 0;
}
```

Output:

```text
5
Error: there is no data
```

The library offers types such as `std::invalid_argument`, `std::out_of_range` (what `vector::at` throws) and `std::runtime_error`; all derive from `std::exception`. If nobody catches, the program ends.

## Custom exceptions and RAII

You can derive from `std::runtime_error`. As a caught exception propagates, the local objects of the blocks being left are destroyed: this is **stack unwinding**. That is why RAII needs no special cleanup code.

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

class InsufficientFunds : public std::runtime_error {
public:
    explicit InsufficientFunds(int missing)
        : std::runtime_error{"missing " + std::to_string(missing)} {}
};

struct Record {
    ~Record() { std::cout << "operation closed\n"; }
};

void pay(int balance, int cost) {
    const Record record{};
    if (cost > balance) {
        throw InsufficientFunds{cost - balance};
    }
    std::cout << "paid\n";
}

int main() {
    try {
        pay(50, 80);
    } catch (const InsufficientFunds& error) {
        std::cout << error.what() << '\n';
    } catch (const std::exception& error) {
        std::cout << "another error: " << error.what() << '\n';
    }
    return 0;
}
```

Output:

```text
operation closed
missing 30
```

Order the `catch` blocks from most specific to most general. Use exceptions for failures that prevent the task, not for ordinary program control. A `noexcept` function that lets an exception escape terminates the program, and a destructor must not throw.

## Files

`<fstream>` offers `std::ofstream` for writing and `std::ifstream` for reading. They work like `std::cout` and `std::cin`, and their destructor closes the file. Always check that they opened.

```cpp
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

void save(const std::string& path, const std::vector<std::string>& lines) {
    std::ofstream out{path};
    if (!out) {
        throw std::runtime_error{"could not create " + path};
    }
    for (const auto& line : lines) {
        out << line << '\n';
    }
}

std::vector<std::string> load(const std::string& path) {
    std::ifstream in{path};
    if (!in) {
        throw std::runtime_error{"could not open " + path};
    }
    std::vector<std::string> lines{};
    std::string line{};
    while (std::getline(in, line)) {
        lines.push_back(line);
    }
    return lines;
}

int main() {
    try {
        save("tasks.txt", {"study C++", "rest"});
        for (const auto& task : load("tasks.txt")) {
            std::cout << "- " << task << '\n';
        }
        load("missing.txt");
    } catch (const std::runtime_error& error) {
        std::cout << error.what() << '\n';
    }
    return 0;
}
```

Output:

```text
- study C++
- rest
could not open missing.txt
```

Relative paths start from the folder where you run the program. Opening an `ofstream` **erases** the previous contents; to append use `std::ofstream out{path, std::ios::app};`.

## Common mistakes

- **Catching by value:** it copies and may slice the exception.
- **An empty `catch`** that hides the problem.
- **Not checking that the file opened.**
- **Using `while (!in.eof())`** instead of putting the read in the condition.
- **Throwing texts or numbers** instead of types derived from `std::exception`.

## Summary

- `throw`, `try` and `catch` separate errors from the normal flow.
- Catch by `const&`, from specific to general.
- Stack unwinding runs destructors.
- File streams apply RAII.

With this you have completed the journey: from compiling a program to writing modern C++ with your own types, the standard library and resource management.

## Practice exercises

### Exercise 1: invalid index

Catch the error of `at` on a vector.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    const std::vector<int> v{1, 2};
    try {
        std::cout << v.at(5) << '\n';
    } catch (const std::out_of_range&) {
        std::cout << "invalid index\n";
    }
    return 0;
}
```

Output:

```text
invalid index
```

We do not show `what()` because its text depends on the compiler.

</details>

### Exercise 2: add up a file

Write three numbers to a file and add them when reading it.

<details><summary>Show solution</summary>

```cpp
#include <fstream>
#include <iostream>

int main() {
    {
        std::ofstream out{"numbers.txt"};
        out << 5 << ' ' << 10 << ' ' << 15 << '\n';
    }  // closed here
    std::ifstream in{"numbers.txt"};
    if (!in) {
        std::cout << "could not open\n";
        return 1;
    }
    int sum{0};
    int n{};
    while (in >> n) {
        sum += n;
    }
    std::cout << sum << '\n';
    return 0;
}
```

Output:

```text
30
```

</details>

### Exercise 3: validate

Write `int integer_root(int n)` that rejects negatives with an exception.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <stdexcept>

int integer_root(int n) {
    if (n < 0) {
        throw std::invalid_argument{"negative number"};
    }
    int r{0};
    while ((r + 1) <= n / (r + 1)) {
        ++r;
    }
    return r;
}

int main() {
    try {
        std::cout << integer_root(20) << '\n';
        std::cout << integer_root(-1) << '\n';
    } catch (const std::invalid_argument& error) {
        std::cout << error.what() << '\n';
    }
    return 0;
}
```

Output:

```text
4
negative number
```

The condition divides instead of multiplying so that large numbers do not overflow.

</details>
