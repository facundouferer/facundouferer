---
title: 'Inheritance and interfaces'
course: 'csharp'
slug: 'herencia-e-interfaces'
description: 'Reuse and specialize classes with inheritance, use polymorphism with virtual and override, and define contracts with abstract classes and interfaces.'
order: 9
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/clases-y-objetos) you modelled one type at a time. When several types look alike (employees and managers, circles and squares), repeating code is fragile. **Inheritance** and **interfaces** let you share behavior and treat different objects the same way.

## Objectives

- Derive one class from another and call the base constructor.
- Override behavior with `virtual` and `override`.
- Declare abstract and sealed classes.
- Define and implement interfaces.
- Choose between an abstract class and an interface.

## Inheriting

A **derived** class gets the members of its **base class** and can add others. It is written with `:`; `base(...)` calls the constructor of the base class:

```csharp
var boss = new Manager("Martha", 3000m, 500m);

Console.WriteLine(boss.Name);
Console.WriteLine($"{boss.Pay():F2}");
Console.WriteLine(boss);

class Employee
{
    public Employee(string name, decimal salary)
    {
        Name = name;
        Salary = salary;
    }

    public string Name { get; }
    protected decimal Salary { get; }

    public virtual decimal Pay() => Salary;

    public override string ToString() => $"{Name}: {Pay():F2}";
}

class Manager : Employee
{
    private readonly decimal bonus;

    public Manager(string name, decimal salary, decimal bonus)
        : base(name, salary)
    {
        this.bonus = bonus;
    }

    public override decimal Pay() => base.Pay() + bonus;
}
```

Output:

```text
Martha
3500.00
Martha: 3500.00
```

- `protected` is accessible to the class and its derived classes.
- `virtual` marks a method that may be overridden; `override` overrides it.
- All classes inherit from `object`, which provides `ToString()`; `Console.WriteLine` uses it to print objects.

C# allows **only one** base class.

## Polymorphism

A variable of the base type can refer to a derived object, and calling a virtual method runs the version of the actual object:

```csharp
Animal[] animals = [new Dog(), new Cat(), new Animal()];

foreach (Animal animal in animals)
{
    Console.WriteLine(animal.Sound());
}

class Animal
{
    public virtual string Sound() => "...";
}

class Dog : Animal
{
    public override string Sound() => "Woof";
}

class Cat : Animal
{
    public override string Sound() => "Meow";
}
```

Output:

```text
Woof
Meow
...
```

The code that walks the array does not need to know which animal each one is.

## Abstract and sealed classes

An `abstract` class cannot be instantiated and may declare methods without a body, which derived classes **must** implement. `sealed` stops anyone from inheriting:

```csharp
Shape[] shapes = [new Circle(1), new Square(2)];

foreach (var shape in shapes)
{
    Console.WriteLine(shape.Describe());
}

abstract class Shape
{
    public abstract double Area();

    public string Describe() => $"{GetType().Name}: {Area():F2}";
}

sealed class Circle : Shape
{
    private readonly double radius;
    public Circle(double radius) => this.radius = radius;
    public override double Area() => Math.PI * radius * radius;
}

sealed class Square : Shape
{
    private readonly double side;
    public Square(double side) => this.side = side;
    public override double Area() => side * side;
}
```

Output:

```text
Circle: 3.14
Square: 4.00
```

`GetType().Name` returns the name of the actual type of the object.

## Interfaces

An **interface** is a contract: it says what a type can do, not how. By convention its name starts with `I`. A class can implement several:

```csharp
IFlyer[] flyers = [new Duck(), new Plane()];

foreach (IFlyer f in flyers)
{
    f.Fly();
}

new Duck().Swim();

interface IFlyer
{
    void Fly();
}

interface ISwimmer
{
    void Swim();
}

class Duck : IFlyer, ISwimmer
{
    public void Fly() => Console.WriteLine("The duck flaps");
    public void Swim() => Console.WriteLine("The duck swims");
}

class Plane : IFlyer
{
    public void Fly() => Console.WriteLine("The plane takes off");
}
```

Output:

```text
The duck flaps
The plane takes off
The duck swims
```

`Duck` and `Plane` share no origin, yet both know how to fly.

## Abstract class or interface?

| Abstract class | Interface |
| --- | --- |
| "Is a" relationship with shared state and code | Capability that unrelated types may have |
| Can have fields and constructors | Has no instance fields or constructors |
| Only one per class | Several per class |

Interfaces also allow default implementations, but use them sparingly. If you do not need shared state, start with an interface; if the relationship is not clearly "is a", prefer a class that **contains** another object (composition).

## Common mistakes

- **Forgetting `override`:** the new method only hides the previous one and the compiler warns.
- **Overriding a method that is not `virtual`:** it does not compile.
- **Not implementing a member of the interface:** compile error.
- **Inheriting only to reuse code** between unrelated things.
- **Writing interface implementations without `public`.**

## Summary

- A derived class inherits from a single base and uses `base(...)`.
- `virtual` and `override` produce polymorphism.
- `abstract` forces completion; `sealed` closes the class.
- An interface defines a contract and several can be implemented.

## Practice exercises

### Exercise 1: vehicles

Create `Vehicle` with a virtual `Wheels` method and a derived `Motorbike` that returns 2.

<details><summary>Show solution</summary>

```csharp
Vehicle v = new Motorbike();
Console.WriteLine(v.Wheels());

class Vehicle
{
    public virtual int Wheels() => 4;
}

class Motorbike : Vehicle
{
    public override int Wheels() => 2;
}
```

Output:

```text
2
```

</details>

### Exercise 2: notifiers

Define `INotifier` with `Send` and implement email and SMS. Send the same notice with both.

<details><summary>Show solution</summary>

```csharp
INotifier[] channels = [new Email(), new Sms()];

foreach (var channel in channels)
{
    channel.Send("Payment received");
}

interface INotifier
{
    void Send(string message);
}

class Email : INotifier
{
    public void Send(string message) => Console.WriteLine($"Email: {message}");
}

class Sms : INotifier
{
    public void Send(string message) => Console.WriteLine($"SMS: {message}");
}
```

Output:

```text
Email: Payment received
SMS: Payment received
```

</details>

### Exercise 3: discounts

Create an abstract `Discount` class with `Apply(decimal)` and a derived one that subtracts 10%.

<details><summary>Show solution</summary>

```csharp
Discount d = new TenPercentOff();
Console.WriteLine($"{d.Apply(200m):F2}");

abstract class Discount
{
    public abstract decimal Apply(decimal price);
}

class TenPercentOff : Discount
{
    public override decimal Apply(decimal price) => price * 0.90m;
}
```

Output:

```text
180.00
```

</details>
