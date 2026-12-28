---
title: 'Excepciones y nulabilidad'
course: 'csharp'
slug: 'excepciones-y-nulabilidad'
description: 'Maneja errores con try, catch, finally y throw, libera recursos con using y evita referencias nulas con los tipos anulables de C#.'
order: 10
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/herencia-e-interfaces) diseñaste jerarquías y contratos. En varias lecciones apareció la frase «el programa se detiene con un error» y el `?` de `string?`. Ahora resolvemos las dos cosas: **qué hacer cuando algo falla** y **cómo expresar que un valor puede faltar**.

## Objetivos

- Capturar excepciones con `try`, `catch` y `finally`.
- Lanzar excepciones propias y de la plataforma con `throw`.
- Liberar recursos con `using`.
- Usar tipos anulables y los operadores `?.`, `??` y `??=`.

## Capturar excepciones

Una **excepción** es un objeto que describe un fallo. Si nadie la captura, el programa termina. El código riesgoso va en `try`, el manejo en `catch`:

```csharp
string[] entradas = ["12", "doce", "0"];

foreach (string texto in entradas)
{
    try
    {
        int divisor = int.Parse(texto);
        Console.WriteLine(120 / divisor);
    }
    catch (FormatException)
    {
        Console.WriteLine($"No es un número: {texto}");
    }
    catch (DivideByZeroException)
    {
        Console.WriteLine("No se puede dividir entre cero");
    }
    finally
    {
        Console.WriteLine("Intento terminado");
    }
}
```

Salida:

```text
10
Intento terminado
No es un número: doce
Intento terminado
No se puede dividir entre cero
Intento terminado
```

Captura **tipos concretos**, de lo más específico a lo más general. `finally` se ejecuta haya o no fallo. Para errores esperables, como texto mal escrito, sigue siendo mejor `TryParse`.

## Lanzar excepciones

Con `throw` avisas que no puedes cumplir lo que te pidieron. Los tipos `ArgumentException`, `ArgumentOutOfRangeException` e `InvalidOperationException` cubren los casos habituales, y puedes crear el tuyo heredando de `Exception`:

```csharp
var cuenta = new Cuenta(100m);

try
{
    cuenta.Retirar(250m);
}
catch (SaldoInsuficienteException e)
{
    Console.WriteLine(e.Message);
}

try
{
    cuenta.Retirar(-5m);
}
catch (ArgumentOutOfRangeException e)
{
    Console.WriteLine(e.ParamName);
}

class SaldoInsuficienteException : Exception
{
    public SaldoInsuficienteException(string mensaje) : base(mensaje)
    {
    }
}

class Cuenta
{
    private decimal saldo;

    public Cuenta(decimal inicial) => saldo = inicial;

    public void Retirar(decimal monto)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(monto);

        if (monto > saldo)
        {
            throw new SaldoInsuficienteException($"Saldo disponible: {saldo}");
        }
        saldo -= monto;
    }
}
```

Salida:

```text
Saldo disponible: 100
monto
```

`ThrowIfNegativeOrZero` es una ayuda que valida y lanza. Para **relanzar** dentro de un `catch` escribe `throw;`, que conserva el rastro original; `throw e;` lo reinicia. Un filtro como `catch (Exception e) when (e.Message.Contains("x"))` solo captura si la condición es verdadera.

## `using` e `IDisposable`

Algunos objetos tienen recursos que hay que liberar (archivos, conexiones). Implementan `IDisposable`, y `using` llama a `Dispose` al salir del bloque, incluso si hubo una excepción:

```csharp
using (var sesion = new Sesion("informe"))
{
    Console.WriteLine("Trabajando");
}
Console.WriteLine("Fuera del bloque");

class Sesion : IDisposable
{
    private readonly string nombre;

    public Sesion(string nombre)
    {
        this.nombre = nombre;
        Console.WriteLine($"Abre {nombre}");
    }

    public void Dispose() => Console.WriteLine($"Cierra {nombre}");
}
```

Salida:

```text
Abre informe
Trabajando
Cierra informe
Fuera del bloque
```

También existe la forma sin llaves, `using var sesion = ...;`, que libera al final del bloque actual.

## Tipos de referencia anulables

Con la nulabilidad activada, `string` significa «siempre hay texto» y `string?` «puede ser `null`». El compilador advierte si usas un valor que puede faltar sin comprobarlo. Estas son advertencias, no garantías en ejecución.

```csharp
string? apodo = null;

Console.WriteLine(apodo?.Length ?? 0);
apodo ??= "Sin apodo";
Console.WriteLine(apodo);

string? ciudad = Buscar("Ana");
if (ciudad is not null)
{
    Console.WriteLine(ciudad.ToUpper());
}
Console.WriteLine(Buscar("Eva") ?? "Desconocida");

string? Buscar(string nombre) => nombre == "Ana" ? "Cusco" : null;
```

Salida:

```text
0
Sin apodo
CUSCO
Desconocida
```

- `?.` accede solo si el objeto no es `null`.
- `??` da un valor alternativo.
- `??=` asigna solo si la variable es `null`.
- `is null` / `is not null` comprueban; tras comprobar, el compilador sabe que hay valor.

El operador `!` (`apodo!.Length`) le dice al compilador «confía en mí». Si te equivocas, obtienes un `NullReferenceException`; evítalo.

Los tipos de valor usan la misma sintaxis: `int? edad = null;`, con `edad.HasValue` y `edad.Value`.

## ¿Dónde capturar?

Captura una excepción solo donde puedas **hacer algo útil** con ella: pedir otro dato, usar un valor alternativo, agregar contexto o informar a quien usa el programa. Si un método no sabe cómo recuperarse, es mejor dejar que la excepción suba hasta quien lo llamó.

El objeto capturado ofrece información valiosa: `Message` describe el problema, `GetType().Name` indica su clase y `StackTrace` muestra la cadena de llamadas. Registra esos datos para depurar, pero no los muestres crudos a las personas usuarias. Cuando envuelvas una excepción en otra propia, pasa la original como segundo argumento del constructor base (`innerException`) para no perder la causa.

Distingue además los dos tipos de fallo. Los **errores de programación**, como un índice mal calculado o una referencia nula, se corrigen en el código. Las **situaciones esperables del entorno**, como un archivo que falta, se manejan con `catch`.

## Errores comunes

- **`catch` vacío:** oculta fallos.
- **Capturar `Exception` en todas partes:** perderás información sobre la causa.
- **Usar excepciones para el flujo normal** de un programa.
- **Silenciar advertencias de nulos con `!`.**
- **Olvidar `using`** en objetos `IDisposable`.

## Resumen

- `try`/`catch`/`finally` separan el camino normal del de error.
- `throw` rechaza pedidos inválidos; conserva el rastro con `throw;`.
- `using` libera recursos.
- `T?` indica que puede faltar un valor; `?.`, `??` y `??=` lo manejan.

## Ejercicios prácticos

### Ejercicio 1: posición inválida

Accede a la posición 5 de un arreglo de tres elementos y muestra un mensaje en lugar de fallar.

<details><summary>Ver solución</summary>

```csharp
int[] datos = [1, 2, 3];
int posicion = 5;

try
{
    Console.WriteLine(datos[posicion]);
}
catch (IndexOutOfRangeException)
{
    Console.WriteLine("Posición inválida");
}
```

Salida:

```text
Posición inválida
```

En código real, comprueba `posicion < datos.Length`: es más claro que capturar.

</details>

### Ejercicio 2: validar el nombre

Crea un método que lance `ArgumentException` si el nombre está vacío y captúrala.

<details><summary>Ver solución</summary>

```csharp
try
{
    Registrar("");
}
catch (ArgumentException e)
{
    Console.WriteLine(e.ParamName);
}

void Registrar(string nombre)
{
    ArgumentException.ThrowIfNullOrWhiteSpace(nombre);
    Console.WriteLine($"Registrado: {nombre}");
}
```

Salida:

```text
nombre
```

</details>

### Ejercicio 3: longitud segura

Muestra la longitud de un `string?` que vale `null`, o `-1` si falta.

<details><summary>Ver solución</summary>

```csharp
string? texto = null;
int largo = texto?.Length ?? -1;
Console.WriteLine(largo);
```

Salida:

```text
-1
```

</details>
