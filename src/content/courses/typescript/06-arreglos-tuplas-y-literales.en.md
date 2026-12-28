---
title: 'Arrays, tuples and literals'
course: 'typescript'
slug: 'arreglos-tuplas-y-literales'
description: 'Readonly arrays, tuples, literal types and as const, and why this course uses unions and constant objects instead of enum.'
order: 6
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/funciones-tipadas) you set contracts for functions. Now it is time to describe collections more precisely: a list that must not be modified, a pair of values with fixed positions or a closed set of options. With `string[]` all of that is lost.

## Objectives

- Work with typed and readonly arrays.
- Declare and destructure tuples.
- Understand literal widening and `as const`.
- Represent sets of options without `enum`.

## Methods with types

The methods you know keep the types:

```typescript
const grades = [8, 5, 9];

const passing = grades.filter((n) => n >= 6);
const labels = grades.map((n) => `grade ${n}`);
const firstLow = grades.find((n) => n < 6);

console.log(passing);
console.log(labels[0]);
console.log(firstLow ?? "none");
```

Output:

```text
[ 8, 9 ]
grade 8
5
```

`labels` is `string[]`. `find` returns `number | undefined` because there may be no match.

## Readonly arrays

`readonly string[]` prevents modifying the array through that reference:

<!-- check: skip -->
```typescript
function register(days: readonly string[]) {
  days.push("sunday");
}
```

This code is wrong on purpose:

```text
error TS2339: Property 'push' does not exist on type 'readonly string[]'.
```

Use it on parameters you only read: the function promises not to alter what it receives. To get a sorted version without mutating, use methods that return copies, such as `toSorted`:

```typescript
function sorted(names: readonly string[]): string[] {
  return names.toSorted();
}

const original = ["beto", "ana"];
console.log(sorted(original), original);
```

Output:

```text
[ 'ana', 'beto' ] [ 'beto', 'ana' ]
```

## Tuples

A **tuple** is a fixed-length array where each position has its type:

```typescript
type Point = [x: number, y: number];

function divide(total: number, by: number): [quotient: number, remainder: number] {
  return [Math.floor(total / by), total % by];
}

const origin: Point = [0, 0];
const [quotient, remainder] = divide(17, 5);

console.log(origin[1]);
console.log(quotient, remainder);
```

Output:

```text
0
3 2
```

The names (`x`, `quotient`) only document. Reading `origin[2]` is an error, and so is a tuple with more values than declared:

```text
error TS2322: Type '[number, number, number]' is not assignable to type '[number, number]'.
```

### Tuples you already used

`Object.entries` gives each property as a `[key, value]` tuple, which lets you destructure it in the loop:

```typescript
const stock = { yerba: 4, sugar: 0 };

for (const [product, quantity] of Object.entries(stock)) {
  console.log(`${product}: ${quantity === 0 ? "sold out" : quantity}`);
}
```

Output:

```text
yerba: 4
sugar: sold out
```

`product` is `string` and `quantity` is `number`, with no annotation at all. If the positions of your tuple have meanings that are easy to mix up, such as two numbers in a row, prefer an object with names.

## Literals and widening

```typescript
const fixed = "ARS";
let variable = "ARS";
const config = { currency: "ARS" };

config.currency = "USD";
variable = "USD";

console.log(fixed, variable, config.currency);
```

Output:

```text
ARS USD USD
```

`fixed` has the literal type `"ARS"`. `variable` and `config.currency`, on the other hand, are **widened** to `string`, because they could change.

## `as const`

`as const` asks for the narrowest, readonly type:

```typescript
const ROLES = ["admin", "editor", "reader"] as const;

type Role = (typeof ROLES)[number];

function canEdit(role: Role): boolean {
  return role !== "reader";
}

for (const role of ROLES) {
  console.log(role, canEdit(role));
}
```

Output:

```text
admin true
editor true
reader false
```

`typeof ROLES` gets the type of the value, and `[number]` the type of its elements: `"admin" | "editor" | "reader"`. The list is written only once.

## Without `enum`

TypeScript has `enum`, but it generates runtime code and cannot be erased:

<!-- check: skip -->
```typescript
enum Color {
  Red,
  Green,
}
```

With `erasableSyntaxOnly`, which is also Node's rule, it is wrong:

```text
error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
```

That is why this course uses literal unions and, if you need names, an `as const` object:

```typescript
const Status = {
  Pending: "pending",
  Shipped: "shipped",
} as const;

type Status = typeof Status.Pending | typeof Status.Shipped;

function notice(status: Status): string {
  return status === Status.Shipped ? "On the way" : "Being prepared";
}

console.log(notice(Status.Shipped));
console.log(notice("pending"));
```

Output:

```text
On the way
Being prepared
```

The value and the type can share a name because they live in different spaces. In the utility types lesson you will see how to derive the union without listing each property.

## Common mistakes

- **Believing `readonly` protects at runtime.** Only the compiler watches it.
- **Using a long tuple.** With more than two or three positions, an object reads better.
- **Forgetting `as const`** and losing the literals, which widen to `string`.
- **Confusing the type `typeof` with the JavaScript one.** In a type position it gets the type of a variable.

## Summary

- `readonly string[]` prevents mutations through that reference.
- Tuples fix length and type per position.
- `let` widens literals; `as const` keeps them.
- Unions and `as const` objects replace `enum` with erasable code.

## Practice exercises

### Exercise 1: minimum and maximum

Return a tuple `[minimum, maximum]` of a non-empty array of numbers.

<details><summary>Show solution</summary>

```typescript
function extremes(values: readonly number[]): [min: number, max: number] {
  return [Math.min(...values), Math.max(...values)];
}

const [min, max] = extremes([4, 9, 1]);
console.log(min, max);
```

Output:

```text
1 9
```

</details>

### Exercise 2: valid days

Define the weekend days with `as const` and derive their type.

<details><summary>Show solution</summary>

```typescript
const WEEKEND = ["saturday", "sunday"] as const;
type WeekendDay = (typeof WEEKEND)[number];

const today: WeekendDay = "sunday";

console.log(WEEKEND.includes(today));
```

Output:

```text
true
```

</details>

### Exercise 3: replace an enum

Turn `enum Level { Low = 1, High = 2 }` into an `as const` object with its type.

<details><summary>Show solution</summary>

```typescript
const Level = { Low: 1, High: 2 } as const;
type Level = typeof Level.Low | typeof Level.High;

function label(n: Level): string {
  return n === Level.High ? "high" : "low";
}

console.log(label(Level.High));
```

Output:

```text
high
```

</details>
