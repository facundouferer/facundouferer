---
title: 'Introducción y configuración'
course: 'typescript'
slug: 'introduccion-y-configuracion'
description: 'Por qué sumar tipos a JavaScript, cómo instalar TypeScript en un proyecto, configurar tsconfig.json y ejecutar archivos .ts con Node.'
order: 1
lang: 'es'
published: true
---

Este curso continúa el [curso de JavaScript](/cursos/javascript): no vuelve a explicar variables, funciones ni objetos, sino lo que los tipos les agregan. El problema que resuelve es conocido: JavaScript descubre muchos errores recién cuando el programa ya está corriendo, a veces frente a un usuario. TypeScript los busca **antes** de ejecutar.

## Objetivos

- Entender qué es TypeScript y qué problema resuelven los tipos.
- Saber que los tipos se **borran** y no existen mientras el programa corre.
- Instalar TypeScript en un proyecto con npm.
- Configurar `tsconfig.json` en modo estricto y revisar tipos con `tsc --noEmit`.
- Ejecutar archivos `.ts` directamente con Node.

## Por qué usar tipos

Este código JavaScript es válido, pero está mal:

```javascript
function total(precio, cantidad) {
  return precio * cantidad;
}

console.log(total("diez", 3)); // NaN
```

No hay ningún error: solo aparece `NaN`, y quizás muy lejos de la línea que lo causó. En TypeScript escribes qué esperas recibir. La anotación `: number` significa "este valor es un número":

<!-- check: skip -->
```typescript
function total(precio: number, cantidad: number): number {
  return precio * cantidad;
}

console.log(total("diez", 3));
```

Este código está mal a propósito. El compilador lo rechaza sin ejecutarlo:

```text
error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

El mensaje dice que un argumento de tipo `string` no se puede usar donde se espera un `number`. Además del control de errores, los tipos documentan el código y permiten que el editor autocomplete y renombre con seguridad.

TypeScript es un **superconjunto** de JavaScript: la sintaxis que ya conoces sigue sirviendo, y se le agregan anotaciones de tipo.

## Los tipos se borran

Los tipos solo existen mientras escribes y revisas el código. Antes de ejecutarlo se eliminan y queda JavaScript común. Por eso TypeScript no valida datos en ejecución ni hace el programa más rápido.

El comentario `// @ts-expect-error` le indica al compilador que la línea siguiente tiene un error esperado. Con él puedes ver qué ocurre si un tipo equivocado llega a ejecutarse:

```typescript
// @ts-expect-error: el texto no es un número
const precio: number = "10";

console.log(precio + 5);
console.log(typeof precio);
```

Salida:

```text
105
string
```

La anotación decía `number`, pero el valor real es un texto y `+` lo concatenó. La anotación es una promesa que el compilador controla, no una conversión.

## Instalar TypeScript en un proyecto

Necesitas Node.js 22.18 o posterior. Crea una carpeta e instala el compilador como dependencia de desarrollo, para que cada proyecto fije su propia versión:

```bash
mkdir curso-ts
cd curso-ts
npm init -y
npm pkg set type=module
npm install --save-dev typescript@5.9
npx tsc --version
```

`type=module` declara que el proyecto usa módulos de ECMAScript (`import` y `export`). `npx` ejecuta el comando instalado dentro del proyecto.

## Configurar `tsconfig.json`

En la raíz del proyecto, el archivo `tsconfig.json` le dice al compilador cómo revisar el código:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "es2024",
    "module": "nodenext",
    "noEmit": true,
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "allowImportingTsExtensions": true
  },
  "include": ["src"]
}
```

- `strict` activa las comprobaciones importantes. Empieza siempre con `true`.
- `noUncheckedIndexedAccess` recuerda que leer una posición de un arreglo puede no devolver nada.
- `target` y `module` indican la versión de JavaScript y el sistema de módulos.
- `noEmit` evita generar archivos `.js`: solo se revisa.
- `erasableSyntaxOnly` rechaza la sintaxis que no se puede simplemente borrar.
- Las dos últimas opciones preparan el proyecto para módulos; las verás en la lección de módulos.
- `include` indica qué carpeta revisar.

## Revisar y ejecutar

Crea `src/index.ts`:

```typescript
function saludar(nombre: string): string {
  return `Hola, ${nombre}`;
}

console.log(saludar("Ana"));
```

Salida:

```text
Hola, Ana
```

Son dos pasos separados:

```bash
npx tsc --noEmit
node src/index.ts
```

El primero revisa los tipos; si no imprime nada, todo está bien. El segundo ejecuta el archivo: Node **quita las anotaciones** (*type stripping*) y corre lo que queda. Node **no revisa tipos**, así que ejecutaría el ejemplo de `precio` sin quejarse. Ejecuta `tsc` antes de dar algo por terminado.

Como Node solo borra texto, no admite construcciones que necesiten generar código nuevo, como `enum` o ciertos atajos de las clases. La opción `erasableSyntaxOnly` las detecta. Las veremos más adelante, junto con sus alternativas.

## Errores comunes

- **Creer que Node revisa los tipos.** Solo los borra. La revisión la hace `tsc`.
- **Instalar TypeScript de forma global.** Cada proyecto puede necesitar otra versión; instálalo con `--save-dev`.
- **Desactivar `strict` para que desaparezcan errores.** Los errores siguen ahí; solo dejas de verlos.
- **Pensar que un tipo valida datos externos.** Lo que llega de un archivo o de la red hay que comprobarlo en ejecución.
- **Ejecutar `tsc archivo.ts`.** Al pasar un archivo, `tsc` ignora `tsconfig.json`. Usa `npx tsc --noEmit` sin nombres.

## Resumen

- TypeScript es JavaScript con tipos que se revisan antes de ejecutar.
- Los tipos se borran: no existen en ejecución ni convierten valores.
- Instala con `npm install --save-dev typescript@5.9`.
- `tsconfig.json` con `strict: true` es el punto de partida.
- `npx tsc --noEmit` revisa; `node archivo.ts` ejecuta, con sintaxis que solo se pueda borrar.

## Ejercicios prácticos

### Ejercicio 1: anotar una función

Agrega anotaciones para que `area` reciba dos números y devuelva un número. Muestra el área de un rectángulo de 4 por 5.

<details><summary>Ver solución</summary>

```typescript
function area(ancho: number, alto: number): number {
  return ancho * alto;
}

console.log(area(4, 5));
```

Salida:

```text
20
```

</details>

### Ejercicio 2: predecir el resultado

Si este archivo se ejecuta con `node` sin pasar antes por `tsc`, ¿qué imprime?

```typescript
// @ts-expect-error: falta un número
const unidades: number = "3";

console.log(unidades * 2);
console.log(unidades + 2);
```

<details><summary>Ver solución</summary>

Salida:

```text
6
32
```

Node borra la anotación y JavaScript aplica sus reglas: `*` convierte el texto a número y `+` concatena. Sin la línea `@ts-expect-error`, `tsc` habría marcado la primera declaración.

</details>

### Ejercicio 3: elegir el comando

Indica qué comando usas para cada caso: revisar todo el proyecto, ejecutar `src/index.ts` y comprobar la versión instalada del compilador.

<details><summary>Ver solución</summary>

- Revisar el proyecto: `npx tsc --noEmit`
- Ejecutar el archivo: `node src/index.ts`
- Ver la versión: `npx tsc --version`

</details>
