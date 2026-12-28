---
course: 'csharp'
lesson: 'records-y-pattern-matching'
slug: 'autoevaluacion-records-y-pattern-matching'
title: 'Self-assessment: Records and pattern matching'
description: 'Eleven questions about records, value equality, with, type, property, tuple and list patterns, and the and, or, not and when combinators.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "True\nFalse"
    prompt: 'What does this program print?'
    code: |-
      var a = new Card("gold", 7);
      var b = new Card("gold", 7);

      Console.WriteLine(a == b);
      Console.WriteLine(ReferenceEquals(a, b));

      record Card(string Suit, int Number);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`False` and `False`'
      - id: 'b'
        text: '`True` and `True`'
      - id: 'c'
        text: '`True` and `False`'
      - id: 'd'
        text: '`False` and `True`'
    correctOptionId: 'c'
    explanation: >-
      Records compare by value, but they are still two different objects.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Level { Points = 5 }\nLevel { Points = 9 }"
    prompt: 'What does this program print?'
    code: |-
      var before = new Level(5);
      var after = before with { Points = 9 };

      Console.WriteLine(before);
      Console.WriteLine(after);

      record Level(int Points);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Level { Points = 5 }` and `Level { Points = 9 }`'
      - id: 'b'
        text: '`Level { Points = 9 }` and `Level { Points = 9 }`'
      - id: 'c'
        text: '`5` and `9`'
      - id: 'd'
        text: '`Level` and `Level`'
    correctOptionId: 'a'
    explanation: >-
      `with` creates a modified copy without touching the original, and records
      show their properties in `ToString`.
  - kind: 'true-false'
    id: 'q3'
    # check: error "CS8852"
    prompt: 'This program compiles and changes the `X` coordinate of the record.'
    code: |-
      var p = new Point(1, 2);
      p.X = 10;

      record Point(int X, int Y);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      The properties of a positional record are init-only. For a variant use
      `p with { X = 10 }`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "large"
    prompt: 'What does this program print?'
    code: |-
      object value = new Circle(8);

      string text = value switch
      {
          Circle { Radius: > 5 } => "large",
          Circle => "small",
          _ => "other"
      };

      Console.WriteLine(text);

      record Circle(int Radius);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`small`'
      - id: 'b'
        text: '`large`'
      - id: 'c'
        text: '`other`'
      - id: 'd'
        text: '`large` and `small`'
    correctOptionId: 'b'
    explanation: >-
      Radius 8 meets the property pattern `> 5`, and only the first matching arm
      is used.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "square"
    prompt: 'What does this program print?'
    code: |-
      var r = new Rect(4, 4);

      string shape = r switch
      {
          Rect(var width, var height) when width == height => "square",
          Rect { Width: > 3 } => "wide",
          _ => "plain"
      };

      Console.WriteLine(shape);

      record Rect(int Width, int Height);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`wide`'
      - id: 'b'
        text: '`plain`'
      - id: 'c'
        text: '`square` and `wide`'
      - id: 'd'
        text: '`square`'
    correctOptionId: 'd'
    explanation: >-
      The positional pattern with `when` compares both values with each other.
      Since it is the first matching arm, the `Width > 3` one is not evaluated.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "from 3 to 9"
    prompt: 'What does this program print?'
    code: |-
      int[] data = [3, 5, 7, 9];

      string summary = data switch
      {
          [] => "empty",
          [var x] => $"only {x}",
          [var first, .., var last] => $"from {first} to {last}"
      };

      Console.WriteLine(summary);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`only 3`'
      - id: 'b'
        text: '`from 3 to 7`'
      - id: 'c'
        text: '`from 3 to 9`'
      - id: 'd'
        text: '`empty`'
    correctOptionId: 'c'
    explanation: >-
      `..` stands for any number of elements, so the first and last are
      captured.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "middle"
    prompt: 'What does this program print?'
    code: |-
      int n = 15;

      string range = n switch
      {
          < 0 => "negative",
          >= 10 and < 20 => "middle",
          _ => "other"
      };

      Console.WriteLine(range);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`middle`'
      - id: 'b'
        text: '`negative`'
      - id: 'c'
        text: '`other`'
      - id: 'd'
        text: '`middle` and `other`'
    correctOptionId: 'a'
    explanation: >-
      `and` requires both conditions: 15 is between 10 and 19.
  - kind: 'true-false'
    id: 'q8'
    # check: output "False"
    prompt: 'Two records with collections holding the same elements are equal, so this program prints `True`.'
    code: |-
      var a = new Group(new List<int> { 1 });
      var b = new Group(new List<int> { 1 });
      Console.WriteLine(a == b);

      record Group(List<int> Ids);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      For the collection, the reference is compared, not the contents, and here
      there are two different lists.
  - kind: 'true-false'
    id: 'q9'
    # check: output "not PE"
    prompt: 'This program prints `not PE`.'
    code: |-
      var c = new Customer("EC");

      if (c is { Country: not "PE" })
      {
          Console.WriteLine("not PE");
      }

      record Customer(string Country);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `not` negates the pattern: `"EC"` differs from `"PE"`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'In which of these cases is a class a better choice than a record?'
    options:
      - id: 'a'
        text: 'A coordinate made of two numbers.'
      - id: 'b'
        text: 'An account with its own identity and a balance that changes.'
      - id: 'c'
        text: 'A piece of data copied with small variations.'
      - id: 'd'
        text: 'An exchange rate compared by its contents.'
    correctOptionId: 'b'
    explanation: >-
      Records are for data compared by value. Objects with identity and changing
      state are better modeled with classes.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'In a pattern `switch`, specific arms must go before general ones.'
    correctAnswer: true
    explanation: >-
      Arms are checked in order; a general arm at the start leaves the following
      ones unreachable and the compiler points it out.
---
