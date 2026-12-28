---
course: 'csharp'
lesson: 'operadores-y-entrada-de-datos'
slug: 'autoevaluacion-operadores-y-entrada-de-datos'
title: 'Self-assessment: Operators and input'
description: 'Eleven questions about integer division and remainder, compound assignment, overflow, comparisons and short-circuiting, precedence, ReadLine, Parse and TryParse.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "4\n3"
    prompt: 'What does this program print?'
    code: |-
      int total = 23;
      int boxes = 5;
      Console.WriteLine(total / boxes);
      Console.WriteLine(total % boxes);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5` and `3`'
      - id: 'b'
        text: '`4` and `3`'
      - id: 'c'
        text: '`4` and `5`'
      - id: 'd'
        text: '`3` and `4`'
    correctOptionId: 'b'
    explanation: >-
      Between integers, `/` drops the decimals: 23 by 5 gives 4. `%` returns
      what is left over: 23 - 4 * 5 = 3.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'With `int a = 7;` and `int b = 2;`, which expression gives `3.5`?'
    options:
      - id: 'a'
        text: '`a / b`'
      - id: 'b'
        text: '`(double)(a / b)`'
      - id: 'c'
        text: '`a % b`'
      - id: 'd'
        text: '`(double)a / b`'
    correctOptionId: 'd'
    explanation: >-
      One `double` operand is enough. In `(double)(a / b)` the integer division
      happens first and the result is 3.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "21"
    prompt: 'What does this program print?'
    code: |-
      int points = 8;
      points += 2;
      points *= 2;
      points++;
      Console.WriteLine(points);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`13`'
      - id: 'b'
        text: '`19`'
      - id: 'c'
        text: '`21`'
      - id: 'd'
        text: '`22`'
    correctOptionId: 'c'
    explanation: >-
      They apply in order: 8 + 2 = 10, 10 * 2 = 20 and `++` adds one: 21.
  - kind: 'true-false'
    id: 'q4'
    # check: output "-2147483648"
    prompt: 'This program stops with an error because the number no longer fits in an `int`.'
    code: |-
      int maximum = int.MaxValue;
      maximum++;
      Console.WriteLine(maximum);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      There is an overflow, but with no warning: the value wraps around and the
      minimum, `-2147483648`, is printed.
  - kind: 'true-false'
    id: 'q5'
    # check: output "False"
    prompt: 'This program prints `False` without trying to divide by zero.'
    code: |-
      int divisor = 0;
      Console.WriteLine(divisor != 0 && 10 / divisor > 1);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `&&` short-circuits: since `divisor != 0` is already false, the second
      operand is not evaluated and there is no error.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "14\n20"
    prompt: 'What does this program print?'
    code: |-
      Console.WriteLine(2 + 3 * 4);
      Console.WriteLine((2 + 3) * 4);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`14` and `20`'
      - id: 'b'
        text: '`20` and `20`'
      - id: 'c'
        text: '`14` and `14`'
      - id: 'd'
        text: '`20` and `14`'
    correctOptionId: 'a'
    explanation: >-
      `*` is resolved before `+`; the parentheses force the addition first.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What type does `Console.ReadLine()` return?'
    options:
      - id: 'a'
        text: '`int`, when only digits are typed.'
      - id: 'b'
        text: '`bool`, telling whether something was typed.'
      - id: 'c'
        text: '`char`, the first character typed.'
      - id: 'd'
        text: '`string?`, because there may be no text (`null`).'
    correctOptionId: 'd'
    explanation: >-
      `ReadLine` always gives text, even if it is made of digits. The `?` warns
      that it can be `null`, which is why `?? ""` is usually added.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "23"
    prompt: 'What does this program print?'
    code: |-
      string a = "2";
      string b = "3";
      Console.WriteLine(a + b);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`5`'
      - id: 'b'
        text: '`23`'
      - id: 'c'
        text: '`2 3`'
      - id: 'd'
        text: '`6`'
    correctOptionId: 'b'
    explanation: >-
      With strings, `+` joins the texts. To add numbers you have to convert them
      first with `int.Parse` or `int.TryParse`.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "False\n0"
    prompt: 'What does this program print?'
    code: |-
      string text = "twelve";
      bool ok = int.TryParse(text, out int number);
      Console.WriteLine(ok);
      Console.WriteLine(number);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`True` and `12`'
      - id: 'b'
        text: '`False` and `12`'
      - id: 'c'
        text: '`False` and `0`'
      - id: 'd'
        text: 'It stops with a format error.'
    correctOptionId: 'c'
    explanation: >-
      `TryParse` does not fail: it returns `False` and leaves 0 in the `out`
      variable. The one that stops the program on invalid text is `int.Parse`.
  - kind: 'true-false'
    id: 'q10'
    # check: error "FormatException"
    prompt: 'This program stops with an error while running.'
    code: |-
      int age = int.Parse("twenty");
      Console.WriteLine(age);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      The program compiles, but `Parse` cannot convert that text and throws an
      error. For unreliable input, prefer `TryParse`.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`7 / 2.0` gives `3`, just like `7 / 2`.'
    correctAnswer: false
    explanation: >-
      Since `2.0` is a `double`, the division keeps the decimals and gives 3.5.
---
