---
course: 'csharp'
lesson: 'excepciones-y-nulabilidad'
slug: 'autoevaluacion-excepciones-y-nulabilidad'
title: 'Self-assessment: Exceptions and nullability'
description: 'Twelve questions about try, catch and finally, throwing and rethrowing exceptions, using, nullable types and the null operators.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "format\nend"
    prompt: 'What does this program print?'
    code: |-
      try
      {
          int n = int.Parse("ten");
          Console.WriteLine(n);
      }
      catch (FormatException)
      {
          Console.WriteLine("format");
      }
      finally
      {
          Console.WriteLine("end");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`format` and `end`'
      - id: 'b'
        text: 'Only `format`'
      - id: 'c'
        text: '`0` and `end`'
      - id: 'd'
        text: 'Only `end`'
    correctOptionId: 'a'
    explanation: >-
      `Parse` throws `FormatException`, so `WriteLine(n)` is skipped, the `catch`
      runs and then the `finally`.
  - kind: 'true-false'
    id: 'q2'
    # check: output "2\nend"
    prompt: 'The `finally` block only runs when there was an exception, so this program prints only `2`.'
    code: |-
      try
      {
          Console.WriteLine(10 / 5);
      }
      finally
      {
          Console.WriteLine("end");
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `finally` runs whether or not something failed: `2` and `end` are printed.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "zero"
    prompt: 'What does this program print?'
    code: |-
      int d = 0;

      try
      {
          Console.WriteLine(10 / d);
      }
      catch (DivideByZeroException)
      {
          Console.WriteLine("zero");
      }
      catch (Exception)
      {
          Console.WriteLine("other");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`other`'
      - id: 'b'
        text: '`zero` and `other`'
      - id: 'c'
        text: '`zero`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'c'
    explanation: >-
      Only the first matching `catch` runs. That is why specific types go before
      `Exception`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "Insufficient balance"
    prompt: 'What does this program print?'
    code: |-
      try
      {
          Withdraw(50, 80);
      }
      catch (BalanceException e)
      {
          Console.WriteLine(e.Message);
      }

      void Withdraw(int balance, int amount)
      {
          if (amount > balance)
          {
              throw new BalanceException("Insufficient balance");
          }
          Console.WriteLine(balance - amount);
      }

      class BalanceException : Exception
      {
          public BalanceException(string message) : base(message)
          {
          }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`-30`'
      - id: 'b'
        text: '`Insufficient balance`'
      - id: 'c'
        text: '`BalanceException`'
      - id: 'd'
        text: 'It prints nothing.'
    correctOptionId: 'b'
    explanation: >-
      `throw` cuts the method short. The message passed to `base(...)` is the
      one `Message` returns.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Inside a `catch` you want the exception to keep going up without losing its original trace. What do you write?'
    options:
      - id: 'a'
        text: '`throw e;`'
      - id: 'b'
        text: '`return e;`'
      - id: 'c'
        text: '`break;`'
      - id: 'd'
        text: '`throw;`'
    correctOptionId: 'd'
    explanation: >-
      `throw;` rethrows keeping the trace; `throw e;` restarts it at that line.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "Open\nUse\nClose\nOutside"
    prompt: 'In which order does this program print the lines?'
    code: |-
      using (var r = new Resource())
      {
          Console.WriteLine("Use");
      }
      Console.WriteLine("Outside");

      class Resource : IDisposable
      {
          public Resource() => Console.WriteLine("Open");
          public void Dispose() => Console.WriteLine("Close");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Open`, `Use`, `Close`, `Outside`'
      - id: 'b'
        text: '`Open`, `Use`, `Outside`, `Close`'
      - id: 'c'
        text: '`Use`, `Open`, `Close`, `Outside`'
      - id: 'd'
        text: '`Open`, `Close`, `Use`, `Outside`'
    correctOptionId: 'a'
    explanation: >-
      `using` calls `Dispose` when leaving its block, before going on with what
      comes after.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "0\nGuest"
    prompt: 'What does this program print?'
    code: |-
      string? nickname = null;
      Console.WriteLine(nickname?.Length ?? 0);
      nickname ??= "Guest";
      Console.WriteLine(nickname);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`null` and `Guest`'
      - id: 'b'
        text: '`0` and `null`'
      - id: 'c'
        text: '`0` and `Guest`'
      - id: 'd'
        text: 'It stops with `NullReferenceException`.'
    correctOptionId: 'c'
    explanation: >-
      `?.` returns `null` instead of failing and `??` replaces it with 0. `??=`
      assigns because the variable was `null`.
  - kind: 'true-false'
    id: 'q8'
    # check: error "NullReferenceException"
    prompt: 'The `!` operator makes this program print `0` without failing.'
    code: |-
      string? text = null;
      Console.WriteLine(text!.Length);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `!` only silences the compiler warning. At run time the value is still
      `null` and `NullReferenceException` is thrown.
  - kind: 'true-false'
    id: 'q9'
    # check: output "no data"
    prompt: 'This program prints `no data`.'
    code: |-
      int? age = null;

      if (age.HasValue)
      {
          Console.WriteLine(age.Value);
      }
      else
      {
          Console.WriteLine("no data");
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      An `int?` can be `null`, and then `HasValue` is `False`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'For text mistyped by a person, `int.TryParse` is better than catching the exception of `int.Parse`.'
    correctAnswer: true
    explanation: >-
      It is an expected case and `TryParse` reports it with a `bool`, without
      using exceptions for the normal flow.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Where should you catch an exception?'
    options:
      - id: 'a'
        text: 'In every method, with an empty `catch`.'
      - id: 'b'
        text: 'Where something useful can be done with it.'
      - id: 'c'
        text: 'Always at the start of the program, with `Exception`.'
      - id: 'd'
        text: 'Nowhere: you should let the program end.'
    correctOptionId: 'b'
    explanation: >-
      Asking for another value, using a fallback or reporting are useful
      actions. If nothing can be done, let the exception go up.
  - kind: 'single-choice'
    id: 'q12'
    # check: output "amount"
    prompt: 'What does this program print?'
    code: |-
      try
      {
          Charge(0);
      }
      catch (ArgumentOutOfRangeException e)
      {
          Console.WriteLine(e.ParamName);
      }

      void Charge(int amount)
      {
          ArgumentOutOfRangeException.ThrowIfNegativeOrZero(amount);
          Console.WriteLine("charged");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`charged`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`ArgumentOutOfRangeException`'
      - id: 'd'
        text: '`amount`'
    correctOptionId: 'd'
    explanation: >-
      Zero is not valid, so the helper throws before `charged` is printed, and
      `ParamName` is the name of the parameter.
---
