---
title: 'Bucles'
course: 'csharp'
slug: 'bucles'
description: 'Repite instrucciones con while, do while, for y foreach, controla el flujo con break y continue y evita los ciclos infinitos.'
order: 5
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/condicionales-y-switch) tu programa aprendió a elegir un camino. Todavía no puede **repetir**: para mostrar cien líneas habría que escribir cien instrucciones. Los bucles resuelven eso.

## Objetivos

- Repetir con `while` y `do while`.
- Contar con `for`.
- Recorrer los caracteres de un texto con `foreach`.
- Acumular resultados y anidar bucles.
- Interrumpir o saltar iteraciones con `break` y `continue`.

## `while`

Repite mientras la condición sea verdadera. La comprueba **antes** de cada vuelta, así que puede no ejecutarse nunca:

```csharp
int contador = 1;

while (contador <= 3)
{
    Console.WriteLine($"Vuelta {contador}");
    contador++;
}
```

Salida:

```text
Vuelta 1
Vuelta 2
Vuelta 3
```

Algo dentro del bucle debe acercar la condición a `false`. Si olvidas `contador++`, el programa no termina; en la terminal lo detienes con `Ctrl+C`.

## `do while`

Comprueba la condición **después**, por lo que se ejecuta al menos una vez. Es natural para pedir un dato hasta que sea válido:

<!-- check: stdin "abc\n-5\n8\n" -->

```csharp
int edad;
bool valida;

do
{
    Console.WriteLine("Edad:");
    valida = int.TryParse(Console.ReadLine(), out edad) && edad > 0;
}
while (!valida);

Console.WriteLine($"Edad registrada: {edad}");
```

Salida:

```text
Edad:
Edad:
Edad:
Edad registrada: 8
```

## `for`

Reúne en una línea el inicio, la condición y el avance. Úsalo cuando cuentas:

```csharp
int suma = 0;

for (int i = 1; i <= 5; i++)
{
    suma += i;
}

Console.WriteLine($"Suma: {suma}");

for (int i = 10; i > 0; i -= 3)
{
    Console.Write($"{i} ");
}
Console.WriteLine();
```

Salida:

```text
Suma: 15
10 7 4 1 
```

La variable `i` solo existe dentro de su bucle. `suma` es un **acumulador**: se inicializa antes y se actualiza en cada vuelta.

## `foreach`

Recorre uno a uno los elementos de una secuencia sin manejar índices. Una cadena es una secuencia de `char`:

```csharp
string palabra = "programa";
int vocales = 0;

foreach (char letra in palabra)
{
    if (letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u')
    {
        vocales++;
    }
}

Console.WriteLine($"Vocales: {vocales}");
```

Salida:

```text
Vocales: 3
```

La variable del `foreach` es de solo lectura. En la lección de arreglos lo usarás con colecciones de datos.

## `break` y `continue`

`continue` salta a la siguiente vuelta; `break` sale del bucle:

```csharp
for (int n = 1; n <= 20; n++)
{
    if (n % 2 == 0)
    {
        continue;
    }
    if (n > 7)
    {
        break;
    }
    Console.WriteLine(n);
}
```

Salida:

```text
1
3
5
7
```

## Bucles anidados

Un bucle puede contener otro. El interior completa todas sus vueltas por cada vuelta del exterior:

```csharp
for (int fila = 1; fila <= 3; fila++)
{
    for (int columna = 1; columna <= fila; columna++)
    {
        Console.Write('*');
    }
    Console.WriteLine();
}
```

Salida:

```text
*
**
***
```

Un `break` dentro del bucle interior solo sale de ese bucle.

## Elegir y seguir un bucle

A veces no sabes cuántas vueltas habrá, pero sí cuándo parar. Este bucle separa las cifras de un número: `% 10` obtiene la última y `/= 10` la elimina.

```csharp
int numero = 4825;
int suma = 0;

while (numero > 0)
{
    int digito = numero % 10;
    suma += digito;
    Console.WriteLine($"{digito} -> {suma}");
    numero /= 10;
}
```

Salida:

```text
5 -> 5
2 -> 7
8 -> 15
4 -> 19
```

Para entender un bucle, anota en una tabla el valor de cada variable al final de cada vuelta, como hace aquí `Console.WriteLine`. Es la forma más rápida de encontrar un error por uno.

Como guía para elegir:

| Situación | Bucle |
| --- | --- |
| Conoces la cantidad de vueltas | `for` |
| Repites mientras algo se cumpla | `while` |
| El cuerpo debe ejecutarse al menos una vez | `do while` |
| Visitas cada elemento de una secuencia | `foreach` |

Todos pueden expresar lo mismo; elige el que haga más evidente la intención. Piensa siempre en los casos límite: ¿qué ocurre si la condición es falsa desde el principio? Con `numero` igual a `0`, este bucle no entra y la suma queda en `0`, que es el resultado correcto.

## Errores comunes

- **Ciclos infinitos** por no modificar la variable de la condición.
- **Errar por uno** (`<` frente a `<=`): revisa la primera y la última vuelta.
- **Declarar el acumulador dentro del bucle**, con lo que se reinicia en cada vuelta.
- **Poner `;` después del `for`:** el cuerpo queda vacío.
- **Usar `double` como contador** y comparar con `==`: la aproximación puede impedir que termine.

## Resumen

- `while` comprueba antes; `do while`, después.
- `for` es ideal para contar.
- `foreach` recorre secuencias sin índices.
- `break` sale del bucle y `continue` pasa a la siguiente vuelta.
- Los acumuladores se declaran fuera del bucle.

## Ejercicios prácticos

### Ejercicio 1: tabla de multiplicar

Muestra la tabla del 7, del 1 al 5.

<details><summary>Ver solución</summary>

```csharp
for (int i = 1; i <= 5; i++)
{
    Console.WriteLine($"7 x {i} = {7 * i}");
}
```

Salida:

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
```

</details>

### Ejercicio 2: sumar hasta cero

Lee enteros hasta recibir un `0` y muestra la suma.

<details><summary>Ver solución</summary>

<!-- check: stdin "4\n6\n10\n0\n" -->

```csharp
int suma = 0;
int numero;

do
{
    int.TryParse(Console.ReadLine(), out numero);
    suma += numero;
}
while (numero != 0);

Console.WriteLine($"Total: {suma}");
```

Salida:

```text
Total: 20
```

Si la línea no es un número, `numero` queda en `0` y el bucle termina.

</details>

### Ejercicio 3: números primos

Muestra los números primos entre 2 y 20.

<details><summary>Ver solución</summary>

```csharp
for (int n = 2; n <= 20; n++)
{
    bool primo = true;
    for (int d = 2; d * d <= n; d++)
    {
        if (n % d == 0)
        {
            primo = false;
            break;
        }
    }
    if (primo)
    {
        Console.Write($"{n} ");
    }
}
Console.WriteLine();
```

Salida:

```text
2 3 5 7 11 13 17 19 
```

</details>
