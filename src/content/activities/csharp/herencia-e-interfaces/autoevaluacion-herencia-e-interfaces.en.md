---
course: 'csharp'
lesson: 'herencia-e-interfaces'
slug: 'autoevaluacion-herencia-e-interfaces'
title: 'Self-assessment: Inheritance and interfaces'
description: 'Eleven questions about base and derived classes, virtual and override, polymorphism, abstract and sealed classes, interfaces and when to use each.'
kind: 'quiz'
order: 1
lang: 'en'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "Ann: 7"
    prompt: 'What does this program print?'
    code: |-
      var p = new Intern("Ann", 7);
      Console.WriteLine(p.Card());

      class Person
      {
          public Person(string name) => Name = name;
          public string Name { get; }
      }

      class Intern : Person
      {
          private readonly int month;

          public Intern(string name, int month) : base(name) => this.month = month;

          public string Card() => $"{Name}: {month}";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Intern: 7`'
      - id: 'b'
        text: '`Ann: 7`'
      - id: 'c'
        text: '`Person: Ann`'
      - id: 'd'
        text: 'It does not compile: `Name` is not in `Intern`.'
    correctOptionId: 'b'
    explanation: >-
      `base(name)` calls the constructor of `Person`, and `Intern` inherits the
      `Name` property.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Woof"
    prompt: 'What does this program print?'
    code: |-
      Animal pet = new Dog();
      Console.WriteLine(pet.Sound());

      class Animal
      {
          public virtual string Sound() => "...";
      }

      class Dog : Animal
      {
          public override string Sound() => "Woof";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`...`'
      - id: 'b'
        text: '`Animal`'
      - id: 'c'
        text: '`Woof`'
      - id: 'd'
        text: '`...` and `Woof`'
    correctOptionId: 'c'
    explanation: >-
      Even though the variable is of type `Animal`, a virtual method runs the
      version of the real object. That is polymorphism.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "CS0506"
    prompt: 'This program does not compile. Why?'
    code: |-
      class Base
      {
          public string Greeting() => "Hello";
      }

      class Child : Base
      {
          public override string Greeting() => "Bye";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Because `Greeting` in `Base` is not marked `virtual`.'
      - id: 'b'
        text: 'Because a derived class cannot add methods.'
      - id: 'c'
        text: 'Because `Base` must be an `abstract` class.'
      - id: 'd'
        text: 'Because `override` is written in the base class.'
    correctOptionId: 'a'
    explanation: >-
      Only a method that the base declares as `virtual`, `abstract` or
      `override` can be redefined with `override`.
  - kind: 'true-false'
    id: 'q4'
    # check: error "CS0144"
    prompt: 'This program compiles without errors.'
    code: |-
      var v = new Vehicle();

      abstract class Vehicle
      {
          public abstract int Wheels();
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      An `abstract` class cannot be instantiated. You have to create a derived
      class that implements `Wheels`.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "12"
    prompt: 'What does this program print?'
    code: |-
      Employee e = new Boss();
      Console.WriteLine(e.Days());

      class Employee
      {
          public virtual int Days() => 10;
      }

      class Boss : Employee
      {
          public override int Days() => base.Days() + 2;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`102`'
      - id: 'd'
        text: '`12`'
    correctOptionId: 'd'
    explanation: >-
      `base.Days()` runs the `Employee` version and the derived class adds 2.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'In C#, a class can inherit from several base classes at once.'
    correctAnswer: false
    explanation: >-
      Only one base class is allowed. A class can, however, implement several
      interfaces.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "Flies\nSwims"
    prompt: 'What does this program print?'
    code: |-
      var duck = new Duck();
      IFlyer f = duck;
      ISwimmer s = duck;
      f.Move();
      s.Swim();

      interface IFlyer
      {
          void Move();
      }

      interface ISwimmer
      {
          void Swim();
      }

      class Duck : IFlyer, ISwimmer
      {
          public void Move() => Console.WriteLine("Flies");
          public void Swim() => Console.WriteLine("Swims");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Flies` and `Swims`'
      - id: 'b'
        text: '`Swims` and `Flies`'
      - id: 'c'
        text: 'Only `Flies`'
      - id: 'd'
        text: 'It does not compile: a class implements only one interface.'
    correctOptionId: 'a'
    explanation: >-
      `Duck` fulfils both contracts; each variable lets you use the members of
      its interface.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Several unrelated types must be exportable, without sharing state. What should you use?'
    options:
      - id: 'a'
        text: 'A common base class with fields for all of them.'
      - id: 'b'
        text: 'An interface that each type implements.'
      - id: 'c'
        text: 'A `sealed` class that all of them inherit.'
      - id: 'd'
        text: 'A `static` member in each type.'
    correctOptionId: 'b'
    explanation: >-
      An interface expresses a capability that unrelated types can have, and it
      does not use up the single base class.
  - kind: 'true-false'
    id: 'q9'
    # check: error "CS0509"
    prompt: 'This program compiles: `Child` inherits from a `sealed` class.'
    code: |-
      sealed class Closed
      {
      }

      class Child : Closed
      {
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `sealed` prevents another class from inheriting from it.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'A derived class can use a `protected` member of its base class.'
    correctAnswer: true
    explanation: >-
      `protected` is accessible to the class and its derived classes, but not to
      the rest of the code.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "CS0535"
    prompt: 'This program does not compile. What is the cause?'
    code: |-
      interface INotice
      {
          void Send(string text);
          void Delete();
      }

      class Email : INotice
      {
          public void Send(string text) => Console.WriteLine(text);
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Email` must declare `override` on `Send`.'
      - id: 'b'
        text: 'Interfaces cannot have two methods.'
      - id: 'c'
        text: '`Email` does not implement `Delete`.'
      - id: 'd'
        text: '`INotice` needs a constructor.'
    correctOptionId: 'c'
    explanation: >-
      A class that implements an interface must implement all its members that
      have no body. Interfaces use no `override` and have no constructors.
---
