---
course: 'cpp'
lesson: 'contenedores-y-algoritmos'
slug: 'autoevaluacion-contenedores-y-algoritmos'
title: 'Self-assessment: Containers and algorithms'
description: 'Twelve questions on map, set and unordered_map, iterators, lambdas, algorithms such as sort and accumulate, views and how to pick a container.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'You need to associate names with scores and traverse them in alphabetical order. Which container fits?'
    options:
      - id: 'a'
        text: '`std::unordered_map`'
      - id: 'b'
        text: '`std::map`'
      - id: 'c'
        text: '`std::set`'
      - id: 'd'
        text: '`std::array`'
    correctOptionId: 'b'
    explanation: >-
      `std::map` stores key and value pairs ordered by key. `unordered_map`
      defines no order and `set` only stores unique values.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'What does this program print?'
    # check: output "a2 b1"
    code: |-
      #include <iostream>
      #include <map>
      #include <string>
      #include <vector>

      int main() {
          const std::vector<std::string> votes{"b", "a", "a"};
          std::map<std::string, int> tally{};
          for (const auto& vote : votes) {
              ++tally[vote];
          }
          for (const auto& [option, total] : tally) {
              std::cout << option << total << ' ';
          }
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`b1 a2`'
      - id: 'b'
        text: '`a1 b1`'
      - id: 'c'
        text: '`b1 a1 a1`'
      - id: 'd'
        text: '`a2 b1`'
    correctOptionId: 'd'
    explanation: >-
      `tally[vote]` creates the key with 0 if it does not exist and then adds.
      Traversing a `map` follows the order of the keys, not of arrival.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program print?'
    # check: output "0 1"
    code: |-
      #include <iostream>
      #include <map>
      #include <string>

      int main() {
          std::map<std::string, int> stock{};
          std::cout << stock.contains("bread") << ' ';
          static_cast<void>(stock["bread"]);
          std::cout << stock.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`0 1`'
      - id: 'b'
        text: '`0 0`'
      - id: 'c'
        text: '`1 1`'
      - id: 'd'
        text: '`1 0`'
    correctOptionId: 'a'
    explanation: >-
      `contains` queries without inserting. `stock["bread"]`, on the other hand,
      creates the key with the value 0, even if it is only mentioned.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does this program print?'
    # check: output "3"
    code: |-
      #include <iostream>
      #include <set>
      #include <vector>

      int main() {
          const std::vector<int> v{4, 1, 4, 2, 1};
          const std::set<int> uniques(v.begin(), v.end());

          std::cout << uniques.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`5`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`3`'
      - id: 'd'
        text: '`4`'
    correctOptionId: 'c'
    explanation: >-
      A `set` stores unique values: 1, 2 and 4 remain.
  - kind: 'true-false'
    id: 'q5'
    prompt: '`end()` points at the last element of the container.'
    correctAnswer: false
    explanation: >-
      `end()` marks the position after the last one. That is why it cannot be
      dereferenced and is what `std::find` returns when it finds nothing.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does this program print?'
    # check: output "2"
    code: |-
      #include <algorithm>
      #include <iostream>
      #include <vector>

      int main() {
          const std::vector<int> v{3, 8, 12, 5};
          int minimum{6};
          const auto big = [minimum](int n) { return n > minimum; };
          minimum = 0;

          std::cout << std::count_if(v.begin(), v.end(), big) << '\n';
          static_cast<void>(minimum);
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`4`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`3`'
    correctOptionId: 'b'
    explanation: >-
      `[minimum]` captures a copy at the moment the lambda is created, which is
      6. Changing the variable later does not affect it: only 8 and 12 match.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What does this program print?'
    # check: output "9 4 1"
    code: |-
      #include <algorithm>
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> v{4, 9, 1};
          std::ranges::sort(v, [](int a, int b) { return a > b; });

          for (const int n : v) {
              std::cout << n << ' ';
          }
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 4 9`'
      - id: 'b'
        text: '`4 9 1`'
      - id: 'c'
        text: '`9 1 4`'
      - id: 'd'
        text: '`9 4 1`'
    correctOptionId: 'd'
    explanation: >-
      The comparator says that `a` goes before `b` when it is greater, so the
      order is descending.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'In `std::accumulate`, the type of the initial value determines the type of the result.'
    correctAnswer: true
    explanation: >-
      That is why, to add decimals, you start from `0.0` and not from `0`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'What does this program print?'
    # check: output "10 30 4"
    code: |-
      #include <iostream>
      #include <ranges>
      #include <vector>

      int main() {
          const std::vector<int> v{1, 2, 3, 4};
          auto view = v
              | std::views::filter([](int n) { return n % 2 == 1; })
              | std::views::transform([](int n) { return n * 10; });

          for (const int n : view) {
              std::cout << n << ' ';
          }
          std::cout << v.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`20 40 4`'
      - id: 'b'
        text: '`10 30 2`'
      - id: 'c'
        text: '`10 30 4`'
      - id: 'd'
        text: '`10 20 30 40 4`'
    correctOptionId: 'c'
    explanation: >-
      The odd numbers are filtered and multiplied by 10. Views do not modify or
      replace the original vector, which still has 4 elements.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'The comparator passed to `sort` can use `<=` without problems.'
    correctAnswer: false
    explanation: >-
      `sort` requires a strict order: an element cannot go before itself. Use
      `<` or `>`.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'What is the risk of keeping an iterator of a `std::vector` and then adding elements to it?'
    options:
      - id: 'a'
        text: 'The iterator may become invalid.'
      - id: 'b'
        text: 'The iterator always moves to point at the new last element.'
      - id: 'c'
        text: 'The vector does not allow adding while the iterator exists.'
      - id: 'd'
        text: 'The vector sorts itself.'
    correctOptionId: 'a'
    explanation: >-
      When it grows, the vector may relocate its elements and the iterator is
      left pointing at memory that is no longer valid.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'With no special reason, which container should you start with?'
    options:
      - id: 'a'
        text: '`std::map`'
      - id: 'b'
        text: '`std::vector`'
      - id: 'c'
        text: '`std::set`'
      - id: 'd'
        text: '`std::unordered_map`'
    correctOptionId: 'b'
    explanation: >-
      Its elements are contiguous and traversing it is very fast. You switch
      when the problem asks for keys, uniqueness or other behavior.
---
