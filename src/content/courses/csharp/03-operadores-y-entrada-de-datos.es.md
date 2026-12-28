---
title: 'Operadores y entrada de datos'
course: 'csharp'
slug: 'operadores-y-entrada-de-datos'
description: 'Calcula y compara con los operadores de C#, respeta su precedencia y lee datos del teclado con ReadLine, Parse y TryParse.'
order: 3
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/variables-y-tipos) guardaste datos escritos en el propio código. Falta lo que hace interactivo a un programa: **pedir datos** a quien lo usa y **operar** con ellos.

## Objetivos

- Usar operadores aritméticos, de asignación, de comparación y lógicos.
- Predecir la división entera y el resto.
- Controlar la precedencia con paréntesis.
- Leer texto con `Console.ReadLine`.
- Convertir ese texto en números con `Parse` y `TryParse`.

## Aritmética

Los operadores son `+`, `-`, `*`, `/` y `%` (resto de la división). Cuando ambos operandos son enteros, `/` hace **división entera**:

```csharp
int a = 17;
int b = 5;

Console.WriteLine(a + b);
Console.WriteLine(a - b);
Console.WriteLine(a * b);
Console.WriteLine(a / b);
Console.WriteLine(a % b);
Console.WriteLine((double)a / b);
```

Salida:

```text
22
12
85
3
2
3.4
```

Basta con que un operando sea `double` para obtener decimales. El resto sirve, por ejemplo, para saber si un número es par (`n % 2` vale `0`) o para separar minutos y segundos.

Con cadenas, `+` une textos: `"Ho" + "la"` produce `"Hola"`.

## Asignación compuesta, incremento y límites

`total += 5` equivale a `total = total + 5`; existen también `-=`, `*=`, `/=` y `%=`. `++` y `--` suman o restan uno.

```csharp
int puntos = 10;
puntos += 5;
puntos *= 2;
puntos++;
Console.WriteLine(puntos);

int maximo = int.MaxValue;
maximo++;
Console.WriteLine(maximo);
```

Salida:

```text
31
-2147483648
```

La segunda salida muestra un **desbordamiento**: al pasar del máximo, el valor da la vuelta sin avisar. Si los números pueden ser grandes, usa `long`; `decimal`, en cambio, detiene el programa con un error cuando se desborda.

## Comparar y combinar

Las comparaciones (`==`, `!=`, `<`, `>`, `<=`, `>=`) producen un `bool`. Los operadores lógicos combinan valores booleanos:

- `&&` (y): verdadero si ambos lo son.
- `||` (o): verdadero si al menos uno lo es.
- `!` (no): invierte el valor.

```csharp
int edad = 20;
bool tieneEntrada = false;

Console.WriteLine(edad >= 18);
Console.WriteLine(edad >= 18 && tieneEntrada);
Console.WriteLine(edad >= 18 || tieneEntrada);
Console.WriteLine(!tieneEntrada);
```

Salida:

```text
True
False
True
True
```

`&&` y `||` usan **cortocircuito**: si el primer operando ya decide el resultado, el segundo no se evalúa. Así, `divisor != 0 && 10 / divisor > 1` nunca divide entre cero.

## Precedencia

`*`, `/` y `%` se resuelven antes que `+` y `-`; luego vienen las comparaciones, después `&&` y por último `||`. Cuando haya dudas, usa paréntesis:

```csharp
Console.WriteLine(2 + 3 * 4);
Console.WriteLine((2 + 3) * 4);
```

Salida:

```text
14
20
```

## Leer desde el teclado

`Console.ReadLine()` espera a que se escriba una línea y la devuelve como texto. Su tipo es `string?`: el signo `?` indica que puede no haber texto (`null`), por ejemplo si la entrada se cierra. Con `??` das un valor de reemplazo: `?? ""` usa una cadena vacía en ese caso. La nulabilidad se estudia a fondo en la lección «Excepciones y nulabilidad».

<!-- check: stdin "Lucía\n" -->

```csharp
Console.Write("¿Cómo te llamas? ");
string nombre = Console.ReadLine() ?? "";
Console.WriteLine($"Hola, {nombre}.");
```

Salida:

```text
¿Cómo te llamas? Hola, Lucía.
```

La salida no muestra lo que se tecleó porque los ejemplos se ejecutan con la entrada redirigida; en tu terminal verás tu texto y el salto de línea.

## Convertir texto en números

`int.Parse` y `decimal.Parse` convierten una cadena. Si el texto no es un número válido, el programa se detiene con un error:

<!-- check: stdin "3\n2.50\n" -->

```csharp
int cantidad = int.Parse(Console.ReadLine() ?? "0");
decimal precio = decimal.Parse(Console.ReadLine() ?? "0");

Console.WriteLine($"Total: {cantidad * precio:F2}");
```

Salida:

```text
Total: 7.50
```

Como el formato de los números depende de la cultura, en una computadora con coma decimal tendrías que escribir `2,50`.

Para entradas que pueden venir mal, usa `TryParse`. Devuelve `true` o `false` según haya podido convertir, y entrega el número a través de un parámetro marcado con `out`: una variable que el propio método rellena. Si falla, queda en `0`. No detiene el programa.

<!-- check: stdin "abc\n" -->

```csharp
string texto = Console.ReadLine() ?? "";
bool esNumero = int.TryParse(texto, out int numero);

Console.WriteLine($"Conversión correcta: {esNumero}");
Console.WriteLine($"Valor obtenido: {numero}");
```

Salida:

```text
Conversión correcta: False
Valor obtenido: 0
```

En la próxima lección usarás ese `bool` para decidir qué hacer.

## Errores comunes

- **Esperar decimales de una división entera.** `7 / 2` es `3`; `7 / 2.0` es `3.5`.
- **Confundir `=` con `==`.** El primero asigna; el segundo compara.
- **Sumar entradas sin convertirlas.** `"2" + "3"` produce `"23"`.
- **Usar `Parse` con datos sin controlar.** Prefiere `TryParse`.
- **Dividir un entero entre cero.** El programa se detiene con un error.

## Resumen

- La división entre enteros descarta la parte decimal; `%` da el resto.
- Las comparaciones producen `bool` y `&&`/`||` cortocircuitan.
- Los paréntesis hacen visible el orden de evaluación.
- `ReadLine` devuelve `string?`; `?? ""` cubre la ausencia de texto.
- `TryParse` informa si la conversión funcionó.

## Ejercicios prácticos

### Ejercicio 1: segundos a minutos

Lee una cantidad de segundos y muestra cuántos minutos y segundos representa.

<details><summary>Ver solución</summary>

<!-- check: stdin "200\n" -->

```csharp
int total = int.Parse(Console.ReadLine() ?? "0");
int minutos = total / 60;
int segundos = total % 60;

Console.WriteLine($"{minutos} min {segundos} s");
```

Salida:

```text
3 min 20 s
```

</details>

### Ejercicio 2: precio con descuento

Lee un precio y un porcentaje de descuento y muestra el precio final con dos decimales.

<details><summary>Ver solución</summary>

<!-- check: stdin "80\n15\n" -->

```csharp
decimal precio = decimal.Parse(Console.ReadLine() ?? "0");
decimal porcentaje = decimal.Parse(Console.ReadLine() ?? "0");
decimal final = precio - precio * porcentaje / 100m;

Console.WriteLine($"Precio final: {final:F2}");
```

Salida:

```text
Precio final: 68.00
```

</details>

### Ejercicio 3: ¿está en el intervalo?

Lee un entero y muestra si es un número válido y si además está entre 1 y 10, sin usar estructuras de decisión.

<details><summary>Ver solución</summary>

<!-- check: stdin "7\n" -->

```csharp
bool valido = int.TryParse(Console.ReadLine(), out int n);
bool enRango = valido && n >= 1 && n <= 10;

Console.WriteLine($"Válido: {valido}");
Console.WriteLine($"En rango: {enRango}");
```

Salida:

```text
Válido: True
En rango: True
```

`TryParse` acepta directamente el `string?` de `ReadLine`: si es `null`, devuelve `false`.

</details>
