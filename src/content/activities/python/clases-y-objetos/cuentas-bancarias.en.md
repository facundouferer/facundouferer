---
course: 'python'
lesson: 'clases-y-objetos'
slug: 'cuentas-bancarias'
title: 'Bank accounts'
description: 'A program that models accounts with instance and class attributes, a read-only property and validations.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 50
objectives:
  - 'Define a class with __init__, methods and __str__.'
  - 'Protect the balance with a read-only property.'
  - 'Tell apart data of each object and data of the class.'
requirements:
  - 'Each account has an owner, a balance and its own history list.'
  - 'deposit rejects amounts that are not positive and withdraw rejects insufficient funds, both with ValueError.'
  - 'The class counts how many accounts were created.'
  - 'str of an account shows the owner and the balance.'
exampleOutput: |
  $ python3 programa.py
  Rejected: insufficient funds
  Rejected: the amount must be positive
  Anna: $1300
  Luke: $300
  Anna's history: ['+500', '-200']
  Accounts created: 2
extensionChallenges:
  - 'Add __repr__ and show a list of accounts.'
  - 'Add a transfer method that uses withdraw and deposit.'
deliveryTips:
  - 'The history list is created in __init__, not in the class body.'
  - 'Rejected operations must not be recorded.'
---

## Context

A toy bank needs the rules of each account to live next to its data.

## Instructions

1. Create `programa.py` from this skeleton:

   ```python
   class Account:
       def __init__(self, owner, balance=0):
           self.owner = owner
           # the other attributes

       # balance property, deposit, withdraw and __str__


   # Anna starts with 1000 and Luke with 0
   # Anna deposits 500 and withdraws 200; Luke deposits 300
   # try to have Luke withdraw 900 and Anna deposit -5
   ```

2. Run it with `python3 programa.py`.
3. Compare the output with the example.

## Evaluation criteria

- [ ] The output matches the example.
- [ ] `balance` cannot be assigned from outside.
- [ ] Rejected operations change nothing.
- [ ] Each account has its own history.
