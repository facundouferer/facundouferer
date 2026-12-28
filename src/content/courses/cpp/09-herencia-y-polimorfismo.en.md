---
title: 'Inheritance and polymorphism'
course: 'cpp'
slug: 'herencia-y-polimorfismo'
description: 'Derive classes, use virtual functions with override, define abstract interfaces and avoid object slicing.'
order: 9
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/constructores-y-raii) you controlled the life of objects. Now picture a program with circles and rectangles: you want to treat all of them as "shapes" and have each one compute its area its own way, without a `switch` that grows with every new type.

## Objectives

- Derive one class from another.
- Use `virtual` and `override`.
- Declare abstract classes.
- Understand the virtual destructor and object slicing.

## Inheritance

A **derived** class gets the members of its **base**. `public` inheritance expresses "is a": an `Employee` is a `Person`. `protected` grants access to derived classes, but not to everyone else.

```cpp
#include <iostream>
#include <string>

class Person {
public:
    explicit Person(const std::string& name) : name_{name} {}
    const std::string& name() const { return name_; }

private:
    std::string name_;
};

class Employee : public Person {
public:
    Employee(const std::string& name, int badge)
        : Person{name}, badge_{badge} {}
    int badge() const { return badge_; }

private:
    int badge_;
};

int main() {
    const Employee e{"Ada", 7};
    std::cout << e.name() << " #" << e.badge() << '\n';
    return 0;
}
```

Output:

```text
Ada #7
```

The derived class builds its base part first, calling the `Person` constructor.

## Virtual functions

When a function is called through a reference or pointer to the base, `virtual` makes the version of the object's **real type** run. That is **polymorphism**. Write `override` in the derived class: the compiler checks that you really are replacing a virtual function.

A function with `= 0` is **pure virtual**: the base does not implement it. A class with at least one is **abstract** and no objects of it can be created.

```cpp
#include <iostream>
#include <string>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
    virtual std::string name() const = 0;
};

class Rectangle : public Shape {
public:
    Rectangle(double base, double height) : base_{base}, height_{height} {}
    double area() const override { return base_ * height_; }
    std::string name() const override { return "rectangle"; }

private:
    double base_;
    double height_;
};

class Circle : public Shape {
public:
    explicit Circle(double radius) : radius_{radius} {}
    double area() const override { return 3.14159265 * radius_ * radius_; }
    std::string name() const override { return "circle"; }

private:
    double radius_;
};

void describe(const Shape& s) {
    std::cout << s.name() << ": " << s.area() << '\n';
}

int main() {
    const Rectangle r{3, 4};
    const Circle c{1};
    const std::vector<const Shape*> shapes{&r, &c};

    for (const Shape* s : shapes) {
        describe(*s);
    }
    return 0;
}
```

Output:

```text
rectangle: 12
circle: 3.14159
```

`describe` works with any future shape without changes. The vector holds pointers that only **observe**: the objects belong to `main`.

## Virtual destructor

If a derived object is destroyed with `delete` through a pointer to the base, the base **must** have a virtual destructor. Without it, the behavior is undefined. That is why `Shape` declares `virtual ~Shape() = default;`. Soon you will avoid manual `delete` with smart pointers, but the rule still holds.

## Object slicing

If you copy a derived object into a variable of the base type, only the base part is copied:

```cpp
#include <iostream>

struct Animal {
    virtual ~Animal() = default;
    virtual const char* sound() const { return "..."; }
};

struct Dog : Animal {
    const char* sound() const override { return "woof"; }
};

int main() {
    const Dog dog{};
    const Animal copy{dog};     // slicing
    const Animal& alias{dog};   // no copy

    std::cout << copy.sound() << ' ' << alias.sound() << '\n';
    return 0;
}
```

Output:

```text
... woof
```

Use references or pointers for polymorphism.

## Inherit or compose?

Do not inherit just to reuse code. If the relationship is "has a" (a car has an engine), use a member: that is **composition**, simpler and more flexible. `final` prevents further derivation of a class or further overriding of a function.

## Common mistakes

- **Forgetting `virtual` in the base:** the base version is always called.
- **Omitting `override`** and writing a different signature (for example, without `const`): you create another function.
- **Calling virtual functions from a constructor** expecting the derived version: the derived part does not exist yet.
- **Passing a polymorphic object by value.**

## Summary

- Public inheritance models "is a".
- `virtual` and `override` enable polymorphism.
- `= 0` defines an abstract interface.
- Polymorphic base: virtual destructor.

## Practice exercises

### Exercise 1: square

Derive `Square` from an abstract `Shape` base with `area`.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

class Shape {
public:
    virtual ~Shape() = default;
    virtual int area() const = 0;
};

class Square : public Shape {
public:
    explicit Square(int side) : side_{side} {}
    int area() const override { return side_ * side_; }

private:
    int side_;
};

int main() {
    const Square c{5};
    const Shape& s{c};
    std::cout << s.area() << '\n';
    return 0;
}
```

Output:

```text
25
```

</details>

### Exercise 2: notifiers

Make two kinds of notifier show different messages from the same function.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

struct Notifier {
    virtual ~Notifier() = default;
    virtual void send() const = 0;
};

struct Email : Notifier {
    void send() const override { std::cout << "email sent\n"; }
};

struct Sms : Notifier {
    void send() const override { std::cout << "SMS sent\n"; }
};

void notify(const Notifier& n) {
    n.send();
}

int main() {
    notify(Email{});
    notify(Sms{});
    return 0;
}
```

Output:

```text
email sent
SMS sent
```

</details>

### Exercise 3: design

Should a `Library` inherit from `std::vector<Book>`?

<details><summary>Show solution</summary>

No. A library **has** books; keep them in a member. Besides, standard containers have no virtual destructor and are not designed as polymorphic bases.

</details>
