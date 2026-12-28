---
title: 'Basic types and inference'
course: 'typescript'
slug: 'tipos-basicos-e-inferencia'
description: 'Annotate variables, parameters and return values with the basic types and learn when TypeScript works the type out by itself.'
order: 2
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/introduccion-y-configuracion) you got the project ready. Now you need to know **what** to write: which the basic types are and, above all, when you do not need to write any, because annotating every line only adds noise.

## Objectives

- Use `string`, `number`, `boolean`, `bigint`, `null` and `undefined`.
- Tell an annotation from an inferred type.
- Type simple arrays and the parameters and return values of functions.
- Know why you should avoid `any`.
- Read a compiler error message.

## The primitive types

TypeScript types are written in **lowercase** and match the primitive values of JavaScript:

```typescript
const name: string = "Ana";
const age: number = 31;
const active: boolean = true;
const population: bigint = 9_000_000_000n;
const noData: null = null;
const notDefined: undefined = undefined;

console.log(`${name} is ${age} years old`);
console.log(active, population, noData, notDefined);
```

Output:

```text
Ana is 31 years old
true 9000000000n null undefined
```

`number` covers integers and decimals, as in JavaScript. Do not use `String`, `Number` or `Boolean` with a capital letter: those are wrapper objects, not the primitives.

## Inference: TypeScript works out the type

If you give a value when declaring, TypeScript **infers** the type. You do not need to repeat it:

<!-- check: skip -->
```typescript
let counter = 0;
counter = "one";
```

This code is wrong on purpose:

```text
error TS2322: Type 'string' is not assignable to type 'number'.
```

`counter` got the type `number` even though you did not write it. If you hover over a variable, the editor shows the inferred type.

With `const`, since the value cannot change, the inferred type is even more precise: `const currency = "ARS"` has the exact text `"ARS"` as its type, not just any `string`. These are called literal types and you will study them in the lesson on arrays, tuples and literals.

The practical rule:

- **Do not annotate** variables initialized with an obvious value.
- **Annotate** function parameters: there is no value to deduce them from.
- **Annotate** when the initial value does not reflect what you want, for example an empty array.

## Functions

Parameters are annotated and the return type can be inferred or written. Writing it helps to catch mistakes inside the function itself:

```typescript
function average(a: number, b: number): number {
  return (a + b) / 2;
}

function isAdult(age: number) {
  return age >= 18;
}

console.log(average(8, 9));
console.log(isAdult(15));
```

Output:

```text
8.5
false
```

The return type of `isAdult` is inferred as `boolean`. The typed functions lesson goes deeper into this.

## Simple arrays

`string[]` is an array of texts and `number[]` an array of numbers:

```typescript
const colors: string[] = [];
colors.push("blue", "green");

const prices = [120, 80, 45];
let sum = 0;
for (const price of prices) {
  sum += price;
}

console.log(colors.join(", "));
console.log(sum);
```

Output:

```text
blue, green
245
```

`colors` needs the annotation because it is empty. `prices` is inferred as `number[]`, so `colors.push(3)` or `prices.push("10")` would be errors. Iterating with `for...of` gives you each element with the right type.

## `null` and `undefined` with `strict`

In strict mode, `null` and `undefined` **cannot** be stored in a variable of another type:

<!-- check: skip -->
```typescript
const title: string = null;
```

```text
error TS2322: Type 'null' is not assignable to type 'string'.
```

This is the protection that prevents the classic `Cannot read properties of null`. To say "it can be text or nothing" you use unions, which you will see in the lesson on unions and narrowing.

## `any`: switching the checks off

The type `any` accepts anything and allows any operation. The compiler stops helping you:

```typescript
const data: any = 42;

console.log(data.length);
console.log(data.does?.notExist);
```

Output:

```text
undefined
undefined
```

There is no error, even though a number has no `length`. Besides, `any` spreads: what comes out of it is also `any`. With `strict`, a parameter with neither annotation nor value produces this error:

<!-- check: skip -->
```typescript
function double(value) {
  return value * 2;
}
```

```text
error TS7006: Parameter 'value' implicitly has an 'any' type.
```

The fix is not writing `any` but the real type (`value: number`). When you truly do not know the type there is `unknown`, which forces you to check before using it; you will see it with unions.

## Reading an error

A message has file, line, column, code and explanation:

```text
src/index.ts(2,1): error TS2322: Type 'string' is not assignable to type 'number'.
```

Read it as: "on line 2, a `string` cannot go where a `number` is expected". Fix the first error in the list first; the following ones are often a consequence.

## Common mistakes

- **Annotating everything.** `const n: number = 5` adds nothing to `const n = 5`.
- **Using `String` or `Number` as types.** Use `string` and `number`.
- **Declaring `let x;` with no type or value.** Annotate it or initialize it.
- **Solving an error with `any`.** You hide the problem and spread it.
- **Expecting the annotation to convert the value.** To convert use `Number(text)` or `String(number)`.

## Summary

- The primitives are `string`, `number`, `boolean`, `bigint`, `null` and `undefined`.
- TypeScript infers the type when there is an initial value.
- Annotate parameters and empty arrays.
- `strict` keeps `null` and `undefined` apart from the rest.
- `any` disables checking; avoid it.

## Practice exercises

### Exercise 1: infer

Write the type TypeScript assigns to `let city = "Salta"`, `const pages = 120` and `const grades = [7, 8]`.

<details><summary>Show solution</summary>

- `city`: `string`, because with `let` it can change to another text.
- `pages`: the literal `120`, because it is `const`.
- `grades`: `number[]`.

</details>

### Exercise 2: greeting with age

Write `introduce(name, age)` returning `"Ana (31)"`, with the matching types.

<details><summary>Show solution</summary>

```typescript
function introduce(name: string, age: number): string {
  return `${name} (${age})`;
}

console.log(introduce("Ana", 31));
```

Output:

```text
Ana (31)
```

</details>

### Exercise 3: count passing grades

Given `const grades = [4, 9, 6, 2]`, count how many are 6 or more.

<details><summary>Show solution</summary>

```typescript
const grades = [4, 9, 6, 2];
let passed = 0;
for (const grade of grades) {
  if (grade >= 6) {
    passed += 1;
  }
}

console.log(passed);
```

Output:

```text
2
```

No type is needed: everything is inferred.

</details>
