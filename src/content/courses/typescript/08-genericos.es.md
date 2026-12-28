---
title: 'Genéricos'
course: 'typescript'
slug: 'genericos'
description: 'Escribe funciones, interfaces y clases reutilizables que conservan el tipo de lo que reciben, con inferencia, restricciones y valores por defecto.'
order: 8
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/clases-y-modificadores) modelaste clases con tipos concretos. El problema aparece al reutilizar: una función que devuelve el último elemento sirve para textos, números o productos, pero si usas `any` pierdes el tipo, y si escribes una versión por tipo repites código. Los **genéricos** son parámetros de tipo.

## Objetivos

- Escribir funciones genéricas y dejar que se infiera el tipo.
- Restringir un parámetro de tipo con `extends`.
- Crear interfaces, alias y clases genéricas.
- Reconocer `Array<T>`, `Map<K, V>` y `Set<T>`.

## Una función genérica

El nombre entre `< >` es un parámetro de tipo, que se completa en cada llamada:

```typescript
function ultimo<T>(lista: T[]): T | undefined {
  return lista[lista.length - 1];
}

const nombre = ultimo(["ana", "beto"]);
const numero = ultimo([1, 2, 3]);

console.log(nombre?.toUpperCase());
console.log(numero?.toFixed(1));
```

Salida:

```text
BETO
3.0
```

TypeScript infiere `T` como `string` en la primera llamada y `number` en la segunda. No hizo falta escribir `ultimo<string>(...)`. Compara con `any`: el resultado no tendría tipo y `toUpperCase` sobre un número no daría error.

Puedes indicar el tipo a mano cuando la inferencia no alcanza:

```typescript
function crearLista<T>(): T[] {
  return [];
}

const nombres = crearLista<string>();
nombres.push("ana");

console.log(nombres);
```

Salida:

```text
[ 'ana' ]
```

## Varios parámetros de tipo

Una función puede relacionar tipos entre entrada y salida:

```typescript
function transformar<E, S>(lista: E[], cambio: (x: E) => S): S[] {
  return lista.map(cambio);
}

const largos = transformar(["sol", "luna"], (s) => s.length);

console.log(largos);
```

Salida:

```text
[ 3, 4 ]
```

`E` es `string` y `S` es `number`: se deducen del arreglo y del callback.

## Restricciones con `extends`

Sin restricciones, `T` puede ser cualquier cosa y no se puede usar casi nada de él. `extends` exige un mínimo:

```typescript
interface ConLargo {
  length: number;
}

function masLargo<T extends ConLargo>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(masLargo("sol", "planeta"));
console.log(masLargo([1, 2, 3], [4]));
```

Salida:

```text
planeta
[ 1, 2, 3 ]
```

`masLargo(10, 20)` es un error, porque los números no tienen `length`:

```text
error TS2345: Argument of type 'number' is not assignable to parameter of type 'ConLargo'.
```

## Interfaces y alias genéricos

Los tipos también reciben parámetros:

```typescript
type Resultado<T> =
  | { ok: true; valor: T }
  | { ok: false; error: string };

function dividir(a: number, b: number): Resultado<number> {
  return b === 0
    ? { ok: false, error: "división por cero" }
    : { ok: true, valor: a / b };
}

const r = dividir(10, 4);
console.log(r.ok ? r.valor : r.error);
```

Salida:

```text
2.5
```

Es la unión discriminada de antes, reutilizable para cualquier `T`.

## Clases genéricas y valores por defecto

```typescript
class Pila<T = string> {
  private elementos: T[] = [];

  apilar(elemento: T): void {
    this.elementos.push(elemento);
  }

  desapilar(): T | undefined {
    return this.elementos.pop();
  }
}

const textos = new Pila();
textos.apilar("a");

const ids = new Pila<number>();
ids.apilar(7);
ids.apilar(9);

console.log(textos.desapilar(), ids.desapilar());
```

Salida:

```text
a 9
```

`Pila` sin argumento usa `string`, el valor por defecto.

## Genéricos que ya usabas

`string[]` es una abreviatura de `Array<string>`. `Map`, `Set` y `Promise` son genéricos:

```typescript
const stock = new Map<string, number>([["yerba", 4]]);
const etiquetas = new Set<string>(["oferta", "oferta"]);

console.log(stock.get("yerba") ?? 0);
console.log(etiquetas.size);
```

Salida:

```text
4
1
```

`Map<K, V>` tiene un tipo para claves y otro para valores; `get` devuelve `V | undefined`.

## ¿Genérico, unión o `unknown`?

Usa un genérico cuando el tipo debe **relacionar** partes de la firma. Compara estas dos funciones:

```typescript
function elegirUnion(a: string | number): string | number {
  return a;
}

function elegirGenerico<T>(a: T): T {
  return a;
}

const uno = elegirUnion("mate");
const dos = elegirGenerico("mate");

console.log(typeof uno, dos.toUpperCase());
```

Salida:

```text
string MATE
```

Con la unión, el resultado es `string | number` aunque hayas pasado un texto, y habría que estrecharlo. Con el genérico, `dos` sigue siendo un texto. Si la función no necesita devolver ni relacionar el tipo, `unknown` alcanza.

## Errores comunes

- **Usar un genérico que aparece una sola vez.** `function log<T>(x: T): void` no relaciona nada; `unknown` basta.
- **Poner demasiados parámetros** de tipo.
- **Castear dentro de la función** (`as T`) para que compile: el compilador deja de protegerte.
- **Confundir restricción con igualdad.** `T extends ConLargo` permite propiedades adicionales.

## Resumen

- `<T>` es un parámetro de tipo que se infiere en cada uso.
- `extends` limita qué tipos se aceptan.
- Interfaces, alias y clases pueden ser genéricos.
- `T = string` define un valor por defecto.

## Ejercicios prácticos

### Ejercicio 1: repetir

Escribe `repetir<T>(valor: T, veces: number): T[]`.

<details><summary>Ver solución</summary>

```typescript
function repetir<T>(valor: T, veces: number): T[] {
  return Array.from({ length: veces }, () => valor);
}

console.log(repetir("ja", 3));
console.log(repetir(0, 2));
```

Salida:

```text
[ 'ja', 'ja', 'ja' ]
[ 0, 0 ]
```

</details>

### Ejercicio 2: buscar por id

Escribe `buscar` para cualquier objeto con `id: number`.

<details><summary>Ver solución</summary>

```typescript
function buscar<T extends { id: number }>(lista: T[], id: number): T | undefined {
  return lista.find((x) => x.id === id);
}

const usuarios = [{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Beto" }];

console.log(buscar(usuarios, 2)?.nombre);
```

Salida:

```text
Beto
```

El resultado conserva `nombre`, aunque la restricción solo pide `id`.

</details>

### Ejercicio 3: cola

Crea `Cola<T>` con `agregar` y `atender` (primero en entrar, primero en salir).

<details><summary>Ver solución</summary>

```typescript
class Cola<T> {
  private items: T[] = [];

  agregar(item: T): void {
    this.items.push(item);
  }

  atender(): T | undefined {
    return this.items.shift();
  }
}

const cola = new Cola<string>();
cola.agregar("Ana");
cola.agregar("Beto");
console.log(cola.atender(), cola.atender(), cola.atender());
```

Salida:

```text
Ana Beto undefined
```

</details>
