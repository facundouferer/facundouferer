---
title: 'Templates'
course: 'cpp'
slug: 'plantillas'
description: 'Write generic functions and classes with templates, use value parameters and express requirements with C++20 concepts.'
order: 12
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/copia-y-movimiento) you fine-tuned how objects travel. Another kind of repetition remains: a `maximum` function for `int`, an identical one for `double`, another for `std::string`. **Templates** let you write the code once and leave the type as a parameter.

## Objectives

- Write function templates and class templates.
- Understand type deduction.
- Use template parameters that are values.
- Constrain a template with concepts.

## Function templates

```cpp
#include <iostream>
#include <string>

template <typename T>
const T& maximum(const T& a, const T& b) {
    return (a < b) ? b : a;
}

int main() {
    std::cout << maximum(3, 9) << '\n';
    std::cout << maximum(2.5, 1.5) << '\n';
    std::cout << maximum(std::string{"pear"}, std::string{"plum"}) << '\n';
    std::cout << maximum<double>(3, 4.5) << '\n';
    return 0;
}
```

Output:

```text
9
2.5
plum
4.5
```

The compiler **deduces** `T` from the arguments and generates a concrete function for each type used. With `maximum(3, 4.5)` deduction fails because there are two candidates; `<double>` settles it. `T` only works if it supports the operations in the body, here `<`.

We return a reference to one of the arguments: use it right away or copy it; do not keep a reference to a result obtained from temporaries.

## Class templates

```cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>

template <typename T>
class Stack {
public:
    void push(T value) { items_.push_back(std::move(value)); }
    void pop() { items_.pop_back(); }  // requires a non-empty stack
    const T& top() const { return items_.back(); }
    bool empty() const { return items_.empty(); }

private:
    std::vector<T> items_{};
};

int main() {
    Stack<std::string> tasks{};
    tasks.push("read");
    tasks.push("practice");

    while (!tasks.empty()) {
        std::cout << tasks.top() << '\n';
        tasks.pop();
    }
    return 0;
}
```

Output:

```text
practice
read
```

`std::vector` and `std::unique_ptr` are templates: that is why you write `std::vector<int>`.

Because the compiler needs to see the full definition to generate each version, templates are normally written **in the header**, not in a separate `.cpp`.

## Parameters that are values

A template parameter can be a number known at compile time. That is how `std::array<int, 3>` works, a fixed-size array that does not lose its size.

```cpp
#include <array>
#include <cstddef>
#include <iostream>

template <std::size_t N>
int total_of(const std::array<int, N>& values) {
    int total{0};
    for (const int v : values) {
        total += v;
    }
    return total;
}

int main() {
    const std::array<int, 3> a{1, 2, 3};
    const std::array<int, 5> b{1, 1, 1, 1, 1};
    std::cout << total_of(a) << ' ' << total_of(b) << '\n';
    return 0;
}
```

Output:

```text
6 5
```

## Concepts

If you use a template with an unsuitable type, the error can be long and confusing. In C++20, a **concept** states the requirement in the signature.

```cpp
#include <concepts>
#include <iostream>

template <std::integral T>
bool is_even(T n) {
    return n % 2 == 0;
}

template <typename T>
concept Addable = requires(T a, T b) {
    { a + b } -> std::convertible_to<T>;
};

template <Addable T>
T twice(const T& x) {
    return x + x;
}

int main() {
    std::cout << is_even(8) << ' ' << twice(21) << ' ' << twice(1.5) << '\n';
    return 0;
}
```

Output:

```text
1 42 3
```

Now `is_even(2.5)` does not compile and the message says `double` does not satisfy `std::integral`. `requires` lists expressions that must be valid.

You can also write `auto` in a parameter (`void show(const auto& x)`): it is a short form of a template.

## What happens at compile time

A template on its own generates no code. Each combination of arguments used produces an **instantiation**: `maximum<int>` and `maximum<double>` are two different functions. That is why this polymorphism is resolved at compile time, unlike virtual functions, which choose the version while the program runs.

Use templates when the types are known at compile time and the algorithm is the same. Use inheritance when you need to mix different types in one collection while the program runs. The price of templates is slower builds and, sometimes, a larger executable.

## Common mistakes

- **Defining the template in a `.cpp`** and using it from another: link error.
- **Mixing types** so that `T` cannot be deduced.
- **Assuming operations** the type does not have.
- **Generalizing too early.** Write a template when there are at least two real uses.

## Summary

- A template is a mold; the compiler generates the versions used.
- It can be parameterized by types and values.
- Concepts document and check requirements.
- Definitions go in headers.

## Practice exercises

### Exercise 1: count equals

Count how many times a value appears in a `std::vector<T>`.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <vector>

template <typename T>
int count_of(const std::vector<T>& v, const T& target) {
    int total{0};
    for (const auto& x : v) {
        if (x == target) {
            ++total;
        }
    }
    return total;
}

int main() {
    const std::vector<char> letters{'a', 'b', 'a'};
    std::cout << count_of(letters, 'a') << '\n';
    return 0;
}
```

Output:

```text
2
```

</details>

### Exercise 2: generic pair

Create `Pair<A, B>` with two values of different types.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <string>

template <typename A, typename B>
struct Pair {
    A first;
    B second;
};

int main() {
    const Pair<std::string, int> age{"Ada", 36};
    std::cout << age.first << ' ' << age.second << '\n';
    return 0;
}
```

Output:

```text
Ada 36
```

The library already offers `std::pair`.

</details>

### Exercise 3: decimals only

Constrain a `half` function to floating-point types.

<details><summary>Show solution</summary>

```cpp
#include <concepts>
#include <iostream>

template <std::floating_point T>
T half(T x) {
    return x / 2;
}

int main() {
    std::cout << half(5.0) << '\n';
    return 0;
}
```

Output:

```text
2.5
```

</details>
