---
title: 'Unions and narrowing'
course: 'typescript'
slug: 'uniones-y-estrechamiento'
description: 'Declare values that can have several types and narrow each case with typeof, in, instanceof, equality and discriminated unions.'
order: 4
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/objetos-interfaces-y-alias) each property had a single type. Reality is less tidy: an identifier can be a number or text, a search can find nothing, a payment can be in different states. **Unions** describe those alternatives and **narrowing** forces you to handle each one.

## Objectives

- Declare unions of types and of literals.
- Narrow with `typeof`, equality, `in`, `instanceof` and truthiness checks.
- Model states with discriminated unions.
- Use `unknown` safely.

## Unions

The `|` bar means "one of these":

<!-- check: skip -->
```typescript
function uppercase(id: string | number) {
  return id.toUpperCase();
}
```

This code is wrong on purpose. You can only use what **all** members share:

```text
error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
```

## Narrowing with `typeof`

When you check the type, TypeScript remembers it inside the branch:

```typescript
function format(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0).padStart(5, "0");
}

console.log(format("ab-12"));
console.log(format(42));
```

Output:

```text
AB-12
00042
```

After the `if`, the compiler knows that `id` can only be a `number`, because the `string` case already returned.

## `null`, `undefined` and arrays

Unions express the absence of a value. With `noUncheckedIndexedAccess`, reading `names[0]` gives `string | undefined`:

```typescript
function first(names: string[]): string {
  const name = names[0];
  if (name === undefined) {
    return "empty list";
  }
  return name.toUpperCase();
}

console.log(first(["ana", "beto"]));
console.log(first([]));
```

Output:

```text
ANA
empty list
```

You can also write `if (name)`, but be careful: truthiness checks also discard `""` and `0`, which are often valid values.

## Literal unions

A literal is an exact value used as a type. Joining literals limits the options:

```typescript
type Size = "small" | "medium" | "large";

function price(size: Size): number {
  if (size === "small") return 1000;
  if (size === "medium") return 1500;
  return 2000;
}

console.log(price("medium"));
```

Output:

```text
1500
```

`price("huge")` is a compile error, and the editor autocompletes the three options.

## `in`, `instanceof` and `Array.isArray`

When the members are objects, `typeof` always returns `"object"`. Use `in` to ask about a property and `instanceof` for a JavaScript class such as `Date`:

```typescript
type Email = { address: string };
type Phone = { number: string };

function contact(c: Email | Phone): string {
  if ("address" in c) {
    return `Email to ${c.address}`;
  }
  return `Call ${c.number}`;
}

function date(value: Date | string): string {
  return value instanceof Date ? value.toISOString().slice(0, 10) : value;
}

console.log(contact({ address: "ana@example.com" }));
console.log(date(new Date(Date.UTC(2026, 0, 15))));
```

Output:

```text
Email to ana@example.com
2026-01-15
```

`Array.isArray(x)` narrows the same way between an array and another type.

## Discriminated unions

The most useful pattern: each member has a common property with a different literal, the **discriminant**.

```typescript
type Payment =
  | { status: "pending" }
  | { status: "paid"; date: string }
  | { status: "rejected"; reason: string };

function report(payment: Payment): string {
  switch (payment.status) {
    case "pending":
      return "Waiting for payment";
    case "paid":
      return `Paid on ${payment.date}`;
    case "rejected":
      return `Rejected: ${payment.reason}`;
  }
}

console.log(report({ status: "paid", date: "2026-03-01" }));
console.log(report({ status: "rejected", reason: "no funds" }));
```

Output:

```text
Paid on 2026-03-01
Rejected: no funds
```

Inside each `case` only the properties of that member exist. It is impossible to represent a "pending" payment with a rejection reason: absurd states stop being possible.

## `unknown`: the safe type

`unknown` accepts any value, but does not let you use it until you narrow it:

```typescript
function measure(value: unknown): string {
  if (typeof value === "string") {
    return `text of ${value.length} letters`;
  }
  if (Array.isArray(value)) {
    return `array of ${value.length}`;
  }
  return "something else";
}

console.log(measure("mate"));
console.log(measure([1, 2, 3]));
console.log(measure(null));
```

Output:

```text
text of 4 letters
array of 3
something else
```

Prefer it over `any` when you do not know where the data comes from.

## Common mistakes

- **Believing `typeof null` is `"null"`.** It is `"object"`; compare with `=== null`.
- **Using `if (value)` when `0` or `""` are valid.** Compare with `undefined` or `null`.
- **Using `as` to silence the error.** `id as string` checks nothing.
- **Discriminating with `string` instead of literals.** The discriminant must be an exact value.

## Summary

- `A | B` is a value of one of those types.
- Narrowing follows the flow: `typeof`, `===`, `in`, `instanceof`, `Array.isArray`.
- Discriminated unions model states with no impossible combinations.
- `unknown` forces you to check.

## Practice exercises

### Exercise 1: double

Write `double(v: string | number)`: repeat the text twice or multiply the number by 2.

<details><summary>Show solution</summary>

```typescript
function double(v: string | number): string | number {
  return typeof v === "string" ? v.repeat(2) : v * 2;
}

console.log(double("ha"));
console.log(double(21));
```

Output:

```text
haha
42
```

</details>

### Exercise 2: areas

Model circle and rectangle as a discriminated union and compute the area with two decimals.

<details><summary>Show solution</summary>

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number };

function area(s: Shape): number {
  if (s.kind === "circle") {
    return Math.PI * s.radius ** 2;
  }
  return s.width * s.height;
}

console.log(area({ kind: "circle", radius: 1 }).toFixed(2));
console.log(area({ kind: "rectangle", width: 2, height: 3 }).toFixed(2));
```

Output:

```text
3.14
6.00
```

</details>

### Exercise 3: unknown value

Write `toNumber(v: unknown)` that returns the number, converts it from text or returns `null` if it is not possible.

<details><summary>Show solution</summary>

```typescript
function toNumber(v: unknown): number | null {
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isNaN(n) ? null : n;
  }
  return null;
}

console.log(toNumber("12"));
console.log(toNumber("twelve"));
console.log(toNumber(true));
```

Output:

```text
12
null
null
```

</details>
