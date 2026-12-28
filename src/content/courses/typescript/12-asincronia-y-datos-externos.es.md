---
title: 'Asincronía y datos externos'
course: 'typescript'
slug: 'asincronia-y-datos-externos'
description: 'Tipa promesas y funciones async, trata JSON.parse y fetch como unknown y valida los datos en ejecución con guardas de tipo.'
order: 12
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/modulos-y-declaraciones) conectaste archivos y bibliotecas. El último problema está en la frontera del programa: los datos que llegan de la red o de un archivo pueden tener cualquier forma, y los tipos se borran. Hay que tipar la asincronía y **comprobar** lo que entra.

## Objetivos

- Tipar promesas y funciones `async`.
- Tratar los errores capturados como `unknown`.
- Recibir JSON como `unknown` en lugar de confiar en él.
- Escribir guardas de tipo y validar en ejecución.

## Promesas tipadas

`Promise<T>` es una promesa que se resuelve con un `T`. Una función `async` siempre devuelve una:

```typescript
function esperar<T>(valor: T, ms: number): Promise<T> {
  return new Promise((resolver) => setTimeout(() => resolver(valor), ms));
}

async function obtenerTotal(): Promise<number> {
  const precios = await esperar([100, 250], 10);
  return precios.reduce((a, b) => a + b, 0);
}

const total = await obtenerTotal();
console.log(total);
```

Salida:

```text
350
```

`await` convierte `Promise<number[]>` en `number[]`. `esperar` simula la red con un temporizador, así los ejemplos funcionan sin conexión.

`Promise.all` conserva el tipo de cada posición:

```typescript
function esperar<T>(valor: T, ms: number): Promise<T> {
  return new Promise((resolver) => setTimeout(() => resolver(valor), ms));
}

const [nombre, stock] = await Promise.all([
  esperar("yerba", 20),
  esperar(4, 10),
]);

console.log(nombre.toUpperCase(), stock + 1);
```

Salida:

```text
YERBA 5
```

Cuando quieres conocer el resultado de cada promesa, aunque alguna falle, usa `Promise.allSettled`. Devuelve una unión discriminada por `status`:

```typescript
const resultados = await Promise.allSettled([
  Promise.resolve(10),
  Promise.reject(new Error("caído")),
]);

for (const r of resultados) {
  console.log(r.status === "fulfilled" ? r.value : "falló");
}
```

Salida:

```text
10
falló
```

`value` solo existe en el caso `fulfilled`, así que hay que estrechar antes de leerlo. Con `Promise.all`, en cambio, el primer rechazo hace fallar todo.

## Los errores son `unknown`

Se puede lanzar cualquier cosa, así que en `strict` la variable de `catch` es `unknown`:

```typescript
async function cargar(): Promise<string> {
  throw new Error("sin conexión");
}

try {
  await cargar();
} catch (error) {
  console.log(error instanceof Error ? error.message : "error desconocido");
}
```

Salida:

```text
sin conexión
```

## JSON no tiene tipo

`JSON.parse` devuelve `any`, y `any` se traga cualquier error. Anótalo como `unknown`:

```typescript
const crudo = '{"id":1,"nombre":"Ana"}';
const dato: unknown = JSON.parse(crudo);

console.log(typeof dato);
```

Salida:

```text
object
```

Ahora `dato.nombre` no compila hasta que lo compruebes. Escribir `JSON.parse(crudo) as Usuario` es tentador, pero no verifica nada.

## Guardas de tipo

Una función con retorno `x is Tipo` estrecha el valor cuando devuelve `true`:

```typescript
interface Usuario {
  id: number;
  nombre: string;
}

function esUsuario(x: unknown): x is Usuario {
  return (
    typeof x === "object" &&
    x !== null &&
    "id" in x &&
    typeof x.id === "number" &&
    "nombre" in x &&
    typeof x.nombre === "string"
  );
}

function leerUsuario(json: string): Usuario | null {
  const dato: unknown = JSON.parse(json);
  return esUsuario(dato) ? dato : null;
}

console.log(leerUsuario('{"id":1,"nombre":"Ana"}')?.nombre);
console.log(leerUsuario('{"id":"1"}'));
```

Salida:

```text
Ana
null
```

El compilador **confía** en la guarda: si está mal escrita, el tipo miente. Pruébala con datos inválidos. `JSON.parse` además lanza una excepción si el texto no es JSON.

## Un resultado explícito

Combina la red simulada, la validación y una unión discriminada:

```typescript
type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string };

function pedir(url: string): Promise<string> {
  const cuerpo = url.endsWith("/1") ? '{"precio":100}' : '{"precio":"gratis"}';
  return Promise.resolve(cuerpo);
}

async function obtenerPrecio(url: string): Promise<Resultado<number>> {
  const dato: unknown = JSON.parse(await pedir(url));
  if (typeof dato === "object" && dato !== null && "precio" in dato && typeof dato.precio === "number") {
    return { ok: true, valor: dato.precio };
  }
  return { ok: false, error: "respuesta inválida" };
}

for (const url of ["/productos/1", "/productos/2"]) {
  const r = await obtenerPrecio(url);
  console.log(r.ok ? r.valor : r.error);
}
```

Salida:

```text
100
respuesta inválida
```

Con `fetch` es igual, pero antes se revisa `response.ok`. Este bloque depende de la red y no se ejecuta en el curso:

<!-- check: skip -->
```typescript
const respuesta = await fetch("https://api.ejemplo.com/usuarios/1");
if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
const dato: unknown = await respuesta.json();
```

`respuesta.json()` promete `any`; anótalo como `unknown`.

Para esquemas grandes, bibliotecas como **Zod** permiten describir la forma una vez, validar en ejecución y derivar el tipo. No son necesarias para entender la idea.

## Errores comunes

- **Olvidar `await`.** Obtienes una promesa, no el valor.
- **Usar `as` sobre datos externos.** No comprueba nada.
- **Suponer que `catch` recibe un `Error`.** Comprueba con `instanceof`.
- **Creer que `fetch` falla con un 404.** La promesa se resuelve; revisa `ok`.

## Resumen

- `Promise<T>` describe valores futuros; `async` devuelve promesas.
- En `catch`, el error es `unknown`.
- Trata `JSON.parse` y `response.json()` como `unknown`.
- Las guardas `x is T` estrechan tras comprobar en ejecución.

## Ejercicios prácticos

### Ejercicio 1: guarda de lista

Escribe `esListaDeTextos(x: unknown): x is string[]`.

<details><summary>Ver solución</summary>

```typescript
function esListaDeTextos(x: unknown): x is string[] {
  return Array.isArray(x) && x.every((e) => typeof e === "string");
}

console.log(esListaDeTextos(["a", "b"]));
console.log(esListaDeTextos(["a", 1]));
```

Salida:

```text
true
false
```

</details>

### Ejercicio 2: sumar dos promesas

Suma dos números simulados que llegan en paralelo.

<details><summary>Ver solución</summary>

```typescript
async function sumar(a: Promise<number>, b: Promise<number>): Promise<number> {
  const [x, y] = await Promise.all([a, b]);
  return x + y;
}

console.log(await sumar(Promise.resolve(2), Promise.resolve(3)));
```

Salida:

```text
5
```

</details>

### Ejercicio 3: parsear con seguridad

Devuelve el dato como `unknown`, o `null` si el texto no es JSON válido.

<details><summary>Ver solución</summary>

```typescript
function parsear(texto: string): unknown {
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}

console.log(parsear("[1,2]"));
console.log(parsear("{mal"));
```

Salida:

```text
[ 1, 2 ]
null
```

</details>
