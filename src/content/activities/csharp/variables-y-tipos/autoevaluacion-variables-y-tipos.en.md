---
course: 'csharp'
lesson: 'variables-y-tipos'
slug: 'autoevaluacion-variables-y-tipos'
title: 'Self-assessment: Variables and types'
description: 'Eleven questions about declaring and assigning, basic types, decimal for money, var and const, interpolation and numeric conversions.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 11
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "5\n8"
    prompt: 'What does this program print?'
    code: |-
      int stock = 5;
      Console.WriteLine(stock);
      stock = 8;
      Console.WriteLine(stock);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5` and `5`'
      - id: 'b'
        text: '`8` and `8`'
      - id: 'c'
        text: '`5` and `8`'
      - id: 'd'
        text: '`5` and `13`'
    correctOptionId: 'c'
    explanation: >-
      Each `WriteLine` shows the value the variable holds at that moment. `=`
      replaces the previous value, it does not add to it.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "CS0029"
    prompt: 'This program does not compile. Why?'
    code: |-
      int age = 30;
      age = "thirty";
      Console.WriteLine(age);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Because `age` is an `int` and cannot hold text.'
      - id: 'b'
        text: 'Because a variable cannot receive a second value.'
      - id: 'c'
        text: 'Because text goes between single quotes.'
      - id: 'd'
        text: 'Because it had to be declared with `const`.'
    correctOptionId: 'a'
    explanation: >-
      This is static typing: the type is set by the declaration and never
      changes. Reassigning is allowed, but with a value of the same type.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'You will store a product price to calculate exact amounts. Which type should you use?'
    options:
      - id: 'a'
        text: '`int`'
      - id: 'b'
        text: '`double`'
      - id: 'c'
        text: '`long`'
      - id: 'd'
        text: '`decimal`'
    correctOptionId: 'd'
    explanation: >-
      `decimal` works in base 10 and represents values such as 0.1 exactly.
      `double` is approximate and suits measurements; `int` and `long` hold no
      decimals.
  - kind: 'true-false'
    id: 'q4'
    # check: error "CS0664"
    prompt: 'This program compiles without errors.'
    code: |-
      decimal total = 19.99;
      Console.WriteLine(total);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `19.99` is a `double` literal. A `decimal` needs the suffix: `19.99m`.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "{total}\n7"
    prompt: 'What does this program print?'
    code: |-
      int total = 7;
      Console.WriteLine("{total}");
      Console.WriteLine($"{total}");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`7` and `7`'
      - id: 'b'
        text: '`{total}` and `7`'
      - id: 'c'
        text: '`7` and `{total}`'
      - id: 'd'
        text: '`{total}` and `{7}`'
    correctOptionId: 'b'
    explanation: >-
      Without `$`, the braces are plain text. With `$` the string is
      interpolated and `{total}` is replaced by the value.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "007"
    prompt: 'What does this program print?'
    code: |-
      int code = 7;
      Console.WriteLine($"{code:D3}");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`7`'
      - id: 'b'
        text: '`700`'
      - id: 'c'
        text: '`007`'
      - id: 'd'
        text: '`D37`'
    correctOptionId: 'c'
    explanation: >-
      `D3` pads an integer with leading zeros up to three digits.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "9\n-2"
    prompt: 'What does this program print?'
    code: |-
      double measure = 9.8;
      double other = -2.7;
      Console.WriteLine((int)measure);
      Console.WriteLine((int)other);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`9` and `-2`'
      - id: 'b'
        text: '`10` and `-3`'
      - id: 'c'
        text: '`9` and `-3`'
      - id: 'd'
        text: '`10` and `-2`'
    correctOptionId: 'a'
    explanation: >-
      `(int)` truncates: it drops the decimals without rounding, so 9.8 becomes
      9 and -2.7 becomes -2.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Putting an `int` into a `double` variable is automatic, without writing `(double)`.'
    correctAnswer: true
    explanation: >-
      It is a conversion to a wider type, where no information is lost.
      Conversions that can lose data must be written explicitly.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Which statement about `var` is correct?'
    options:
      - id: 'a'
        text: 'The variable can change its type on each assignment.'
      - id: 'b'
        text: 'The variable has no type until the program runs.'
      - id: 'c'
        text: 'It can be declared without any initial value.'
      - id: 'd'
        text: 'The compiler infers the type from the initial value, and it stays.'
    correctOptionId: 'd'
    explanation: >-
      `var` only saves writing the type. Typing is still static, which is why an
      initial value is needed to infer it from.
  - kind: 'true-false'
    id: 'q10'
    # check: error "CS0131"
    prompt: 'This program compiles and prints `200`.'
    code: |-
      const int Limit = 100;
      Limit = 200;
      Console.WriteLine(Limit);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `const` declares a value known at compile time that cannot change; the
      second line is a compile error.
  - kind: 'true-false'
    id: 'q11'
    # check: output "False"
    prompt: 'This program prints `False`.'
    code: |-
      char letter = 'a';
      bool active = false;
      Console.WriteLine(active);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      A `bool` is shown as `True` or `False`, capitalized. `'a'` is a `char`, a
      single character; with double quotes it would be a `string`.
---
