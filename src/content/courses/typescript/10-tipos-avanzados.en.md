---
title: 'Advanced types'
course: 'typescript'
slug: 'tipos-avanzados'
description: 'Mapped types, conditional types, infer and template literal types to compute types from other types.'
order: 10
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/tipos-utilitarios) you used utilities that ship with TypeScript. Now you will see how they are built, and you will be able to create your own. The problem they solve is repeating types that follow a pattern, such as "the same thing, but each property wrapped" or "event names built from the fields".

## Objectives

- Write mapped types and rename their keys.
- Write conditional types and extract parts with `infer`.
- Understand distribution over unions.
- Build texts with template literal types.
- Know when a type is too much.

## Mapped types

They walk over the keys of another type, like a loop written in the type system:

```typescript
interface Settings {
  theme: string;
  volume: number;
}

type Flags<T> = {
  [K in keyof T]: boolean;
};

const modified: Flags<Settings> = { theme: true, volume: false };

console.log(modified);
```

Output:

```text
{ theme: true, volume: false }
```

`[K in keyof T]` produces one property per key. That is how `Partial` is made: `{ [K in keyof T]?: T[K] }`. You can add or remove modifiers; `-readonly` removes `readonly` and `-?` makes it required:

```typescript
interface Point {
  readonly x: number;
  readonly y: number;
}

type Editable<T> = {
  -readonly [K in keyof T]: T[K];
};

const p: Editable<Point> = { x: 1, y: 2 };
p.x = 10;

console.log(p);
```

Output:

```text
{ x: 10, y: 2 }
```

## Conditional types

They have the form `T extends U ? A : B`:

```typescript
type Kind<T> = T extends string ? "text" : "other";

const a: Kind<"hello"> = "text";
const b: Kind<42> = "other";

console.log(a, b);
```

Output:

```text
text other
```

If `T` is a union, the condition is applied **to each member** and the results are joined (distribution):

```typescript
type NoNulls<T> = T extends null | undefined ? never : T;

type Clean = NoNulls<string | null | number>;

const values: Clean[] = ["a", 3];

console.log(values);
```

Output:

```text
[ 'a', 3 ]
```

`never` disappears from a union, so `Clean` is `string | number`. That is the idea behind `Exclude`.

## Extracting with `infer`

`infer` names a part of the type being compared:

```typescript
type Element<T> = T extends (infer E)[] ? E : T;

type Returned<T> = T extends (...args: never[]) => infer R ? R : never;

function count() {
  return { total: 3 };
}

const one: Element<string[]> = "a";
const result: Returned<typeof count> = count();

console.log(one, result.total);
```

Output:

```text
a 3
```

`Element` returns the type of an array's elements; `Returned` is essentially `ReturnType`.

## Template literal types

They combine literals like template strings do:

```typescript
type Side = "top" | "bottom";
type Align = "left" | "right";

type Position = `${Side}-${Align}`;

const corner: Position = "top-right";

console.log(corner);
```

Output:

```text
top-right
```

`Position` has four combinations. The `Uppercase` and `Capitalize` utilities transform literals, and `as` renames keys in a mapped type:

```typescript
interface Form {
  name: string;
  age: number;
}

type Handlers<T> = {
  [K in keyof T as `on${Capitalize<string & K>}`]: (value: T[K]) => void;
};

const handlers: Handlers<Form> = {
  onName: (v) => console.log("name:", v.toUpperCase()),
  onAge: (v) => console.log("age:", v + 1),
};

handlers.onName("ana");
handlers.onAge(30);
```

Output:

```text
name: ANA
age: 31
```

`string & K` discards keys that are not text. Each handler receives the right type for its field.

## Combining the pieces

Advanced types usually join several tools. This one keeps only the text properties of an object: it uses a mapped type, `as` and a condition.

```typescript
interface Article {
  id: number;
  title: string;
  author: string;
}

type OnlyTexts<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

const data: OnlyTexts<Article> = { title: "Types", author: "Ana" };

console.log(Object.keys(data));
```

Output:

```text
[ 'title', 'author' ]
```

Renaming a key to `never` removes it, which is why `id` is not there. To understand a type like this, read it from the inside out and hover over `data`: the editor shows the computed result.

## Recursion and limits

A type can refer to itself, for example to describe nested data:

```typescript
type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

const config: Json = { name: "app", ports: [80, 443], active: true };

console.log(JSON.stringify(config));
```

Output:

```text
{"name":"app","ports":[80,443],"active":true}
```

Complex types produce hard messages and slow builds. If a type needs a long comment to be understood, there is probably a simpler way.

## Common mistakes

- **Forgetting distribution.** To avoid it, wrap: `[T] extends [U]`.
- **Using `any` in `infer` without need.** Constrain with `never[]` or `unknown`.
- **Rewriting utilities that already exist.** Use `Partial`, `Pick` or `ReturnType`.
- **Believing computed types validate at runtime.** They are erased.

## Summary

- Mapped types transform each property.
- Conditional types pick a type and distribute over unions.
- `infer` extracts part of a type.
- Template literals build keys and texts.

## Practice exercises

### Exercise 1: everything optional

Write your own `MyPartial<T>`.

<details><summary>Show solution</summary>

```typescript
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

const changes: MyPartial<{ a: number; b: string }> = { a: 1 };

console.log(Object.keys(changes));
```

Output:

```text
[ 'a' ]
```

</details>

### Exercise 2: unwrap a list

Write `First<T>`, giving the type of the first element of a tuple.

<details><summary>Show solution</summary>

```typescript
type First<T> = T extends [infer F, ...unknown[]] ? F : never;

const x: First<[string, number]> = "hello";

console.log(x);
```

Output:

```text
hello
```

</details>

### Exercise 3: routes

Define `Route` as `"/" + "blog" | "courses"` with templates.

<details><summary>Show solution</summary>

```typescript
type Section = "blog" | "courses";
type Route = `/${Section}`;

const routes: Route[] = ["/blog", "/courses"];

console.log(routes.join(" "));
```

Output:

```text
/blog /courses
```

`"/projects"` would be an error.

</details>
