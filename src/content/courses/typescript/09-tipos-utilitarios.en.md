---
title: 'Utility types'
course: 'typescript'
slug: 'tipos-utilitarios'
description: 'Derive new types from the ones you have with keyof, typeof, indexed access and utilities such as Partial, Pick, Omit, Record and ReturnType.'
order: 9
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/genericos) you wrote reusable types. Another problem appears when the same data has several shapes: the full user, the user without a password, the fields that can be updated. Copying interfaces by hand lets them drift apart. The solution is to **derive** types from a single source.

## Objectives

- Use `keyof`, `typeof` and indexed access.
- Apply `Partial`, `Required`, `Readonly`, `Pick`, `Omit` and `Record`.
- Filter unions with `Exclude`, `Extract` and `NonNullable`.
- Get types from functions with `ReturnType` and `Parameters`.
- Validate a value with `satisfies`.

## `keyof` and indexed access

`keyof T` is the union of the property names of `T`, and `T["prop"]` is the type of that property:

```typescript
interface Product {
  name: string;
  price: number;
}

type Key = keyof Product;
type PriceType = Product["price"];

function read<K extends keyof Product>(p: Product, key: K): Product[K] {
  return p[key];
}

const mate: Product = { name: "Mate", price: 9500 };
const price: PriceType = read(mate, "price");
const key: Key = "name";

console.log(price, read(mate, key));
```

Output:

```text
9500 Mate
```

`Key` is `"name" | "price"`, and asking for `"stock"` is an error. The generic `K` makes the return type depend on the requested key.

## `Partial`, `Required` and `Readonly`

They transform every property: optional, required or readonly.

```typescript
interface User {
  id: number;
  name: string;
  theme?: string;
}

function update(user: User, changes: Partial<User>): User {
  return { ...user, ...changes };
}

const base: Readonly<User> = { id: 1, name: "Ana" };
const full: Required<User> = { id: 2, name: "Beto", theme: "light" };

console.log(update(base, { name: "Ana Paz" }));
console.log(full.theme.toUpperCase());
```

Output:

```text
{ id: 1, name: 'Ana Paz' }
LIGHT
```

`Readonly` only affects the first level: a nested object is still modifiable.

## `Pick`, `Omit` and `Record`

`Pick` keeps the chosen properties, `Omit` removes them and `Record<K, V>` creates an object with keys `K` and values `V`:

```typescript
interface Account {
  id: number;
  email: string;
  password: string;
}

type PublicAccount = Omit<Account, "password">;
type Login = Pick<Account, "email" | "password">;

function hide(a: Account): PublicAccount {
  const { password, ...rest } = a;
  return rest;
}

const input: Login = { email: "a@example.com", password: "secret" };
const visits: Record<"home" | "blog", number> = { home: 10, blog: 3 };

console.log(hide({ id: 1, ...input }));
console.log(visits.blog);
```

Output:

```text
{ id: 1, email: 'a@example.com' }
3
```

`Record` with a union requires **all** the keys: forgetting `blog` is an error. Note that `Omit` changes the type, not the object; the password is removed inside the function by destructuring.

## Operating on unions

```typescript
type State = "draft" | "published" | "archived";

type Visible = Exclude<State, "draft">;
type Editable = Extract<State, "draft" | "deleted">;
type Text = NonNullable<string | null | undefined>;

const visible: Visible = "archived";
const editable: Editable = "draft";
const title: Text = "Hello";

console.log(visible, editable, title);
```

Output:

```text
archived draft Hello
```

`Exclude` removes members, `Extract` keeps the matching ones and `NonNullable` drops `null` and `undefined`.

## Types from functions and values

`ReturnType` and `Parameters` read a function signature; `typeof` gets it from the value:

```typescript
function createOrder(customer: string, total: number) {
  return { customer, total, paid: false };
}

type Order = ReturnType<typeof createOrder>;
type Args = Parameters<typeof createOrder>;

const args: Args = ["Ana", 1200];
const order: Order = createOrder(...args);

console.log(order);
```

Output:

```text
{ customer: 'Ana', total: 1200, paid: false }
```

## Keys of a constant object and `satisfies`

With `keyof typeof` you derive the union of the values without repeating them:

```typescript
const Status = { Pending: "pending", Shipped: "shipped" } as const;
type Status = (typeof Status)[keyof typeof Status];

const labels = {
  pending: "Being prepared",
  shipped: "On the way",
} satisfies Record<Status, string>;

const current: Status = Status.Shipped;
console.log(labels[current]);
console.log(labels.pending.toUpperCase());
```

Output:

```text
On the way
BEING PREPARED
```

`satisfies` checks that the value meets the type **without changing** the inferred type: a missing key fails, but each property keeps its precise type.

## Common mistakes

- **Duplicating nearly identical interfaces.** Derive from one.
- **Believing `Omit` deletes data at runtime.** It only changes the type.
- **Using `Record<string, T>` and reading without checking.** With `noUncheckedIndexedAccess` it gives `T | undefined`.
- **Using `Partial` where some fields are required.** Combine it with `Pick`.

## Summary

- `keyof`, `typeof` and `T["p"]` extract information from a type.
- `Partial`, `Required`, `Readonly`, `Pick`, `Omit` and `Record` transform objects.
- `Exclude`, `Extract` and `NonNullable` filter unions.
- `ReturnType` and `Parameters` read functions; `satisfies` validates without widening.

## Practice exercises

### Exercise 1: draft

Define a type to create a `Book { id, title, author }` without `id` and use it.

<details><summary>Show solution</summary>

```typescript
interface Book {
  id: number;
  title: string;
  author: string;
}

type NewBook = Omit<Book, "id">;

function create(data: NewBook, id: number): Book {
  return { id, ...data };
}

console.log(create({ title: "Hopscotch", author: "Cortázar" }, 1).title);
```

Output:

```text
Hopscotch
```

</details>

### Exercise 2: inventory

Use `Record` to give a stock to `"yerba" | "sugar"` and add it up.

<details><summary>Show solution</summary>

```typescript
type Product = "yerba" | "sugar";
const stock: Record<Product, number> = { yerba: 4, sugar: 6 };

let total = 0;
for (const quantity of Object.values(stock)) {
  total += quantity;
}
console.log(total);
```

Output:

```text
10
```

</details>

### Exercise 3: pluck by key

Write `values<T, K extends keyof T>(list, key)` returning that property of each element.

<details><summary>Show solution</summary>

```typescript
function values<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((x) => x[key]);
}

console.log(values([{ n: "a" }, { n: "b" }], "n"));
```

Output:

```text
[ 'a', 'b' ]
```

</details>
