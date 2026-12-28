---
course: 'python'
lesson: 'cadenas-y-comprensiones'
slug: 'limpiador-de-contactos'
title: 'Contact cleaner'
description: 'A program that cleans a messy contact list with string methods and comprehensions.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 45
objectives:
  - 'Normalize text with strip, split, join, title and lower.'
  - 'Filter and transform with list and dictionary comprehensions.'
  - 'Summarize results with generator expressions.'
requirements:
  - 'Empty lines, or lines with only spaces, are discarded.'
  - 'The name ends up with a single space between words and capitalized; the email in lowercase with no spaces at the ends.'
  - 'Only emails containing an at sign are valid.'
  - 'Show each contact aligned in 12 spaces, the initials, the discarded count and whether all use @mail.com.'
exampleOutput: |
  $ python3 programa.py
  Anna Smith  |anna@mail.com
  Luke Brown  |luke@mail.com
  Initials: AS, LB
  Discarded: 2
  All from mail.com: True
extensionChallenges:
  - 'Show the contacts sorted by last name.'
  - 'Build a set with the email domains.'
deliveryTips:
  - 'Strings are immutable: keep what the methods return.'
  - 'join only joins strings.'
---

## Context

An exported address book arrived with extra spaces, mixed case and incomplete data.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   raw = [
       "  anna SMITH ; ANNA@MAIL.COM ",
       "luke brown;luke@mail.com",
       "   ",
       "sol  reed ; sol.mail.com",
   ]

   # function that cleans one line and returns name and email
   # valid contacts
   # summary
   ```

2. Run it with `python3 programa.py`.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The filtering uses comprehensions.
- [ ] The cleaning lives in a function.
- [ ] No data is fixed by hand.
