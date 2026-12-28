---
title: 'Arreglos y cadenas'
course: 'csharp'
slug: 'arreglos-y-cadenas'
description: 'Guarda muchos valores en arreglos, usa índices, rangos y matrices, y procesa texto con los métodos de string y StringBuilder.'
order: 7
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/metodos) organizaste la lógica en métodos. Ahora el problema es de datos: guardar las notas de treinta personas en treinta variables no tiene sentido. Un **arreglo** agrupa valores del mismo tipo bajo un nombre, y las cadenas son, a su vez, secuencias de caracteres.

## Objetivos

- Crear, leer y modificar arreglos.
- Recorrerlos y ordenarlos.
- Usar índices desde el final y rangos.
- Trabajar con matrices bidimensionales.
- Procesar cadenas y construir texto con `StringBuilder`.

## Crear y acceder

Los índices empiezan en `0`. Puedes dar los valores entre corchetes o indicar solo el tamaño:

```csharp
int[] notas = [8, 6, 10, 7];
string[] nombres = new string[3];
nombres[0] = "Ana";

Console.WriteLine(notas[0]);
Console.WriteLine(notas[^1]);
Console.WriteLine(notas.Length);
Console.WriteLine(nombres[0]);
```

Salida:

```text
8
7
4
Ana
```

`^1` es el último elemento, `^2` el penúltimo. El tamaño de un arreglo **no cambia** después de crearlo. Un índice fuera de rango detiene el programa con un error (`IndexOutOfRangeException`). Al crear con `new`, los números valen `0` y los `bool`, `false`; en un arreglo de referencias como `string[]`, las posiciones no asignadas todavía no contienen texto, así que asígnalas antes de leerlas.

## Recorrer, ordenar y copiar

```csharp
int[] temperaturas = [21, 18, 25, 19, 23];
int suma = 0;

foreach (int t in temperaturas)
{
    suma += t;
}
Console.WriteLine($"Promedio: {(double)suma / temperaturas.Length:F1}");

int[] copia = temperaturas[..];
Array.Sort(copia);
Console.WriteLine(string.Join(", ", copia));
Console.WriteLine(string.Join(", ", copia[..3]));
Console.WriteLine(Array.IndexOf(temperaturas, 25));
```

Salida:

```text
Promedio: 21.2
18, 19, 21, 23, 25
18, 19, 21
2
```

Un **rango** como `copia[..3]` crea un arreglo nuevo con esa porción; el extremo final no se incluye.

## Arreglos y referencias

La variable de un arreglo guarda una **referencia** al arreglo, no una copia. Si la asignas a otra variable o la pasas a un método, ambas ven los mismos elementos:

```csharp
void Duplicar(int[] valores)
{
    for (int i = 0; i < valores.Length; i++)
    {
        valores[i] *= 2;
    }
}

int[] datos = [1, 2, 3];
Duplicar(datos);
Console.WriteLine(string.Join(" ", datos));
```

Salida:

```text
2 4 6
```

## Matrices

Un arreglo de dos dimensiones se declara con una coma. `GetLength` indica el tamaño de cada dimensión:

```csharp
int[,] tablero = { { 1, 2, 3 }, { 4, 5, 6 } };

for (int fila = 0; fila < tablero.GetLength(0); fila++)
{
    for (int col = 0; col < tablero.GetLength(1); col++)
    {
        Console.Write($"{tablero[fila, col]} ");
    }
    Console.WriteLine();
}
```

Salida:

```text
1 2 3 
4 5 6 
```

## Cadenas

Una `string` tiene `Length`, admite índices y ofrece muchos métodos. Es **inmutable**: cada método devuelve una cadena nueva.

```csharp
string frase = "  Aprender C# es divertido  ";
string limpia = frase.Trim();
string[] palabras = limpia.Split(' ');

Console.WriteLine(limpia.ToUpper());
Console.WriteLine(limpia.Contains("C#"));
Console.WriteLine(limpia.Replace("divertido", "útil"));
Console.WriteLine(palabras.Length);
Console.WriteLine($"{limpia[0]} {limpia[^1]}");
Console.WriteLine(string.Join("-", palabras));
```

Salida:

```text
APRENDER C# ES DIVERTIDO
True
Aprender C# es útil
4
A o
Aprender-C#-es-divertido
```

`==` compara el contenido y distingue mayúsculas. Para ignorarlas, usa `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)`.

## `StringBuilder`

Concatenar en un bucle grande crea muchas cadenas intermedias. `StringBuilder` acumula el texto en un búfer:

```csharp
using System.Text;

var constructor = new StringBuilder();
for (int i = 1; i <= 5; i++)
{
    constructor.Append(i).Append(';');
}
Console.WriteLine(constructor.ToString());
```

Salida:

```text
1;2;3;4;5;
```

`new` crea un objeto; lo estudiarás en la siguiente lección.

## Cuándo usar índices

`foreach` es más simple, pero necesitas un `for` cuando importa la posición, cuando modificas elementos o cuando recorres dos arreglos relacionados a la vez:

```csharp
string[] productos = ["pan", "leche", "café"];
int[] precios = [2, 3, 8];

for (int i = 0; i < productos.Length; i++)
{
    Console.WriteLine($"{i + 1}. {productos[i]}: {precios[i]}");
}

Array.Reverse(productos);
Console.WriteLine(string.Join(", ", productos));
```

Salida:

```text
1. pan: 2
2. leche: 3
3. café: 8
café, leche, pan
```

`Array.Reverse` invierte el mismo arreglo y `Array.Sort` lo ordena: ambos lo modifican. Fíjate en que aquí, después de invertir `productos`, el orden ya no coincide con `precios`. Los arreglos paralelos son frágiles; en la próxima etapa del curso agruparás cada producto con su precio en un solo objeto.

## Errores comunes

- **Usar `i <= arreglo.Length`:** el último índice válido es `Length - 1`.
- **Creer que `copia = original` duplica los datos.** Usa `original[..]` o `Array.Copy`.
- **Ignorar el resultado de `ToUpper` o `Replace`:** la cadena original no cambia.
- **Confundir `Length` con `GetLength`** en una matriz: `Length` cuenta todos los elementos.
- **Querer agregar elementos:** el tamaño es fijo; las listas llegan más adelante.

## Resumen

- Los arreglos tienen tamaño fijo y empiezan en `0`.
- `^1` cuenta desde el final y `a[1..3]` copia una porción.
- Una variable de arreglo guarda una referencia.
- Las cadenas son inmutables.
- `StringBuilder` conviene para construir texto en bucles.

## Ejercicios prácticos

### Ejercicio 1: máximo y mínimo

Muestra el menor y el mayor de `[14, 3, 27, 9]` sin ordenar el arreglo.

<details><summary>Ver solución</summary>

```csharp
int[] datos = [14, 3, 27, 9];
int minimo = datos[0];
int maximo = datos[0];

foreach (int d in datos)
{
    if (d < minimo)
    {
        minimo = d;
    }
    if (d > maximo)
    {
        maximo = d;
    }
}

Console.WriteLine($"{minimo} {maximo}");
```

Salida:

```text
3 27
```

</details>

### Ejercicio 2: palíndromo

Comprueba si `"Anilina"` se lee igual al revés, sin distinguir mayúsculas.

<details><summary>Ver solución</summary>

```csharp
string texto = "Anilina".ToLower();
bool esPalindromo = true;

for (int i = 0; i < texto.Length / 2; i++)
{
    if (texto[i] != texto[^(i + 1)])
    {
        esPalindromo = false;
        break;
    }
}

Console.WriteLine(esPalindromo);
```

Salida:

```text
True
```

</details>

### Ejercicio 3: contar palabras largas

Cuenta cuántas palabras de una frase tienen más de cuatro letras.

<details><summary>Ver solución</summary>

```csharp
string frase = "el código claro ayuda a todo el equipo";
int largas = 0;

foreach (string palabra in frase.Split(' '))
{
    if (palabra.Length > 4)
    {
        largas++;
    }
}

Console.WriteLine(largas);
```

Salida:

```text
4
```

</details>
