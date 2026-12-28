---
title: 'Uniones y estrechamiento'
course: 'typescript'
slug: 'uniones-y-estrechamiento'
description: 'Declara valores que pueden ser de varios tipos y estrecha cada caso con typeof, in, instanceof, igualdad y uniones discriminadas.'
order: 4
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/objetos-interfaces-y-alias) cada propiedad tenía un solo tipo. La realidad es menos ordenada: un identificador puede ser número o texto, una búsqueda puede no encontrar nada, un pago puede estar en distintos estados. Las **uniones** describen esas alternativas y el **estrechamiento** (*narrowing*) obliga a tratar cada una.

## Objetivos

- Declarar uniones de tipos y de literales.
- Estrechar con `typeof`, igualdad, `in`, `instanceof` y comprobaciones de verdad.
- Modelar estados con uniones discriminadas.
- Usar `unknown` de forma segura.

## Uniones

La barra `|` significa "uno de estos":

<!-- check: skip -->
```typescript
function mayusculas(id: string | number) {
  return id.toUpperCase();
}
```

Este código está mal a propósito. Solo se puede usar lo que **todos** los miembros comparten:

```text
error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
```

## Estrechar con `typeof`

Al comprobar el tipo, TypeScript lo recuerda dentro de la rama:

```typescript
function formatear(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0).padStart(5, "0");
}

console.log(formatear("ab-12"));
console.log(formatear(42));
```

Salida:

```text
AB-12
00042
```

Después del `if`, el compilador sabe que `id` solo puede ser `number`, porque el caso `string` ya retornó.

## `null`, `undefined` y arreglos

Las uniones expresan la ausencia de un valor. Con `noUncheckedIndexedAccess`, leer `nombres[0]` da `string | undefined`:

```typescript
function primero(nombres: string[]): string {
  const nombre = nombres[0];
  if (nombre === undefined) {
    return "lista vacía";
  }
  return nombre.toUpperCase();
}

console.log(primero(["ana", "beto"]));
console.log(primero([]));
```

Salida:

```text
ANA
lista vacía
```

También puedes escribir `if (nombre)`, pero cuidado: las comprobaciones de verdad descartan además `""` y `0`, que suelen ser valores válidos.

## Uniones de literales

Un literal es un valor exacto usado como tipo. Unir literales limita las opciones:

```typescript
type Tamano = "chico" | "mediano" | "grande";

function precio(tamano: Tamano): number {
  if (tamano === "chico") return 1000;
  if (tamano === "mediano") return 1500;
  return 2000;
}

console.log(precio("mediano"));
```

Salida:

```text
1500
```

`precio("enorme")` es un error de compilación, y el editor autocompleta las tres opciones.

## `in`, `instanceof` y `Array.isArray`

Cuando los miembros son objetos, `typeof` devuelve siempre `"object"`. Usa `in` para preguntar por una propiedad e `instanceof` para una clase de JavaScript como `Date`:

```typescript
type Email = { direccion: string };
type Telefono = { numero: string };

function contacto(c: Email | Telefono): string {
  if ("direccion" in c) {
    return `Correo a ${c.direccion}`;
  }
  return `Llamar al ${c.numero}`;
}

function fecha(valor: Date | string): string {
  return valor instanceof Date ? valor.toISOString().slice(0, 10) : valor;
}

console.log(contacto({ direccion: "ana@ejemplo.com" }));
console.log(fecha(new Date(Date.UTC(2026, 0, 15))));
```

Salida:

```text
Correo a ana@ejemplo.com
2026-01-15
```

`Array.isArray(x)` estrecha de la misma forma entre un arreglo y otro tipo.

## Uniones discriminadas

El patrón más útil: cada miembro tiene una propiedad común con un literal distinto, la **discriminante**.

```typescript
type Pago =
  | { estado: "pendiente" }
  | { estado: "pagado"; fecha: string }
  | { estado: "rechazado"; motivo: string };

function informar(pago: Pago): string {
  switch (pago.estado) {
    case "pendiente":
      return "Esperando el pago";
    case "pagado":
      return `Pagado el ${pago.fecha}`;
    case "rechazado":
      return `Rechazado: ${pago.motivo}`;
  }
}

console.log(informar({ estado: "pagado", fecha: "2026-03-01" }));
console.log(informar({ estado: "rechazado", motivo: "sin fondos" }));
```

Salida:

```text
Pagado el 2026-03-01
Rechazado: sin fondos
```

Dentro de cada `case` solo existen las propiedades de ese miembro. Es imposible representar un pago "pendiente" con motivo de rechazo: los estados absurdos dejan de ser posibles.

## `unknown`: el tipo seguro

`unknown` acepta cualquier valor, pero no deja usarlo hasta estrecharlo:

```typescript
function medir(valor: unknown): string {
  if (typeof valor === "string") {
    return `texto de ${valor.length} letras`;
  }
  if (Array.isArray(valor)) {
    return `arreglo de ${valor.length}`;
  }
  return "otra cosa";
}

console.log(medir("mate"));
console.log(medir([1, 2, 3]));
console.log(medir(null));
```

Salida:

```text
texto de 4 letras
arreglo de 3
otra cosa
```

Prefiérelo a `any` cuando no conoces el origen del dato.

## Errores comunes

- **Creer que `typeof null` es `"null"`.** Es `"object"`; compara con `=== null`.
- **Usar `if (valor)` cuando `0` o `""` son válidos.** Compara con `undefined` o `null`.
- **Usar `as` para callar el error.** `id as string` no comprueba nada.
- **Discriminar con `string` en vez de literales.** La discriminante debe ser un valor exacto.

## Resumen

- `A | B` es un valor de alguno de esos tipos.
- El estrechamiento sigue el flujo: `typeof`, `===`, `in`, `instanceof`, `Array.isArray`.
- Las uniones discriminadas modelan estados sin combinaciones imposibles.
- `unknown` obliga a comprobar.

## Ejercicios prácticos

### Ejercicio 1: duplicar

Escribe `doblar(v: string | number)`: repite el texto dos veces o multiplica el número por 2.

<details><summary>Ver solución</summary>

```typescript
function doblar(v: string | number): string | number {
  return typeof v === "string" ? v.repeat(2) : v * 2;
}

console.log(doblar("ja"));
console.log(doblar(21));
```

Salida:

```text
jaja
42
```

</details>

### Ejercicio 2: áreas

Modela círculo y rectángulo como unión discriminada y calcula el área con dos decimales.

<details><summary>Ver solución</summary>

```typescript
type Figura =
  | { tipo: "circulo"; radio: number }
  | { tipo: "rectangulo"; ancho: number; alto: number };

function area(f: Figura): number {
  if (f.tipo === "circulo") {
    return Math.PI * f.radio ** 2;
  }
  return f.ancho * f.alto;
}

console.log(area({ tipo: "circulo", radio: 1 }).toFixed(2));
console.log(area({ tipo: "rectangulo", ancho: 2, alto: 3 }).toFixed(2));
```

Salida:

```text
3.14
6.00
```

</details>

### Ejercicio 3: valor desconocido

Escribe `comoNumero(v: unknown)` que devuelva el número, lo convierta desde un texto o devuelva `null` si no es posible.

<details><summary>Ver solución</summary>

```typescript
function comoNumero(v: unknown): number | null {
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isNaN(n) ? null : n;
  }
  return null;
}

console.log(comoNumero("12"));
console.log(comoNumero("doce"));
console.log(comoNumero(true));
```

Salida:

```text
12
null
null
```

</details>
