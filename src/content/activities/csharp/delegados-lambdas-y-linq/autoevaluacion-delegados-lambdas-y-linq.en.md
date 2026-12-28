---
course: 'csharp'
lesson: 'delegados-lambdas-y-linq'
slug: 'autoevaluacion-delegados-lambdas-y-linq'
title: 'Self-assessment: Delegates, lambdas and LINQ'
description: 'Eleven questions about delegates, Func and Action, captures, LINQ operators, query syntax and deferred execution.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does `Func<int, string, bool>` represent?'
    options:
      - id: 'a'
        text: 'A method that takes an `int` and returns a `string` and a `bool`.'
      - id: 'b'
        text: 'A method that takes an `int` and a `string` and returns a `bool`.'
      - id: 'c'
        text: 'A method that takes a `bool` and returns an `int` and a `string`.'
      - id: 'd'
        text: 'A method that takes three values and returns nothing.'
    correctOptionId: 'b'
    explanation: >-
      In `Func`, the last type is the result. With no result you would use
      `Action`.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "25"
    prompt: 'What does this program print?'
    code: |-
      Func<int, int> square = x => x * x;
      Console.WriteLine(square(5));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`25`'
      - id: 'd'
        text: 'It does not compile.'
    correctOptionId: 'c'
    explanation: >-
      The lambda takes `x` and returns `x * x`; it is called like a method.
  - kind: 'true-false'
    id: 'q3'
    # check: output "True"
    prompt: 'This program prints `True`.'
    code: |-
      int limit = 100;
      Func<int, bool> exceeds = n => n > limit;
      limit = 5;
      Console.WriteLine(exceeds(10));
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      The lambda captures the variable `limit`, not its value at that moment.
      When called it is 5, and `10 > 5` is true.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "2, 4"
    prompt: 'What does this program print?'
    code: |-
      int[] data = [4, 7, 2, 9];
      var evens = data.Where(n => n % 2 == 0).OrderBy(n => n);
      Console.WriteLine(string.Join(", ", evens));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4, 2`'
      - id: 'b'
        text: '`7, 9`'
      - id: 'c'
        text: '`4, 7, 2, 9`'
      - id: 'd'
        text: '`2, 4`'
    correctOptionId: 'd'
    explanation: >-
      `Where` keeps 4 and 2, and `OrderBy` sorts them from low to high.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "2, 3, 5"
    prompt: 'What does this program print?'
    code: |-
      string[] names = ["al", "eve", "marta"];
      var lengths = names.Select(n => n.Length);
      Console.WriteLine(string.Join(", ", lengths));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`2, 3, 5`'
      - id: 'b'
        text: '`al, eve, marta`'
      - id: 'c'
        text: '`10`'
      - id: 'd'
        text: '`5, 3, 2`'
    correctOptionId: 'a'
    explanation: >-
      `Select` transforms each element: here into its length, without changing
      the order.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "2 3 4\n2 3"
    prompt: 'What does this program print?'
    code: |-
      var numbers = new List<int> { 1, 2, 3 };
      var larger = numbers.Where(n => n > 1);
      var copy = larger.ToList();

      numbers.Add(4);

      Console.WriteLine(string.Join(" ", larger));
      Console.WriteLine(string.Join(" ", copy));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`2 3` and `2 3`'
      - id: 'b'
        text: '`2 3 4` and `2 3`'
      - id: 'c'
        text: '`2 3 4` and `2 3 4`'
      - id: 'd'
        text: '`2 3` and `2 3 4`'
    correctOptionId: 'b'
    explanation: >-
      `Where` is deferred: it is evaluated when walked, with the 4 already in.
      `ToList` stored the result before it was added.
  - kind: 'true-false'
    id: 'q7'
    # check: output "0"
    prompt: 'This program prints `3`, because `Where` runs the lambda when the query is written.'
    code: |-
      int rounds = 0;
      var query = new[] { 1, 2, 3 }.Where(n =>
      {
          rounds++;
          return true;
      });
      Console.WriteLine(rounds);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      The query is only described; since nobody walks it, the lambda does not
      run and 0 is printed.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "none"
    prompt: 'What does this program print?'
    code: |-
      string[] fruits = ["pear", "grape"];
      string? found = fruits.FirstOrDefault(f => f.StartsWith("m"));
      Console.WriteLine(found ?? "none");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`pear`'
      - id: 'b'
        text: 'An empty line.'
      - id: 'c'
        text: 'It stops with an exception.'
      - id: 'd'
        text: '`none`'
    correctOptionId: 'd'
    explanation: >-
      `FirstOrDefault` returns the default value, `null`, when nothing matches.
      `First` would throw instead.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "a: 2\nb: 1"
    prompt: 'What does this program print?'
    code: |-
      string[] words = ["arm", "boat", "ant"];

      foreach (var group in words.GroupBy(w => w[0]))
      {
          Console.WriteLine($"{group.Key}: {group.Count()}");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`a: 2` and `b: 1`'
      - id: 'b'
        text: '`arm: 1`, `boat: 1` and `ant: 1`'
      - id: 'c'
        text: '`a: 3` and `b: 4`'
      - id: 'd'
        text: '`2: a` and `1: b`'
    correctOptionId: 'a'
    explanation: >-
      `GroupBy` gathers by key, here the first letter, and `Count` tells how many
      words each group has.
  - kind: 'true-false'
    id: 'q10'
    prompt: '`Any` returns `true` only when every element meets the condition.'
    correctAnswer: false
    explanation: >-
      That is what `All` does. `Any` returns `true` if at least one meets it.
  - kind: 'true-false'
    id: 'q11'
    # check: output "30 10"
    prompt: 'The query syntax in this program prints `30 10`.'
    code: |-
      int[] data = [1, 2, 3];

      var odds = from n in data
                 where n % 2 == 1
                 orderby n descending
                 select n * 10;

      Console.WriteLine(string.Join(" ", odds));
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      1 and 3 are filtered, sorted from high to low and multiplied by 10. The
      compiler translates the query into LINQ methods.
---
