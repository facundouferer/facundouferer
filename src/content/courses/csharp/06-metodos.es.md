---
title: 'Métodos'
course: 'csharp'
slug: 'metodos'
description: 'Divide un programa en métodos con parámetros y valor de retorno, usa parámetros opcionales y con nombre, out, ref, alcance y recursión.'
order: 6
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/bucles) repetiste instrucciones. Pero cuando la misma lógica aparece en varios lugares, copiarla y pegarla multiplica los errores. Un **método** le pone nombre a un bloque de código para usarlo todas las veces que quieras.

## Objetivos

- Declarar y llamar métodos con parámetros.
- Devolver resultados con `return`.
- Usar parámetros opcionales, argumentos con nombre, `out` y `ref`.
- Entender el alcance de las variables.
- Escribir un método recursivo sencillo.

## Declarar y llamar

En un archivo con instrucciones de nivel superior, los métodos se escriben como **funciones locales**: en el mismo archivo, antes o después de usarlas.

```csharp
Saludar("Ana");
Saludar("Luis");

void Saludar(string nombre)
{
    Console.WriteLine($"Hola, {nombre}.");
}
```

Salida:

```text
Hola, Ana.
Hola, Luis.
```

`void` indica que no devuelve nada. `nombre` es un **parámetro**; `"Ana"` es el **argumento**. Por convención los métodos se nombran en `PascalCase` y con un verbo.

## Devolver un valor

El tipo de retorno va antes del nombre y `return` entrega el resultado, además de terminar el método:

```csharp
int Sumar(int a, int b)
{
    return a + b;
}

bool EsPar(int n) => n % 2 == 0;

int resultado = Sumar(4, 9);
Console.WriteLine(resultado);
Console.WriteLine(EsPar(resultado));
```

Salida:

```text
13
False
```

Cuando el cuerpo es una sola expresión puedes usar `=>`. Calcular y mostrar son responsabilidades distintas: un método que devuelve un valor se puede reutilizar más que uno que solo lo imprime.

## Paso por valor, `ref` y `out`

Por defecto, el método recibe una **copia** del valor de tipos como `int`. Cambiar el parámetro no afecta a la variable original. Con `ref` se trabaja sobre la variable original; con `out` el método la rellena, como hace `TryParse`:

```csharp
void Duplicar(int valor) => valor *= 2;
void DuplicarOriginal(ref int valor) => valor *= 2;

void Dividir(int a, int b, out int cociente, out int resto)
{
    cociente = a / b;
    resto = a % b;
}

int n = 5;
Duplicar(n);
Console.WriteLine(n);
DuplicarOriginal(ref n);
Console.WriteLine(n);

Dividir(17, 5, out int q, out int r);
Console.WriteLine($"{q} resto {r}");
```

Salida:

```text
5
10
3 resto 2
```

Un método debe asignar todos sus parámetros `out` antes de terminar. Usa `ref` y `out` solo cuando haga falta.

## Parámetros opcionales y argumentos con nombre

Un parámetro con valor por defecto puede omitirse, y los argumentos con nombre aclaran qué significa cada uno:

```csharp
decimal Total(decimal precio, int unidades = 1, decimal descuento = 0m) =>
    precio * unidades * (1m - descuento);

Console.WriteLine($"{Total(20m):F2}");
Console.WriteLine($"{Total(20m, 3):F2}");
Console.WriteLine($"{Total(20m, descuento: 0.25m):F2}");
```

Salida:

```text
20.00
60.00
15.00
```

Los parámetros opcionales van al final.

## Alcance

Cada método tiene sus propias variables. Una función local puede leer variables de nivel superior, lo que crea dependencias ocultas. Si la marcas como `static`, el compilador lo impide y todo debe entrar por parámetros:

```csharp
decimal impuesto = 0.21m;

static decimal ConImpuesto(decimal monto, decimal tasa) => monto * (1m + tasa);

Console.WriteLine($"{ConImpuesto(100m, impuesto):F2}");
```

Salida:

```text
121.00
```

## Sobrecarga

Varios métodos con el mismo nombre y distintos parámetros forman una **sobrecarga**; `Console.WriteLine` es un ejemplo, porque acepta texto, números y más. Las funciones locales **no** se pueden sobrecargar: cada una necesita un nombre distinto. Declararás tus propias sobrecargas dentro de clases, en la lección «Clases y objetos».

## Recursión

Un método puede llamarse a sí mismo. Necesita un **caso base** que detenga las llamadas:

```csharp
int Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);

Console.WriteLine(Factorial(5));
```

Salida:

```text
120
```

Sin caso base, las llamadas se acumulan hasta agotar la pila y el programa termina.

## Componer métodos

Un programa se lee mejor cuando cada método hace una sola cosa y los de nivel más alto combinan a los demás:

```csharp
static double Promedio(int a, int b, int c) => (a + b + c) / 3.0;

static string Calificar(double promedio) => promedio >= 6 ? "aprobado" : "desaprobado";

static void Informar(string alumno, int a, int b, int c)
{
    double promedio = Promedio(a, b, c);
    Console.WriteLine($"{alumno}: {promedio:F1} ({Calificar(promedio)})");
}

Informar("Ana", 8, 7, 9);
Informar("Beto", 4, 6, 5);
```

Salida:

```text
Ana: 8.0 (aprobado)
Beto: 5.0 (desaprobado)
```

`Informar` no sabe cómo se calcula el promedio ni cuál es la nota mínima. Si cambia la regla, modificas un único método. Una buena señal para extraer uno es que necesitas un comentario para explicar qué hace un grupo de líneas: ese comentario suele ser su nombre. En cambio, si un método necesita demasiados parámetros, probablemente está haciendo más de una tarea.

## Errores comunes

- **Olvidar `return`** en algún camino de un método que no es `void`.
- **Esperar que cambie la variable original** al pasarla por valor.
- **Ignorar el valor devuelto:** `Sumar(1, 2);` calcula y descarta.
- **Declarar dos funciones locales con el mismo nombre:** no compila.
- **Recursión sin caso base.**

## Resumen

- Un método tiene nombre, parámetros y tipo de retorno.
- `return` devuelve el resultado; `=>` abrevia cuerpos de una expresión.
- Los enteros se pasan por copia; `ref` y `out` comparten la variable.
- Los parámetros opcionales y los nombres de argumento aclaran las llamadas.
- Las funciones `static` evitan dependencias ocultas.

## Ejercicios prácticos

### Ejercicio 1: mayor de tres

Escribe un método que devuelva el mayor de tres enteros.

<details><summary>Ver solución</summary>

```csharp
int Mayor(int a, int b, int c)
{
    int mayor = a;
    if (b > mayor)
    {
        mayor = b;
    }
    if (c > mayor)
    {
        mayor = c;
    }
    return mayor;
}

Console.WriteLine(Mayor(8, 21, 13));
```

Salida:

```text
21
```

</details>

### Ejercicio 2: validar un número

Crea un método `IntentarLeer` que devuelva `true` y entregue por `out` un entero positivo.

<details><summary>Ver solución</summary>

<!-- check: stdin "12\n" -->

```csharp
bool IntentarLeer(out int numero) =>
    int.TryParse(Console.ReadLine(), out numero) && numero > 0;

if (IntentarLeer(out int valor))
{
    Console.WriteLine($"Aceptado: {valor}");
}
else
{
    Console.WriteLine("No válido");
}
```

Salida:

```text
Aceptado: 12
```

</details>

### Ejercicio 3: suma recursiva

Calcula con recursión la suma de los números del 1 a `n`.

<details><summary>Ver solución</summary>

```csharp
int SumaHasta(int n) => n <= 0 ? 0 : n + SumaHasta(n - 1);

Console.WriteLine(SumaHasta(100));
```

Salida:

```text
5050
```

</details>
