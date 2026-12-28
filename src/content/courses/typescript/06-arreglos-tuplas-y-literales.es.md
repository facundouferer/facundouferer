---
title: 'Arreglos, tuplas y literales'
course: 'typescript'
slug: 'arreglos-tuplas-y-literales'
description: 'Arreglos de solo lectura, tuplas, tipos literales y as const, y por qué este curso usa uniones y objetos constantes en lugar de enum.'
order: 6
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/funciones-tipadas) fijaste contratos para las funciones. Ahora toca describir colecciones con más precisión: una lista que no debe modificarse, un par de valores con posiciones fijas o un conjunto cerrado de opciones. Con `string[]` todo eso se pierde.

## Objetivos

- Trabajar con arreglos tipados y de solo lectura.
- Declarar y desestructurar tuplas.
- Entender la ampliación de literales y `as const`.
- Representar conjuntos de opciones sin `enum`.

## Métodos con tipos

Los métodos que conoces conservan los tipos:

```typescript
const notas = [8, 5, 9];

const aprobadas = notas.filter((n) => n >= 6);
const textos = notas.map((n) => `nota ${n}`);
const primeraBaja = notas.find((n) => n < 6);

console.log(aprobadas);
console.log(textos[0]);
console.log(primeraBaja ?? "ninguna");
```

Salida:

```text
[ 8, 9 ]
nota 8
5
```

`textos` es `string[]`. `find` devuelve `number | undefined` porque puede no haber coincidencias.

## Arreglos de solo lectura

`readonly string[]` impide modificar el arreglo a través de esa referencia:

<!-- check: skip -->
```typescript
function registrar(dias: readonly string[]) {
  dias.push("domingo");
}
```

Este código está mal a propósito:

```text
error TS2339: Property 'push' does not exist on type 'readonly string[]'.
```

Úsalo en los parámetros que solo lees: la función promete no alterar lo que recibe. Para obtener una versión ordenada sin mutar, usa métodos que devuelven copias, como `toSorted`:

```typescript
function ordenados(nombres: readonly string[]): string[] {
  return nombres.toSorted();
}

const original = ["beto", "ana"];
console.log(ordenados(original), original);
```

Salida:

```text
[ 'ana', 'beto' ] [ 'beto', 'ana' ]
```

## Tuplas

Una **tupla** es un arreglo de largo fijo donde cada posición tiene su tipo:

```typescript
type Punto = [x: number, y: number];

function dividir(total: number, por: number): [cociente: number, resto: number] {
  return [Math.floor(total / por), total % por];
}

const origen: Punto = [0, 0];
const [cociente, resto] = dividir(17, 5);

console.log(origen[1]);
console.log(cociente, resto);
```

Salida:

```text
0
3 2
```

Los nombres (`x`, `cociente`) solo documentan. Leer `origen[2]` es un error, y una tupla con más valores de los declarados también:

```text
error TS2322: Type '[number, number, number]' is not assignable to type '[number, number]'.
```

### Tuplas que ya usabas

`Object.entries` entrega cada propiedad como una tupla `[clave, valor]`, lo que permite desestructurarla en el ciclo:

```typescript
const stock = { yerba: 4, azucar: 0 };

for (const [producto, cantidad] of Object.entries(stock)) {
  console.log(`${producto}: ${cantidad === 0 ? "agotado" : cantidad}`);
}
```

Salida:

```text
yerba: 4
azucar: agotado
```

`producto` es `string` y `cantidad` es `number`, sin escribir ninguna anotación. Si las posiciones de tu tupla tienen significados que se confunden con facilidad, como dos números seguidos, prefiere un objeto con nombres.

## Literales y ampliación

```typescript
const fija = "ARS";
let variable = "ARS";
const config = { moneda: "ARS" };

config.moneda = "USD";
variable = "USD";

console.log(fija, variable, config.moneda);
```

Salida:

```text
ARS USD USD
```

`fija` tiene el tipo literal `"ARS"`. En cambio, `variable` y `config.moneda` se **amplían** a `string`, porque podrían cambiar.

## `as const`

`as const` pide el tipo más estrecho y de solo lectura:

```typescript
const ROLES = ["admin", "editor", "lector"] as const;

type Rol = (typeof ROLES)[number];

function puedeEditar(rol: Rol): boolean {
  return rol !== "lector";
}

for (const rol of ROLES) {
  console.log(rol, puedeEditar(rol));
}
```

Salida:

```text
admin true
editor true
lector false
```

`typeof ROLES` obtiene el tipo del valor, y `[number]` el tipo de sus elementos: `"admin" | "editor" | "lector"`. La lista se escribe una sola vez.

## Sin `enum`

TypeScript tiene `enum`, pero genera código en ejecución y no se puede borrar:

<!-- check: skip -->
```typescript
enum Color {
  Rojo,
  Verde,
}
```

Con `erasableSyntaxOnly`, que también es la regla de Node, está mal:

```text
error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
```

Por eso el curso usa uniones de literales y, si necesitas nombres, un objeto `as const`:

```typescript
const Estado = {
  Pendiente: "pendiente",
  Enviado: "enviado",
} as const;

type Estado = typeof Estado.Pendiente | typeof Estado.Enviado;

function aviso(estado: Estado): string {
  return estado === Estado.Enviado ? "En camino" : "En preparación";
}

console.log(aviso(Estado.Enviado));
console.log(aviso("pendiente"));
```

Salida:

```text
En camino
En preparación
```

El valor y el tipo pueden compartir nombre porque viven en espacios distintos. En la lección de tipos utilitarios verás cómo derivar la unión sin listar cada propiedad.

## Errores comunes

- **Creer que `readonly` protege en ejecución.** Solo lo vigila el compilador.
- **Usar una tupla larga.** Con más de dos o tres posiciones, un objeto se lee mejor.
- **Olvidar `as const`** y perder los literales, que se amplían a `string`.
- **Confundir `typeof` de tipos con el de JavaScript.** En una posición de tipo obtiene el tipo de una variable.

## Resumen

- `readonly string[]` evita mutaciones desde esa referencia.
- Las tuplas fijan largo y tipo por posición.
- `let` amplía literales; `as const` los conserva.
- Uniones y objetos `as const` reemplazan a `enum` con código borrable.

## Ejercicios prácticos

### Ejercicio 1: mínimo y máximo

Devuelve una tupla `[minimo, maximo]` de un arreglo de números no vacío.

<details><summary>Ver solución</summary>

```typescript
function extremos(valores: readonly number[]): [min: number, max: number] {
  return [Math.min(...valores), Math.max(...valores)];
}

const [min, max] = extremos([4, 9, 1]);
console.log(min, max);
```

Salida:

```text
1 9
```

</details>

### Ejercicio 2: días válidos

Define los días del fin de semana con `as const` y deriva su tipo.

<details><summary>Ver solución</summary>

```typescript
const FINDE = ["sábado", "domingo"] as const;
type DiaFinde = (typeof FINDE)[number];

const hoy: DiaFinde = "domingo";

console.log(FINDE.includes(hoy));
```

Salida:

```text
true
```

</details>

### Ejercicio 3: reemplazar un enum

Convierte `enum Nivel { Bajo = 1, Alto = 2 }` en un objeto `as const` con su tipo.

<details><summary>Ver solución</summary>

```typescript
const Nivel = { Bajo: 1, Alto: 2 } as const;
type Nivel = typeof Nivel.Bajo | typeof Nivel.Alto;

function etiqueta(n: Nivel): string {
  return n === Nivel.Alto ? "alto" : "bajo";
}

console.log(etiqueta(Nivel.Alto));
```

Salida:

```text
alto
```

</details>
