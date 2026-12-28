---
title: 'Condicionales y switch'
course: 'csharp'
slug: 'condicionales-y-switch'
description: 'Haz que tu programa decida con if, else, el operador condicional, la sentencia switch y las expresiones switch.'
order: 4
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/operadores-y-entrada-de-datos) obtuviste valores `bool` al comparar y al usar `TryParse`, pero solo podías mostrarlos. Aquí resolvemos el paso siguiente: **ejecutar código distinto según una condición**.

## Objetivos

- Escribir decisiones con `if`, `else if` y `else`.
- Entender el alcance de las variables dentro de un bloque.
- Usar el operador condicional `?:` en casos simples.
- Elegir entre varios valores con la sentencia `switch`.
- Calcular un resultado con una expresión `switch`.

## `if` y `else`

La condición va entre paréntesis y debe ser un `bool`. El bloque entre llaves se ejecuta solo si es verdadera; `else` cubre el caso contrario:

```csharp
int edad = 16;

if (edad >= 18)
{
    Console.WriteLine("Puede votar");
}
else
{
    Console.WriteLine("Todavía no puede votar");
}
```

Salida:

```text
Todavía no puede votar
```

A diferencia de otros lenguajes, C# no acepta un número como condición: `if (1)` no compila.

## Varias alternativas

Encadena `else if` cuando hay más de dos caminos. Se evalúan de arriba hacia abajo y solo se ejecuta el primero que se cumple:

```csharp
int nota = 74;

if (nota >= 90)
{
    Console.WriteLine("Sobresaliente");
}
else if (nota >= 70)
{
    Console.WriteLine("Aprobado");
}
else
{
    Console.WriteLine("Debe recuperar");
}
```

Salida:

```text
Aprobado
```

El orden importa: si `nota >= 70` estuviera primero, un 95 nunca llegaría a «Sobresaliente».

## Alcance y validación de entrada

Una variable declarada dentro de un bloque `{ }` solo existe allí. La excepción aparente es la variable de `out`: cuando se declara en la condición de un `if`, sigue disponible después.

<!-- check: stdin "42\n" -->

```csharp
if (int.TryParse(Console.ReadLine(), out int numero))
{
    string paridad = numero % 2 == 0 ? "par" : "impar";
    Console.WriteLine($"{numero} es {paridad}");
}
else
{
    Console.WriteLine("Eso no es un entero");
}
```

Salida:

```text
42 es par
```

La línea con `?` y `:` usa el **operador condicional**: `condición ? valorSiVerdadero : valorSiFalso`. Produce un valor, así que sirve para elegir entre dos resultados. Si empiezas a anidarlo, vuelve al `if`.

## La sentencia `switch`

Cuando comparas un mismo valor con varias constantes, `switch` queda más claro:

```csharp
int opcion = 2;

switch (opcion)
{
    case 1:
        Console.WriteLine("Crear");
        break;
    case 2:
    case 3:
        Console.WriteLine("Editar");
        break;
    default:
        Console.WriteLine("Opción desconocida");
        break;
}
```

Salida:

```text
Editar
```

Cada sección termina con `break`; C# no permite pasar de un caso con instrucciones al siguiente por accidente. Las etiquetas seguidas, como `case 2:` y `case 3:`, comparten el código. `default` recoge todo lo demás.

## Expresiones `switch`

Si el objetivo es **obtener un valor**, la expresión `switch` es más compacta. El valor va antes de la palabra `switch`, cada rama usa `=>` y las ramas se separan con comas:

```csharp
int dia = 6;

string tipo = dia switch
{
    1 or 2 or 3 or 4 or 5 => "laborable",
    6 or 7 => "fin de semana",
    _ => "número inválido"
};

int puntaje = 83;
char letra = puntaje switch
{
    >= 90 => 'A',
    >= 80 => 'B',
    >= 70 => 'C',
    _ => 'D'
};

Console.WriteLine(tipo);
Console.WriteLine(letra);
```

Salida:

```text
fin de semana
B
```

`or` combina alternativas, `>= 90` es un patrón relacional y `_` es el caso por defecto. Las ramas se evalúan en orden. Incluye siempre `_`: si ningún patrón coincide, el programa se detiene con un error. El compilador avisa cuando la expresión no cubre todos los casos.

## ¿Cuál usar?

- `if` para condiciones compuestas o rangos con varias variables.
- `switch` como sentencia cuando cada caso **hace** varias cosas.
- Expresión `switch` cuando cada caso **produce** un valor.

## Errores comunes

- **Escribir `;` después de la condición.** `if (x > 0);` deja el `if` vacío y el bloque siguiente se ejecuta siempre.
- **Usar `=` en lugar de `==`.** Con enteros no compila; con un `bool` puede pasar inadvertido.
- **Omitir las llaves.** Sin ellas, solo la primera instrucción depende del `if`.
- **Olvidar `break`** en una sección de `switch`: el compilador da un error.
- **Ordenar mal los rangos.** La rama más amplia primero oculta a las demás.

## Resumen

- `if`, `else if` y `else` ejecutan el primer camino verdadero.
- Las variables de un bloque no existen fuera de él.
- `?:` elige entre dos valores.
- `switch` organiza comparaciones de un mismo valor.
- La expresión `switch` devuelve un resultado y necesita cubrir todos los casos.

## Ejercicios prácticos

### Ejercicio 1: el mayor de dos

Dados dos enteros, muestra el mayor o indica que son iguales.

<details><summary>Ver solución</summary>

```csharp
int a = 14;
int b = 9;

if (a > b)
{
    Console.WriteLine($"El mayor es {a}");
}
else if (b > a)
{
    Console.WriteLine($"El mayor es {b}");
}
else
{
    Console.WriteLine("Son iguales");
}
```

Salida:

```text
El mayor es 14
```

</details>

### Ejercicio 2: tarifa de entrada

Con una expresión `switch`, calcula el precio según la edad: menores de 12 pagan 5, de 12 a 64 pagan 10 y desde 65 pagan 6.

<details><summary>Ver solución</summary>

```csharp
int edad = 70;

decimal precio = edad switch
{
    < 12 => 5m,
    < 65 => 10m,
    _ => 6m
};

Console.WriteLine($"Precio: {precio}");
```

Salida:

```text
Precio: 6
```

</details>

### Ejercicio 3: calculadora

Lee un operador (`+` o `*`) y calcula el resultado con 6 y 7. Avisa si el operador no se conoce.

<details><summary>Ver solución</summary>

<!-- check: stdin "*\n" -->

```csharp
string operador = Console.ReadLine() ?? "";

switch (operador)
{
    case "+":
        Console.WriteLine(6 + 7);
        break;
    case "*":
        Console.WriteLine(6 * 7);
        break;
    default:
        Console.WriteLine("Operador no válido");
        break;
}
```

Salida:

```text
42
```

`switch` también funciona con cadenas y distingue mayúsculas de minúsculas.

</details>
