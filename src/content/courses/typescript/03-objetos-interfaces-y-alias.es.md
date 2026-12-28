---
title: 'Objetos, interfaces y alias'
course: 'typescript'
slug: 'objetos-interfaces-y-alias'
description: 'Describe la forma de tus objetos con tipos en línea, alias e interfaces, con propiedades opcionales, de solo lectura y compatibilidad estructural.'
order: 3
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/tipos-basicos-e-inferencia) tipaste valores sueltos. Los programas reales manejan objetos: un usuario, un producto, un pedido. El problema es que JavaScript permite leer una propiedad mal escrita y devolver `undefined` en silencio. Describir la **forma** de cada objeto lo evita.

## Objetivos

- Tipar objetos en línea, con `type` y con `interface`.
- Usar propiedades opcionales y de solo lectura.
- Anidar tipos y extenderlos.
- Entender el tipado estructural y la comprobación de propiedades sobrantes.

## Tipos de objeto en línea

Un tipo de objeto lista las propiedades con sus tipos:

```typescript
function describir(producto: { nombre: string; precio: number }): string {
  return `${producto.nombre}: $${producto.precio}`;
}

console.log(describir({ nombre: "Mate", precio: 9500 }));
```

Salida:

```text
Mate: $9500
```

Sirve para casos puntuales, pero si se repite conviene darle nombre.

## Alias con `type`

`type` crea un **alias**: un nombre para cualquier tipo.

```typescript
type Producto = {
  nombre: string;
  precio: number;
};

const catalogo: Producto[] = [
  { nombre: "Mate", precio: 9500 },
  { nombre: "Termo", precio: 32000 },
];

for (const producto of catalogo) {
  console.log(producto.nombre.padEnd(8) + producto.precio);
}
```

Salida:

```text
Mate    9500
Termo   32000
```

El compilador rechaza `producto.precoi` porque esa propiedad no existe en `Producto`.

## Interfaces

Una `interface` también describe la forma de un objeto y admite métodos:

```typescript
interface Persona {
  nombre: string;
  saludar(): string;
}

const ana: Persona = {
  nombre: "Ana",
  saludar() {
    return `Hola, soy ${this.nombre}`;
  },
};

console.log(ana.saludar());
```

Salida:

```text
Hola, soy Ana
```

Para objetos, `type` e `interface` son casi intercambiables. Las diferencias principales: un `type` puede nombrar cualquier tipo (por ejemplo `type Id = number`), mientras que una `interface` solo describe formas de objetos y se puede ampliar declarándola otra vez. Una convención razonable: `interface` para objetos y `type` para lo demás. Lo importante es ser consistente.

## Opcionales y de solo lectura

`?` marca una propiedad opcional y `readonly` impide reasignarla:

```typescript
interface Usuario {
  readonly id: number;
  nombre: string;
  apodo?: string;
}

const usuario: Usuario = { id: 1, nombre: "Lucía" };

console.log(usuario.apodo ?? "sin apodo");
usuario.nombre = "Lucía Paz";
console.log(usuario.id, usuario.nombre);
```

Salida:

```text
sin apodo
1 Lucía Paz
```

Una propiedad opcional puede no estar, así que al leerla puede valer `undefined`. El operador `??` que conoces de JavaScript resuelve el caso. Si escribieras `usuario.apodo.toUpperCase()`, el compilador lo rechazaría. En cambio, `usuario.apodo?.toUpperCase()` es válido.

Asignar `usuario.id = 2` es un error:

```text
error TS2540: Cannot assign to 'id' because it is a read-only property.
```

`readonly` es una protección del compilador: en ejecución el objeto sigue siendo modificable.

## Anidar y extender

Los tipos se componen entre sí. `extends` crea una interfaz a partir de otra:

```typescript
interface Direccion {
  ciudad: string;
  calle: string;
}

interface Cliente {
  nombre: string;
  direccion: Direccion;
}

interface ClienteVip extends Cliente {
  descuento: number;
}

const vip: ClienteVip = {
  nombre: "Marta",
  direccion: { ciudad: "Resistencia", calle: "Belgrano 120" },
  descuento: 10,
};

console.log(`${vip.nombre} (${vip.direccion.ciudad}): ${vip.descuento}%`);
```

Salida:

```text
Marta (Resistencia): 10%
```

Con alias se logra algo parecido combinando tipos con `&` (intersección): `type ClienteVip = Cliente & { descuento: number }`.

## Tipado estructural

TypeScript compara **formas**, no nombres. Un objeto sirve si tiene al menos lo que se pide:

```typescript
interface ConNombre {
  nombre: string;
}

function presentar(x: ConNombre): string {
  return x.nombre;
}

const gato = { nombre: "Michi", vidas: 7 };

console.log(presentar(gato));
```

Salida:

```text
Michi
```

`gato` nunca declaró ser `ConNombre`, y aun así es compatible. Sin embargo, un **literal** escrito en el lugar se revisa con más rigor, para atrapar erratas:

<!-- check: skip -->
```typescript
interface Usuario {
  id: number;
  nombre: string;
}

const u: Usuario = { id: 1, nombre: "Ana", emial: "a@ejemplo.com" };
```

Este código está mal a propósito:

```text
error TS2353: Object literal may only specify known properties, and 'emial' does not exist in type 'Usuario'.
```

Si falta una propiedad obligatoria, el mensaje también es claro:

```text
error TS2741: Property 'nombre' is missing in type '{ id: number; }' but required in type 'Usuario'.
```

## Errores comunes

- **Separar propiedades con `,` o `;` sin criterio.** Ambos valen en un tipo; elige uno.
- **Creer que `readonly` congela el objeto.** No existe en ejecución; además, `readonly lista: string[]` impide reasignar `lista`, pero no hacer `push`.
- **Marcar todo como opcional** para evitar errores. Después tendrás que comprobar cada lectura.
- **Confundir el tipo con un valor.** `console.log(Producto)` no compila: los tipos no existen en ejecución.

## Resumen

- Describe la forma de un objeto en línea, con `type` o con `interface`.
- `?` indica que puede faltar y `readonly` que no se reasigna.
- `extends` y `&` componen tipos.
- La compatibilidad es por estructura, y los literales no admiten propiedades de más.

## Ejercicios prácticos

### Ejercicio 1: un libro

Define `Libro` con `titulo`, `autor`, `paginas` y `subtitulo` opcional. Muestra los datos de un libro sin subtítulo.

<details><summary>Ver solución</summary>

```typescript
interface Libro {
  titulo: string;
  autor: string;
  paginas: number;
  subtitulo?: string;
}

const libro: Libro = { titulo: "Ficciones", autor: "Borges", paginas: 224 };

console.log(`${libro.titulo}, de ${libro.autor}`);
console.log(libro.subtitulo ?? "(sin subtítulo)");
```

Salida:

```text
Ficciones, de Borges
(sin subtítulo)
```

</details>

### Ejercicio 2: extender

Crea `Empleado`, que extiende `Persona` (con `nombre`) y agrega `sector`.

<details><summary>Ver solución</summary>

```typescript
interface Persona {
  nombre: string;
}

interface Empleado extends Persona {
  sector: string;
}

const e: Empleado = { nombre: "Diego", sector: "Ventas" };

console.log(`${e.nombre} - ${e.sector}`);
```

Salida:

```text
Diego - Ventas
```

</details>

### Ejercicio 3: total del carrito

Con `type Item = { precio: number; cantidad: number }`, calcula el total de un arreglo de ítems.

<details><summary>Ver solución</summary>

```typescript
type Item = { precio: number; cantidad: number };

function total(items: Item[]): number {
  let suma = 0;
  for (const item of items) {
    suma += item.precio * item.cantidad;
  }
  return suma;
}

console.log(total([{ precio: 100, cantidad: 3 }, { precio: 50, cantidad: 1 }]));
```

Salida:

```text
350
```

</details>
