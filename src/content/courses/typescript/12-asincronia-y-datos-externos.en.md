---
title: 'Async code and external data'
course: 'typescript'
slug: 'asincronia-y-datos-externos'
description: 'Type promises and async functions, treat JSON.parse and fetch as unknown and validate data at runtime with type guards.'
order: 12
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/modulos-y-declaraciones) you connected files and libraries. The last problem is at the edge of the program: data arriving from the network or a file may have any shape, and types are erased. You have to type the async code and **check** what comes in.

## Objectives

- Type promises and `async` functions.
- Treat caught errors as `unknown`.
- Receive JSON as `unknown` instead of trusting it.
- Write type guards and validate at runtime.

## Typed promises

`Promise<T>` is a promise that resolves with a `T`. An `async` function always returns one:

```typescript
function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function getTotal(): Promise<number> {
  const prices = await delay([100, 250], 10);
  return prices.reduce((a, b) => a + b, 0);
}

const total = await getTotal();
console.log(total);
```

Output:

```text
350
```

`await` turns `Promise<number[]>` into `number[]`. `delay` simulates the network with a timer, so the examples work offline.

`Promise.all` keeps the type of each position:

```typescript
function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

const [name, stock] = await Promise.all([
  delay("yerba", 20),
  delay(4, 10),
]);

console.log(name.toUpperCase(), stock + 1);
```

Output:

```text
YERBA 5
```

When you want to know the result of each promise, even if some fail, use `Promise.allSettled`. It returns a union discriminated by `status`:

```typescript
const results = await Promise.allSettled([
  Promise.resolve(10),
  Promise.reject(new Error("down")),
]);

for (const r of results) {
  console.log(r.status === "fulfilled" ? r.value : "failed");
}
```

Output:

```text
10
failed
```

`value` only exists in the `fulfilled` case, so you have to narrow before reading it. With `Promise.all`, on the other hand, the first rejection fails everything.

## Errors are `unknown`

Anything can be thrown, so in `strict` the `catch` variable is `unknown`:

```typescript
async function load(): Promise<string> {
  throw new Error("no connection");
}

try {
  await load();
} catch (error) {
  console.log(error instanceof Error ? error.message : "unknown error");
}
```

Output:

```text
no connection
```

## JSON has no type

`JSON.parse` returns `any`, and `any` swallows any mistake. Annotate it as `unknown`:

```typescript
const raw = '{"id":1,"name":"Ana"}';
const data: unknown = JSON.parse(raw);

console.log(typeof data);
```

Output:

```text
object
```

Now `data.name` does not compile until you check it. Writing `JSON.parse(raw) as User` is tempting, but it verifies nothing.

## Type guards

A function returning `x is Type` narrows the value when it returns `true`:

```typescript
interface User {
  id: number;
  name: string;
}

function isUser(x: unknown): x is User {
  return (
    typeof x === "object" &&
    x !== null &&
    "id" in x &&
    typeof x.id === "number" &&
    "name" in x &&
    typeof x.name === "string"
  );
}

function readUser(json: string): User | null {
  const data: unknown = JSON.parse(json);
  return isUser(data) ? data : null;
}

console.log(readUser('{"id":1,"name":"Ana"}')?.name);
console.log(readUser('{"id":"1"}'));
```

Output:

```text
Ana
null
```

The compiler **trusts** the guard: if it is written wrong, the type lies. Test it with invalid data. `JSON.parse` also throws an exception if the text is not JSON.

## An explicit result

Combine the simulated network, validation and a discriminated union:

```typescript
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function request(url: string): Promise<string> {
  const body = url.endsWith("/1") ? '{"price":100}' : '{"price":"free"}';
  return Promise.resolve(body);
}

async function getPrice(url: string): Promise<Result<number>> {
  const data: unknown = JSON.parse(await request(url));
  if (typeof data === "object" && data !== null && "price" in data && typeof data.price === "number") {
    return { ok: true, value: data.price };
  }
  return { ok: false, error: "invalid response" };
}

for (const url of ["/products/1", "/products/2"]) {
  const r = await getPrice(url);
  console.log(r.ok ? r.value : r.error);
}
```

Output:

```text
100
invalid response
```

With `fetch` it is the same, but you check `response.ok` first. This block depends on the network and is not run in the course:

<!-- check: skip -->
```typescript
const response = await fetch("https://api.example.com/users/1");
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data: unknown = await response.json();
```

`response.json()` promises `any`; annotate it as `unknown`.

For large schemas, libraries such as **Zod** let you describe the shape once, validate at runtime and derive the type. They are not needed to understand the idea.

## Common mistakes

- **Forgetting `await`.** You get a promise, not the value.
- **Using `as` on external data.** It checks nothing.
- **Assuming `catch` receives an `Error`.** Check with `instanceof`.
- **Believing `fetch` fails on a 404.** The promise resolves; check `ok`.

## Summary

- `Promise<T>` describes future values; `async` returns promises.
- In `catch`, the error is `unknown`.
- Treat `JSON.parse` and `response.json()` as `unknown`.
- `x is T` guards narrow after checking at runtime.

## Practice exercises

### Exercise 1: list guard

Write `isTextList(x: unknown): x is string[]`.

<details><summary>Show solution</summary>

```typescript
function isTextList(x: unknown): x is string[] {
  return Array.isArray(x) && x.every((e) => typeof e === "string");
}

console.log(isTextList(["a", "b"]));
console.log(isTextList(["a", 1]));
```

Output:

```text
true
false
```

</details>

### Exercise 2: add two promises

Add two simulated numbers arriving in parallel.

<details><summary>Show solution</summary>

```typescript
async function add(a: Promise<number>, b: Promise<number>): Promise<number> {
  const [x, y] = await Promise.all([a, b]);
  return x + y;
}

console.log(await add(Promise.resolve(2), Promise.resolve(3)));
```

Output:

```text
5
```

</details>

### Exercise 3: parse safely

Return the data as `unknown`, or `null` if the text is not valid JSON.

<details><summary>Show solution</summary>

```typescript
function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

console.log(parse("[1,2]"));
console.log(parse("{bad"));
```

Output:

```text
[ 1, 2 ]
null
```

</details>
