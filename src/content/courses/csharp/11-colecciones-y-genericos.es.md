---
title: 'Colecciones y genéricos'
course: 'csharp'
slug: 'colecciones-y-genericos'
description: 'Usa List, Dictionary, HashSet, Queue y Stack, y escribe tus propios métodos y clases genéricas con restricciones.'
order: 11
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/excepciones-y-nulabilidad) protegiste tu programa de fallos. Queda un problema de la lección de arreglos: su tamaño es fijo y no saben buscar por clave. Las **colecciones genéricas** crecen solas y los **genéricos** permiten escribir código que sirve para muchos tipos sin perder seguridad.

## Objetivos

- Administrar datos con `List<T>`.
- Asociar claves y valores con `Dictionary<TKey, TValue>`.
- Elegir `HashSet<T>`, `Queue<T>` o `Stack<T>` según el problema.
- Escribir métodos y clases genéricas con restricciones.

## `List<T>`

`T` es el tipo de los elementos: `List<int>`, `List<string>`. La lista crece y se achica:

```csharp
List<string> tareas = ["estudiar", "leer"];
tareas.Add("practicar");
tareas.Insert(0, "planificar");
tareas.Remove("leer");

Console.WriteLine(tareas.Count);
Console.WriteLine(tareas.Contains("estudiar"));
Console.WriteLine(string.Join(", ", tareas));

tareas.Sort();
Console.WriteLine(tareas[0]);
```

Salida:

```text
3
True
planificar, estudiar, practicar
estudiar
```

`Count` es la cantidad actual; en arreglos se llama `Length`. No agregues ni quites elementos dentro de un `foreach` sobre la misma lista: lanza `InvalidOperationException`.

## `Dictionary<TKey, TValue>`

Busca por **clave** de forma rápida. Las claves no se repiten:

```csharp
var stock = new Dictionary<string, int>
{
    ["lápiz"] = 10,
    ["cuaderno"] = 4
};

stock["lápiz"] -= 3;
stock["goma"] = 8;

if (stock.TryGetValue("regla", out int cantidad))
{
    Console.WriteLine(cantidad);
}
else
{
    Console.WriteLine("No hay reglas");
}

foreach (var (producto, unidades) in stock)
{
    Console.WriteLine($"{producto}: {unidades}");
}
```

Salida:

```text
No hay reglas
lápiz: 7
cuaderno: 4
goma: 8
```

`var (producto, unidades)` descompone cada par en clave y valor. Leer una clave inexistente con `stock["regla"]` lanza `KeyNotFoundException`; usa `TryGetValue`. El orden de recorrido **no está garantizado**: no dependas de él.

## Otras colecciones

```csharp
var etiquetas = new HashSet<string> { "web", "api", "web" };
Console.WriteLine(etiquetas.Count);
Console.WriteLine(etiquetas.Add("api"));

var fila = new Queue<string>();
fila.Enqueue("Ana");
fila.Enqueue("Beto");
Console.WriteLine(fila.Dequeue());

var historial = new Stack<string>();
historial.Push("inicio");
historial.Push("ayuda");
Console.WriteLine(historial.Pop());
```

Salida:

```text
2
False
Ana
ayuda
```

`HashSet` no admite duplicados (`Add` devuelve `false`), `Queue` respeta el orden de llegada y `Stack` entrega primero lo último que entró.

## Tus propios genéricos

Un parámetro de tipo entre `<>` hace que un método o una clase sirvan para cualquier tipo. El compilador lo deduce al llamar:

```csharp
var cajaNumero = new Caja<int>(5);
var cajaTexto = new Caja<string>("hola");
Console.WriteLine($"{cajaNumero.Contenido} {cajaTexto.Contenido}");

Console.WriteLine(Mayor(3, 9));
Console.WriteLine(Mayor("pera", "manzana"));

static T Mayor<T>(T a, T b) where T : IComparable<T> =>
    a.CompareTo(b) >= 0 ? a : b;

class Caja<T>
{
    public Caja(T contenido) => Contenido = contenido;
    public T Contenido { get; }
}
```

Salida:

```text
5 hola
9
pera
```

La **restricción** `where T : IComparable<T>` exige que el tipo sepa compararse, por eso podemos llamar `CompareTo`. Sin restricción, sobre `T` solo puedes usar lo que tiene todo objeto. Otras restricciones: `class`, `struct` o `new()`.

## Listas de objetos

Las colecciones admiten tus propias clases. Para eliminar varios elementos según una regla, recorre por índice **desde el final**: así, borrar uno no cambia las posiciones que todavía faltan revisar.

```csharp
var carrito = new List<Item>
{
    new Item("pan", 2m),
    new Item("café", 8m),
    new Item("azúcar", 1m)
};

for (int i = carrito.Count - 1; i >= 0; i--)
{
    if (carrito[i].Precio < 2m)
    {
        carrito.RemoveAt(i);
    }
}

decimal total = 0m;
foreach (Item item in carrito)
{
    total += item.Precio;
}
Console.WriteLine($"{carrito.Count} productos, total {total}");

class Item
{
    public Item(string nombre, decimal precio)
    {
        Nombre = nombre;
        Precio = precio;
    }

    public string Nombre { get; }
    public decimal Precio { get; }
}
```

Salida:

```text
2 productos, total 10
```

## Cómo elegir

| Necesitas | Colección |
| --- | --- |
| Elementos ordenados por posición | `List<T>` |
| Buscar un valor por una clave | `Dictionary<TKey, TValue>` |
| Saber si algo ya está, sin repetidos | `HashSet<T>` |
| Atender en orden de llegada | `Queue<T>` |
| Deshacer lo último primero | `Stack<T>` |

`Dictionary` y `HashSet` encuentran elementos casi en tiempo constante, mientras que `List.Contains` los revisa uno por uno. Con pocos datos no se nota; con miles de búsquedas, sí. Antes de elegir, pregúntate qué operación harás más seguido.

Cuando un método solo necesita recorrer datos, puede recibir `IEnumerable<T>`, la interfaz que comparten los arreglos y las colecciones. Así acepta cualquiera de ellos sin escribir varias versiones.

## Errores comunes

- **Modificar una colección mientras la recorres.**
- **Leer una clave que no existe** sin `TryGetValue`.
- **Usar `Add` con una clave repetida:** lanza `ArgumentException`; `diccionario[clave] = valor` reemplaza.
- **Depender del orden** de un `Dictionary` o `HashSet`.
- **Usar una lista para buscar por clave** cuando un diccionario es más claro.

## Resumen

- `List<T>` es la colección de uso general.
- `Dictionary` asocia claves únicas con valores.
- `HashSet`, `Queue` y `Stack` resuelven necesidades concretas.
- Los genéricos reutilizan código con tipos seguros y restricciones.

## Ejercicios prácticos

### Ejercicio 1: contar letras

Cuenta cuántas veces aparece cada letra de `"banana"`.

<details><summary>Ver solución</summary>

```csharp
var conteo = new Dictionary<char, int>();

foreach (char letra in "banana")
{
    conteo.TryGetValue(letra, out int actual);
    conteo[letra] = actual + 1;
}

foreach (var (letra, veces) in conteo)
{
    Console.WriteLine($"{letra}: {veces}");
}
```

Salida:

```text
b: 1
a: 3
n: 2
```

Cuando la clave falta, `actual` queda en `0`.

</details>

### Ejercicio 2: sin repetidos

Quita los duplicados de `[3, 1, 3, 2, 1]` y muestra el resultado ordenado.

<details><summary>Ver solución</summary>

```csharp
var unicos = new HashSet<int>([3, 1, 3, 2, 1]);
var lista = new List<int>(unicos);
lista.Sort();
Console.WriteLine(string.Join(" ", lista));
```

Salida:

```text
1 2 3
```

</details>

### Ejercicio 3: último genérico

Escribe `Ultimo<T>` que devuelva el último elemento de una lista y lance `InvalidOperationException` si está vacía.

<details><summary>Ver solución</summary>

```csharp
Console.WriteLine(Ultimo<int>([4, 5, 6]));

static T Ultimo<T>(List<T> lista)
{
    if (lista.Count == 0)
    {
        throw new InvalidOperationException("La lista está vacía");
    }
    return lista[^1];
}
```

Salida:

```text
6
```

</details>
