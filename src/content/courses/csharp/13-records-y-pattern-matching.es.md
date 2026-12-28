---
title: 'Records y pattern matching'
course: 'csharp'
slug: 'records-y-pattern-matching'
description: 'Modela datos inmutables con records, igualdad por valor y with, y analiza formas de datos con patrones avanzados en switch.'
order: 13
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/delegados-lambdas-y-linq) escribiste una clase `Producto` con constructor y propiedades solo para transportar datos. Es mucho código repetitivo, y dos objetos con los mismos datos se consideran distintos. Los **records** resuelven ambas cosas, y el **pattern matching** permite decidir según la forma de esos datos.

## Objetivos

- Declarar records y entender su igualdad por valor.
- Crear variantes con `with`.
- Usar patrones de tipo, propiedad, tupla y lista.
- Combinar patrones con `and`, `or`, `not` y `when`.

## Records

Un **record posicional** se declara en una línea. El compilador genera el constructor, las propiedades de solo inicialización, `ToString` y la igualdad:

```csharp
var a = new Punto(2, 3);
var b = new Punto(2, 3);

Console.WriteLine(a);
Console.WriteLine(a == b);
Console.WriteLine(ReferenceEquals(a, b));

var c = a with { Y = 10 };
Console.WriteLine(c);
Console.WriteLine(a);

var (x, y) = c;
Console.WriteLine(x + y);

record Punto(int X, int Y);
```

Salida:

```text
Punto { X = 2, Y = 3 }
True
False
Punto { X = 2, Y = 10 }
Punto { X = 2, Y = 3 }
12
```

Dos records son iguales si sus valores coinciden, aunque sean objetos distintos. `with` crea una **copia modificada** sin tocar el original. La desestructuración separa sus componentes.

Si un record contiene una colección, se compara la referencia a la colección, no sus elementos, y `with` hace una copia superficial. Un `record struct` es la versión de tipo por valor. Usa records para datos y clases para objetos con identidad y estado que cambia.

## Patrones de tipo y propiedad

Con `is` y `switch` puedes comprobar el tipo y, a la vez, examinar propiedades:

```csharp
object[] elementos =
[
    new Circulo(2),
    new Rectangulo(3, 3),
    new Rectangulo(2, 5),
    "texto",
    -4
];

foreach (var elemento in elementos)
{
    Console.WriteLine(Describir(elemento));
}

static string Describir(object o) => o switch
{
    Circulo { Radio: > 1 } c => $"círculo grande de radio {c.Radio}",
    Circulo => "círculo pequeño",
    Rectangulo(var ancho, var alto) when ancho == alto => $"cuadrado de lado {ancho}",
    Rectangulo r => $"rectángulo {r.Ancho} x {r.Alto}",
    int and < 0 => "número negativo",
    string { Length: > 0 } s => $"texto de {s.Length} letras",
    _ => "otra cosa"
};

record Circulo(int Radio);
record Rectangulo(int Ancho, int Alto);
```

Salida:

```text
círculo grande de radio 2
cuadrado de lado 3
rectángulo 2 x 5
texto de 5 letras
número negativo
```

- `Circulo c` comprueba el tipo y declara una variable.
- `{ Radio: > 1 }` es un patrón de propiedad.
- `Rectangulo(var ancho, var alto)` es un patrón posicional.
- `when` agrega una condición que un patrón no puede expresar, como comparar dos valores entre sí.

El orden importa: las ramas específicas van antes que las generales.

## Tuplas y listas

Una **tupla** agrupa valores sin declarar un tipo y permite decidir por varias entradas a la vez:

```csharp
Console.WriteLine(Ganador("piedra", "tijera"));
Console.WriteLine(Resumir([]));
Console.WriteLine(Resumir([7]));
Console.WriteLine(Resumir([1, 2, 3, 4]));

static string Ganador(string a, string b) => (a, b) switch
{
    _ when a == b => "empate",
    ("piedra", "tijera") or ("tijera", "papel") or ("papel", "piedra") => "gana el primero",
    _ => "gana el segundo"
};

static string Resumir(int[] datos) => datos switch
{
    [] => "vacía",
    [var unico] => $"solo {unico}",
    [var primero, .., var ultimo] => $"de {primero} a {ultimo}"
};
```

Salida:

```text
gana el primero
vacía
solo 7
de 1 a 4
```

En un **patrón de lista**, `..` representa cualquier cantidad de elementos.

## Patrones anidados

Los patrones pueden entrar en propiedades de otras propiedades con un punto, y combinarse con `and`, `or` y `not`. Esto permite escribir reglas de negocio como una tabla:

```csharp
var pedido = new Pedido(new Cliente("Ana", "PE"), 120m);

string envio = pedido switch
{
    { Cliente.Pais: "PE" or "EC", Total: >= 100m } => "gratis",
    { Total: >= 500m } => "gratis",
    { Cliente.Pais: not "PE" } => "internacional",
    _ => "estándar"
};

Console.WriteLine(envio);
Console.WriteLine(pedido is { Total: > 0m });

record Cliente(string Nombre, string Pais);
record Pedido(Cliente Cliente, decimal Total);
```

Salida:

```text
gratis
True
```

Cada patrón de propiedad también comprueba que el objeto no sea `null`. Si las reglas empiezan a depender de cálculos largos, muévelos a un método y usa `when`: un `switch` es útil mientras se pueda leer de un vistazo.

## Errores comunes

- **Poner una rama general antes** de una específica: el compilador marca la inalcanzable.
- **Olvidar el caso por defecto.**
- **Esperar que `with` copie las colecciones internas.**
- **Modificar un record posicional:** sus propiedades son de solo inicialización.
- **Usar records para objetos con identidad**, donde dos con los mismos datos deben seguir siendo distintos.

## Resumen

- Un record ofrece igualdad por valor, `ToString` y `with` con poco código.
- Los patrones examinan tipo y contenido.
- Las tuplas y las listas permiten decidir por combinaciones.
- `when` añade condiciones adicionales.

## Ejercicios prácticos

### Ejercicio 1: actualizar sin mutar

Crea un record `Usuario(string Nombre, int Puntos)`, suma 10 puntos con `with` y muestra ambos.

<details><summary>Ver solución</summary>

```csharp
var antes = new Usuario("Ana", 40);
var despues = antes with { Puntos = antes.Puntos + 10 };

Console.WriteLine(antes);
Console.WriteLine(despues);

record Usuario(string Nombre, int Puntos);
```

Salida:

```text
Usuario { Nombre = Ana, Puntos = 40 }
Usuario { Nombre = Ana, Puntos = 50 }
```

</details>

### Ejercicio 2: clasificar temperatura

Con patrones relacionales, clasifica en frío (menos de 10), templado (10 a 24) o cálido.

<details><summary>Ver solución</summary>

```csharp
static string Clasificar(int grados) => grados switch
{
    < 10 => "frío",
    >= 10 and < 25 => "templado",
    _ => "cálido"
};

Console.WriteLine(Clasificar(4));
Console.WriteLine(Clasificar(18));
Console.WriteLine(Clasificar(31));
```

Salida:

```text
frío
templado
cálido
```

</details>

### Ejercicio 3: comandos

Analiza `["sumar", "4", "5"]` con un patrón de lista y muestra la suma.

<details><summary>Ver solución</summary>

```csharp
string[] comando = ["sumar", "4", "5"];

string salida = comando switch
{
    ["sumar", var a, var b] => $"{int.Parse(a) + int.Parse(b)}",
    ["salir"] => "adiós",
    _ => "comando desconocido"
};

Console.WriteLine(salida);
```

Salida:

```text
9
```

</details>
