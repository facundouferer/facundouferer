---
title: 'Variables y tipos'
course: 'csharp'
slug: 'variables-y-tipos'
description: 'Declara variables, elige entre enteros, decimales, booleanos, caracteres y cadenas, usa var y const, interpola texto y convierte entre tipos.'
order: 2
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/introduccion-a-csharp-y-dotnet) mostraste textos fijos. Un programa útil necesita **guardar datos**, cambiarlos y combinarlos. Para eso existen las variables, y en C# cada una tiene un tipo que el compilador comprueba antes de ejecutar.

## Objetivos

- Declarar, asignar y reasignar variables.
- Elegir entre `int`, `long`, `double`, `decimal`, `bool`, `char` y `string`.
- Usar `var` y `const` con criterio.
- Construir texto con interpolación y formato.
- Convertir valores de un tipo numérico a otro.

## Declarar y asignar

Una **variable** es un nombre asociado a un valor. Se declara con el tipo, el nombre y, normalmente, un valor inicial:

```csharp
int edad = 21;
Console.WriteLine(edad);

edad = 22;
Console.WriteLine(edad);
```

Salida:

```text
21
22
```

El signo `=` es una **asignación**: guarda el valor de la derecha en la variable de la izquierda. El tipo no cambia nunca: después de `int edad`, no puedes guardar un texto en `edad`. Ese es el **tipado estático**, y muchos errores aparecen al compilar en lugar de aparecer cuando el programa ya está en uso.

Por convención, las variables locales usan `camelCase`: `precioTotal`, `cantidadDeAlumnos`.

## Los tipos básicos

| Tipo | Guarda | Ejemplo |
| --- | --- | --- |
| `int` | enteros de 32 bits (unos ±2100 millones) | `42` |
| `long` | enteros de 64 bits | `8000000000L` |
| `double` | números con decimales, aproximados | `3.14` |
| `decimal` | números decimales exactos en base 10 | `19.99m` |
| `bool` | verdadero o falso | `true` |
| `char` | un solo carácter | `'A'` |
| `string` | texto | `"Hola"` |

Los sufijos indican el tipo del literal: `L` para `long`, `f` para `float` (menos preciso que `double`) y `m` para `decimal`. Puedes separar dígitos con `_` para leerlos mejor.

```csharp
long habitantes = 8_100_000_000L;
double temperatura = 36.6;
bool activo = true;
char inicial = 'M';
string ciudad = "Lima";

Console.WriteLine(habitantes);
Console.WriteLine(temperatura);
Console.WriteLine(activo);
Console.WriteLine(inicial);
Console.WriteLine(ciudad);
```

Salida:

```text
8100000000
36.6
True
M
Lima
```

## `decimal` para el dinero

`double` usa base 2 y no puede representar exactamente fracciones como 0.1. `decimal` trabaja en base 10:

```csharp
double a = 0.1;
double b = 0.2;
Console.WriteLine(a + b);

decimal precio = 0.1m;
decimal recargo = 0.2m;
Console.WriteLine(precio + recargo);
```

Salida:

```text
0.30000000000000004
0.3
```

Para importes de dinero usa siempre `decimal`. Usa `double` para mediciones y cálculos científicos, donde una aproximación es aceptable y la velocidad importa.

El separador decimal que se muestra depende de la **cultura** del sistema: en una computadora configurada en español de Argentina o España verás `0,3`. En el código, en cambio, siempre se escribe con punto. Las salidas de este curso usan punto.

## `var` y `const`

Con `var`, el compilador deduce el tipo a partir del valor inicial. La variable sigue teniendo un tipo fijo:

```csharp
var cantidad = 3;          // int
var nombre = "Teclado";    // string
const decimal Impuesto = 0.21m;

Console.WriteLine(nombre);
Console.WriteLine(cantidad);
Console.WriteLine(Impuesto);
```

Salida:

```text
Teclado
3
0.21
```

Usa `var` cuando el tipo sea evidente al leer. `const` declara un valor conocido al compilar que no puede cambiar; por convención se escribe en `PascalCase`.

## Interpolación de cadenas

Anteponiendo `$` a una cadena puedes insertar valores entre llaves. Después de `:` se indica un formato:

```csharp
var producto = "Monitor";
int unidades = 4;
decimal precio = 149.5m;

Console.WriteLine($"Producto: {producto}");
Console.WriteLine($"Unidades: {unidades}");
Console.WriteLine($"Precio: {precio:F2}");
Console.WriteLine($"Código: {unidades:D3}");
```

Salida:

```text
Producto: Monitor
Unidades: 4
Precio: 149.50
Código: 004
```

`F2` muestra dos decimales y `D3` rellena un entero hasta tres dígitos.

## Conversiones

Pasar a un tipo más amplio es automático, porque no se pierde información. Hacia uno más estrecho o distinto necesitas una conversión explícita, con el tipo entre paréntesis:

```csharp
int entero = 7;
double ampliado = entero;
double medida = 9.8;
int recortado = (int)medida;
decimal importe = 12.5m;
double aproximado = (double)importe;

Console.WriteLine(ampliado);
Console.WriteLine(recortado);
Console.WriteLine(aproximado);
```

Salida:

```text
7
9
12.5
```

`(int)` **trunca**: descarta los decimales, no redondea. Entre `decimal` y `double` la conversión también debe ser explícita. Convertir texto en número es otra operación, que verás en la lección siguiente.

## Errores comunes

- **Olvidar el sufijo `m`.** `decimal total = 19.99;` no compila, porque `19.99` es un `double`.
- **Usar una variable sin asignarla.** El compilador lo rechaza.
- **Confundir `'a'` y `"a"`.** El primero es un `char`; el segundo, un `string`.
- **Olvidar el `$`.** Sin él, `"{precio}"` se muestra tal cual, con las llaves.
- **Creer que `var` permite cambiar de tipo.** El tipo queda fijado en la declaración.

## Resumen

- Cada variable tiene un tipo que no cambia.
- `int` para enteros, `double` para mediciones y `decimal` para dinero.
- `var` deduce el tipo; `const` impide cambiar el valor.
- `$"{valor:F2}"` inserta y formatea; el separador decimal depende de la cultura.
- Las conversiones que pueden perder datos se escriben explícitamente.

## Ejercicios prácticos

### Ejercicio 1: ficha de un libro

Declara título, páginas, precio y disponibilidad de un libro con los tipos adecuados y muestra una línea por dato. El precio debe tener dos decimales.

<details><summary>Ver solución</summary>

```csharp
string titulo = "Aprender C#";
int paginas = 320;
decimal precio = 25m;
bool disponible = true;

Console.WriteLine($"Título: {titulo}");
Console.WriteLine($"Páginas: {paginas}");
Console.WriteLine($"Precio: {precio:F2}");
Console.WriteLine($"Disponible: {disponible}");
```

Salida:

```text
Título: Aprender C#
Páginas: 320
Precio: 25.00
Disponible: True
```

</details>

### Ejercicio 2: recorta y conserva

Guarda `23.9` en un `double`, conviértelo a `int` y muestra ambos valores.

<details><summary>Ver solución</summary>

```csharp
double original = 23.9;
int sinDecimales = (int)original;

Console.WriteLine($"Original: {original}");
Console.WriteLine($"Entero: {sinDecimales}");
```

Salida:

```text
Original: 23.9
Entero: 23
```

La variable original no cambia: la conversión produce un valor nuevo.

</details>

### Ejercicio 3: intercambiar valores

Intercambia el contenido de dos variables enteras, `izquierda` y `derecha`, usando una tercera.

<details><summary>Ver solución</summary>

```csharp
int izquierda = 10;
int derecha = 20;

int temporal = izquierda;
izquierda = derecha;
derecha = temporal;

Console.WriteLine($"{izquierda} y {derecha}");
```

Salida:

```text
20 y 10
```

</details>
