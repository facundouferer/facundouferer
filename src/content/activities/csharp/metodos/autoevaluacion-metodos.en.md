---
course: 'csharp'
lesson: 'metodos'
slug: 'autoevaluacion-metodos'
title: 'Self-assessment: Methods'
description: 'Eleven questions about parameters and return values, passing by value, ref and out, optional and named parameters, scope, overloading and recursion.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "Ready\nHello, Ivan"
    prompt: 'What does this program print?'
    code: |-
      Console.WriteLine("Ready");
      Greet("Ivan");

      void Greet(string name)
      {
          Console.WriteLine($"Hello, {name}");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Hello, Ivan` and `Ready`'
      - id: 'b'
        text: '`Ready` and `Hello, Ivan`'
      - id: 'c'
        text: 'Only `Ready`'
      - id: 'd'
        text: 'It does not compile: the method is used before it is declared.'
    correctOptionId: 'b'
    explanation: >-
      Statements run in order. A local function can be written before or after
      the place where it is called.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'In `void Greet(string name)`, `void` means that the method returns no value.'
    correctAnswer: true
    explanation: >-
      The return type goes before the name; when there is no result you write
      `void`.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "7"
    prompt: 'What does this program print?'
    code: |-
      int n = 7;
      Triple(n);
      Console.WriteLine(n);

      void Triple(int value) => value *= 3;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`21`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`7`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'c'
    explanation: >-
      An `int` is passed by value: the method changes its copy and `n` stays the
      same.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "11"
    prompt: 'What does this program print?'
    code: |-
      int balance = 10;
      Add(ref balance);
      Console.WriteLine(balance);

      void Add(ref int value) => value++;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`11`'
      - id: 'b'
        text: '`10`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: 'It does not compile.'
    correctOptionId: 'a'
    explanation: >-
      With `ref`, the method works on the original variable, so the increment is
      kept.
  - kind: 'single-choice'
    id: 'q5'
    # check: error "CS0177"
    prompt: 'This program does not compile. Why?'
    code: |-
      Compute(out int x, out int y);
      Console.WriteLine(x + y);

      void Compute(out int a, out int b)
      {
          a = 1;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Because a method can only have one `out` parameter.'
      - id: 'b'
        text: 'Because `x` and `y` needed a value before the call.'
      - id: 'c'
        text: 'Because a `void` method does not allow `out` parameters.'
      - id: 'd'
        text: 'Because the method ends without assigning the `out` parameter named `b`.'
    correctOptionId: 'd'
    explanation: >-
      The method must assign all its `out` parameters before it ends. The
      variables do not need a value before the call.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "14"
    prompt: 'What does this program print?'
    code: |-
      int Compute(int start, int extra = 2, int times = 1) =>
          (start + extra) * times;

      Console.WriteLine(Compute(5, times: 2));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`7`'
      - id: 'b'
        text: '`14`'
      - id: 'c'
        text: '`12`'
      - id: 'd'
        text: '`10`'
    correctOptionId: 'b'
    explanation: >-
      `extra` is omitted and is 2; the named argument sets `times`. The result
      is (5 + 2) * 2 = 14.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Two local functions can share a name if they take different parameters.'
    correctAnswer: false
    explanation: >-
      Local functions cannot be overloaded: each one needs a different name.
      Overloads are declared inside classes.
  - kind: 'single-choice'
    id: 'q8'
    # check: error "CS8421"
    prompt: 'This program does not compile. What is the cause?'
    code: |-
      int rate = 3;
      Console.WriteLine(Apply(10));

      static int Apply(int amount) => amount * rate;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'A `static` function cannot return an `int`.'
      - id: 'b'
        text: '`rate` must be declared after the function.'
      - id: 'c'
        text: 'A `static` function cannot read the variable `rate`.'
      - id: 'd'
        text: 'The call must be written after the function.'
    correctOptionId: 'c'
    explanation: >-
      `static` forbids using outer variables: everything must come in through
      parameters, for example `Apply(10, rate)`.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "24"
    prompt: 'What does this program print?'
    code: |-
      int Product(int n) => n <= 1 ? 1 : n * Product(n - 1);

      Console.WriteLine(Product(4));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`24`'
      - id: 'b'
        text: '`10`'
      - id: 'c'
        text: '`12`'
      - id: 'd'
        text: '`4`'
    correctOptionId: 'a'
    explanation: >-
      The calls chain down to the base case: 4 * 3 * 2 * 1 = 24.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'A recursive method needs a base case that stops the calls.'
    correctAnswer: true
    explanation: >-
      Without a base case the calls pile up until the stack runs out and the
      program ends.
  - kind: 'true-false'
    id: 'q11'
    # check: output "0"
    prompt: 'This program prints `8`.'
    code: |-
      int total = 0;
      Twice(4);
      Console.WriteLine(total);

      int Twice(int x) => x * 2;
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `Twice(4)` returns 8, but that value is thrown away: nobody stores it in
      `total`, which stays at 0.
---
