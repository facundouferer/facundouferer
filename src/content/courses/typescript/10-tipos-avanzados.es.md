---
title: 'Tipos avanzados'
course: 'typescript'
slug: 'tipos-avanzados'
description: 'Tipos mapeados, condicionales, infer y tipos de plantilla literal para calcular tipos a partir de otros tipos.'
order: 10
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/tipos-utilitarios) usaste utilidades ya incluidas en TypeScript. Ahora verás cómo están hechas, y podrás crear las tuyas. El problema que resuelven es la repetición de tipos que siguen un patrón, como "lo mismo, pero cada propiedad envuelta" o "los nombres de evento a partir de los campos".

## Objetivos

- Escribir tipos mapeados y renombrar sus claves.
- Escribir tipos condicionales y extraer partes con `infer`.
- Entender la distribución sobre uniones.
- Construir textos con tipos de plantilla literal.
- Saber cuándo un tipo es demasiado.

## Tipos mapeados

Recorren las claves de otro tipo, como un bucle escrito en el sistema de tipos:

```typescript
interface Ajustes {
  tema: string;
  volumen: number;
}

type Banderas<T> = {
  [K in keyof T]: boolean;
};

const modificado: Banderas<Ajustes> = { tema: true, volumen: false };

console.log(modificado);
```

Salida:

```text
{ tema: true, volumen: false }
```

`[K in keyof T]` produce una propiedad por cada clave. Así está hecho `Partial`: `{ [K in keyof T]?: T[K] }`. Se pueden añadir o quitar modificadores; `-readonly` quita `readonly` y `-?` hace obligatorio:

```typescript
interface Punto {
  readonly x: number;
  readonly y: number;
}

type Editable<T> = {
  -readonly [K in keyof T]: T[K];
};

const p: Editable<Punto> = { x: 1, y: 2 };
p.x = 10;

console.log(p);
```

Salida:

```text
{ x: 10, y: 2 }
```

## Tipos condicionales

Tienen la forma `T extends U ? A : B`:

```typescript
type Texto<T> = T extends string ? "texto" : "otro";

const a: Texto<"hola"> = "texto";
const b: Texto<42> = "otro";

console.log(a, b);
```

Salida:

```text
texto otro
```

Si `T` es una unión, la condición se aplica **a cada miembro** y se unen los resultados (distribución):

```typescript
type SinNulos<T> = T extends null | undefined ? never : T;

type Limpio = SinNulos<string | null | number>;

const valores: Limpio[] = ["a", 3];

console.log(valores);
```

Salida:

```text
[ 'a', 3 ]
```

`never` desaparece de una unión, así que `Limpio` es `string | number`. Es la idea detrás de `Exclude`.

## Extraer con `infer`

`infer` nombra una parte del tipo que se está comparando:

```typescript
type Elemento<T> = T extends (infer E)[] ? E : T;

type Retorno<T> = T extends (...args: never[]) => infer R ? R : never;

function contar() {
  return { total: 3 };
}

const uno: Elemento<string[]> = "a";
const conteo: Retorno<typeof contar> = contar();

console.log(uno, conteo.total);
```

Salida:

```text
a 3
```

`Elemento` devuelve el tipo de los elementos de un arreglo; `Retorno` es, en esencia, `ReturnType`.

## Tipos de plantilla literal

Combinan literales como las plantillas de texto:

```typescript
type Lado = "arriba" | "abajo";
type Alineacion = "izq" | "der";

type Posicion = `${Lado}-${Alineacion}`;

const esquina: Posicion = "arriba-der";

console.log(esquina);
```

Salida:

```text
arriba-der
```

`Posicion` tiene cuatro combinaciones. Las utilidades `Uppercase` y `Capitalize` transforman los literales, y `as` renombra claves en un tipo mapeado:

```typescript
interface Formulario {
  nombre: string;
  edad: number;
}

type Manejadores<T> = {
  [K in keyof T as `al${Capitalize<string & K>}`]: (valor: T[K]) => void;
};

const manejadores: Manejadores<Formulario> = {
  alNombre: (v) => console.log("nombre:", v.toUpperCase()),
  alEdad: (v) => console.log("edad:", v + 1),
};

manejadores.alNombre("ana");
manejadores.alEdad(30);
```

Salida:

```text
nombre: ANA
edad: 31
```

`string & K` descarta claves que no son texto. Cada manejador recibe el tipo correcto de su campo.

## Combinar las piezas

Los tipos avanzados suelen unir varias herramientas. Este conserva solo las propiedades de texto de un objeto: usa un tipo mapeado, `as` y una condición.

```typescript
interface Articulo {
  id: number;
  titulo: string;
  autor: string;
}

type SoloTextos<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

const datos: SoloTextos<Articulo> = { titulo: "Tipos", autor: "Ana" };

console.log(Object.keys(datos));
```

Salida:

```text
[ 'titulo', 'autor' ]
```

Renombrar una clave a `never` la elimina, por eso `id` no está. Para entender un tipo así, léelo de adentro hacia afuera y pasa el cursor sobre `datos`: el editor muestra el resultado calculado.

## Recursión y límites

Un tipo puede referirse a sí mismo, por ejemplo para describir datos anidados:

```typescript
type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [clave: string]: Json };

const config: Json = { nombre: "app", puertos: [80, 443], activo: true };

console.log(JSON.stringify(config));
```

Salida:

```text
{"nombre":"app","puertos":[80,443],"activo":true}
```

Los tipos complejos producen mensajes difíciles y compilaciones lentas. Si un tipo requiere un comentario largo para entenderse, probablemente haya una forma más simple.

## Errores comunes

- **Olvidar la distribución.** Para evitarla, envuelve: `[T] extends [U]`.
- **Usar `any` en `infer` sin necesidad.** Restringe con `never[]` o `unknown`.
- **Reescribir utilidades que ya existen.** Usa `Partial`, `Pick` o `ReturnType`.
- **Creer que los tipos calculados validan en ejecución.** Se borran.

## Resumen

- Los tipos mapeados transforman cada propiedad.
- Los condicionales eligen un tipo y se distribuyen sobre uniones.
- `infer` extrae una parte de un tipo.
- Las plantillas literales construyen claves y textos.

## Ejercicios prácticos

### Ejercicio 1: todo opcional

Escribe tu propio `MiPartial<T>`.

<details><summary>Ver solución</summary>

```typescript
type MiPartial<T> = {
  [K in keyof T]?: T[K];
};

const cambios: MiPartial<{ a: number; b: string }> = { a: 1 };

console.log(Object.keys(cambios));
```

Salida:

```text
[ 'a' ]
```

</details>

### Ejercicio 2: desenvolver una lista

Escribe `Primero<T>`, que dé el tipo del primer elemento de una tupla.

<details><summary>Ver solución</summary>

```typescript
type Primero<T> = T extends [infer P, ...unknown[]] ? P : never;

const x: Primero<[string, number]> = "hola";

console.log(x);
```

Salida:

```text
hola
```

</details>

### Ejercicio 3: rutas

Define `Ruta` como `"/" + "blog" | "cursos"` con plantillas.

<details><summary>Ver solución</summary>

```typescript
type Seccion = "blog" | "cursos";
type Ruta = `/${Seccion}`;

const rutas: Ruta[] = ["/blog", "/cursos"];

console.log(rutas.join(" "));
```

Salida:

```text
/blog /cursos
```

`"/proyectos"` sería un error.

</details>
