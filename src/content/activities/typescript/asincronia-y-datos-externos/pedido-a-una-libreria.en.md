---
course: 'typescript'
lesson: 'asincronia-y-datos-externos'
slug: 'pedido-a-una-libreria'
title: 'Bookstore order'
description: 'A program that queries a simulated catalog, treats the responses as unknown, validates them with a guard and adds up the order total.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 60
objectives:
  - 'Type promises and async functions.'
  - 'Validate external JSON with a type guard.'
  - 'Turn failures into an explicit result.'
requirements:
  - 'A function request(isbn) returns a Promise<string> that answers with setTimeout from a local catalog, and is rejected with not found if the ISBN is missing.'
  - 'The catalog has 978-1 (Hopscotch, 15000), 978-2 (Ficciones, price "ask us"), 978-3 (South, 9800) and 978-4 with the text <html>error</html>.'
  - 'isBook is a guard that requires a string title and a numeric price.'
  - 'lookUp returns a Result<Book>: invalid data if the guard fails, not JSON on a SyntaxError and the error message in the other cases.'
  - 'Query 978-1 to 978-5 in parallel with Promise.all and show them in that order.'
  - 'The total adds only the valid books and neither any nor as is used.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  978-1: Hopscotch $15000
  978-2: invalid data
  978-3: South $9800
  978-4: not JSON
  978-5: not found
  Order total: $24800
extensionChallenges:
  - 'Retry rejected queries once before reporting the error.'
  - 'Use Promise.allSettled with request and show how many queries failed.'
deliveryTips:
  - 'JSON.parse throws a SyntaxError when the text is not JSON.'
  - 'In catch the error is unknown: check it with instanceof.'
---

## Context

A program builds an order by querying prices. The service is simulated with a timer and sometimes answers with incomplete data, with text that is not JSON or with an error. None of that should interrupt the order.

## Instructions

1. Write `src/index.ts` from this skeleton:

   ```typescript
   interface Book {
     title: string;
     price: number;
   }

   type Result<T> = { ok: true; value: T } | { ok: false; error: string };

   // catalog, request, isBook, lookUp and summary
   ```

2. Check and run:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Change a price into a string and check that the book is reported as invalid.

## Evaluation criteria

- [ ] The result of `JSON.parse` is stored as `unknown`.
- [ ] No failure stops the other queries.
- [ ] The total does not include invalid books.
- [ ] The output matches the example exactly.
