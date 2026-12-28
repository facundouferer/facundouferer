---
title: 'Funciones tipadas'
course: 'typescript'
slug: 'funciones-tipadas'
description: 'Parámetros opcionales, por defecto y rest, tipos de función, callbacks, void, never y sobrecargas para describir cómo se llama una función.'
order: 5
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/uniones-y-estrechamiento) aprendiste a estrechar valores. Las funciones son el lugar donde más se notan los tipos, porque fijan un contrato: qué se puede pasar y qué vuelve. El problema es que JavaScript acepta cualquier cantidad de argumentos sin protestar.

## Objetivos

- Usar parámetros opcionales, por defecto y rest.
- Escribir tipos de función y tipar callbacks.
- Distinguir `void` de `never`.
- Escribir sobrecargas cuando el retorno depende de los argumentos.

## Parámetros opcionales y por defecto

En TypeScript, todo parámetro es obligatorio salvo que tenga `?` o un valor por defecto:

```typescript
function saludar(nombre: string, titulo?: string): string {
  return titulo === undefined ? `Hola, ${nombre}` : `Hola, ${titulo} ${nombre}`;
}

function redondear(valor: number, decimales = 2): string {
  return valor.toFixed(decimales);
}

console.log(saludar("Ana"));
console.log(saludar("Ana", "Dra."));
console.log(redondear(3.14159));
console.log(redondear(3.14159, 3));
```

Salida:

```text
Hola, Ana
Hola, Dra. Ana
3.14
3.142
```

`titulo` es `string | undefined`, así que hay que estrecharlo. `decimales` se infiere como `number` por su valor inicial. Los opcionales van después de los obligatorios. Llamar `saludar()` produce:

```text
error TS2554: Expected 1-2 arguments, but got 0.
```

## Parámetros rest

`...` reúne los argumentos restantes en un arreglo, así que su tipo es un arreglo:

```typescript
function sumar(...numeros: number[]): number {
  return numeros.reduce((total, n) => total + n, 0);
}

console.log(sumar());
console.log(sumar(1, 2, 3, 4));
```

Salida:

```text
0
10
```

Observa que `total` y `n` no tienen anotación: se deducen de `numeros`.

## Tipos de función y callbacks

Un tipo de función se escribe con la sintaxis `(parámetros) => retorno`:

```typescript
type Operacion = (a: number, b: number) => number;

const restar: Operacion = (a, b) => a - b;
const multiplicar: Operacion = (a, b) => a * b;

function aplicar(op: Operacion, x: number, y: number): number {
  return op(x, y);
}

console.log(aplicar(restar, 10, 4));
console.log(aplicar(multiplicar, 10, 4));
```

Salida:

```text
6
40
```

Cuando una función se escribe donde ya se espera un tipo, TypeScript infiere sus parámetros (**tipado contextual**). Por eso `a` y `b` no necesitan anotación. Un callback puede declarar menos parámetros de los que recibe: está permitido ignorar los sobrantes.

## `void`: no importa el retorno

`void` indica que el valor devuelto no se usa:

```typescript
function repetir(veces: number, accion: (i: number) => void): void {
  for (let i = 1; i <= veces; i++) {
    accion(i);
  }
}

const vistos: number[] = [];
repetir(3, (i) => vistos.push(i));

console.log(vistos);
```

Salida:

```text
[ 1, 2, 3 ]
```

El callback devuelve un número (lo que retorna `push`), y aun así es válido: `void` significa que quien lo llama ignorará el resultado.

## `never`: no hay retorno posible

`never` describe lo que nunca ocurre: una función que siempre lanza, o un caso que ya no puede existir. Sirve para comprobar que un `switch` cubre toda la unión:

```typescript
type Moneda = "ARS" | "USD";

function imposible(valor: never): never {
  throw new Error(`Caso no contemplado: ${valor}`);
}

function simbolo(moneda: Moneda): string {
  switch (moneda) {
    case "ARS":
      return "$";
    case "USD":
      return "US$";
    default:
      return imposible(moneda);
  }
}

console.log(simbolo("ARS"), simbolo("USD"));
```

Salida:

```text
$ US$
```

Si mañana agregas `"EUR"` a `Moneda`, el compilador señala el `default`, porque `moneda` ya no es `never`:

```text
error TS2345: Argument of type '"EUR"' is not assignable to parameter of type 'never'.
```

## Sobrecargas

A veces el tipo de salida depende del de entrada. Las **sobrecargas** declaran varias firmas y una implementación:

```typescript
function invertir(valor: string): string;
function invertir(valor: number[]): number[];
function invertir(valor: string | number[]): string | number[] {
  return typeof valor === "string"
    ? [...valor].reverse().join("")
    : [...valor].reverse();
}

console.log(invertir("roma").toUpperCase());
console.log(invertir([1, 2, 3]));
```

Salida:

```text
AMOR
[ 3, 2, 1 ]
```

Quien llama con un texto recibe `string`, no una unión. La firma de implementación no es visible desde afuera y sus comprobaciones son responsabilidad tuya. Si una unión alcanza, prefiérela: es más simple.

## Cuándo anotar el retorno

La inferencia del retorno es cómoda en funciones cortas. Conviene escribirlo en las funciones que usan otras partes del programa: así, un cambio interno que altere el resultado se marca **dentro** de la función y no en cada lugar que la llama.

<!-- check: skip -->
```typescript
function buscarPrecio(codigo: string): number {
  if (codigo === "A1") {
    return 100;
  }
  return "sin precio";
}
```

Este código está mal a propósito, y el compilador señala el segundo `return`:

```text
error TS2322: Type 'string' is not assignable to type 'number'.
```

Sin la anotación, la función se habría inferido como `number | "sin precio"` y el problema aparecería lejos, al usar el resultado. Si de verdad puede faltar el precio, dilo en la firma con `number | undefined` y deja que quien la llame estreche.

## Errores comunes

- **Marcar como opcional algo obligatorio.** Obliga a estrechar en cada uso.
- **Poner un opcional antes de un obligatorio.** No compila.
- **Usar `Function` como tipo.** No dice qué recibe ni qué devuelve; escribe la firma.
- **Confundir `void` con `undefined`.** `void` ignora el retorno; `undefined` es un valor concreto.
- **Escribir sobrecargas donde basta una unión.**

## Resumen

- `?` y los valores por defecto hacen opcional un parámetro; `...` recibe varios.
- `(a: number) => string` describe una función.
- `void` descarta el retorno; `never` marca lo imposible y permite exigir exhaustividad.
- Las sobrecargas relacionan entradas con salidas.

## Ejercicios prácticos

### Ejercicio 1: precio con IVA

Escribe `conIva(precio, alicuota = 21)` que devuelva el precio con impuesto.

<details><summary>Ver solución</summary>

```typescript
function conIva(precio: number, alicuota = 21): number {
  return precio + (precio * alicuota) / 100;
}

console.log(conIva(100));
console.log(conIva(100, 10.5));
```

Salida:

```text
121
110.5
```

</details>

### Ejercicio 2: el más largo

Con un parámetro rest, devuelve el texto más largo; si no hay ninguno, `""`.

<details><summary>Ver solución</summary>

```typescript
function masLargo(...textos: string[]): string {
  let mejor = "";
  for (const t of textos) {
    if (t.length > mejor.length) mejor = t;
  }
  return mejor;
}

console.log(masLargo("sol", "planeta", "mar"));
```

Salida:

```text
planeta
```

</details>

### Ejercicio 3: filtrar con un criterio

Escribe `contar(valores, criterio)`, donde `criterio` recibe un número y devuelve un booleano.

<details><summary>Ver solución</summary>

```typescript
type Criterio = (n: number) => boolean;

function contar(valores: number[], criterio: Criterio): number {
  return valores.filter(criterio).length;
}

console.log(contar([1, 2, 3, 4, 5], (n) => n % 2 === 0));
```

Salida:

```text
2
```

</details>
