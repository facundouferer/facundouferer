---
title: 'Constructors and RAII'
course: 'cpp'
slug: 'constructores-y-raii'
description: 'Initialize objects with constructors, release resources in destructors and apply RAII and the rule of zero.'
order: 8
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/estructuras-y-clases) your classes protected their data, but a freshly created object only had the default values. The problem from *Pointers and memory* was also still open: how to guarantee that a resource is always released. Both are solved by controlling the **birth and death** of an object.

## Objectives

- Write constructors with a member initializer list.
- Use `explicit` and `= default`.
- Understand when a destructor runs.
- Apply RAII and the rule of zero.

## Constructors

A **constructor** has the name of the class, declares no return type and runs when the object is created. The **member initializer list** (after `:`) builds each member directly, in the order in which members are declared in the class.

```cpp
#include <iostream>
#include <string>

class Book {
public:
    Book(const std::string& title, int pages)
        : title_{title}, pages_{pages > 0 ? pages : 1} {}

    explicit Book(const std::string& title) : Book{title, 100} {}

    void show() const {
        std::cout << title_ << " (" << pages_ << " p.)\n";
    }

private:
    std::string title_;
    int pages_;
};

int main() {
    const Book a{"Hopscotch", 600};
    const Book b{"Draft"};
    a.show();
    b.show();
    return 0;
}
```

Output:

```text
Hopscotch (600 p.)
Draft (100 p.)
```

The second constructor **delegates** to the first. `explicit` stops a text from silently turning into a `Book`; use it on single-parameter constructors.

If you write no constructor, the compiler generates a default one. If you write another and want to keep it, ask for it with `Book() = default;`.

## Destructors

The **destructor**, `~Class()`, runs when the object stops existing: when its block is left, on a `return` or when the object containing it is destroyed. Local objects are destroyed in **reverse** order of construction.

```cpp
#include <iostream>
#include <string>

class Trace {
public:
    explicit Trace(const std::string& name) : name_{name} {
        std::cout << "enter " << name_ << '\n';
    }
    ~Trace() {
        std::cout << "leave " << name_ << '\n';
    }

private:
    std::string name_;
};

int main() {
    const Trace a{"A"};
    {
        const Trace b{"B"};
    }
    const Trace c{"C"};
    std::cout << "end of main\n";
    return 0;
}
```

Output:

```text
enter A
enter B
leave B
enter C
end of main
leave C
leave A
```

## RAII

**RAII** (*Resource Acquisition Is Initialization*) is the central idea of C++: an object **acquires** a resource in its constructor and **releases** it in its destructor. Memory, files or connections are tied to the lifetime of a variable.

```cpp
#include <iostream>

class Buffer {
public:
    explicit Buffer(int size) : data_{new int[size]{}} {}
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer&) = delete;             // forbids copying
    Buffer& operator=(const Buffer&) = delete;  // and assigning

    void set(int i, int value) { data_[i] = value; }
    int get(int i) const { return data_[i]; }

private:
    int* data_;
};

int main() {
    Buffer b{3};
    b.set(0, 99);
    std::cout << b.get(0) << ' ' << b.get(1) << '\n';
    return 0;
}  // the memory is released here
```

Output:

```text
99 0
```

It no longer matters through how many paths the function is left. The two `= delete` lines stop two objects from believing they own the same memory; you will study copying in *Copy and move*. To keep it short, `set` and `get` do not validate the index.

## The rule of zero

The best `Buffer` is the one you do not need to write: `std::vector` already applies RAII. The **rule of zero** says that if your members manage their own resources, you write no destructor and no copy operations.

```cpp
#include <iostream>
#include <vector>

class Readings {
public:
    void add(int value) { values_.push_back(value); }
    std::size_t count() const { return values_.size(); }

private:
    std::vector<int> values_{};  // releases itself
};

int main() {
    Readings readings{};
    readings.add(5);
    readings.add(9);
    std::cout << readings.count() << '\n';
    return 0;
}
```

Output:

```text
2
```

## Common mistakes

- **Assigning inside the constructor body** what belonged in the initializer list; `const` members and references do not even allow it.
- **Listing members in an order** different from their declaration: the real order is that of the class.
- **Writing `Book x();`** to create an object: that declares a function. Use `Book x{};`.
- **Managing memory by hand** when a standard type already does it.

## Summary

- The constructor leaves the object in a valid state.
- The destructor runs automatically and in reverse order.
- RAII ties each resource to the life of an object.
- Prefer the rule of zero.

## Practice exercises

### Exercise 1: valid temperature

Create a class whose constructor does not allow temperatures below absolute zero (-273.15).

<details><summary>Show solution</summary>

```cpp
#include <iostream>

class Temperature {
public:
    explicit Temperature(double celsius)
        : celsius_{celsius < -273.15 ? -273.15 : celsius} {}
    double celsius() const { return celsius_; }

private:
    double celsius_;
};

int main() {
    const Temperature t{-500};
    std::cout << t.celsius() << '\n';
    return 0;
}
```

Output:

```text
-273.15
```

</details>

### Exercise 2: destruction order

If you declare `Trace x{"X"};` and then `Trace y{"Y"};`, which one is destroyed first?

<details><summary>Show solution</summary>

`y`. Destruction follows the reverse order of construction, because a later object may depend on an earlier one.

</details>

### Exercise 3: block with a notice

Write a class that shows `block finished` when any block is left.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

struct Notice {
    ~Notice() { std::cout << "block finished\n"; }
};

int main() {
    {
        const Notice notice{};
        std::cout << "working\n";
    }
    std::cout << "afterwards\n";
    return 0;
}
```

Output:

```text
working
block finished
afterwards
```

</details>
