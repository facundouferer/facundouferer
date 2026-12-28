---
title: 'Módulos y declaraciones'
course: 'typescript'
slug: 'modulos-y-declaraciones'
description: 'Divide el proyecto en módulos, importa tipos correctamente y describe código JavaScript sin tipos con archivos de declaración .d.ts.'
order: 11
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/tipos-avanzados) calculaste tipos complejos. Hasta aquí todo vivía en un solo archivo, y eso no escala. Los módulos ES ya los conoces de JavaScript; el problema nuevo es doble: cómo compartir **tipos** y cómo usar código escrito sin ellos.

## Objetivos

- Exportar e importar valores y tipos entre archivos.
- Configurar las rutas para que Node ejecute los archivos `.ts`.
- Escribir archivos de declaración `.d.ts`.
- Usar paquetes de tipos y ampliar tipos globales.

## Exportar e importar

Un archivo con `import` o `export` es un módulo: sus nombres no se mezclan con los de otros archivos. Este es `src/precios.ts`:

```typescript
export interface Producto {
  nombre: string;
  precio: number;
}

export const IVA = 0.21;

export function conIva(p: Producto): number {
  return p.precio * (1 + IVA);
}
```

Y este es `src/index.ts`, en la misma carpeta:

<!-- check: skip -->
```typescript
import { conIva, IVA } from "./precios.ts";
import type { Producto } from "./precios.ts";

const yerba: Producto = { nombre: "Yerba", precio: 100 };

console.log(IVA);
console.log(conIva(yerba).toFixed(2));
```

Con los dos archivos, `node src/index.ts` imprime:

```text
0.21
121.00
```

Fíjate en dos detalles:

- La ruta incluye la extensión **`.ts`**: Node ejecuta esos archivos directamente. Lo permiten `allowImportingTsExtensions` y `noEmit`. Si la omites:

```text
error TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'. Did you mean './precios.js'?
```

- `Producto` se importa con `import type`. Un tipo no existe en ejecución, y Node no puede adivinar qué borrar. Con `verbatimModuleSyntax`, olvidarlo es un error:

```text
error TS1484: 'Producto' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
```

Puedes combinar ambos: `import { conIva, type Producto } from "./precios.ts"`.

También existe `export default`, con un único valor por archivo. Las exportaciones con nombre suelen preferirse porque se renombran de forma consistente.

## Reexportar desde un punto de entrada

Cuando una carpeta tiene varios módulos, un archivo `index.ts` puede reunir lo que se ofrece hacia afuera. Los tipos se reexportan con `export type`:

<!-- check: skip -->
```typescript
export { conIva, IVA } from "./precios.ts";
export type { Producto } from "./precios.ts";
```

Este bloque necesita `precios.ts` al lado. Quien importa no depende de cómo están repartidos los archivos. No abuses de estos puntos de entrada: si reexportan todo, cuesta saber dónde está cada cosa y es más fácil crear importaciones circulares.

Recuerda además que `tsc` revisa todos los archivos de `include`, aunque nadie los importe, mientras que Node solo carga los que alcanza desde el archivo que ejecutas.

## Archivos de declaración

Un archivo `.d.ts` contiene **solo tipos**: dice qué forma tiene un código cuya implementación está en otro lado. Supón un archivo JavaScript `src/etiquetas.js`:

```javascript
export function etiqueta(texto) {
  return `#${texto.toLowerCase()}`;
}
```

Con TypeScript, importarlo daría un parámetro `any` o un error. Crea al lado `src/etiquetas.d.ts`:

```typescript
export declare function etiqueta(texto: string): string;
```

Ahora `src/index.ts` puede usarlo con tipos:

<!-- check: skip -->
```typescript
import { etiqueta } from "./etiquetas.js";

console.log(etiqueta("OFERTA"));
```

```text
#oferta
```

`declare` significa "esto existe en otra parte": no genera código. Aquí la ruta termina en `.js`, el archivo real. El compilador no comprueba que la declaración coincida con la implementación; si mientes, el error aparece en ejecución.

## Paquetes de terceros

Muchos paquetes incluyen sus tipos. Si no, puede existir un paquete de `@types`:

```bash
npm install --save-dev @types/node@22
```

`@types/node` describe las API de Node, como `process` o `node:fs`. Los tipos de `@types` se instalan como dependencia de desarrollo.

Cuando no hay tipos en ningún lado, puedes declarar el módulo en un `.d.ts` propio:

<!-- check: skip -->
```typescript
declare module "biblioteca-antigua" {
  export function formatear(valor: number): string;
}
```

Este bloque va en un archivo como `src/biblioteca.d.ts`, sin `import` ni `export` en el nivel superior.

## Ampliar tipos globales

`declare global` agrega propiedades al objeto global, útil para configuración inyectada:

```typescript
declare global {
  var configuracion: { nombreApp: string };
}

globalThis.configuracion = { nombreApp: "Tienda" };

console.log(configuracion.nombreApp);

export {};
```

Salida:

```text
Tienda
```

`export {}` convierte el archivo en módulo, requisito para usar `declare global`. Úsalo con moderación: el estado global complica las pruebas.

## Errores comunes

- **Importar sin extensión.** Con `nodenext`, las rutas relativas la llevan.
- **Importar un tipo sin `type`.** Node intentaría cargar un valor que no existe.
- **Escribir lógica en un `.d.ts`.** Solo declara.
- **Declarar `any` para todo el módulo** (`declare module "x";`) y perder la ayuda.
- **Creer que la declaración valida al JavaScript real.** No lo comprueba.

## Resumen

- `export` e `import` separan el código; los tipos usan `import type`.
- Para ejecutar con Node, importa con la extensión `.ts`.
- Los `.d.ts` describen código sin tipos.
- `@types/...` aporta tipos; `declare global` amplía el ámbito global.

## Ejercicios prácticos

### Ejercicio 1: separar un módulo

Mueve `area(ancho, alto)` a `geometria.ts`. Escribe la línea de importación.

<details><summary>Ver solución</summary>

```typescript
export function area(ancho: number, alto: number): number {
  return ancho * alto;
}
```

En `index.ts`, en la misma carpeta: `import { area } from "./geometria.ts";`

</details>

### Ejercicio 2: declarar una función

Escribe la declaración de `sumar(a, b)` implementada en `calc.js`.

<details><summary>Ver solución</summary>

```typescript
export declare function sumar(a: number, b: number): number;
```

Va en `calc.d.ts`, junto a `calc.js`.

</details>

### Ejercicio 3: elegir la importación

¿Cuál usarías para una función `guardar` y una interfaz `Nota` del mismo archivo `notas.ts`?

<details><summary>Ver solución</summary>

`import { guardar, type Nota } from "./notas.ts";`

`guardar` existe en ejecución; `Nota` se borra, por eso lleva `type`.

</details>
