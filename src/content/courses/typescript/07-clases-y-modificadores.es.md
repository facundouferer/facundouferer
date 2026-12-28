---
title: 'Clases y modificadores'
course: 'typescript'
slug: 'clases-y-modificadores'
description: 'Declara campos tipados, controla la visibilidad con public, private y protected, usa readonly y cumple contratos con implements y abstract.'
order: 7
lang: 'es'
published: true
---

En la [lección anterior](/cursos/typescript/arreglos-tuplas-y-literales) describiste colecciones. Las clases ya las conoces de JavaScript; el problema es que cualquiera puede tocar cualquier propiedad, o crear un objeto a medio inicializar. TypeScript permite declarar qué campos existen, quién puede usarlos y qué contrato cumple cada clase.

## Objetivos

- Declarar campos tipados e inicializarlos correctamente.
- Usar `public`, `private`, `protected` y `readonly`.
- Distinguir `private` de los campos `#` de JavaScript.
- Cumplir interfaces con `implements` y definir clases abstractas.

## Campos y constructor

Cada campo se declara en la clase, y con `strict` debe quedar asignado:

```typescript
class Producto {
  readonly codigo: string;
  nombre: string;
  stock = 0;

  constructor(codigo: string, nombre: string) {
    this.codigo = codigo;
    this.nombre = nombre;
  }

  describir(): string {
    return `${this.codigo} ${this.nombre} (${this.stock})`;
  }
}

const yerba = new Producto("Y1", "Yerba");
yerba.stock += 5;

console.log(yerba.describir());
```

Salida:

```text
Y1 Yerba (5)
```

`readonly` permite asignar solo en la declaración o en el constructor. Si declaras un campo sin valor ni asignación, el compilador avisa:

```text
error TS2564: Property 'owner' has no initializer and is not definitely assigned in the constructor.
```

## Sin propiedades de parámetro

TypeScript permite escribir `constructor(private saldo: number)`, que declara y asigna el campo de una vez. Ese atajo genera código, así que no se puede borrar y Node no lo admite:

```text
error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
```

Declara el campo y asígnalo en el cuerpo del constructor, como en el ejemplo anterior.

## Visibilidad

- `public` (por defecto): accesible desde cualquier lado.
- `private`: solo dentro de la clase.
- `protected`: la clase y sus subclases.

```typescript
class Cuenta {
  private saldo = 0;

  depositar(monto: number): void {
    if (monto > 0) this.saldo += monto;
  }

  get disponible(): number {
    return this.saldo;
  }
}

const cuenta = new Cuenta();
cuenta.depositar(100);
console.log(cuenta.disponible);

// @ts-expect-error: saldo es privado
console.log(cuenta.saldo);
```

Salida:

```text
100
100
```

La última línea no pasa la revisión de tipos sin el comentario, pero **en ejecución funciona**: `private` se borra. Si necesitas privacidad real, usa los campos `#` de JavaScript:

```typescript
class Caja {
  #clave = "1234";

  validar(intento: string): boolean {
    return intento === this.#clave;
  }
}

console.log(new Caja().validar("1234"));
console.log(Object.keys(new Caja()).length);
```

Salida:

```text
true
0
```

`#clave` es inaccesible desde fuera también en ejecución.

## Contratos con `implements`

`implements` comprueba que la clase tenga lo que pide una interfaz:

```typescript
interface Notificador {
  enviar(mensaje: string): string;
}

class Correo implements Notificador {
  enviar(mensaje: string): string {
    return `correo: ${mensaje}`;
  }
}

class Sms implements Notificador {
  enviar(mensaje: string): string {
    return `sms: ${mensaje.slice(0, 10)}`;
  }
}

const canales: Notificador[] = [new Correo(), new Sms()];
for (const canal of canales) {
  console.log(canal.enviar("Pedido confirmado"));
}
```

Salida:

```text
correo: Pedido confirmado
sms: Pedido con
```

`implements` no hereda nada: solo verifica. Como el tipado es estructural, `canales` aceptaría cualquier objeto con `enviar`.

## Clases abstractas y `override`

Una clase `abstract` no se instancia; comparte código y obliga a las subclases a completar lo que falta:

```typescript
abstract class Figura {
  abstract area(): number;

  resumen(): string {
    return `área: ${this.area().toFixed(1)}`;
  }
}

class Cuadrado extends Figura {
  lado: number;
  static creados = 0;

  constructor(lado: number) {
    super();
    this.lado = lado;
    Cuadrado.creados++;
  }

  override area(): number {
    return this.lado ** 2;
  }
}

console.log(new Cuadrado(3).resumen());
console.log(Cuadrado.creados);
```

Salida:

```text
área: 9.0
1
```

`override` declara que el método reemplaza a uno de la clase base: si no existe, el compilador avisa. `static` pertenece a la clase, no a cada objeto.

## Una clase también es un tipo

El nombre de una clase sirve como tipo de sus instancias. Recuerda que la comparación es estructural: un objeto con la misma forma también es aceptado.

```typescript
class Punto {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

function distancia(p: Punto): number {
  return Math.hypot(p.x, p.y);
}

console.log(distancia(new Punto(3, 4)));
console.log(distancia({ x: 6, y: 8 }));
```

Salida:

```text
5
10
```

El segundo objeto no es una instancia de `Punto`, así que `instanceof` daría `false`. Si la función necesita un método o una validación del constructor, decláralo en el tipo. Las clases con miembros `private` sí exigen haber sido creadas por esa clase.

## Errores comunes

- **Creer que `private` oculta datos en ejecución.** Para eso está `#`.
- **Usar propiedades de parámetro** y descubrir que Node no ejecuta el archivo.
- **Silenciar el error de campo sin inicializar con `!`** sin garantizar que se asigne.
- **Heredar solo para reutilizar una función.** Una función o la composición suelen bastar.

## Resumen

- Declara cada campo y asígnalo al construir.
- `private` y `protected` son controles del compilador; `#` es privacidad real.
- `implements` verifica un contrato; `abstract` obliga a completar.
- Evita las propiedades de parámetro por no ser borrables.

## Ejercicios prácticos

### Ejercicio 1: contador

Crea `Contador` con un campo privado, `sumar()` y un getter `valor`.

<details><summary>Ver solución</summary>

```typescript
class Contador {
  private total = 0;

  sumar(): void {
    this.total++;
  }

  get valor(): number {
    return this.total;
  }
}

const c = new Contador();
c.sumar();
c.sumar();
console.log(c.valor);
```

Salida:

```text
2
```

</details>

### Ejercicio 2: contrato

Define `interface Describible { describir(): string }` e impleméntala en `Libro`.

<details><summary>Ver solución</summary>

```typescript
interface Describible {
  describir(): string;
}

class Libro implements Describible {
  titulo: string;

  constructor(titulo: string) {
    this.titulo = titulo;
  }

  describir(): string {
    return `Libro: ${this.titulo}`;
  }
}

console.log(new Libro("Rayuela").describir());
```

Salida:

```text
Libro: Rayuela
```

</details>

### Ejercicio 3: protegido

Haz que `Animal` tenga un `protected nombre` usado por `Perro` en `ladrar()`.

<details><summary>Ver solución</summary>

```typescript
class Animal {
  protected nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }
}

class Perro extends Animal {
  ladrar(): string {
    return `${this.nombre} dice guau`;
  }
}

console.log(new Perro("Toby").ladrar());
```

Salida:

```text
Toby dice guau
```

Fuera de estas clases, leer `nombre` es un error de tipos.

</details>
