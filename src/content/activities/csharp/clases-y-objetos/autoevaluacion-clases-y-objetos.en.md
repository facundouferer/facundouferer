---
course: 'csharp'
lesson: 'clases-y-objetos'
slug: 'autoevaluacion-clases-y-objetos'
title: 'Self-assessment: Classes and objects'
description: 'Eleven questions about classes and objects, properties and constructors, encapsulation, overloading, references and static members.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'What is the relationship between a class and an object?'
    options:
      - id: 'a'
        text: 'The class is a copy of the object made when you assign it.'
      - id: 'b'
        text: 'The object is the mold and the class is each thing made with it.'
      - id: 'c'
        text: 'The class is the mold and the object is each instance made with `new`.'
      - id: 'd'
        text: 'They are the same thing when the class has a constructor.'
    correctOptionId: 'c'
    explanation: >-
      Many objects can be created from one class, each with its own state.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Rex is 3"
    prompt: 'What does this program print?'
    code: |-
      var pet = new Pet("Rex", 3);
      Console.WriteLine(pet.Summary());

      class Pet
      {
          public string Name { get; }
          public int Age { get; }

          public Pet(string name, int age)
          {
              Name = name;
              Age = age;
          }

          public string Summary() => $"{Name} is {Age}";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Rex is 3`'
      - id: 'b'
        text: '`Name is Age`'
      - id: 'c'
        text: '`Pet`'
      - id: 'd'
        text: '`Rex is 0`'
    correctOptionId: 'a'
    explanation: >-
      The constructor stores the arguments in the properties and `Summary`
      interpolates them.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "CS0272"
    prompt: 'This program does not compile. Why?'
    code: |-
      var board = new Scoreboard();
      board.Points = 10;
      Console.WriteLine(board.Points);

      class Scoreboard
      {
          public int Points { get; private set; }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Because `Points` has no initial value.'
      - id: 'b'
        text: 'Because the class has no constructor of its own.'
      - id: 'c'
        text: 'Because classes must be written before the statements.'
      - id: 'd'
        text: 'Because only the class can modify `Points`.'
    correctOptionId: 'd'
    explanation: >-
      With `private set` the property can be read from outside, but only the
      class changes it. To modify it, the class should offer a method.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'A `{ get; init; }` property can be assigned when the object is created and stays fixed afterwards.'
    correctAnswer: true
    explanation: >-
      `init` allows using it in the object initializer or in the constructor, but
      not later.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "False\n50"
    prompt: 'What does this program print?'
    code: |-
      var box = new CashBox();
      box.Deposit(50);
      Console.WriteLine(box.Withdraw(80));
      Console.WriteLine(box.Balance);

      class CashBox
      {
          public int Balance { get; private set; }

          public void Deposit(int amount) => Balance += amount;

          public bool Withdraw(int amount)
          {
              if (amount > Balance)
              {
                  return false;
              }
              Balance -= amount;
              return true;
          }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`True` and `-30`'
      - id: 'b'
        text: '`False` and `50`'
      - id: 'c'
        text: '`False` and `0`'
      - id: 'd'
        text: '`True` and `50`'
    correctOptionId: 'b'
    explanation: >-
      The method refuses to withdraw more than is available: it returns `False`
      and leaves before touching the balance.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "16\n12"
    prompt: 'What does this program print?'
    code: |-
      var a = new Frame(4);
      var b = new Frame(2, 6);
      Console.WriteLine(a.Area());
      Console.WriteLine(b.Area());

      class Frame
      {
          private readonly int width;
          private readonly int height;

          public Frame(int width, int height)
          {
              this.width = width;
              this.height = height;
          }

          public Frame(int side) : this(side, side)
          {
          }

          public int Area() => width * height;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`8` and `12`'
      - id: 'b'
        text: '`16` and `8`'
      - id: 'c'
        text: '`16` and `12`'
      - id: 'd'
        text: '`4` and `12`'
    correctOptionId: 'c'
    explanation: >-
      `: this(side, side)` calls the other constructor, so the first frame is 4
      by 4. The second is 2 by 6.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "2"
    prompt: 'What does this program print?'
    code: |-
      var x = new Counter();
      var y = x;
      x.Add();
      y.Add();
      Console.WriteLine(x.Value);

      class Counter
      {
          public int Value { get; private set; }
          public void Add() => Value++;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: '`4`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'd'
    explanation: >-
      `y = x` does not copy the object: both variables point to the same one,
      which receives both additions.
  - kind: 'true-false'
    id: 'q8'
    # check: output "3"
    prompt: 'This program prints `1`.'
    code: |-
      var a = new Token();
      var b = new Token();
      var c = new Token();
      Console.WriteLine(Token.Created);

      class Token
      {
          public static int Created { get; private set; }
          public Token() => Created++;
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      A `static` member belongs to the class, so the three constructions share
      the counter and 3 is printed.
  - kind: 'true-false'
    id: 'q9'
    # check: error "CS0122"
    prompt: 'This program compiles, even though `balance` is a `private` field.'
    code: |-
      var account = new Account();
      account.balance = 100;

      class Account
      {
          private int balance;
          public int Balance => balance;
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      A private field is only accessible inside its class. That is how state is
      encapsulated.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'A constructor has the same name as the class and declares no return type.'
    correctAnswer: true
    explanation: >-
      Its job is to leave the object in a valid state when it is created with
      `new`.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'What is the main reason to encapsulate the state of an object?'
    options:
      - id: 'a'
        text: 'To make the program run faster by avoiding properties.'
      - id: 'b'
        text: 'To stop outside code from breaking the rules of the data.'
      - id: 'c'
        text: 'To let a variable change its type whenever it is needed.'
      - id: 'd'
        text: 'To avoid having to write a constructor for the class.'
    correctOptionId: 'b'
    explanation: >-
      With private state, every change goes through operations that can validate
      it, such as rejecting a negative balance.
---
