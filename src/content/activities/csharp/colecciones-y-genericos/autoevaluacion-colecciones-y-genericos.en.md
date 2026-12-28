---
course: 'csharp'
lesson: 'colecciones-y-genericos'
slug: 'autoevaluacion-colecciones-y-genericos'
title: 'Self-assessment: Collections and generics'
description: 'Eleven questions about List, Dictionary, HashSet, Queue and Stack, generic methods and classes, constraints and common traversal errors.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "3\nb, c, d"
    prompt: 'What does this program print?'
    code: |-
      List<string> letters = ["a", "b", "c"];
      letters.Add("d");
      letters.Remove("a");

      Console.WriteLine(letters.Count);
      Console.WriteLine(string.Join(", ", letters));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4` and `a, b, c, d`'
      - id: 'b'
        text: '`3` and `a, b, c`'
      - id: 'c'
        text: '`3` and `b, c, d`'
      - id: 'd'
        text: '`2` and `c, d`'
    correctOptionId: 'c'
    explanation: >-
      The list grows with `Add` and shrinks with `Remove`; three elements are
      left.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "0"
    prompt: 'What does this program print?'
    code: |-
      var scores = new Dictionary<string, int> { ["Ann"] = 9 };

      scores.TryGetValue("Bob", out int score);
      Console.WriteLine(score);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`9`'
      - id: 'c'
        text: '`null`'
      - id: 'd'
        text: 'It throws `KeyNotFoundException`.'
    correctOptionId: 'a'
    explanation: >-
      `TryGetValue` does not fail when the key is missing: it returns `False`
      and leaves the default value, 0. Reading `scores["Bob"]` would throw.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "ArgumentException"
    prompt: 'What happens when this program runs?'
    code: |-
      var prices = new Dictionary<string, int>();
      prices.Add("bread", 2);
      prices.Add("bread", 3);
      Console.WriteLine(prices["bread"]);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'It prints `2`, because the first key wins.'
      - id: 'b'
        text: 'It prints `3`, because the second value replaces it.'
      - id: 'c'
        text: 'It prints `5`, because it adds both values.'
      - id: 'd'
        text: 'It throws `ArgumentException` for the repeated key.'
    correctOptionId: 'd'
    explanation: >-
      `Add` does not accept repeated keys. To replace a value use
      `prices["bread"] = 3`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "2\nFalse"
    prompt: 'What does this program print?'
    code: |-
      var colors = new HashSet<string> { "red", "blue", "red" };
      Console.WriteLine(colors.Count);
      Console.WriteLine(colors.Add("blue"));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`3` and `True`'
      - id: 'b'
        text: '`2` and `False`'
      - id: 'c'
        text: '`2` and `True`'
      - id: 'd'
        text: '`3` and `False`'
    correctOptionId: 'b'
    explanation: >-
      A `HashSet` stores no duplicates and `Add` returns `False` when the element
      was already there.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "one\ntwo"
    prompt: 'What does this program print?'
    code: |-
      var queue = new Queue<string>();
      queue.Enqueue("one");
      queue.Enqueue("two");

      var stack = new Stack<string>();
      stack.Push("one");
      stack.Push("two");

      Console.WriteLine(queue.Dequeue());
      Console.WriteLine(stack.Pop());
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`two` and `one`'
      - id: 'b'
        text: '`one` and `one`'
      - id: 'c'
        text: '`one` and `two`'
      - id: 'd'
        text: '`two` and `two`'
    correctOptionId: 'c'
    explanation: >-
      A queue hands out what arrived first; a stack hands out what went in last.
  - kind: 'true-false'
    id: 'q6'
    # check: error "InvalidOperationException"
    prompt: 'This program adds elements inside the `foreach` and ends normally.'
    code: |-
      var numbers = new List<int> { 1, 2 };

      foreach (int n in numbers)
      {
          numbers.Add(n);
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Modifying a list while walking it with `foreach` throws
      `InvalidOperationException`.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'The order in which a `Dictionary` hands out its elements while iterating is guaranteed.'
    correctAnswer: false
    explanation: >-
      No order is guaranteed; if it matters, sort the keys or use another
      structure.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "8"
    prompt: 'What does this program print?'
    code: |-
      Console.WriteLine(Largest(8, 5));

      static T Largest<T>(T a, T b) where T : IComparable<T> =>
          a.CompareTo(b) >= 0 ? a : b;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`13`'
      - id: 'd'
        text: '`8`'
    correctOptionId: 'd'
    explanation: >-
      The compiler infers that `T` is `int`, which implements
      `IComparable<int>`, and the method returns the larger one.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'The constraint `where T : IComparable<T>` allows calling `CompareTo` on values of type `T`.'
    correctAnswer: true
    explanation: >-
      Without the constraint, on `T` you can only use what any object has.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'You must look up a person''s phone number by name many times. Which collection fits?'
    options:
      - id: 'a'
        text: '`Dictionary<string, string>`'
      - id: 'b'
        text: '`List<string>`'
      - id: 'c'
        text: '`Queue<string>`'
      - id: 'd'
        text: '`Stack<string>`'
    correctOptionId: 'a'
    explanation: >-
      The dictionary maps each name (key) to its phone (value) and finds it in
      nearly constant time.
  - kind: 'true-false'
    id: 'q11'
    # check: output "7 hello"
    prompt: 'This program prints `7 hello`.'
    code: |-
      var a = new Box<int>(7);
      var b = new Box<string>("hello");
      Console.WriteLine($"{a.Value} {b.Value}");

      class Box<T>
      {
          public Box(T value) => Value = value;
          public T Value { get; }
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      One generic class serves different types: each object sets its own `T`.
---
