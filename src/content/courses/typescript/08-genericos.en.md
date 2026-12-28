---
title: 'Generics'
course: 'typescript'
slug: 'genericos'
description: 'Write reusable functions, interfaces and classes that keep the type of what they receive, with inference, constraints and default types.'
order: 8
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/clases-y-modificadores) you modeled classes with concrete types. The problem appears when you reuse: a function returning the last element works for texts, numbers or products, but if you use `any` you lose the type, and if you write one version per type you repeat code. **Generics** are type parameters.

## Objectives

- Write generic functions and let the type be inferred.
- Constrain a type parameter with `extends`.
- Create generic interfaces, aliases and classes.
- Recognize `Array<T>`, `Map<K, V>` and `Set<T>`.

## A generic function

The name between `< >` is a type parameter, filled in on each call:

```typescript
function last<T>(list: T[]): T | undefined {
  return list[list.length - 1];
}

const name = last(["ana", "beto"]);
const amount = last([1, 2, 3]);

console.log(name?.toUpperCase());
console.log(amount?.toFixed(1));
```

Output:

```text
BETO
3.0
```

TypeScript infers `T` as `string` in the first call and `number` in the second. There was no need to write `last<string>(...)`. Compare with `any`: the result would have no type and `toUpperCase` on a number would raise no error.

You can state the type by hand when inference is not enough:

```typescript
function createList<T>(): T[] {
  return [];
}

const names = createList<string>();
names.push("ana");

console.log(names);
```

Output:

```text
[ 'ana' ]
```

## Several type parameters

A function can relate types between input and output:

```typescript
function transform<I, O>(list: I[], change: (x: I) => O): O[] {
  return list.map(change);
}

const lengths = transform(["sun", "moon"], (s) => s.length);

console.log(lengths);
```

Output:

```text
[ 3, 4 ]
```

`I` is `string` and `O` is `number`: they are deduced from the array and the callback.

## Constraints with `extends`

Without constraints, `T` can be anything and you can use almost nothing of it. `extends` demands a minimum:

```typescript
interface WithLength {
  length: number;
}

function longest<T extends WithLength>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(longest("sun", "planet"));
console.log(longest([1, 2, 3], [4]));
```

Output:

```text
planet
[ 1, 2, 3 ]
```

`longest(10, 20)` is an error, because numbers have no `length`:

```text
error TS2345: Argument of type 'number' is not assignable to parameter of type 'WithLength'.
```

## Generic interfaces and aliases

Types take parameters too:

```typescript
type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

function divide(a: number, b: number): Result<number> {
  return b === 0
    ? { ok: false, error: "division by zero" }
    : { ok: true, value: a / b };
}

const r = divide(10, 4);
console.log(r.ok ? r.value : r.error);
```

Output:

```text
2.5
```

It is the discriminated union from before, reusable for any `T`.

## Generic classes and default types

```typescript
class Stack<T = string> {
  private elements: T[] = [];

  push(element: T): void {
    this.elements.push(element);
  }

  pop(): T | undefined {
    return this.elements.pop();
  }
}

const texts = new Stack();
texts.push("a");

const ids = new Stack<number>();
ids.push(7);
ids.push(9);

console.log(texts.pop(), ids.pop());
```

Output:

```text
a 9
```

`Stack` with no argument uses `string`, the default.

## Generics you already used

`string[]` is short for `Array<string>`. `Map`, `Set` and `Promise` are generic:

```typescript
const stock = new Map<string, number>([["yerba", 4]]);
const tags = new Set<string>(["sale", "sale"]);

console.log(stock.get("yerba") ?? 0);
console.log(tags.size);
```

Output:

```text
4
1
```

`Map<K, V>` has a type for keys and another for values; `get` returns `V | undefined`.

## Generic, union or `unknown`?

Use a generic when the type must **relate** parts of the signature. Compare these two functions:

```typescript
function pickUnion(a: string | number): string | number {
  return a;
}

function pickGeneric<T>(a: T): T {
  return a;
}

const one = pickUnion("mate");
const two = pickGeneric("mate");

console.log(typeof one, two.toUpperCase());
```

Output:

```text
string MATE
```

With the union, the result is `string | number` even though you passed a text, and you would have to narrow it. With the generic, `two` is still a text. If the function does not need to return or relate the type, `unknown` is enough.

## Common mistakes

- **Using a generic that appears only once.** `function log<T>(x: T): void` relates nothing; `unknown` is enough.
- **Adding too many** type parameters.
- **Casting inside the function** (`as T`) to make it compile: the compiler stops protecting you.
- **Confusing a constraint with equality.** `T extends WithLength` allows extra properties.

## Summary

- `<T>` is a type parameter inferred on each use.
- `extends` limits which types are accepted.
- Interfaces, aliases and classes can be generic.
- `T = string` defines a default.

## Practice exercises

### Exercise 1: repeat

Write `repeat<T>(value: T, times: number): T[]`.

<details><summary>Show solution</summary>

```typescript
function repeat<T>(value: T, times: number): T[] {
  return Array.from({ length: times }, () => value);
}

console.log(repeat("ha", 3));
console.log(repeat(0, 2));
```

Output:

```text
[ 'ha', 'ha', 'ha' ]
[ 0, 0 ]
```

</details>

### Exercise 2: find by id

Write `findById` for any object with `id: number`.

<details><summary>Show solution</summary>

```typescript
function findById<T extends { id: number }>(list: T[], id: number): T | undefined {
  return list.find((x) => x.id === id);
}

const users = [{ id: 1, name: "Ana" }, { id: 2, name: "Beto" }];

console.log(findById(users, 2)?.name);
```

Output:

```text
Beto
```

The result keeps `name`, although the constraint only asks for `id`.

</details>

### Exercise 3: queue

Create `Queue<T>` with `add` and `serve` (first in, first out).

<details><summary>Show solution</summary>

```typescript
class Queue<T> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  serve(): T | undefined {
    return this.items.shift();
  }
}

const queue = new Queue<string>();
queue.add("Ana");
queue.add("Beto");
console.log(queue.serve(), queue.serve(), queue.serve());
```

Output:

```text
Ana Beto undefined
```

</details>
