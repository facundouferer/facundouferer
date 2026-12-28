---
course: 'python'
lesson: 'introduccion'
slug: 'autoevaluacion-introduccion'
title: 'Self-assessment: Introduction to Python'
description: 'Ten questions about what Python is, the interactive interpreter, print with sep and end, comments, indentation and the first error messages.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What does it mean that Python is an interpreted language?'
    options:
      - id: 'a'
        text: 'You must compile every file by hand before you can run it.'
      - id: 'b'
        text: 'An interpreter reads your file and runs it with no manual compile step.'
      - id: 'c'
        text: 'The operating system runs the text without any program helping.'
      - id: 'd'
        text: 'Code can only be written and tried inside the REPL.'
    correctOptionId: 'b'
    explanation: >-
      The interpreter reads and runs the file. Internally it produces bytecode,
      but that happens automatically and is not a step you perform.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'What you type in the REPL is saved to a `.py` file when you leave with `exit()`.'
    correctAnswer: false
    explanation: >-
      The REPL is for trying ideas and saves nothing. To keep a program you have
      to write it in a file.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'What does this program show?'
    code: |-
      print("2026", "03", "15", sep="/")
    codeLanguage: 'python'
    # check: output "2026/03/15"
    options:
      - id: 'a'
        text: '`2026 03 15`'
      - id: 'b'
        text: '`2026, 03, 15`'
      - id: 'c'
        text: '`2026/03/15`'
      - id: 'd'
        text: '`2026/03/15/`'
    correctOptionId: 'c'
    explanation: >-
      `sep` sets what goes between the values, not after the last one. At the end
      `print` adds a line break, which is the default value of `end`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Which command checks the installed Python version in a macOS or Linux terminal?'
    options:
      - id: 'a'
        text: '`python3 version`'
      - id: 'b'
        text: '`print(python3)`'
      - id: 'c'
        text: '`brew install python`'
      - id: 'd'
        text: '`python3 --version`'
    correctOptionId: 'd'
    explanation: >-
      `python3 --version` shows the version. `brew install python` installs it on
      macOS; it does not check it.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'What does this program show?'
    code: |-
      print("One", end=" - ")
      print("Two")
    codeLanguage: 'python'
    # check: output "One - Two"
    options:
      - id: 'a'
        text: '`One - Two`'
      - id: 'b'
        text: '`One Two -`'
      - id: 'c'
        text: '`One` and on the next line `- Two`'
      - id: 'd'
        text: '`One - Two - `'
    correctOptionId: 'a'
    explanation: >-
      The `end` of the first call replaces the line break, so the second one
      writes right after it. The second call keeps the default line break.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'This program shows only `Start` and `Finish`, each on its own line.'
    code: |-
      # Daily report
      print("Start")  # first message
      # print("Detail")
      print("Finish")
    codeLanguage: 'python'
    # check: prints "Start\nFinish"
    correctAnswer: true
    explanation: >-
      Python ignores everything after `#` on a line, including the disabled
      `print`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'What happens when this file runs?'
    code: |-
      print("Hello")
      print("Bye)
    codeLanguage: 'python'
    # check: error "SyntaxError"
    options:
      - id: 'a'
        text: 'It shows `Hello` and then reports a `SyntaxError`.'
      - id: 'b'
        text: 'It reports a `SyntaxError` and shows nothing else.'
      - id: 'c'
        text: 'It shows `Hello` and `Bye`, each on its own line.'
      - id: 'd'
        text: 'It reports a `NameError` on the second line.'
    correctOptionId: 'b'
    explanation: >-
      The quotes are not closed. Before running, the interpreter checks the
      syntax of the whole file, so not even `Hello` is shown.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'A `print()` with nothing between the parentheses prints an empty line.'
    correctAnswer: true
    explanation: >-
      It has no values to show, but it still writes the default ending, which is
      a line break.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Which kind of error does Python report for this program?'
    code: |-
      Print("Hello")
    codeLanguage: 'python'
    # check: error "NameError"
    options:
      - id: 'a'
        text: '`SyntaxError`'
      - id: 'b'
        text: '`IndentationError`'
      - id: 'c'
        text: 'None: it shows `Hello`.'
      - id: 'd'
        text: '`NameError`'
    correctOptionId: 'd'
    explanation: >-
      Python is case sensitive: `Print` is not `print`. The syntax is valid, but
      it knows nothing called `Print`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'This program fails. What is the cause?'
    code: |-
      print("Menu")
        print("Exit")
    codeLanguage: 'python'
    # check: error "IndentationError"
    options:
      - id: 'a'
        text: 'A semicolon is missing at the end of the first line.'
      - id: 'b'
        text: '`print` cannot be called twice in a row.'
      - id: 'c'
        text: 'The second line starts with spaces that should not be there.'
      - id: 'd'
        text: 'Double quotes cannot hold a word that short.'
    correctOptionId: 'c'
    explanation: >-
      Indentation has a meaning and no block justifies it here, so Python reports
      `IndentationError`.
---
