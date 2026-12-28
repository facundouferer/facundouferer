---
title: 'Typed functions'
course: 'typescript'
slug: 'funciones-tipadas'
description: 'Optional, default and rest parameters, function types, callbacks, void, never and overloads to describe how a function is called.'
order: 5
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/uniones-y-estrechamiento) you learned to narrow values. Functions are where types matter most, because they set a contract: what can be passed in and what comes back. The problem is that JavaScript accepts any number of arguments without complaint.

## Objectives

- Use optional, default and rest parameters.
- Write function types and type callbacks.
- Tell `void` from `never`.
- Write overloads when the return type depends on the arguments.

## Optional and default parameters

In TypeScript every parameter is required unless it has `?` or a default value:

```typescript
function greet(name: string, title?: string): string {
  return title === undefined ? `Hello, ${name}` : `Hello, ${title} ${name}`;
}

function round(value: number, decimals = 2): string {
  return value.toFixed(decimals);
}

console.log(greet("Ana"));
console.log(greet("Ana", "Dr."));
console.log(round(3.14159));
console.log(round(3.14159, 3));
```

Output:

```text
Hello, Ana
Hello, Dr. Ana
3.14
3.142
```

`title` is `string | undefined`, so you have to narrow it. `decimals` is inferred as `number` from its initial value. Optional parameters go after the required ones. Calling `greet()` produces:

```text
error TS2554: Expected 1-2 arguments, but got 0.
```

## Rest parameters

`...` gathers the remaining arguments into an array, so its type is an array:

```typescript
function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum());
console.log(sum(1, 2, 3, 4));
```

Output:

```text
0
10
```

Notice that `total` and `n` have no annotation: they are deduced from `numbers`.

## Function types and callbacks

A function type is written with the syntax `(parameters) => return`:

```typescript
type Operation = (a: number, b: number) => number;

const subtract: Operation = (a, b) => a - b;
const multiply: Operation = (a, b) => a * b;

function apply(op: Operation, x: number, y: number): number {
  return op(x, y);
}

console.log(apply(subtract, 10, 4));
console.log(apply(multiply, 10, 4));
```

Output:

```text
6
40
```

When a function is written where a type is already expected, TypeScript infers its parameters (**contextual typing**). That is why `a` and `b` need no annotation. A callback may declare fewer parameters than it receives: ignoring the extra ones is allowed.

## `void`: the return value does not matter

`void` says the returned value is not used:

```typescript
function repeat(times: number, action: (i: number) => void): void {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

const seen: number[] = [];
repeat(3, (i) => seen.push(i));

console.log(seen);
```

Output:

```text
[ 1, 2, 3 ]
```

The callback returns a number (what `push` returns), and it is still valid: `void` means the caller will ignore the result.

## `never`: there is no possible return

`never` describes what never happens: a function that always throws, or a case that can no longer exist. It is useful to check that a `switch` covers the whole union:

```typescript
type Currency = "ARS" | "USD";

function impossible(value: never): never {
  throw new Error(`Unhandled case: ${value}`);
}

function symbol(currency: Currency): string {
  switch (currency) {
    case "ARS":
      return "$";
    case "USD":
      return "US$";
    default:
      return impossible(currency);
  }
}

console.log(symbol("ARS"), symbol("USD"));
```

Output:

```text
$ US$
```

If tomorrow you add `"EUR"` to `Currency`, the compiler flags the `default`, because `currency` is no longer `never`:

```text
error TS2345: Argument of type '"EUR"' is not assignable to parameter of type 'never'.
```

## Overloads

Sometimes the output type depends on the input type. **Overloads** declare several signatures and one implementation:

```typescript
function reverse(value: string): string;
function reverse(value: number[]): number[];
function reverse(value: string | number[]): string | number[] {
  return typeof value === "string"
    ? [...value].reverse().join("")
    : [...value].reverse();
}

console.log(reverse("live").toUpperCase());
console.log(reverse([1, 2, 3]));
```

Output:

```text
EVIL
[ 3, 2, 1 ]
```

A caller passing a text gets a `string`, not a union. The implementation signature is not visible from outside and its checks are your responsibility. If a union is enough, prefer it: it is simpler.

## When to annotate the return type

Return inference is handy in short functions. Write the type on functions that other parts of the program use: that way, an internal change that alters the result is flagged **inside** the function and not at every place that calls it.

<!-- check: skip -->
```typescript
function findPrice(code: string): number {
  if (code === "A1") {
    return 100;
  }
  return "no price";
}
```

This code is wrong on purpose, and the compiler points at the second `return`:

```text
error TS2322: Type 'string' is not assignable to type 'number'.
```

Without the annotation, the function would have been inferred as `number | "no price"` and the problem would appear far away, when using the result. If the price really may be missing, say so in the signature with `number | undefined` and let the caller narrow.

## Common mistakes

- **Marking something required as optional.** It forces narrowing on every use.
- **Putting an optional parameter before a required one.** It does not compile.
- **Using `Function` as a type.** It says neither what it receives nor what it returns; write the signature.
- **Confusing `void` with `undefined`.** `void` ignores the return; `undefined` is a concrete value.
- **Writing overloads where a union is enough.**

## Summary

- `?` and default values make a parameter optional; `...` receives several.
- `(a: number) => string` describes a function.
- `void` discards the return; `never` marks the impossible and lets you require exhaustiveness.
- Overloads relate inputs to outputs.

## Practice exercises

### Exercise 1: price with tax

Write `withTax(price, rate = 21)` returning the price including tax.

<details><summary>Show solution</summary>

```typescript
function withTax(price: number, rate = 21): number {
  return price + (price * rate) / 100;
}

console.log(withTax(100));
console.log(withTax(100, 10.5));
```

Output:

```text
121
110.5
```

</details>

### Exercise 2: the longest

With a rest parameter, return the longest text; if there is none, `""`.

<details><summary>Show solution</summary>

```typescript
function longest(...texts: string[]): string {
  let best = "";
  for (const t of texts) {
    if (t.length > best.length) best = t;
  }
  return best;
}

console.log(longest("sun", "planet", "sea"));
```

Output:

```text
planet
```

</details>

### Exercise 3: count with a criterion

Write `count(values, criterion)`, where `criterion` receives a number and returns a boolean.

<details><summary>Show solution</summary>

```typescript
type Criterion = (n: number) => boolean;

function count(values: number[], criterion: Criterion): number {
  return values.filter(criterion).length;
}

console.log(count([1, 2, 3, 4, 5], (n) => n % 2 === 0));
```

Output:

```text
2
```

</details>
