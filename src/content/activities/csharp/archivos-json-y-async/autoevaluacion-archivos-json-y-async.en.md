---
course: 'csharp'
lesson: 'archivos-json-y-async'
slug: 'autoevaluacion-archivos-json-y-async'
title: 'Self-assessment: Files, JSON and async'
description: 'Twelve questions about File and Path, readers and writers, JsonSerializer, Task, async, await and Task.WhenAll.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "two\nthree"
    prompt: 'What does this program print?'
    code: |-
      File.WriteAllText("a.txt", "one\n");
      File.WriteAllText("a.txt", "two\n");
      File.AppendAllText("a.txt", "three\n");

      foreach (string line in File.ReadAllLines("a.txt"))
      {
          Console.WriteLine(line);
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`one`, `two` and `three`'
      - id: 'b'
        text: '`two` and `three`'
      - id: 'c'
        text: 'Only `three`'
      - id: 'd'
        text: '`one` and `three`'
    correctOptionId: 'b'
    explanation: >-
      `WriteAllText` replaces the contents and `AppendAllText` adds at the end.
  - kind: 'true-false'
    id: 'q2'
    prompt: '`Path.Combine` builds a path using the separator of the operating system.'
    correctAnswer: true
    explanation: >-
      That is why it is better than joining texts with `/` or `\` by hand.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "False\nTrue"
    prompt: 'What does this program print in an empty folder?'
    code: |-
      Console.WriteLine(File.Exists("notes.txt"));
      File.WriteAllText("notes.txt", "x");
      Console.WriteLine(File.Exists("notes.txt"));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`True` and `True`'
      - id: 'b'
        text: '`False` and `False`'
      - id: 'c'
        text: '`False` and `True`'
      - id: 'd'
        text: 'It stops with `FileNotFoundException`.'
    correctOptionId: 'c'
    explanation: >-
      `Exists` only answers whether the file is there; it does not fail when it
      is missing.
  - kind: 'single-choice'
    id: 'q4'
    # check: run
    prompt: 'This block writes to a file. What does `using` add?'
    code: |-
      using (var output = new StreamWriter("log.txt"))
      {
          output.WriteLine("start");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'It closes the file when leaving the block, even after an error.'
      - id: 'b'
        text: 'It stops the disk from being able to throw exceptions.'
      - id: 'c'
        text: 'It imports the namespace for working with files.'
      - id: 'd'
        text: 'It makes the writing run in the background.'
    correctOptionId: 'a'
    explanation: >-
      `using` calls `Dispose` when the block ends. It does not prevent errors or
      make the writing asynchronous.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "{\"title\":\"End\",\"pages\":2}"
    prompt: 'What does this program print?'
    code: |-
      using System.Text.Json;

      var options = new JsonSerializerOptions
      {
          PropertyNamingPolicy = JsonNamingPolicy.CamelCase
      };

      Console.WriteLine(JsonSerializer.Serialize(new Book("End", 2), options));

      record Book(string Title, int Pages);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`{"Title":"End","Pages":2}`'
      - id: 'b'
        text: '`Book { Title = End, Pages = 2 }`'
      - id: 'c'
        text: '`[End, 2]`'
      - id: 'd'
        text: '`{"title":"End","pages":2}`'
    correctOptionId: 'd'
    explanation: >-
      `CamelCase` lowercases the first letter of the property names in the JSON.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'What does `JsonSerializer.Deserialize<T>` do if the text is not valid JSON?'
    options:
      - id: 'a'
        text: 'It returns `null` without warning.'
      - id: 'b'
        text: 'It throws `JsonException`.'
      - id: 'c'
        text: 'It throws `FileNotFoundException`.'
      - id: 'd'
        text: 'It creates a `T` object with default values.'
    correctOptionId: 'b'
    explanation: >-
      Malformed JSON throws `JsonException`, which is worth catching when there
      is a fallback value.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`await` blocks the thread until the task ends, just like `.Wait()`.'
    correctAnswer: false
    explanation: >-
      `await` waits without blocking. `.Wait()` and `.Result` do block and can
      cause deadlocks.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "before\n4"
    prompt: 'What does this program print?'
    code: |-
      Console.WriteLine("before");
      int length = await MeasureAsync("home");
      Console.WriteLine(length);

      static async Task<int> MeasureAsync(string text)
      {
          await Task.Delay(10);
          return text.Length;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4` and `before`'
      - id: 'b'
        text: '`before` and `Task`'
      - id: 'c'
        text: '`before` and `4`'
      - id: 'd'
        text: 'Only `before`'
    correctOptionId: 'c'
    explanation: >-
      `await` waits for the task and hands over its result, an `int`, before
      going on.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "B\nA\nA, B"
    prompt: 'What does this program print?'
    code: |-
      var a = WaitAsync("A", 300);
      var b = WaitAsync("B", 50);
      string[] r = await Task.WhenAll(a, b);
      Console.WriteLine(string.Join(", ", r));

      static async Task<string> WaitAsync(string id, int ms)
      {
          await Task.Delay(ms);
          Console.WriteLine(id);
          return id;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`A`, `B` and `A, B`'
      - id: 'b'
        text: '`B`, `A` and `B, A`'
      - id: 'c'
        text: '`A`, `B` and `B, A`'
      - id: 'd'
        text: '`B`, `A` and `A, B`'
    correctOptionId: 'd'
    explanation: >-
      `B` finishes first, but `WhenAll` returns the results in the order the
      tasks were passed.
  - kind: 'true-false'
    id: 'q10'
    # check: output "caught"
    prompt: 'A task exception can be caught with `try`/`catch` around the `await`, so this program prints `caught`.'
    code: |-
      try
      {
          await FailAsync();
      }
      catch (InvalidOperationException)
      {
          Console.WriteLine("caught");
      }

      static async Task FailAsync()
      {
          await Task.Delay(10);
          throw new InvalidOperationException();
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      The exception shows up at the `await`, so the `catch` receives it.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Any asynchronous method that returns no data should be declared `async void`.'
    correctAnswer: false
    explanation: >-
      `async void` cannot be awaited or caught properly; use `Task`, and `void`
      only for event handlers.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'In a single-file program, what is `#:property PublishAot=false` for when using `JsonSerializer` as in the lesson?'
    options:
      - id: 'a'
        text: 'So that reflection-based serialization is not disabled.'
      - id: 'b'
        text: 'So that `await` can be used in the program statements.'
      - id: 'c'
        text: 'So that the JSON names are written in `camelCase`.'
      - id: 'd'
        text: 'So that the file compiles as a `.csproj` project.'
    correctOptionId: 'a'
    explanation: >-
      Single-file programs publish as Native AOT by default, which disables
      reflection-based serialization.
---
