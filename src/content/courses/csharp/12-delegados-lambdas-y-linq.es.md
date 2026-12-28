---
title: 'Delegados, lambdas y LINQ'
course: 'csharp'
slug: 'delegados-lambdas-y-linq'
description: 'Pasa comportamiento como dato con delegados y lambdas y consulta colecciones con LINQ entendiendo la ejecución diferida.'
order: 12
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/colecciones-y-genericos) guardaste datos en colecciones. Filtrarlos, ordenarlos y resumirlos con bucles repite siempre la misma estructura y solo cambia la **regla**. Si pudieras pasar la regla como un valor, escribirías el recorrido una sola vez. Eso permiten los delegados, las lambdas y **LINQ**.

## Objetivos

- Usar delegados y los tipos `Func`, `Action` y `Predicate`.
- Escribir expresiones lambda y entender las capturas.
- Filtrar, transformar, ordenar y agrupar con LINQ.
- Explicar la ejecución diferida.

## Delegados y lambdas

Un **delegado** es un tipo que representa métodos con cierta firma. Una **lambda** es un método sin nombre: parámetros, `=>` y cuerpo.

```csharp
Operacion sumar = (a, b) => a + b;
Console.WriteLine(Aplicar(sumar, 6, 7));
Console.WriteLine(Aplicar((a, b) => a * b, 6, 7));

static int Aplicar(Operacion op, int a, int b) => op(a, b);

delegate int Operacion(int a, int b);
```

Salida:

```text
13
42
```

Casi nunca necesitas declarar tu propio tipo, porque existen genéricos listos:

- `Func<T, TResult>`: recibe valores y devuelve uno (el último tipo es el resultado).
- `Action<T>`: recibe valores y no devuelve nada.
- `Predicate<T>`: recibe un valor y devuelve `bool`.

```csharp
Func<int, int> cuadrado = x => x * x;
Action<string> avisar = texto => Console.WriteLine($"Aviso: {texto}");
Predicate<int> esPar = n => n % 2 == 0;

int minimo = 10;
Func<int, bool> supera = x => x > minimo;

Console.WriteLine(cuadrado(9));
avisar("guardado");
Console.WriteLine(esPar(7));
minimo = 3;
Console.WriteLine(supera(5));
```

Salida:

```text
81
Aviso: guardado
False
True
```

La lambda `supera` **captura** la variable `minimo`, no su valor en ese momento: por eso usa `3`.

## LINQ

LINQ agrega métodos a las secuencias. Cada uno recibe una lambda y se encadenan:

```csharp
var productos = new List<Producto>
{
    new("Teclado", "periféricos", 25m),
    new("Monitor", "pantallas", 180m),
    new("Mouse", "periféricos", 12m),
    new("Proyector", "pantallas", 320m)
};

var baratos = productos
    .Where(p => p.Precio < 100m)
    .OrderBy(p => p.Precio)
    .Select(p => p.Nombre);

Console.WriteLine(string.Join(", ", baratos));
Console.WriteLine(productos.Sum(p => p.Precio));
Console.WriteLine(productos.Any(p => p.Precio > 300m));
Console.WriteLine(productos.All(p => p.Precio > 20m));
Console.WriteLine(productos.MaxBy(p => p.Precio)?.Nombre);
Console.WriteLine(productos.FirstOrDefault(p => p.Nombre == "Cable")?.Nombre ?? "ninguno");

foreach (var grupo in productos.GroupBy(p => p.Categoria))
{
    Console.WriteLine($"{grupo.Key}: {grupo.Count()} ({grupo.Sum(p => p.Precio)})");
}

class Producto
{
    public Producto(string nombre, string categoria, decimal precio)
    {
        Nombre = nombre;
        Categoria = categoria;
        Precio = precio;
    }

    public string Nombre { get; }
    public string Categoria { get; }
    public decimal Precio { get; }
}
```

Salida:

```text
Mouse, Teclado
537
True
False
Proyector
ninguno
periféricos: 2 (37)
pantallas: 2 (500)
```

`new(...)` omite el tipo porque la lista ya lo indica. `Where` filtra, `Select` transforma, `OrderBy` ordena y `GroupBy` agrupa. `First` lanza una excepción si no encuentra nada; `FirstOrDefault` devuelve el valor por defecto (aquí, `null`).

También existe la **sintaxis de consulta**, parecida a SQL, que el compilador traduce a esos métodos:

```csharp
int[] numeros = [5, 2, 8, 1];

var pares = from n in numeros
            where n % 2 == 0
            orderby n
            select n * 10;

Console.WriteLine(string.Join(" ", pares));
```

Salida:

```text
20 80
```

## Ejecución diferida

`Where`, `Select` y `OrderBy` **no ejecutan nada** al escribirlos: describen la consulta. Se ejecuta al recorrerla, y **cada vez** que se recorre:

```csharp
var numeros = new List<int> { 1, 2, 3 };
var mayores = numeros.Where(n => n > 1);
var copia = numeros.Where(n => n > 1).ToList();

numeros.Add(10);

Console.WriteLine(string.Join(" ", mayores));
Console.WriteLine(string.Join(" ", copia));
Console.WriteLine(mayores.Count());
```

Salida:

```text
2 3 10
2 3
3
```

`ToList()` y `ToArray()` ejecutan de inmediato y guardan el resultado. `Count`, `Sum` y `First` también ejecutan. Materializa cuando vayas a reutilizar el resultado o cuando calcularlo sea costoso.

## Más operadores útiles

`ThenBy` desempata un orden anterior, `ToDictionary` construye un diccionario a partir de dos lambdas y `Skip` con `Take` permiten tomar una página de resultados:

```csharp
string[] ciudades = ["Lima", "Quito", "Cali", "Bogotá"];

var ordenadas = ciudades
    .OrderBy(c => c.Length)
    .ThenBy(c => c);
var largos = ciudades.ToDictionary(c => c, c => c.Length);

Console.WriteLine(string.Join(", ", ordenadas));
Console.WriteLine(largos["Quito"]);
Console.WriteLine(string.Join(", ", ciudades.Skip(1).Take(2)));
```

Salida:

```text
Cali, Lima, Quito, Bogotá
5
Quito, Cali
```

Ninguno de estos operadores modifica el arreglo original: cada paso produce una secuencia nueva. `ToDictionary` sí se ejecuta de inmediato y lanza una excepción si dos elementos generan la misma clave.

## Errores comunes

- **Olvidar que la consulta es diferida** y sorprenderse por los cambios.
- **Recorrer muchas veces** una consulta costosa sin `ToList()`.
- **Usar `First` cuando puede no haber resultado.**
- **Capturar una variable que cambia** sin quererlo.
- **Encadenar tanto** que nadie entiende la consulta: divide en variables con nombre.

## Resumen

- Los delegados permiten tratar métodos como valores; `Func` y `Action` cubren casi todo.
- Las lambdas capturan variables.
- LINQ filtra, transforma, ordena y agrupa.
- La mayoría de las consultas se evalúan al recorrerlas.

## Ejercicios prácticos

### Ejercicio 1: nombres largos

Obtén en mayúsculas los nombres con más de tres letras, ordenados alfabéticamente.

<details><summary>Ver solución</summary>

```csharp
string[] nombres = ["Ana", "Marcos", "Beto", "Lucía", "Eva"];

var resultado = nombres
    .Where(n => n.Length > 3)
    .OrderBy(n => n)
    .Select(n => n.ToUpper());

Console.WriteLine(string.Join(", ", resultado));
```

Salida:

```text
BETO, LUCÍA, MARCOS
```

</details>

### Ejercicio 2: estadísticas

Calcula el promedio, el máximo y cuántos aprobaron (60 o más) en `[55, 90, 72, 48]`.

<details><summary>Ver solución</summary>

```csharp
int[] notas = [55, 90, 72, 48];

Console.WriteLine($"{notas.Average():F2}");
Console.WriteLine(notas.Max());
Console.WriteLine(notas.Count(n => n >= 60));
```

Salida:

```text
66.25
90
2
```

</details>

### Ejercicio 3: agrupar por inicial

Agrupa palabras por su primera letra y muestra cuántas hay de cada una.

<details><summary>Ver solución</summary>

```csharp
string[] palabras = ["sol", "mar", "sal", "monte", "rio"];

foreach (var grupo in palabras.GroupBy(p => p[0]).OrderBy(g => g.Key))
{
    Console.WriteLine($"{grupo.Key}: {grupo.Count()}");
}
```

Salida:

```text
m: 2
r: 1
s: 2
```

</details>
