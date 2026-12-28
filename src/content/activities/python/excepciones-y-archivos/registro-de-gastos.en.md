---
course: 'python'
lesson: 'excepciones-y-archivos'
slug: 'registro-de-gastos'
title: 'Expense log'
description: 'A program that writes an expense file, processes it skipping invalid lines and saves a summary.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Write and read files with UTF-8.'
  - 'Catch specific errors without stopping the program.'
  - 'Raise exceptions for your own rules.'
requirements:
  - 'Write expenses.txt with the five lines of the skeleton.'
  - 'A function converts each line and raises ValueError if the amount is not positive.'
  - 'Invalid lines are reported with their number and the error message.'
  - 'Save the total in summary.txt, show it by reading the file and report that previous.txt does not exist.'
exampleOutput: |
  $ python3 programa.py
  power: 8500
  Line 2 skipped: invalid literal for int() with base 10: 'abc'
  water: 3200
  Line 4 skipped: the amount must be positive
  web: 6000
  Total: 17700
  There is no previous summary
extensionChallenges:
  - 'Add a new expense in append mode and calculate again.'
  - 'Also handle lines without a semicolon.'
deliveryTips:
  - 'Keep inside the try only what can fail.'
  - 'Remember that write and write_text do not add line breaks by themselves.'
---

## Context

The expenses of the month were typed by hand and some lines have mistakes.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   from pathlib import Path

   path = Path("expenses.txt")
   path.write_text("power;8500\ngas;abc\nwater;3200\nrent;-10\nweb;6000\n", encoding="utf-8")

   # function that converts one line
   # walk the file adding the valid expenses
   # save and show the summary
   # try to read previous.txt
   ```

2. Run it in an empty folder with `python3 programa.py`.
3. Compare the output with the example and open `summary.txt`.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] There is no bare `except:`.
- [ ] Files are opened with an explicit encoding.
- [ ] The program ends without a traceback.
