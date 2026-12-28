---
course: 'typescript'
lesson: 'asincronia-y-datos-externos'
slug: 'pedido-a-una-libreria'
title: 'Pedido a una librería'
description: 'Programa que consulta un catálogo simulado, trata las respuestas como unknown, las valida con una guarda y suma el total del pedido.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 60
objectives:
  - 'Tipar promesas y funciones async.'
  - 'Validar JSON externo con una guarda de tipo.'
  - 'Convertir los fallos en un resultado explícito.'
requirements:
  - 'Una función pedir(isbn) devuelve una Promise<string> que responde con setTimeout desde un catálogo local, y se rechaza con no encontrado si el ISBN no está.'
  - 'El catálogo tiene 978-1 (Rayuela, 15000), 978-2 (Ficciones, precio "consultar"), 978-3 (Sur, 9800) y 978-4 con el texto <html>error</html>.'
  - 'esLibro es una guarda que exige titulo de texto y precio numérico.'
  - 'buscar devuelve un Resultado<Libro>: datos inválidos si la guarda falla, no es JSON ante un SyntaxError y el mensaje del error en los demás casos.'
  - 'Se consultan 978-1 a 978-5 en paralelo con Promise.all y se muestran en ese orden.'
  - 'El total suma solo los libros válidos y no se usa any ni as.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  978-1: Rayuela $15000
  978-2: datos inválidos
  978-3: Sur $9800
  978-4: no es JSON
  978-5: no encontrado
  Total del pedido: $24800
extensionChallenges:
  - 'Reintenta una vez las consultas rechazadas antes de informar el error.'
  - 'Usa Promise.allSettled con pedir y muestra cuántas consultas fallaron.'
deliveryTips:
  - 'JSON.parse lanza un SyntaxError cuando el texto no es JSON.'
  - 'En catch el error es unknown: compruébalo con instanceof.'
---

## Contexto

Un programa arma un pedido consultando precios. El servicio se simula con un temporizador y responde a veces con datos incompletos, con texto que no es JSON o con un error. Nada de eso debe interrumpir el pedido.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   interface Libro {
     titulo: string;
     precio: number;
   }

   type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string };

   // catálogo, pedir, esLibro, buscar y resumen
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Cambia un precio por un texto y comprueba que el libro se informa como inválido.

## Criterios de evaluación

- [ ] La respuesta de `JSON.parse` se guarda como `unknown`.
- [ ] Ningún fallo detiene las demás consultas.
- [ ] El total no incluye libros inválidos.
- [ ] La salida coincide exactamente con la del ejemplo.
