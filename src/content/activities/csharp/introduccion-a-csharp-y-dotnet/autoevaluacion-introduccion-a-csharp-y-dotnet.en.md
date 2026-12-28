---
course: 'csharp'
lesson: 'introduccion-a-csharp-y-dotnet'
slug: 'autoevaluacion-introduccion-a-csharp-y-dotnet'
title: 'Self-assessment: Introduction to C# and .NET'
description: 'Eleven questions about the language and the platform, the SDK, projects and single files, top-level statements and console output.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 10
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What is the difference between C# and .NET?'
    options:
      - id: 'a'
        text: 'C# is the platform that runs programs and .NET is the language you write them in.'
      - id: 'b'
        text: 'C# is the language and .NET is the platform used to build and run the programs.'
      - id: 'c'
        text: 'They are two names for the same compiler, depending on the operating system.'
      - id: 'd'
        text: 'C# is only for console apps and .NET is the language for every other program.'
    correctOptionId: 'b'
    explanation: >-
      C# defines the words and rules of the code. .NET provides the SDK, the
      runtime and the libraries, and other languages such as F# use it too.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Which piece of .NET do you need to compile your own code, not just run it?'
    options:
      - id: 'a'
        text: 'Only the runtime.'
      - id: 'b'
        text: 'Only the libraries.'
      - id: 'c'
        text: 'The SDK.'
      - id: 'd'
        text: 'Native AOT compilation.'
    correctOptionId: 'c'
    explanation: >-
      The SDK brings the `dotnet` command, the compiler and the templates. With
      only the runtime you can run compiled programs, but not compile them.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'The C# compiler first produces an intermediate language (IL), which the runtime turns into machine code while the program runs.'
    correctAnswer: true
    explanation: >-
      That intermediate step is what lets the same code work on Windows, macOS
      and Linux. Native AOT is the alternative that generates machine code when
      publishing.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'What does the command `dotnet new console -o Greeting` do?'
    options:
      - id: 'a'
        text: 'Creates the `Greeting` folder with a console project.'
      - id: 'b'
        text: 'Compiles and runs the project called `Greeting`.'
      - id: 'c'
        text: 'Runs a single file called `Greeting.cs`.'
      - id: 'd'
        text: 'Installs the SDK inside the `Greeting` folder.'
    correctOptionId: 'a'
    explanation: >-
      `dotnet new console` generates the project, with `Greeting.csproj` and
      `Program.cs`. To compile and run it you use `dotnet run` inside that
      folder.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Since .NET 10, to run `app.cs` you first have to create a project with its `.csproj` file.'
    correctAnswer: false
    explanation: >-
      `dotnet run app.cs` runs the file directly; the SDK builds a temporary
      project behind the scenes. If the program grows, you can convert it with
      `dotnet project convert app.cs`.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "Sun and moon.\nEnd"
    prompt: 'What does this program print?'
    code: |-
      Console.Write("Sun ");
      Console.Write("and ");
      Console.WriteLine("moon.");
      Console.WriteLine("End");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Sun`, `and`, `moon.` and `End`, on four lines.'
      - id: 'b'
        text: '`Sun and moon. End`, on a single line.'
      - id: 'c'
        text: '`Sun and` on the first line and `moon. End` on the second.'
      - id: 'd'
        text: '`Sun and moon.` on the first line and `End` on the second.'
    correctOptionId: 'd'
    explanation: >-
      `Write` does not end the line, so the first three strings stay together.
      Only the `WriteLine` with `"moon."` moves to the next line.
  - kind: 'single-choice'
    id: 'q7'
    # check: error "CS0103"
    prompt: 'This program does not compile. Why?'
    code: |-
      console.WriteLine("Hello");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Because a `Main` method has to be declared.'
      - id: 'b'
        text: 'Because `using System;` has to be written.'
      - id: 'c'
        text: 'Because C# is case-sensitive: it is `Console`.'
      - id: 'd'
        text: 'Because the text needs single quotes.'
    correctOptionId: 'c'
    explanation: >-
      `console` and `Console` are different names. The compiler generates `Main`
      for top-level statements, new projects have implicit `using`s, and text
      goes between double quotes.
  - kind: 'true-false'
    id: 'q8'
    # check: error "CS1012"
    prompt: 'This program compiles without errors.'
    code: |-
      Console.WriteLine('Good morning');
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Single quotes are for a single character. Text, or a string, goes between
      double quotes.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "two\nfive"
    prompt: 'What does this program print?'
    code: |-
      // Console.WriteLine("one");
      Console.WriteLine("two");
      /* Console.WriteLine("three");
      Console.WriteLine("four"); */
      Console.WriteLine("five");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`two` and `five`'
      - id: 'b'
        text: '`two`, `four` and `five`'
      - id: 'c'
        text: '`one`, `two` and `five`'
      - id: 'd'
        text: '`two`, `three`, `four` and `five`'
    correctOptionId: 'a'
    explanation: >-
      `//` comments out the rest of the line and `/* ... */` comments out
      everything between both marks, even across lines. The compiler ignores it.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'With top-level statements the program has no entry point, because you do not write `Main`.'
    correctAnswer: false
    explanation: >-
      The entry point is still `Main`: the compiler generates it for you from
      the statements in the file.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'You run `dotnet run` and the SDK says it cannot find any project. What is the most likely cause?'
    options:
      - id: 'a'
        text: 'You installed the SDK instead of the runtime.'
      - id: 'b'
        text: 'You are outside the folder that holds the `.csproj`.'
      - id: 'c'
        text: 'A semicolon is missing in `Program.cs`.'
      - id: 'd'
        text: 'You wrote a comment in `Program.cs`.'
    correctOptionId: 'b'
    explanation: >-
      `dotnet run` looks for a `.csproj` in the current folder. A missing
      semicolon is a compile error (`CS1002`), which shows up once the project
      has been found.
---
