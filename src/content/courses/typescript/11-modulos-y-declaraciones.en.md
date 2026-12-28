---
title: 'Modules and declarations'
course: 'typescript'
slug: 'modulos-y-declaraciones'
description: 'Split the project into modules, import types correctly and describe untyped JavaScript code with .d.ts declaration files.'
order: 11
lang: 'en'
published: true
---

In the [previous lesson](/en/courses/typescript/tipos-avanzados) you computed complex types. So far everything lived in a single file, and that does not scale. You already know ES modules from JavaScript; the new problem is twofold: how to share **types** and how to use code written without them.

## Objectives

- Export and import values and types between files.
- Set up paths so that Node runs the `.ts` files.
- Write `.d.ts` declaration files.
- Use type packages and extend global types.

## Export and import

A file with `import` or `export` is a module: its names do not mix with those of other files. This is `src/prices.ts`:

```typescript
export interface Product {
  name: string;
  price: number;
}

export const VAT = 0.21;

export function withVat(p: Product): number {
  return p.price * (1 + VAT);
}
```

And this is `src/index.ts`, in the same folder:

<!-- check: skip -->
```typescript
import { withVat, VAT } from "./prices.ts";
import type { Product } from "./prices.ts";

const yerba: Product = { name: "Yerba", price: 100 };

console.log(VAT);
console.log(withVat(yerba).toFixed(2));
```

With both files, `node src/index.ts` prints:

```text
0.21
121.00
```

Notice two details:

- The path includes the **`.ts`** extension: Node runs those files directly. `allowImportingTsExtensions` and `noEmit` allow it. If you leave it out:

```text
error TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'. Did you mean './prices.js'?
```

- `Product` is imported with `import type`. A type does not exist at runtime, and Node cannot guess what to erase. With `verbatimModuleSyntax`, forgetting it is an error:

```text
error TS1484: 'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
```

You can combine both: `import { withVat, type Product } from "./prices.ts"`.

There is also `export default`, with a single value per file. Named exports are usually preferred because they are renamed consistently.

## Re-exporting from an entry point

When a folder has several modules, an `index.ts` file can gather what is offered to the outside. Types are re-exported with `export type`:

<!-- check: skip -->
```typescript
export { withVat, VAT } from "./prices.ts";
export type { Product } from "./prices.ts";
```

This block needs `prices.ts` next to it. The importer does not depend on how the files are laid out. Do not overuse these entry points: if they re-export everything, it is hard to know where each thing lives and easier to create circular imports.

Also remember that `tsc` checks every file in `include`, even if nobody imports it, while Node only loads the ones reachable from the file you run.

## Declaration files

A `.d.ts` file contains **only types**: it states the shape of code whose implementation lives elsewhere. Suppose a JavaScript file `src/tags.js`:

```javascript
export function tag(text) {
  return `#${text.toLowerCase()}`;
}
```

With TypeScript, importing it would give an `any` parameter or an error. Create `src/tags.d.ts` next to it:

```typescript
export declare function tag(text: string): string;
```

Now `src/index.ts` can use it with types:

<!-- check: skip -->
```typescript
import { tag } from "./tags.js";

console.log(tag("SALE"));
```

```text
#sale
```

`declare` means "this exists somewhere else": it generates no code. Here the path ends in `.js`, the real file. The compiler does not check that the declaration matches the implementation; if you lie, the error shows up at runtime.

## Third-party packages

Many packages ship their own types. If not, there may be an `@types` package:

```bash
npm install --save-dev @types/node@22
```

`@types/node` describes the Node APIs, such as `process` or `node:fs`. `@types` packages are installed as development dependencies.

When there are no types anywhere, you can declare the module in your own `.d.ts`:

<!-- check: skip -->
```typescript
declare module "old-library" {
  export function format(value: number): string;
}
```

This block goes in a file such as `src/library.d.ts`, with no top-level `import` or `export`.

## Extending global types

`declare global` adds properties to the global object, useful for injected configuration:

```typescript
declare global {
  var configuration: { appName: string };
}

globalThis.configuration = { appName: "Store" };

console.log(configuration.appName);

export {};
```

Output:

```text
Store
```

`export {}` turns the file into a module, a requirement for using `declare global`. Use it sparingly: global state makes testing harder.

## Common mistakes

- **Importing without an extension.** With `nodenext`, relative paths carry it.
- **Importing a type without `type`.** Node would try to load a value that does not exist.
- **Writing logic in a `.d.ts`.** It only declares.
- **Declaring the whole module as `any`** (`declare module "x";`) and losing the help.
- **Believing the declaration validates the real JavaScript.** It does not check it.

## Summary

- `export` and `import` split the code; types use `import type`.
- To run with Node, import with the `.ts` extension.
- `.d.ts` files describe untyped code.
- `@types/...` provides types; `declare global` extends the global scope.

## Practice exercises

### Exercise 1: split a module

Move `area(width, height)` to `geometry.ts`. Write the import line.

<details><summary>Show solution</summary>

```typescript
export function area(width: number, height: number): number {
  return width * height;
}
```

In `index.ts`, in the same folder: `import { area } from "./geometry.ts";`

</details>

### Exercise 2: declare a function

Write the declaration of `add(a, b)` implemented in `calc.js`.

<details><summary>Show solution</summary>

```typescript
export declare function add(a: number, b: number): number;
```

It goes in `calc.d.ts`, next to `calc.js`.

</details>

### Exercise 3: choose the import

Which would you use for a `save` function and a `Note` interface from the same file `notes.ts`?

<details><summary>Show solution</summary>

`import { save, type Note } from "./notes.ts";`

`save` exists at runtime; `Note` is erased, which is why it carries `type`.

</details>
