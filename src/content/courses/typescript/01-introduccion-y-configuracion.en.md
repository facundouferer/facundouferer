---
title: 'Introduction and setup'
course: 'typescript'
slug: 'introduccion-y-configuracion'
description: 'Why add types to JavaScript, how to install TypeScript in a project, configure tsconfig.json and run .ts files with Node.'
order: 1
lang: 'en'
published: true
---

This course continues the [JavaScript course](/en/courses/javascript): it does not explain variables, functions or objects again, only what types add to them. The problem it solves is familiar: JavaScript finds many mistakes only when the program is already running, sometimes in front of a user. TypeScript looks for them **before** you run.

## Objectives

- Understand what TypeScript is and which problem types solve.
- Know that types are **erased** and do not exist while the program runs.
- Install TypeScript in a project with npm.
- Configure `tsconfig.json` in strict mode and check types with `tsc --noEmit`.
- Run `.ts` files directly with Node.

## Why use types

This JavaScript code is valid, but wrong:

```javascript
function total(price, quantity) {
  return price * quantity;
}

console.log(total("ten", 3)); // NaN
```

There is no error at all: you just get `NaN`, maybe far from the line that caused it. In TypeScript you write what you expect to receive. The annotation `: number` means "this value is a number":

<!-- check: skip -->
```typescript
function total(price: number, quantity: number): number {
  return price * quantity;
}

console.log(total("ten", 3));
```

This code is wrong on purpose. The compiler rejects it without running it:

```text
error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

The message says that an argument of type `string` cannot be used where a `number` is expected. Besides catching errors, types document the code and let your editor autocomplete and rename safely.

TypeScript is a **superset** of JavaScript: the syntax you already know keeps working, and type annotations are added to it.

## Types are erased

Types only exist while you write and check the code. Before it runs they are removed and plain JavaScript remains. That is why TypeScript does not validate data at runtime or make the program faster.

The comment `// @ts-expect-error` tells the compiler that the next line has an expected error. With it you can see what happens if a wrong type actually runs:

```typescript
// @ts-expect-error: the text is not a number
const price: number = "10";

console.log(price + 5);
console.log(typeof price);
```

Output:

```text
105
string
```

The annotation said `number`, but the real value is text and `+` concatenated it. An annotation is a promise that the compiler checks, not a conversion.

## Install TypeScript in a project

You need Node.js 22.18 or later. Create a folder and install the compiler as a development dependency, so each project pins its own version:

```bash
mkdir ts-course
cd ts-course
npm init -y
npm pkg set type=module
npm install --save-dev typescript@5.9
npx tsc --version
```

`type=module` states that the project uses ECMAScript modules (`import` and `export`). `npx` runs the command installed inside the project.

## Configure `tsconfig.json`

At the root of the project, the `tsconfig.json` file tells the compiler how to check the code:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "es2024",
    "module": "nodenext",
    "noEmit": true,
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "allowImportingTsExtensions": true
  },
  "include": ["src"]
}
```

- `strict` turns on the important checks. Always start with `true`.
- `noUncheckedIndexedAccess` remembers that reading a position of an array may return nothing.
- `target` and `module` set the JavaScript version and the module system.
- `noEmit` avoids producing `.js` files: it only checks.
- `erasableSyntaxOnly` rejects syntax that cannot simply be erased.
- The last two options prepare the project for modules; you will see them in the modules lesson.
- `include` says which folder to check.

## Check and run

Create `src/index.ts`:

```typescript
function greet(name: string): string {
  return `Hello, ${name}`;
}

console.log(greet("Ana"));
```

Output:

```text
Hello, Ana
```

These are two separate steps:

```bash
npx tsc --noEmit
node src/index.ts
```

The first one checks the types; if it prints nothing, everything is fine. The second runs the file: Node **removes the annotations** (*type stripping*) and runs what is left. Node **does not check types**, so it would run the `price` example without complaining. Run `tsc` before you call something finished.

Since Node only erases text, it does not accept constructs that need new code to be generated, such as `enum` or some class shortcuts. The `erasableSyntaxOnly` option detects them. We will see them later, with their alternatives.

## Common mistakes

- **Believing Node checks types.** It only erases them. `tsc` does the checking.
- **Installing TypeScript globally.** Each project may need a different version; install it with `--save-dev`.
- **Turning `strict` off to make errors disappear.** The mistakes are still there; you just stop seeing them.
- **Thinking a type validates external data.** What arrives from a file or the network must be checked at runtime.
- **Running `tsc file.ts`.** When you pass a file, `tsc` ignores `tsconfig.json`. Use `npx tsc --noEmit` with no names.

## Summary

- TypeScript is JavaScript with types that are checked before running.
- Types are erased: they do not exist at runtime and do not convert values.
- Install with `npm install --save-dev typescript@5.9`.
- `tsconfig.json` with `strict: true` is the starting point.
- `npx tsc --noEmit` checks; `node file.ts` runs, with erasable syntax only.

## Practice exercises

### Exercise 1: annotate a function

Add annotations so that `area` receives two numbers and returns a number. Show the area of a 4 by 5 rectangle.

<details><summary>Show solution</summary>

```typescript
function area(width: number, height: number): number {
  return width * height;
}

console.log(area(4, 5));
```

Output:

```text
20
```

</details>

### Exercise 2: predict the result

If this file runs with `node` without going through `tsc` first, what does it print?

```typescript
// @ts-expect-error: a number is missing
const units: number = "3";

console.log(units * 2);
console.log(units + 2);
```

<details><summary>Show solution</summary>

Output:

```text
6
32
```

Node erases the annotation and JavaScript applies its rules: `*` converts the text to a number and `+` concatenates. Without the `@ts-expect-error` line, `tsc` would have flagged the first declaration.

</details>

### Exercise 3: choose the command

Say which command you use for each case: check the whole project, run `src/index.ts` and see the installed compiler version.

<details><summary>Show solution</summary>

- Check the project: `npx tsc --noEmit`
- Run the file: `node src/index.ts`
- See the version: `npx tsc --version`

</details>
