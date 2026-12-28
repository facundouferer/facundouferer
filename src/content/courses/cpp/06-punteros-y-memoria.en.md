---
title: 'Pointers and memory'
course: 'cpp'
slug: 'punteros-y-memoria'
description: 'Understand addresses, pointers, nullptr, the stack and dynamic memory, and why managing new and delete by hand is dangerous.'
order: 6
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/cadenas-y-vectores) you used `std::vector`, which grows on its own. Where does that memory come from? To understand it, and to read existing code, you need to know **pointers**.

## Objectives

- Get an address with `&` and access its contents with `*`.
- Use `nullptr` and pointers to `const`.
- Tell automatic memory apart from dynamic memory.
- Recognize the errors produced by manual `new`/`delete`.

## Addresses and pointers

Every object occupies a place in memory, which has an **address**. A pointer is a variable that stores an address. `int*` means "pointer to `int`".

```cpp
#include <iostream>

int main() {
    int score{10};
    int* pointer{&score};  // & gets the address

    std::cout << *pointer << '\n';  // * accesses the pointed object
    *pointer = 25;
    std::cout << score << '\n';
    return 0;
}
```

Output:

```text
10
25
```

We do not show the address itself: it changes from one run to the next.

## Pointers and references

A reference always names an object and is never rebound. A pointer may point at nothing and may move on to another object. To express "points at nothing" we use `nullptr`. Dereferencing a null pointer is undefined behavior, so check it first.

```cpp
#include <iostream>

void show(const int* item) {
    if (item == nullptr) {
        std::cout << "no data\n";
        return;
    }
    std::cout << *item << '\n';
}

int main() {
    const int a{5};
    const int b{8};
    const int* current{nullptr};

    show(current);
    current = &a;
    show(current);
    current = &b;
    show(current);
    return 0;
}
```

Output:

```text
no data
5
8
```

`const int*` is a pointer to an `int` that cannot be modified through it. `int* const` is a pointer that cannot change its target.

Rule of thumb: use a reference when there is always an object, and a pointer when there might not be one.

## Arrays and pointer arithmetic

The language has fixed-size arrays, `int data[3]{1, 2, 3};`. In many expressions the name turns into a pointer to the first element, and `p + 1` points to the next one. That conversion loses the size, which is why we prefer `std::vector`.

```cpp
#include <iostream>

int main() {
    const int data[3]{4, 7, 9};
    const int* p{data};

    std::cout << *p << ' ' << *(p + 1) << ' ' << p[2] << '\n';
    return 0;
}
```

Output:

```text
4 7 9
```

Going past the bounds of the array is undefined behavior.

## Stack and heap

Local variables have **automatic duration**: they are destroyed when their block is left. They are usually said to live on the *stack*.

**Dynamic memory** (the *heap*) is requested at run time and lives until it is released. `new` allocates an object and returns its address; `delete` releases it. For arrays they are `new[]` and `delete[]`.

```cpp
#include <iostream>

int main() {
    int* value{new int{42}};
    std::cout << *value << '\n';
    delete value;
    value = nullptr;
    return 0;
}
```

Output:

```text
42
```

## Why it is dangerous

Every `new` requires exactly one `delete`, on **every** possible path:

```cpp
bool process(int limit) {
    int* buffer{new int[100]{}};
    if (limit > 100) {
        return false;      // leak: never released
    }
    delete[] buffer;
    return true;
}
```

The three classic errors are:

- **Leak:** forgetting `delete`; the memory stays taken for as long as the program runs.
- **Dangling pointer:** using a pointer after releasing, or returning the address of a local variable.
- **Double release:** calling `delete` twice on the same thing.

The last two are undefined behavior. The modern C++ answer is to have an object release automatically. That is the idea behind `std::vector` and `std::string`, and you will study it as **RAII** and **smart pointers**. In new code do not write `delete`; "raw" pointers are still useful to observe objects someone else manages.

## Common mistakes

- **Leaving a pointer uninitialized.** Use `nullptr` or a valid address.
- **Dereferencing `nullptr`.**
- **Mixing `new[]` with `delete`** (without brackets).
- **Declaring `int* a, b;`** and believing both are pointers: `b` is an `int`. Declare one per line.

## Summary

- `&x` gives the address and `*p` accesses the object.
- `nullptr` means there is no object.
- Automatic things are destroyed on their own; what `new` creates must be released.
- Avoid managing memory by hand.

## Practice exercises

### Exercise 1: modify through a pointer

Write a function that adds 1 to the pointed integer if the pointer is not null.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

void increment(int* n) {
    if (n != nullptr) {
        ++*n;
    }
}

int main() {
    int x{6};
    increment(&x);
    increment(nullptr);
    std::cout << x << '\n';
    return 0;
}
```

Output:

```text
7
```

</details>

### Exercise 2: search

Return a pointer to the first negative value of a vector, or `nullptr` if there is none.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <vector>

const int* first_negative(const std::vector<int>& v) {
    for (const int& x : v) {
        if (x < 0) {
            return &x;
        }
    }
    return nullptr;
}

int main() {
    const std::vector<int> data{3, -2, 5};
    const int* found{first_negative(data)};
    if (found != nullptr) {
        std::cout << *found << '\n';
    }
    return 0;
}
```

Output:

```text
-2
```

The reference in the loop is essential: with a copy you would return the address of a local variable. The pointer stops being valid if the vector is destroyed or changes size.

</details>

### Exercise 3: diagnose

What is wrong with `int* p{new int{1}}; int* q{p}; delete p; delete q;`?

<details><summary>Show solution</summary>

`p` and `q` point to the same object, so there is a double release: undefined behavior. Copying a pointer does not copy the object.

</details>
