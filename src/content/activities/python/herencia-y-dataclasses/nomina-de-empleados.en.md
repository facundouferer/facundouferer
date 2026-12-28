---
course: 'python'
lesson: 'herencia-y-dataclasses'
slug: 'nomina-de-empleados'
title: 'Employee payroll'
description: 'A program that computes the pay of different positions with dataclasses, inheritance, super and polymorphism.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Define dataclasses and inherit from one of them.'
  - 'Override a method reusing the base one with super.'
  - 'Validate data with __post_init__.'
requirements:
  - 'Employee has name and salary, rejects salaries of 0 or less and defines pay.'
  - 'Manager adds a bonus; Seller adds 5% of their sales with floor division.'
  - 'Show each pay with the name in 6 spaces and the amount in 9, then the total.'
  - 'Show the second employee and the message of an invalid salary.'
exampleOutput: |
  $ python3 programa.py
  Anna     900000
  Luke    1500000
  Sol      800000
  Total: 3200000
  Manager(name='Luke', salary=1200000, bonus=300000)
  invalid salary: -1
extensionChallenges:
  - 'Add an Intern position paid at half.'
  - 'Show the best paid employee with max and key.'
deliveryTips:
  - 'The fields a subclass adds can have default values.'
  - 'Do not ask for the type in the loop: let each object compute its pay.'
---

## Context

Each position in a company is paid with a different rule.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   from dataclasses import dataclass


   @dataclass
   class Employee:
       name: str
       salary: int

       # validation and pay


   # Manager and Seller
   # team: Anna (900000), Luke, manager (1200000, bonus 300000),
   # Sol, seller (700000, sales 2000000)
   ```

2. Run it with `python3 programa.py`.
3. Try creating an employee called Eve with salary -1.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] The subclasses use `super().pay()`.
- [ ] The loop treats everyone the same way.
- [ ] The validation is in `__post_init__`.
