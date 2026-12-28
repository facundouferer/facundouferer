---
title: 'Tipos básicos e inferencia'
course: 'typescript'
slug: 'tipos-basicos-e-inferencia'
description: 'Anota variables, parámetros y retornos con los tipos básicos y aprende cuándo TypeScript deduce el tipo por sí solo.'
order: 2
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/introduccion-y-configuracion) dejaste el proyecto listo. Ahora falta saber **qué** escribir: cuáles son los tipos básicos y, sobre todo, cuándo no hace falta escribir ninguno, porque anotar cada línea solo agrega ruido.

## Objetivos

- Usar `string`, `number`, `boolean`, `bigint`, `null` y `undefined`.
- Distinguir una anotación de un tipo inferido.
- Tipar arreglos simples y los parámetros y retornos de funciones.
- Saber por qué conviene evitar `any`.
- Leer un mensaje de error del compilador.

## Los tipos primitivos

Los tipos de TypeScript se escriben en **minúscula** y coinciden con los valores primitivos de JavaScript:

```typescript
const nombre: string = "Ana";
const edad: number = 31;
const activo: boolean = true;
const habitantes: bigint = 9_000_000_000n;
const sinDato: null = null;
const sinDefinir: undefined = undefined;

console.log(`${nombre} tiene ${edad} años`);
console.log(activo, habitantes, sinDato, sinDefinir);
```

Salida:

```text
Ana tiene 31 años
true 9000000000n null undefined
```

`number` cubre enteros y decimales, igual que en JavaScript. No uses `String`, `Number` ni `Boolean` con mayúscula: son los objetos envoltorio, no los primitivos.

## Inferencia: TypeScript deduce el tipo

Si das un valor al declarar, TypeScript **infiere** el tipo. No necesitas repetirlo:

<!-- check: skip -->
```typescript
let contador = 0;
contador = "uno";
```

Este código está mal a propósito:

```text
error TS2322: Type 'string' is not assignable to type 'number'.
```

`contador` quedó con tipo `number` aunque no lo escribiste. Si pasas el cursor por encima de una variable, el editor muestra el tipo inferido.

Con `const`, como el valor no puede cambiar, el tipo inferido es aún más preciso: `const moneda = "ARS"` tiene como tipo el texto exacto `"ARS"`, y no cualquier `string`. Esos tipos se llaman literales y los estudiarás en la lección de arreglos, tuplas y literales.

La regla práctica:

- **No anotes** variables que se inicializan con un valor obvio.
- **Anota** los parámetros de las funciones: no hay un valor del cual deducirlos.
- **Anota** cuando el valor inicial no refleje lo que quieres, por ejemplo un arreglo vacío.

## Funciones

Los parámetros se anotan y el tipo de retorno puede inferirse o escribirse. Escribirlo ayuda a detectar errores dentro de la propia función:

```typescript
function promedio(a: number, b: number): number {
  return (a + b) / 2;
}

function esMayor(edad: number) {
  return edad >= 18;
}

console.log(promedio(8, 9));
console.log(esMayor(15));
```

Salida:

```text
8.5
false
```

El retorno de `esMayor` se infiere como `boolean`. La lección de funciones tipadas profundiza en este tema.

## Arreglos simples

`string[]` es un arreglo de textos y `number[]` un arreglo de números:

```typescript
const colores: string[] = [];
colores.push("azul", "verde");

const precios = [120, 80, 45];
let suma = 0;
for (const precio of precios) {
  suma += precio;
}

console.log(colores.join(", "));
console.log(suma);
```

Salida:

```text
azul, verde
245
```

`colores` necesita la anotación porque está vacío. `precios` se infiere como `number[]`, así que `colores.push(3)` o `precios.push("10")` serían errores. Recorrer con `for...of` entrega cada elemento con el tipo correcto.

## `null` y `undefined` con `strict`

Con el modo estricto, `null` y `undefined` **no** se pueden guardar en una variable de otro tipo:

<!-- check: skip -->
```typescript
const titulo: string = null;
```

```text
error TS2322: Type 'null' is not assignable to type 'string'.
```

Esta es la protección que evita el clásico `Cannot read properties of null`. Para decir "puede ser texto o nada" se usan las uniones, que verás en la lección de uniones y estrechamiento.

## `any`: apagar el control

El tipo `any` acepta cualquier cosa y permite cualquier operación. El compilador deja de ayudarte:

```typescript
const dato: any = 42;

console.log(dato.length);
console.log(dato.no?.existe);
```

Salida:

```text
undefined
undefined
```

No hay error, aunque un número no tiene `length`. Además, el `any` se contagia: lo que sale de él también es `any`. Con `strict`, un parámetro sin anotación ni valor produce este error:

<!-- check: skip -->
```typescript
function duplicar(valor) {
  return valor * 2;
}
```

```text
error TS7006: Parameter 'valor' implicitly has an 'any' type.
```

La solución no es escribir `any`, sino el tipo real (`valor: number`). Cuando de verdad no conoces el tipo existe `unknown`, que obliga a comprobar antes de usar; lo verás con las uniones.

## Leer un error

Un mensaje tiene archivo, línea, columna, código y explicación:

```text
src/index.ts(2,1): error TS2322: Type 'string' is not assignable to type 'number'.
```

Léelo como: "en la línea 2, un `string` no puede ir donde se espera un `number`". Corrige primero el primer error de la lista; los siguientes suelen ser consecuencia.

## Errores comunes

- **Anotar todo.** `const n: number = 5` no agrega nada a `const n = 5`.
- **Usar `String` o `Number` como tipos.** Usa `string` y `number`.
- **Declarar `let x;` sin tipo ni valor.** Anótalo o inicialízalo.
- **Resolver un error con `any`.** Ocultas el problema y lo propagas.
- **Esperar que la anotación convierta el valor.** Para convertir usa `Number(texto)` o `String(numero)`.

## Resumen

- Los primitivos son `string`, `number`, `boolean`, `bigint`, `null` y `undefined`.
- TypeScript infiere el tipo cuando hay un valor inicial.
- Anota parámetros y arreglos vacíos.
- `strict` separa `null` y `undefined` del resto.
- `any` desactiva la revisión; evítalo.

## Ejercicios prácticos

### Ejercicio 1: inferir

Escribe el tipo que TypeScript asigna a `let ciudad = "Salta"`, `const paginas = 120` y `const notas = [7, 8]`.

<details><summary>Ver solución</summary>

- `ciudad`: `string`, porque con `let` puede cambiar a otro texto.
- `paginas`: el literal `120`, porque es `const`.
- `notas`: `number[]`.

</details>

### Ejercicio 2: saludo con edad

Escribe `presentar(nombre, edad)` que devuelva `"Ana (31)"`, con los tipos correspondientes.

<details><summary>Ver solución</summary>

```typescript
function presentar(nombre: string, edad: number): string {
  return `${nombre} (${edad})`;
}

console.log(presentar("Ana", 31));
```

Salida:

```text
Ana (31)
```

</details>

### Ejercicio 3: contar aprobados

Dado `const notas = [4, 9, 6, 2]`, cuenta cuántas son 6 o más.

<details><summary>Ver solución</summary>

```typescript
const notas = [4, 9, 6, 2];
let aprobados = 0;
for (const nota of notas) {
  if (nota >= 6) {
    aprobados += 1;
  }
}

console.log(aprobados);
```

Salida:

```text
2
```

Ningún tipo hace falta: todo se infiere.

</details>
