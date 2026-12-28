---
title: 'Containers and algorithms'
course: 'cpp'
slug: 'contenedores-y-algoritmos'
description: 'Choose between vector, map, set and unordered_map, write lambdas and use the standard library algorithms.'
order: 13
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/cpp/plantillas) you learned to write generic code. The standard library is built that way: **containers** that hold data and **algorithms** that operate on them. So far sorting, searching or counting meant writing loops by hand.

## Objectives

- Choose a container for the problem.
- Understand iterators.
- Write lambdas.
- Use `sort`, `find_if`, `count_if`, `accumulate` and views.

## Containers

| Container | Use it for |
| --- | --- |
| `std::vector` | a sequence; the default choice |
| `std::array` | a fixed-size sequence |
| `std::map` | key and value, ordered by key |
| `std::unordered_map` | key and value, unordered, fast lookup on average |
| `std::set` | unique ordered values |

```cpp
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <vector>

int main() {
    const std::vector<std::string> votes{"sun", "moon", "sun", "sea", "sun"};

    std::map<std::string, int> tally{};
    for (const auto& vote : votes) {
        ++tally[vote];
    }
    for (const auto& [option, total] : tally) {
        std::cout << option << ": " << total << '\n';
    }

    const std::set<std::string> distinct(votes.begin(), votes.end());
    std::cout << distinct.size() << " options\n";
    return 0;
}
```

Output:

```text
moon: 1
sea: 1
sun: 3
3 options
```

`tally[vote]` **creates** the key with value `0` if it does not exist. To query without inserting use `contains` or `find`. `[option, total]` is a **structured binding**: it names both parts of each pair. The order of `std::unordered_map` is not defined, so do not depend on it.

## Iterators and lambdas

An **iterator** points at a position. `begin()` points at the first element and `end()` at the position after the last one. `std::find` returns `end()` when it finds nothing.

A **lambda** is an unnamed function written where it is needed. The brackets state what it captures from the surroundings: `[limit]` by copy, `[&total]` by reference, `[]` nothing.

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> ages{15, 22, 40, 17, 33};
    int limit{18};

    const auto is_adult = [limit](int age) { return age >= limit; };

    const auto first = std::find_if(ages.begin(), ages.end(), is_adult);
    if (first != ages.end()) {
        std::cout << "First adult: " << *first << '\n';
    }
    std::cout << std::count_if(ages.begin(), ages.end(), is_adult) << " adults\n";
    return 0;
}
```

Output:

```text
First adult: 22
3 adults
```

## Sorting and reducing

C++20 adds versions in `std::ranges` that take the whole container. `std::accumulate`, from `<numeric>`, combines the elements starting from an initial value, whose type determines that of the result.

```cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

struct Student {
    std::string name;
    int grade;
};

int main() {
    std::vector<Student> students{{"Ana", 8}, {"Beto", 5}, {"Caro", 10}};

    std::ranges::sort(students, [](const Student& a, const Student& b) {
        return a.grade > b.grade;
    });
    for (const auto& s : students) {
        std::cout << s.name << ' ' << s.grade << '\n';
    }

    const int sum{std::accumulate(students.begin(), students.end(), 0,
        [](int total, const Student& s) { return total + s.grade; })};
    std::cout << "Sum: " << sum << '\n';
    return 0;
}
```

Output:

```text
Caro 10
Ana 8
Beto 5
Sum: 23
```

## Views and erasing

The **views** of `<ranges>` filter or transform lazily, without building another container. `std::erase_if` removes the elements that satisfy a condition.

```cpp
#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> numbers{1, 2, 3, 4, 5, 6};

    auto even_squares = numbers
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([](int n) { return n * n; });
    for (const int n : even_squares) {
        std::cout << n << ' ';
    }
    std::cout << '\n';

    std::erase_if(numbers, [](int n) { return n > 3; });
    std::cout << numbers.size() << '\n';
    return 0;
}
```

Output:

```text
4 16 36
3
```

## How to choose

Start with `std::vector`: its elements are contiguous and traversing it is very fast; with little data it often wins even when theory suggests another structure. Change when the problem asks for it: if you constantly look things up by key, a map; if you only need to know whether something already appeared, a set; if you also need to traverse in order, the ordered versions.

Before writing a loop, check `<algorithm>`: there is probably a tested function with a clear name, such as `std::count`, `std::reverse`, `std::min_element` or `std::any_of`.

## Common mistakes

- **Dereferencing `end()`** without checking.
- **Keeping iterators** and then modifying the vector: they may become invalid.
- **Capturing by reference** a local variable in a lambda that outlives it.
- **Using `map[key]` just to query:** it inserts.
- **Writing a comparator with `<=` or `>=`:** `sort` requires a strict ordering.

## Summary

- Start with `std::vector`; use `map` or `set` if you need keys or uniqueness.
- Algorithms express intent better than a loop.
- Lambdas adapt the algorithms.
- Views compose operations without copying.

## Practice exercises

### Exercise 1: sort and remove duplicates

Show `{3, 1, 3, 2, 1}` sorted and without duplicates.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <set>

int main() {
    const std::set<int> unique_values{3, 1, 3, 2, 1};
    for (const int n : unique_values) {
        std::cout << n << ' ';
    }
    std::cout << '\n';
    return 0;
}
```

Output:

```text
1 2 3
```

</details>

### Exercise 2: look up a price

Query a price in a `map` without inserting keys.

<details><summary>Show solution</summary>

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    const std::map<std::string, int> prices{{"bread", 2}, {"milk", 3}};
    const auto it = prices.find("milk");
    if (it != prices.end()) {
        std::cout << it->second << '\n';
    }
    std::cout << prices.contains("honey") << '\n';
    return 0;
}
```

Output:

```text
3
0
```

</details>

### Exercise 3: all positive

Check with an algorithm that every value is positive.

<details><summary>Show solution</summary>

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> v{4, 9, 1};
    const bool ok{std::ranges::all_of(v, [](int n) { return n > 0; })};
    std::cout << ok << '\n';
    return 0;
}
```

Output:

```text
1
```

</details>
