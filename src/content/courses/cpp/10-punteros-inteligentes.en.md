---
title: 'Smart pointers'
course: 'cpp'
slug: 'punteros-inteligentes'
description: 'Express ownership of dynamic objects with unique_ptr, shared_ptr and weak_ptr, without writing delete.'
order: 10
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/herencia-y-polimorfismo) polymorphic objects were local variables. If the types are decided while the program runs, they must be created dynamically, and going back to `new` and `delete` would bring back the old leaks. **Smart pointers** apply RAII to a pointer.

## Objectives

- Create objects with `std::make_unique`.
- Keep polymorphic objects in a vector.
- Know when to use `std::shared_ptr` and `std::weak_ptr`.
- Tell owning apart from observing.

## `std::unique_ptr`

It represents **exclusive ownership**: there is a single owner and, when it goes away, the object is destroyed. It is used like a pointer (`*` and `->`) and adds hardly any cost over a raw one.

```cpp
#include <iostream>
#include <memory>
#include <string>

struct Session {
    std::string user;
    ~Session() { std::cout << "closing the session of " << user << '\n'; }
};

int main() {
    {
        const auto session = std::make_unique<Session>("ada");
        std::cout << "active: " << session->user << '\n';
    }
    std::cout << "end\n";
    return 0;
}
```

Output:

```text
active: ada
closing the session of ada
end
```

There is no `new` or `delete` in sight. A `unique_ptr` **cannot be copied**, because there would be two owners. Ownership can be transferred; you will see how in *Copy and move*.

## Polymorphism with an owner

A vector of `unique_ptr<Base>` holds objects of different derived types and releases them along with the vector. A **factory** function can return a `unique_ptr`.

```cpp
#include <iostream>
#include <memory>
#include <vector>

struct Shape {
    virtual ~Shape() = default;
    virtual int area() const = 0;
};

struct Square : Shape {
    explicit Square(int s) : side{s} {}
    int area() const override { return side * side; }
    int side;
};

struct Rectangle : Shape {
    Rectangle(int b, int h) : base{b}, height{h} {}
    int area() const override { return base * height; }
    int base;
    int height;
};

std::unique_ptr<Shape> create(char kind) {
    if (kind == 's') {
        return std::make_unique<Square>(3);
    }
    return std::make_unique<Rectangle>(2, 5);
}

int main() {
    std::vector<std::unique_ptr<Shape>> shapes{};
    shapes.push_back(create('s'));
    shapes.push_back(create('r'));

    for (const auto& shape : shapes) {
        std::cout << shape->area() << '\n';
    }
    return 0;
}
```

Output:

```text
9
10
```

The virtual destructor of `Shape` is essential here.

## Observing without owning

If a function only uses the object, do not pass it the smart pointer: take `const T&`, or `T*` when the object may be missing. `get()` returns the raw pointer; do not `delete` it. `reset()` destroys the object and leaves the pointer empty, and an empty smart pointer is false in an `if`.

```cpp
#include <iostream>
#include <memory>

void show(const int& n) {
    std::cout << n << '\n';
}

int main() {
    auto number = std::make_unique<int>(12);
    show(*number);
    number.reset();
    if (!number) {
        std::cout << "empty\n";
    }
    return 0;
}
```

Output:

```text
12
empty
```

## `std::shared_ptr`

Sometimes several parts must keep the same object alive. `shared_ptr` counts its owners and destroys the object when the last one goes away.

```cpp
#include <iostream>
#include <memory>

int main() {
    const auto a = std::make_shared<int>(5);
    std::cout << a.use_count() << '\n';
    {
        const auto b = a;  // another owner of the same integer
        std::cout << a.use_count() << '\n';
    }
    std::cout << a.use_count() << '\n';
    return 0;
}
```

Output:

```text
1
2
1
```

It has a cost (the shared count) and makes it less clear when the object dies. Always start with `unique_ptr`.

## `std::weak_ptr`

If two objects point to each other with `shared_ptr`, the count never reaches zero and there is a leak. `weak_ptr` observes without adding owners; `lock()` returns a `shared_ptr`, empty if the object no longer exists.

```cpp
#include <iostream>
#include <memory>

int main() {
    std::weak_ptr<int> observer{};
    {
        const auto owner = std::make_shared<int>(8);
        observer = owner;
        if (const auto copy = observer.lock()) {
            std::cout << *copy << '\n';
        }
    }
    std::cout << (observer.expired() ? "gone" : "alive") << '\n';
    return 0;
}
```

Output:

```text
8
gone
```

## How to decide

Before choosing a smart pointer, ask whether you need dynamic memory at all. A local variable or an ordinary member already destroys itself and is simpler. Turn to `unique_ptr` when the object must outlive the block that creates it, when its concrete type is decided at run time or when it may not exist. Use `shared_ptr` only if you cannot point to a single responsible owner.

The type of a parameter documents intent: taking `std::unique_ptr<T>` by value means the function keeps the object; taking `T&` means it only uses it.

## Common mistakes

- **Using `shared_ptr` out of habit.**
- **Creating two smart pointers from the same raw pointer:** double release.
- **Calling `delete ptr.get()`.**
- **Dereferencing an empty smart pointer.**

## Summary

- `unique_ptr` + `make_unique`: one owner; the default choice.
- `shared_ptr`: several owners with a reference count.
- `weak_ptr`: observes without extending life.
- To just use an object, pass a reference.

## Practice exercises

### Exercise 1: box

Create a dynamic `int` with value 7, double it and show it.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <memory>

int main() {
    const auto box = std::make_unique<int>(7);
    *box *= 2;
    std::cout << *box << '\n';
    return 0;
}
```

Output:

```text
14
```

`const` stops the pointer from changing, not the pointed integer.

</details>

### Exercise 2: count owners

Store the same `shared_ptr` twice in a vector and show the count.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <memory>
#include <vector>

int main() {
    const auto item = std::make_shared<int>(1);
    const std::vector<std::shared_ptr<int>> list{item, item};
    std::cout << item.use_count() << '\n';
    return 0;
}
```

Output:

```text
3
```

There are three owners: `item` and the two copies in the vector.

</details>

### Exercise 3: choose

In a tree where each node owns its children and each child knows its parent, which pointers would you use?

<details><summary>Show solution</summary>

A `unique_ptr` from the parent to each child (a single owner) and a raw observing pointer from the child to the parent, which outlives it. There is no need to share ownership.

</details>
