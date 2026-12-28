---
title: 'Classes and modifiers'
course: 'typescript'
slug: 'clases-y-modificadores'
description: 'Declare typed fields, control visibility with public, private and protected, use readonly and fulfill contracts with implements and abstract.'
order: 7
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/arreglos-tuplas-y-literales) you described collections. You already know classes from JavaScript; the problem is that anyone can touch any property, or create a half-initialized object. TypeScript lets you declare which fields exist, who can use them and which contract each class fulfills.

## Objectives

- Declare typed fields and initialize them correctly.
- Use `public`, `private`, `protected` and `readonly`.
- Tell `private` from JavaScript's `#` fields.
- Fulfill interfaces with `implements` and define abstract classes.

## Fields and constructor

Each field is declared in the class, and with `strict` it must end up assigned:

```typescript
class Product {
  readonly code: string;
  name: string;
  stock = 0;

  constructor(code: string, name: string) {
    this.code = code;
    this.name = name;
  }

  describe(): string {
    return `${this.code} ${this.name} (${this.stock})`;
  }
}

const yerba = new Product("Y1", "Yerba");
yerba.stock += 5;

console.log(yerba.describe());
```

Output:

```text
Y1 Yerba (5)
```

`readonly` allows assignment only in the declaration or in the constructor. If you declare a field with no value and no assignment, the compiler warns you:

```text
error TS2564: Property 'owner' has no initializer and is not definitely assigned in the constructor.
```

## No parameter properties

TypeScript allows writing `constructor(private balance: number)`, which declares and assigns the field at once. That shortcut generates code, so it cannot be erased and Node does not accept it:

```text
error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
```

Declare the field and assign it in the constructor body, as in the previous example.

## Visibility

- `public` (default): accessible from anywhere.
- `private`: only inside the class.
- `protected`: the class and its subclasses.

```typescript
class Account {
  private balance = 0;

  deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  get available(): number {
    return this.balance;
  }
}

const account = new Account();
account.deposit(100);
console.log(account.available);

// @ts-expect-error: balance is private
console.log(account.balance);
```

Output:

```text
100
100
```

The last line does not pass type checking without the comment, but **it works at runtime**: `private` is erased. If you need real privacy, use JavaScript's `#` fields:

```typescript
class Safe {
  #code = "1234";

  validate(attempt: string): boolean {
    return attempt === this.#code;
  }
}

console.log(new Safe().validate("1234"));
console.log(Object.keys(new Safe()).length);
```

Output:

```text
true
0
```

`#code` is inaccessible from outside at runtime too.

## Contracts with `implements`

`implements` checks that the class has what an interface asks for:

```typescript
interface Notifier {
  send(message: string): string;
}

class Mail implements Notifier {
  send(message: string): string {
    return `mail: ${message}`;
  }
}

class Sms implements Notifier {
  send(message: string): string {
    return `sms: ${message.slice(0, 10)}`;
  }
}

const channels: Notifier[] = [new Mail(), new Sms()];
for (const channel of channels) {
  console.log(channel.send("Order confirmed"));
}
```

Output:

```text
mail: Order confirmed
sms: Order conf
```

`implements` inherits nothing: it only verifies. Since typing is structural, `channels` would accept any object with `send`.

## Abstract classes and `override`

An `abstract` class is not instantiated; it shares code and forces subclasses to complete what is missing:

```typescript
abstract class Shape {
  abstract area(): number;

  summary(): string {
    return `area: ${this.area().toFixed(1)}`;
  }
}

class Square extends Shape {
  side: number;
  static created = 0;

  constructor(side: number) {
    super();
    this.side = side;
    Square.created++;
  }

  override area(): number {
    return this.side ** 2;
  }
}

console.log(new Square(3).summary());
console.log(Square.created);
```

Output:

```text
area: 9.0
1
```

`override` declares that the method replaces one from the base class: if there is none, the compiler warns you. `static` belongs to the class, not to each object.

## A class is also a type

The name of a class works as the type of its instances. Remember that the comparison is structural: an object with the same shape is accepted too.

```typescript
class Point {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

function distance(p: Point): number {
  return Math.hypot(p.x, p.y);
}

console.log(distance(new Point(3, 4)));
console.log(distance({ x: 6, y: 8 }));
```

Output:

```text
5
10
```

The second object is not an instance of `Point`, so `instanceof` would give `false`. If the function needs a method or a validation done by the constructor, declare it in the type. Classes with `private` members do require having been created by that class.

## Common mistakes

- **Believing `private` hides data at runtime.** That is what `#` is for.
- **Using parameter properties** and finding that Node will not run the file.
- **Silencing the uninitialized field error with `!`** without guaranteeing that it gets assigned.
- **Inheriting just to reuse one function.** A function or composition is usually enough.

## Summary

- Declare every field and assign it when constructing.
- `private` and `protected` are compiler checks; `#` is real privacy.
- `implements` verifies a contract; `abstract` forces completion.
- Avoid parameter properties because they are not erasable.

## Practice exercises

### Exercise 1: counter

Create `Counter` with a private field, `add()` and a `value` getter.

<details><summary>Show solution</summary>

```typescript
class Counter {
  private total = 0;

  add(): void {
    this.total++;
  }

  get value(): number {
    return this.total;
  }
}

const c = new Counter();
c.add();
c.add();
console.log(c.value);
```

Output:

```text
2
```

</details>

### Exercise 2: contract

Define `interface Describable { describe(): string }` and implement it in `Book`.

<details><summary>Show solution</summary>

```typescript
interface Describable {
  describe(): string;
}

class Book implements Describable {
  title: string;

  constructor(title: string) {
    this.title = title;
  }

  describe(): string {
    return `Book: ${this.title}`;
  }
}

console.log(new Book("Hopscotch").describe());
```

Output:

```text
Book: Hopscotch
```

</details>

### Exercise 3: protected

Give `Animal` a `protected name` used by `Dog` in `bark()`.

<details><summary>Show solution</summary>

```typescript
class Animal {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }
}

class Dog extends Animal {
  bark(): string {
    return `${this.name} says woof`;
  }
}

console.log(new Dog("Toby").bark());
```

Output:

```text
Toby says woof
```

Outside these classes, reading `name` is a type error.

</details>
