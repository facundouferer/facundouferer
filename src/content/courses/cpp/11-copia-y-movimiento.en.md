---
title: 'Copy and move'
course: 'cpp'
slug: 'copia-y-movimiento'
description: 'Control how objects are copied and moved, use std::move and apply the rule of zero and the rule of five.'
order: 11
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/punteros-inteligentes) you saw that a `unique_ptr` cannot be copied, but its ownership can be transferred. That raises the general problem: what happens when one object goes into another? Sometimes you want a **duplicate** and sometimes you want to **hand over** the contents without duplicating them.

## Objectives

- Tell copying apart from moving.
- Use `std::move` to hand over resources.
- Write copy and move operations when needed.
- Apply the rule of zero and the rule of five.

## Copying

Copying creates an independent object. Standard types do it well:

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{1, 2, 3};
    std::vector<int> b{a};  // copy
    b.push_back(4);
    std::cout << a.size() << ' ' << b.size() << '\n';
    return 0;
}
```

Output:

```text
3 4
```

## Moving

If `a` is not going to be used again, copying its data is wasteful. **Moving** gives `b` the internal resources. `std::move(a)` moves nothing by itself: it turns `a` into an expression that *can* be moved from.

```cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>

int main() {
    std::vector<std::string> names{};
    std::string name{"Margaret Hamilton"};
    names.push_back(std::move(name));

    auto first = std::make_unique<int>(10);
    auto second = std::move(first);

    std::cout << names.at(0) << '\n';
    std::cout << (first == nullptr) << ' ' << *second << '\n';
    return 0;
}
```

Output:

```text
Margaret Hamilton
1 10
```

A moved-from standard object is left **valid but with an unspecified value**: you may destroy it or assign it another value, not assume what it holds. `unique_ptr` is a case with a guarantee: it becomes null.

## Lvalues, rvalues and `&&`

Put simply, an **lvalue** has a name and keeps existing (`a`); an **rvalue** is a temporary or something marked with `std::move`. `T&&` is an **rvalue reference**, which only binds to rvalues. This lets overloads tell the two cases apart.

```cpp
#include <iostream>
#include <string>
#include <utility>

void receive(const std::string&) { std::cout << "would copy\n"; }
void receive(std::string&&) { std::cout << "may move\n"; }

int main() {
    std::string s{"data"};
    receive(s);
    receive(std::string{"temporary"});
    receive(std::move(s));
    return 0;
}
```

Output:

```text
would copy
may move
may move
```

## The five operations

A class that manages a resource by hand must define: destructor, copy constructor, copy assignment, move constructor and move assignment. This is the **rule of five**.

```cpp
#include <iostream>
#include <utility>

class Box {
public:
    explicit Box(int v) : value_{new int{v}} {}
    ~Box() { delete value_; }

    Box(const Box& other) : value_{new int{other.read()}} {}
    Box(Box&& other) noexcept : value_{std::exchange(other.value_, nullptr)} {}

    Box& operator=(Box other) noexcept {  // works for copy and move
        std::swap(value_, other.value_);
        return *this;
    }

    bool empty() const { return value_ == nullptr; }
    int read() const { return empty() ? 0 : *value_; }

private:
    int* value_;
};

int main() {
    Box a{5};
    const Box b{a};             // copy
    const Box c{std::move(a)};  // move
    std::cout << b.read() << ' ' << c.read() << ' ' << a.empty() << '\n';
    return 0;
}
```

Output:

```text
5 5 1
```

Key points:

- `std::exchange` returns the previous pointer and leaves `nullptr` in the source.
- The assignment takes its parameter **by value** (copied or moved) and swaps; the destructor of the parameter releases the old data. This way `x = x` works too.
- `noexcept` promises the function throws no exceptions (a topic of *Exceptions and files*). Without that promise, `std::vector` may prefer copying when it grows.

Copying an empty `Box` produces one holding 0; that is a choice of this example.

## Back to the rule of zero

Replacing `int*` with `std::unique_ptr<int>`, destructor and move come for free, and with `int`, everything does. Write all five only in the class whose sole job is managing the resource.

Do not use `std::move` when returning a local variable: `return result;` already lets the compiler elide the copy or move, and `return std::move(result);` can prevent that.

## Common mistakes

- **Using the value of an object after moving from it.**
- **Believing `std::move` moves** a `const` object: it is copied.
- **Defining a destructor and forgetting the copy:** two owners of one pointer.
- **Putting `std::move` on the `return`** of a local variable.

## Summary

- Copying duplicates; moving transfers resources.
- `std::move` only enables the move.
- Rule of zero by default; rule of five if you manage a resource.
- Mark moves as `noexcept`.

## Practice exercises

### Exercise 1: transfer ownership

Move a `unique_ptr<std::string>` into a function that takes it by value.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>

void consume(std::unique_ptr<std::string> text) {
    std::cout << *text << '\n';
}

int main() {
    auto t = std::make_unique<std::string>("handed over");
    consume(std::move(t));
    std::cout << (t == nullptr) << '\n';
    return 0;
}
```

Output:

```text
handed over
1
```

</details>

### Exercise 2: copy or move?

In `std::vector<int> b{a};` and `std::vector<int> c{std::move(a)};`, what does each one do?

<details><summary>Show solution</summary>

The first copies every element and `a` does not change. The second transfers the contents to `c`; afterwards you must not assume anything about what `a` holds without assigning it a value first.

</details>

### Exercise 3: forbid copies

Define a `Lock` class that cannot be copied.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

class Lock {
public:
    Lock() = default;
    Lock(const Lock&) = delete;
    Lock& operator=(const Lock&) = delete;
};

int main() {
    const Lock lock{};
    static_cast<void>(lock);
    std::cout << "a single lock\n";
    return 0;
}
```

Output:

```text
a single lock
```

`static_cast<void>(lock)` avoids the unused variable warning.

</details>
