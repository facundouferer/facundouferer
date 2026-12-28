---
course: 'csharp'
lesson: 'arreglos-y-cadenas'
slug: 'autoevaluacion-arreglos-y-cadenas'
title: 'Self-assessment: Arrays and strings'
description: 'Eleven questions about indexes and ranges, traversal and sorting, references, two-dimensional arrays, string methods and StringBuilder.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "6\n4"
    prompt: 'What does this program print?'
    code: |-
      int[] data = [4, 9, 2, 6];
      Console.WriteLine(data[^1]);
      Console.WriteLine(data.Length);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4` and `4`'
      - id: 'b'
        text: '`2` and `3`'
      - id: 'c'
        text: '`6` and `3`'
      - id: 'd'
        text: '`6` and `4`'
    correctOptionId: 'd'
    explanation: >-
      `^1` is the last element and `Length` is the total count, four. The last
      valid index is `Length - 1`.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "IndexOutOfRangeException"
    prompt: 'What happens when this program runs?'
    code: |-
      int[] data = new int[3];
      Console.WriteLine(data[3]);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'It prints `0`, the initial value of an `int`.'
      - id: 'b'
        text: 'It stops with `IndexOutOfRangeException`.'
      - id: 'c'
        text: 'It prints an empty line.'
      - id: 'd'
        text: 'The array grows to four positions.'
    correctOptionId: 'b'
    explanation: >-
      An array of three elements has indexes 0, 1 and 2. The size is fixed and
      accessing index 3 stops the program.
  - kind: 'true-false'
    id: 'q3'
    # check: output "0"
    prompt: 'This program prints `0`.'
    code: |-
      int[] amounts = new int[5];
      Console.WriteLine(amounts[2]);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      When an array is created with `new`, numbers are 0 and `bool`s are
      `false`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "20, 30"
    prompt: 'What does this program print?'
    code: |-
      int[] a = [10, 20, 30, 40];
      int[] part = a[1..3];
      Console.WriteLine(string.Join(", ", part));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`20, 30`'
      - id: 'b'
        text: '`20, 30, 40`'
      - id: 'c'
        text: '`10, 20, 30`'
      - id: 'd'
        text: '`10, 20`'
    correctOptionId: 'a'
    explanation: >-
      A range includes the start index and excludes the end one: it takes
      positions 1 and 2.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "99"
    prompt: 'What does this program print?'
    code: |-
      int[] original = [1, 2, 3];
      int[] other = original;
      other[0] = 99;
      Console.WriteLine(original[0]);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`1`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`99`'
      - id: 'd'
        text: '`100`'
    correctOptionId: 'c'
    explanation: >-
      The assignment copies the reference, not the elements: both variables see
      the same array. Use `original[..]` to copy.
  - kind: 'true-false'
    id: 'q6'
    # check: output "3 1 2"
    prompt: 'This program prints `1 2 3`.'
    code: |-
      int[] a = [3, 1, 2];
      int[] b = a[..];
      Array.Sort(b);
      Console.WriteLine(string.Join(" ", a));
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `a[..]` creates a copy, so sorting `b` does not touch `a`, which is still
      `3 1 2`.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "2\n3"
    prompt: 'What does this program print?'
    code: |-
      int[,] table = { { 1, 2, 3 }, { 4, 5, 6 } };
      Console.WriteLine(table.GetLength(0));
      Console.WriteLine(table.GetLength(1));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`3` and `2`'
      - id: 'b'
        text: '`2` and `3`'
      - id: 'c'
        text: '`6` and `6`'
      - id: 'd'
        text: '`1` and `2`'
    correctOptionId: 'b'
    explanation: >-
      `GetLength(0)` is the number of rows and `GetLength(1)` the number of
      columns. `Length` would count all 6 elements.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "hello"
    prompt: 'What does this program print?'
    code: |-
      string text = "hello";
      text.ToUpper();
      Console.WriteLine(text);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`HELLO`'
      - id: 'b'
        text: '`Hello`'
      - id: 'c'
        text: 'It does not compile.'
      - id: 'd'
        text: '`hello`'
    correctOptionId: 'd'
    explanation: >-
      Strings are immutable: `ToUpper` returns a new string and here the result
      is ignored.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'When is `StringBuilder` a good choice?'
    options:
      - id: 'a'
        text: 'When text is built by adding parts inside a large loop.'
      - id: 'b'
        text: 'When two strings must be compared ignoring upper and lower case.'
      - id: 'c'
        text: 'When you want to read a line typed on the keyboard.'
      - id: 'd'
        text: 'When you want to turn a text into an integer number.'
    correctOptionId: 'a'
    explanation: >-
      Concatenating many times creates intermediate strings; `StringBuilder`
      accumulates the text in a buffer.
  - kind: 'true-false'
    id: 'q10'
    # check: output "True"
    prompt: 'In C#, `==` between strings compares their content, so this program prints `True`.'
    code: |-
      string a = "su" + "n";
      string b = "sun";
      Console.WriteLine(a == b);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `==` compares the characters and is case-sensitive.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'To add an element to an existing array you only need to assign to position `Length`.'
    correctAnswer: false
    explanation: >-
      The size of an array does not change; position `Length` is out of range and
      causes an error.
---
