---
course: 'csharp'
lesson: 'condicionales-y-switch'
slug: 'autoevaluacion-condicionales-y-switch'
title: 'Self-assessment: Conditionals and switch'
description: 'Eleven questions about if and else, chains of conditions, variable scope, the conditional operator, the switch statement and switch expressions.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "Cool"
    prompt: 'What does this program print?'
    code: |-
      int degrees = 15;

      if (degrees > 25)
      {
          Console.WriteLine("Hot");
      }
      else if (degrees > 10)
      {
          Console.WriteLine("Cool");
      }
      else if (degrees > 0)
      {
          Console.WriteLine("Cold");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Cool`'
      - id: 'b'
        text: '`Cold`'
      - id: 'c'
        text: '`Cool` and `Cold`'
      - id: 'd'
        text: '`Hot`'
    correctOptionId: 'a'
    explanation: >-
      Conditions are checked from top to bottom and only the first true one
      runs. Although `15 > 0` is true too, that branch is no longer looked at.
  - kind: 'true-false'
    id: 'q2'
    # check: error "CS0029"
    prompt: 'In C# this program compiles and treats `1` as true.'
    code: |-
      if (1)
      {
          Console.WriteLine("Yes");
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      The condition of an `if` must be a `bool`. C# does not turn numbers into
      true or false.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "Passed"
    prompt: 'What does this program print?'
    code: |-
      int grade = 95;

      if (grade >= 60)
      {
          Console.WriteLine("Passed");
      }
      else if (grade >= 90)
      {
          Console.WriteLine("Excellent");
      }
      else
      {
          Console.WriteLine("Failed");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Excellent`'
      - id: 'b'
        text: '`Passed` and `Excellent`'
      - id: 'c'
        text: '`Failed`'
      - id: 'd'
        text: '`Passed`'
    correctOptionId: 'd'
    explanation: >-
      The widest range comes first and hides the second: 95 already satisfies
      `grade >= 60`. `grade >= 90` should be asked first.
  - kind: 'single-choice'
    id: 'q4'
    # check: error "CS0103"
    prompt: 'This program does not compile. Why?'
    code: |-
      int total = 8;

      if (total > 5)
      {
          string message = "High";
      }

      Console.WriteLine(message);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Because an `else` is missing after the `if`.'
      - id: 'b'
        text: 'Because `message` only exists inside the block that declares it.'
      - id: 'c'
        text: 'Because a `string` cannot be declared inside an `if`.'
      - id: 'd'
        text: 'Because the condition must be compared with `true`.'
    correctOptionId: 'b'
    explanation: >-
      The scope of a variable ends at the brace that closes its block. To use
      it outside, declare it before the `if`.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "even"
    prompt: 'What does this program print?'
    code: |-
      int n = 18;
      string parity = n % 2 == 0 ? "even" : "odd";
      Console.WriteLine(parity);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`odd`'
      - id: 'b'
        text: '`True`'
      - id: 'c'
        text: '`even`'
      - id: 'd'
        text: '`18`'
    correctOptionId: 'c'
    explanation: >-
      The conditional operator returns the first value when the condition is
      true and the second when it is false. The remainder of 18 by 2 is 0.
  - kind: 'true-false'
    id: 'q6'
    # check: error "CS0163"
    prompt: 'This program compiles and prints `one` and `two`.'
    code: |-
      int n = 1;

      switch (n)
      {
          case 1:
              Console.WriteLine("one");
          case 2:
              Console.WriteLine("two");
              break;
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      The first section lacks a `break`. C# does not allow falling by accident
      from a case with statements into the next one and reports an error.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "Weekend"
    prompt: 'What does this program print?'
    code: |-
      int day = 7;

      switch (day)
      {
          case 6:
          case 7:
              Console.WriteLine("Weekend");
              break;
          default:
              Console.WriteLine("Weekday");
              break;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Weekend`'
      - id: 'b'
        text: '`Weekday`'
      - id: 'c'
        text: '`Weekend` and `Weekday`'
      - id: 'd'
        text: 'It prints nothing.'
    correctOptionId: 'a'
    explanation: >-
      Consecutive labels, such as `case 6:` and `case 7:`, share the same code,
      and `break` keeps it from reaching `default`.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "medium"
    prompt: 'What does this program print?'
    code: |-
      int points = 50;

      string level = points switch
      {
          >= 80 => "high",
          >= 50 => "medium",
          _ => "low"
      };

      Console.WriteLine(level);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`high`'
      - id: 'b'
        text: '`low`'
      - id: 'c'
        text: '`medium` and `low`'
      - id: 'd'
        text: '`medium`'
    correctOptionId: 'd'
    explanation: >-
      `>= 50` includes 50. Only the first matching arm is used; `_` is left for
      the other values.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'In a `switch` expression, the `_` arm acts as the default case.'
    correctAnswer: true
    explanation: >-
      `_` matches any value that no earlier arm covered. Without it, an
      unexpected value would stop the program.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Each case must run several statements depending on the value of a variable `option`. Which construct is the clearest?'
    options:
      - id: 'a'
        text: 'Several nested `?:` operators.'
      - id: 'b'
        text: 'A `switch` statement with `break` in each section.'
      - id: 'c'
        text: 'A `switch` expression with `=>` in each arm.'
      - id: 'd'
        text: 'Several `if`s in a row without braces.'
    correctOptionId: 'b'
    explanation: >-
      The `switch` statement fits when each case does things; the `switch`
      expression fits when each case produces a value.
  - kind: 'true-false'
    id: 'q11'
    # check: output "Inside"
    prompt: 'Even though `x` is 0, this program prints `Inside`.'
    code: |-
      int x = 0;

      if (x > 0);
      {
          Console.WriteLine("Inside");
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      The `;` after the condition leaves the `if` empty. The following block no
      longer depends on it and always runs.
---
