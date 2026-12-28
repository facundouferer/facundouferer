---
title: 'Structs and classes'
course: 'cpp'
slug: 'estructuras-y-clases'
description: 'Create your own types with struct, class and enum class, add member functions and protect data with private access.'
order: 7
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/punteros-y-memoria) you saw how data is stored in memory. But a product has a name, a price and a stock: keeping them in loose variables, or in three parallel vectors, invites mixing them up. You need to **create your own types**.

## Objectives

- Group data in a `struct`.
- Define named options with `enum class`.
- Add member functions and mark them `const`.
- Protect the rules of an object with `class` and `private`.

## `struct`: related data

```cpp
#include <iostream>
#include <string>
#include <vector>

struct Product {
    std::string name{};
    double price{};
    int stock{};
};

void show(const Product& p) {
    std::cout << p.name << ": " << p.price << " (" << p.stock << ")\n";
}

int main() {
    std::vector<Product> products{
        {"Notebook", 3.5, 20},
        {"Pencil", 0.8, 100},
    };
    products.at(0).stock -= 2;

    for (const auto& p : products) {
        show(p);
    }
    return 0;
}
```

Output:

```text
Notebook: 3.5 (18)
Pencil: 0.8 (100)
```

Members are accessed with `.`; from a pointer you use `->`, which is equivalent to `(*p).member`. The empty braces of each member are its **default member initializer**: no value is ever left indeterminate.

## `enum class`

For a value with a few fixed options, an `enum class` is better than a number or a text. Its values are written with the type name in front and do not convert to `int` on their own.

```cpp
#include <iostream>

enum class Status { pending, shipped, delivered };

const char* text(Status status) {
    switch (status) {
        case Status::pending: return "pending";
        case Status::shipped: return "shipped";
        case Status::delivered: return "delivered";
    }
    return "unknown";
}

int main() {
    const Status current{Status::shipped};
    std::cout << text(current) << '\n';
    return 0;
}
```

Output:

```text
shipped
```

`const char*` is a pointer to the characters of a string literal, which exists for the whole program. Without `default`, the compiler can warn you if you forget a value in the `switch`.

## Member functions

A type can include the operations that work on its data. A member function marked `const` promises not to modify the object, and it is the only kind of member function you can call on a constant object.

```cpp
#include <iostream>

struct Rectangle {
    double base{};
    double height{};

    double area() const {
        return base * height;
    }

    void scale(double factor) {
        base *= factor;
        height *= factor;
    }
};

int main() {
    Rectangle r{3, 4};
    std::cout << r.area() << '\n';
    r.scale(2);
    std::cout << r.area() << '\n';
    return 0;
}
```

Output:

```text
12
48
```

## `class` and encapsulation

Anyone can write `product.stock = -5`. If the object must satisfy rules (**invariants**), hide the data in `private` and offer `public` functions that enforce them.

```cpp
#include <iostream>

class Account {
public:
    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance_) {
            return false;
        }
        balance_ -= amount;
        return true;
    }

    void deposit(double amount) {
        if (amount > 0) {
            balance_ += amount;
        }
    }

    double balance() const {
        return balance_;
    }

private:
    double balance_{0.0};
};

int main() {
    Account account{};
    account.deposit(100);
    if (!account.withdraw(150)) {
        std::cout << "Insufficient funds\n";
    }
    account.withdraw(30);
    std::cout << account.balance() << '\n';
    return 0;
}
```

Output:

```text
Insufficient funds
70
```

The only difference between `struct` and `class` is the default access: public in `struct`, private in `class` (the same applies to inheritance). By convention, use `struct` for plain data and `class` when there are invariants. The trailing underscore in `balance_` just marks a private member.

Inside a member function, `this` is a pointer to the current object; you rarely need to write it.

## How to organize a type

The `public` part, which is what the user of the class needs, is usually written first, and the `private` part afterwards. Short functions can be defined inside the type, as here. In large projects the class is declared in a header and the functions are defined in a `.cpp`, prefixed with the type name: `double Account::balance() const { ... }`.

Each object has its own data: depositing into one account does not change any other. Also, a member function can access the private members of another object of its own type, because protection is per class and not per object.

## Common mistakes

- **Forgetting the `;` after `}`** when closing a type.
- **Not marking `const`** a function that only reads: it cannot be used from a `const&`.
- **Making everything public** and scattering the checks around the program.
- **Using `double` for real money.** Here it simplifies the example; in production you use integer units, such as cents.

## Summary

- `struct` and `class` create types with data and operations.
- `enum class` names a closed set of options.
- `const` on a member function guarantees it does not modify.
- `private` protects invariants.

## Practice exercises

### Exercise 1: point

Define `Point` with `x` and `y` and a function `is_origin`.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

struct Point {
    int x{};
    int y{};

    bool is_origin() const {
        return x == 0 && y == 0;
    }
};

int main() {
    const Point a{};
    const Point b{1, 2};
    std::cout << a.is_origin() << ' ' << b.is_origin() << '\n';
    return 0;
}
```

Output:

```text
1 0
```

</details>

### Exercise 2: protected counter

Create a `Counter` class that only allows incrementing and reading.

<details><summary>Show solution</summary>

```cpp
#include <iostream>

class Counter {
public:
    void increment() { ++value_; }
    int value() const { return value_; }

private:
    int value_{0};
};

int main() {
    Counter c{};
    c.increment();
    c.increment();
    std::cout << c.value() << '\n';
    return 0;
}
```

Output:

```text
2
```

</details>

### Exercise 3: choose

Would you use `struct` or `class` for a date that must never be February 31?

<details><summary>Show solution</summary>

A `class` with private data: the date has an invariant and every change must go through functions that check it. With public data anyone could break it.

</details>
