---
course: 'python'
lesson: 'listas-y-tuplas'
slug: 'registro-de-temperaturas'
title: 'Temperature log'
description: 'A program that analyzes the temperatures of a week with lists, tuples, zip, enumerate and slices.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 40
objectives:
  - 'Walk two lists side by side with zip.'
  - 'Sort a copy without changing the original.'
  - 'Keep related data in tuples and number them with enumerate.'
requirements:
  - 'Show each day with its temperature.'
  - 'Show the original list unchanged and the three highest temperatures, using sorted and a slice.'
  - 'Compute the average and build a list of tuples with the days above it.'
  - 'Show the hottest day using max and index.'
exampleOutput: |
  $ python3 programa.py
  mon: 24
  tue: 31
  wed: 28
  thu: 35
  fri: 22
  Original: [24, 31, 28, 35, 22]
  Top three: [35, 31, 28]
  Average: 28.0
  1. tue (31)
  2. thu (35)
  Hottest day: thu
extensionChallenges:
  - 'Also show the coldest day.'
  - 'Show the list of temperatures reversed with a slice.'
deliveryTips:
  - 'sort changes the list; sorted returns another one.'
  - 'The average condition is strictly greater.'
---

## Context

A weather station records the highest temperature of each weekday.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   days = ["mon", "tue", "wed", "thu", "fri"]
   temperatures = [24, 31, 28, 35, 22]

   # show each day with its temperature
   # show the original and the top three
   # average and days above it
   # hottest day
   ```

2. Run it with `python3 programa.py`.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The original list is not modified.
- [ ] The hot days are stored as tuples.
- [ ] No result is typed by hand.
