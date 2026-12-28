---
title: 'Tipos utilitarios'
course: 'typescript'
slug: 'tipos-utilitarios'
description: 'Deriva tipos nuevos de los que ya tienes con keyof, typeof, acceso indexado y utilidades como Partial, Pick, Omit, Record y ReturnType.'
order: 9
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/genericos) escribiste tipos reutilizables. Otro problema aparece cuando un mismo dato tiene varias formas: el usuario completo, el usuario sin contraseña, los campos que se pueden actualizar. Copiar interfaces a mano hace que se desincronicen. La solución es **derivar** tipos de una única fuente.

## Objetivos

- Usar `keyof`, `typeof` y el acceso indexado.
- Aplicar `Partial`, `Required`, `Readonly`, `Pick`, `Omit` y `Record`.
- Filtrar uniones con `Exclude`, `Extract` y `NonNullable`.
- Obtener tipos de funciones con `ReturnType` y `Parameters`.
- Validar un valor con `satisfies`.

## `keyof` y acceso indexado

`keyof T` es la unión de los nombres de propiedad de `T`, y `T["prop"]` es el tipo de esa propiedad:

```typescript
interface Producto {
  nombre: string;
  precio: number;
}

type Clave = keyof Producto;
type TipoPrecio = Producto["precio"];

function leer<K extends keyof Producto>(p: Producto, clave: K): Producto[K] {
  return p[clave];
}

const mate: Producto = { nombre: "Mate", precio: 9500 };
const precio: TipoPrecio = leer(mate, "precio");
const clave: Clave = "nombre";

console.log(precio, leer(mate, clave));
```

Salida:

```text
9500 Mate
```

`Clave` es `"nombre" | "precio"`, y pedir `"stock"` es un error. El genérico `K` hace que el retorno dependa de la clave pedida.

## `Partial`, `Required` y `Readonly`

Transforman todas las propiedades: opcionales, obligatorias o de solo lectura.

```typescript
interface Usuario {
  id: number;
  nombre: string;
  tema?: string;
}

function actualizar(usuario: Usuario, cambios: Partial<Usuario>): Usuario {
  return { ...usuario, ...cambios };
}

const base: Readonly<Usuario> = { id: 1, nombre: "Ana" };
const completo: Required<Usuario> = { id: 2, nombre: "Beto", tema: "claro" };

console.log(actualizar(base, { nombre: "Ana Paz" }));
console.log(completo.tema.toUpperCase());
```

Salida:

```text
{ id: 1, nombre: 'Ana Paz' }
CLARO
```

`Readonly` solo afecta el primer nivel: un objeto anidado sigue siendo modificable.

## `Pick`, `Omit` y `Record`

`Pick` conserva las propiedades elegidas, `Omit` las quita y `Record<K, V>` crea un objeto con claves `K` y valores `V`:

```typescript
interface Cuenta {
  id: number;
  correo: string;
  clave: string;
}

type Publica = Omit<Cuenta, "clave">;
type Acceso = Pick<Cuenta, "correo" | "clave">;

function ocultar(c: Cuenta): Publica {
  const { clave, ...resto } = c;
  return resto;
}

const entrada: Acceso = { correo: "a@ejemplo.com", clave: "secreta" };
const visitas: Record<"inicio" | "blog", number> = { inicio: 10, blog: 3 };

console.log(ocultar({ id: 1, ...entrada }));
console.log(visitas.blog);
```

Salida:

```text
{ id: 1, correo: 'a@ejemplo.com' }
3
```

`Record` con una unión exige **todas** las claves: olvidar `blog` es un error. Ojo: `Omit` cambia el tipo, no el objeto; la clave se quita en la función con la desestructuración.

## Operar sobre uniones

```typescript
type Estado = "borrador" | "publicado" | "archivado";

type Visible = Exclude<Estado, "borrador">;
type Editable = Extract<Estado, "borrador" | "eliminado">;
type Texto = NonNullable<string | null | undefined>;

const visible: Visible = "archivado";
const editable: Editable = "borrador";
const titulo: Texto = "Hola";

console.log(visible, editable, titulo);
```

Salida:

```text
archivado borrador Hola
```

`Exclude` quita miembros, `Extract` deja los que coinciden y `NonNullable` elimina `null` y `undefined`.

## Tipos a partir de funciones y valores

`ReturnType` y `Parameters` leen la firma de una función; `typeof` la obtiene de su valor:

```typescript
function crearPedido(cliente: string, total: number) {
  return { cliente, total, pagado: false };
}

type Pedido = ReturnType<typeof crearPedido>;
type Argumentos = Parameters<typeof crearPedido>;

const args: Argumentos = ["Ana", 1200];
const pedido: Pedido = crearPedido(...args);

console.log(pedido);
```

Salida:

```text
{ cliente: 'Ana', total: 1200, pagado: false }
```

## Claves de un objeto constante y `satisfies`

Con `keyof typeof` se deriva la unión de los valores sin repetirlos:

```typescript
const Estado = { Pendiente: "pendiente", Enviado: "enviado" } as const;
type Estado = (typeof Estado)[keyof typeof Estado];

const etiquetas = {
  pendiente: "En preparación",
  enviado: "En camino",
} satisfies Record<Estado, string>;

const actual: Estado = Estado.Enviado;
console.log(etiquetas[actual]);
console.log(etiquetas.pendiente.toUpperCase());
```

Salida:

```text
En camino
EN PREPARACIÓN
```

`satisfies` comprueba que el valor cumpla el tipo **sin cambiar** el tipo inferido: falta una clave y falla, pero cada propiedad conserva su tipo preciso.

## Errores comunes

- **Duplicar interfaces casi iguales.** Deriva de una sola.
- **Creer que `Omit` borra datos en ejecución.** Solo cambia el tipo.
- **Usar `Record<string, T>` y leer sin comprobar.** Con `noUncheckedIndexedAccess` da `T | undefined`.
- **Usar `Partial` donde algunos campos son obligatorios.** Combínalo con `Pick`.

## Resumen

- `keyof`, `typeof` y `T["p"]` extraen información de un tipo.
- `Partial`, `Required`, `Readonly`, `Pick`, `Omit` y `Record` transforman objetos.
- `Exclude`, `Extract` y `NonNullable` filtran uniones.
- `ReturnType` y `Parameters` leen funciones; `satisfies` valida sin ampliar.

## Ejercicios prácticos

### Ejercicio 1: borrador

Define un tipo para crear un `Libro { id, titulo, autor }` sin `id` y úsalo.

<details><summary>Ver solución</summary>

```typescript
interface Libro {
  id: number;
  titulo: string;
  autor: string;
}

type NuevoLibro = Omit<Libro, "id">;

function crear(datos: NuevoLibro, id: number): Libro {
  return { id, ...datos };
}

console.log(crear({ titulo: "Rayuela", autor: "Cortázar" }, 1).titulo);
```

Salida:

```text
Rayuela
```

</details>

### Ejercicio 2: inventario

Usa `Record` para dar un stock a `"yerba" | "azúcar"` y súmalo.

<details><summary>Ver solución</summary>

```typescript
type Producto = "yerba" | "azúcar";
const stock: Record<Producto, number> = { yerba: 4, azúcar: 6 };

let total = 0;
for (const cantidad of Object.values(stock)) {
  total += cantidad;
}
console.log(total);
```

Salida:

```text
10
```

</details>

### Ejercicio 3: ordenar por clave

Escribe `valores<T, K extends keyof T>(lista, clave)` que devuelva esa propiedad de cada elemento.

<details><summary>Ver solución</summary>

```typescript
function valores<T, K extends keyof T>(lista: T[], clave: K): T[K][] {
  return lista.map((x) => x[clave]);
}

console.log(valores([{ n: "a" }, { n: "b" }], "n"));
```

Salida:

```text
[ 'a', 'b' ]
```

</details>
