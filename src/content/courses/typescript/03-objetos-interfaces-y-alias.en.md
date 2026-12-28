---
title: 'Objects, interfaces and aliases'
course: 'typescript'
slug: 'objetos-interfaces-y-alias'
description: 'Describe the shape of your objects with inline types, aliases and interfaces, with optional and readonly properties and structural compatibility.'
order: 3
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/tipos-basicos-e-inferencia) you typed single values. Real programs handle objects: a user, a product, an order. The problem is that JavaScript lets you read a misspelled property and silently returns `undefined`. Describing the **shape** of each object prevents it.

## Objectives

- Type objects inline, with `type` and with `interface`.
- Use optional and readonly properties.
- Nest types and extend them.
- Understand structural typing and excess property checking.

## Inline object types

An object type lists the properties with their types:

```typescript
function describe(product: { name: string; price: number }): string {
  return `${product.name}: $${product.price}`;
}

console.log(describe({ name: "Mate", price: 9500 }));
```

Output:

```text
Mate: $9500
```

It works for one-off cases, but if it repeats you should give it a name.

## Aliases with `type`

`type` creates an **alias**: a name for any type.

```typescript
type Product = {
  name: string;
  price: number;
};

const catalog: Product[] = [
  { name: "Mate", price: 9500 },
  { name: "Thermos", price: 32000 },
];

for (const product of catalog) {
  console.log(product.name.padEnd(8) + product.price);
}
```

Output:

```text
Mate    9500
Thermos 32000
```

The compiler rejects `product.prcie` because that property does not exist on `Product`.

## Interfaces

An `interface` also describes the shape of an object and accepts methods:

```typescript
interface Person {
  name: string;
  greet(): string;
}

const ana: Person = {
  name: "Ana",
  greet() {
    return `Hello, I am ${this.name}`;
  },
};

console.log(ana.greet());
```

Output:

```text
Hello, I am Ana
```

For objects, `type` and `interface` are almost interchangeable. The main differences: a `type` can name any type (for example `type Id = number`), while an `interface` only describes object shapes and can be widened by declaring it again. A reasonable convention: `interface` for objects and `type` for everything else. What matters is being consistent.

## Optional and readonly

`?` marks a property as optional and `readonly` prevents reassigning it:

```typescript
interface User {
  readonly id: number;
  name: string;
  nickname?: string;
}

const user: User = { id: 1, name: "Lucy" };

console.log(user.nickname ?? "no nickname");
user.name = "Lucy Paz";
console.log(user.id, user.name);
```

Output:

```text
no nickname
1 Lucy Paz
```

An optional property may be absent, so reading it may give `undefined`. The `??` operator you know from JavaScript handles the case. If you wrote `user.nickname.toUpperCase()`, the compiler would reject it. `user.nickname?.toUpperCase()`, however, is valid.

Assigning `user.id = 2` is an error:

```text
error TS2540: Cannot assign to 'id' because it is a read-only property.
```

`readonly` is a compiler protection: at runtime the object can still be modified.

## Nesting and extending

Types compose with each other. `extends` creates an interface from another one:

```typescript
interface Address {
  city: string;
  street: string;
}

interface Customer {
  name: string;
  address: Address;
}

interface VipCustomer extends Customer {
  discount: number;
}

const vip: VipCustomer = {
  name: "Martha",
  address: { city: "Resistencia", street: "Belgrano 120" },
  discount: 10,
};

console.log(`${vip.name} (${vip.address.city}): ${vip.discount}%`);
```

Output:

```text
Martha (Resistencia): 10%
```

With aliases you get something similar by combining types with `&` (intersection): `type VipCustomer = Customer & { discount: number }`.

## Structural typing

TypeScript compares **shapes**, not names. An object works if it has at least what is asked:

```typescript
interface Named {
  name: string;
}

function introduce(x: Named): string {
  return x.name;
}

const cat = { name: "Michi", lives: 7 };

console.log(introduce(cat));
```

Output:

```text
Michi
```

`cat` never declared itself as `Named`, and it is still compatible. However, a **literal** written in place is checked more strictly, to catch typos:

<!-- check: skip -->
```typescript
interface User {
  id: number;
  name: string;
}

const u: User = { id: 1, name: "Ana", emial: "a@example.com" };
```

This code is wrong on purpose:

```text
error TS2353: Object literal may only specify known properties, and 'emial' does not exist in type 'User'.
```

If a required property is missing, the message is clear too:

```text
error TS2741: Property 'name' is missing in type '{ id: number; }' but required in type 'User'.
```

## Common mistakes

- **Mixing `,` and `;` between properties.** Both are valid in a type; pick one.
- **Believing `readonly` freezes the object.** It does not exist at runtime; also, `readonly list: string[]` prevents reassigning `list`, but not calling `push`.
- **Marking everything optional** to avoid errors. Later you will have to check every read.
- **Confusing the type with a value.** `console.log(Product)` does not compile: types do not exist at runtime.

## Summary

- Describe the shape of an object inline, with `type` or with `interface`.
- `?` means it may be missing and `readonly` that it is not reassigned.
- `extends` and `&` compose types.
- Compatibility is structural, and literals accept no extra properties.

## Practice exercises

### Exercise 1: a book

Define `Book` with `title`, `author`, `pages` and an optional `subtitle`. Show the data of a book with no subtitle.

<details><summary>Show solution</summary>

```typescript
interface Book {
  title: string;
  author: string;
  pages: number;
  subtitle?: string;
}

const book: Book = { title: "Ficciones", author: "Borges", pages: 224 };

console.log(`${book.title}, by ${book.author}`);
console.log(book.subtitle ?? "(no subtitle)");
```

Output:

```text
Ficciones, by Borges
(no subtitle)
```

</details>

### Exercise 2: extend

Create `Employee`, which extends `Person` (with `name`) and adds `department`.

<details><summary>Show solution</summary>

```typescript
interface Person {
  name: string;
}

interface Employee extends Person {
  department: string;
}

const e: Employee = { name: "Diego", department: "Sales" };

console.log(`${e.name} - ${e.department}`);
```

Output:

```text
Diego - Sales
```

</details>

### Exercise 3: cart total

With `type Item = { price: number; quantity: number }`, compute the total of an array of items.

<details><summary>Show solution</summary>

```typescript
type Item = { price: number; quantity: number };

function total(items: Item[]): number {
  let sum = 0;
  for (const item of items) {
    sum += item.price * item.quantity;
  }
  return sum;
}

console.log(total([{ price: 100, quantity: 3 }, { price: 50, quantity: 1 }]));
```

Output:

```text
350
```

</details>
