---
title: 'Introducción a C# y .NET'
course: 'csharp'
slug: 'introduccion-a-csharp-y-dotnet'
description: 'Qué es C#, qué es .NET, cómo instalar el SDK y cómo escribir y ejecutar tu primer programa con instrucciones de nivel superior.'
order: 1
lang: 'es'
published: true
---

Esta es la primera lección del curso, así que no hay una anterior que repasar. El problema que resolvemos aquí es el primero de todos: pasar de un archivo de texto con instrucciones a un programa que la computadora ejecuta. Para eso necesitas saber qué es **C#**, qué es **.NET** y qué herramientas intervienen.

## Objetivos

- Distinguir el lenguaje C# de la plataforma .NET.
- Instalar el SDK y comprobar que funciona.
- Crear y ejecutar un proyecto de consola.
- Ejecutar un único archivo con `dotnet run`.
- Entender las instrucciones de nivel superior y qué es `Main`.

## C# y .NET no son lo mismo

**C#** es el lenguaje: las palabras, la puntuación y las reglas con las que escribes programas. **.NET** es la plataforma que permite construirlos y ejecutarlos. Incluye tres piezas que conviene nombrar:

| Pieza | Qué hace |
| --- | --- |
| SDK | Herramientas para desarrollar: el comando `dotnet`, el compilador y las plantillas |
| Runtime | El entorno que ejecuta el programa y administra la memoria |
| Bibliotecas | Código ya hecho: consola, archivos, colecciones, fechas y mucho más |

El compilador no traduce tu código directamente a instrucciones del procesador. Primero produce un **lenguaje intermedio** (IL), y el runtime lo convierte en código de máquina mientras el programa se ejecuta. Por eso el mismo código funciona en Windows, macOS y Linux. También existe la compilación anticipada (Native AOT), que genera código de máquina al publicar.

Además de C#, otros lenguajes, como F#, usan la misma plataforma.

## Instalar el SDK

Este curso usa **C# 14** con **.NET 10** o una versión posterior. Descarga el SDK desde [dotnet.microsoft.com/download](https://dotnet.microsoft.com/download), o usa el gestor de paquetes de tu sistema:

```bash
# Windows
winget install Microsoft.DotNet.SDK.10

# macOS con Homebrew
brew install --cask dotnet-sdk

# Ubuntu (versiones recientes)
sudo apt install dotnet-sdk-10.0
```

Abre una terminal nueva y verifica la instalación:

```bash
dotnet --version
```

Debe aparecer un número que empiece con `10` o uno mayor.

## Tu primer proyecto

Un **proyecto** es una carpeta con el código y la configuración del programa. Créalo así:

```bash
dotnet new console -o Saludo
cd Saludo
dotnet run
```

El primer comando genera la carpeta `Saludo` con dos archivos importantes: `Saludo.csproj`, que describe el proyecto (versión de .NET y opciones), y `Program.cs`, que contiene el código. `dotnet run` compila y ejecuta. La plantilla muestra `Hello, World!`.

Reemplaza el contenido de `Program.cs` por esto:

```csharp
// Mi primer programa
Console.WriteLine("Hola, mundo");
Console.WriteLine("Estoy aprendiendo C#");
```

Salida:

```text
Hola, mundo
Estoy aprendiendo C#
```

- `Console` representa la terminal.
- `WriteLine` escribe un texto y pasa a la línea siguiente.
- El texto va entre comillas dobles y se llama **cadena**.
- Cada instrucción termina en punto y coma.
- Lo que sigue a `//` es un **comentario**: el compilador lo ignora. Para varias líneas se usa `/* ... */`.

C# distingue mayúsculas de minúsculas: `console.writeline` no compila.

`Console.Write`, sin `Line`, no salta de línea:

```csharp
Console.Write("Uno, ");
Console.Write("dos ");
Console.WriteLine("y tres.");
Console.WriteLine("Fin.");
```

Salida:

```text
Uno, dos y tres.
Fin.
```

## Ejecutar un solo archivo

Desde .NET 10 no hace falta crear un proyecto para probar una idea. Guarda el código en un archivo, por ejemplo `app.cs`, y ejecútalo:

```bash
dotnet run app.cs
```

El SDK arma por detrás un proyecto temporal. Es ideal para los ejemplos de este curso. Cuando un programa crece y tiene varios archivos, conviene un proyecto; puedes convertir un archivo en proyecto con `dotnet project convert app.cs`.

## Instrucciones de nivel superior y `Main`

Todo programa necesita un **punto de entrada**: el lugar donde comienza la ejecución. En C# ese punto es un método llamado `Main`. En los ejemplos anteriores no aparece porque usaste **instrucciones de nivel superior**: escribes las instrucciones directamente en el archivo y el compilador genera `Main` por ti. Solo un archivo del proyecto puede tenerlas, y se ejecutan de arriba hacia abajo.

En proyectos y tutoriales verás la forma explícita. No necesitas escribirla todavía; `class` y `static` se explican en las lecciones de clases y métodos:

```csharp
class Program
{
    static void Main()
    {
        Console.WriteLine("Hola desde Main");
    }
}
```

Salida:

```text
Hola desde Main
```

Las llaves `{ }` delimitan bloques de código. Ambas formas producen el mismo tipo de programa.

Otro detalle: `Console` pertenece al espacio de nombres `System`. Los proyectos nuevos tienen activados los `using` implícitos, que agregan los espacios de nombres más comunes; por eso no escribes `using System;`.

## Errores comunes

- **Olvidar el punto y coma.** El compilador muestra el error `CS1002: ; expected` con la línea afectada.
- **Escribir `console` en minúscula.** El nombre correcto es `Console`.
- **Usar comillas simples para texto.** `'Hola'` no compila: las comillas simples son para un solo carácter.
- **Ejecutar `dotnet run` fuera de la carpeta del proyecto.** El SDK no encuentra ningún `.csproj`.
- **Confundir SDK con runtime.** Con solo el runtime puedes ejecutar programas, pero no compilarlos.

## Resumen

- C# es el lenguaje; .NET es la plataforma con SDK, runtime y bibliotecas.
- `dotnet new console` crea un proyecto y `dotnet run` lo compila y ejecuta.
- Desde .NET 10, `dotnet run app.cs` ejecuta un solo archivo.
- Las instrucciones de nivel superior evitan escribir `Main`, que sigue siendo el punto de entrada.
- `Console.WriteLine` salta de línea; `Console.Write` no.

## Ejercicios prácticos

### Ejercicio 1: tu presentación

Muestra en tres líneas tu nombre (o uno inventado), tu ciudad y por qué quieres aprender C#.

<details><summary>Ver solución</summary>

```csharp
Console.WriteLine("Me llamo Ana.");
Console.WriteLine("Vivo en Quito.");
Console.WriteLine("Quiero crear aplicaciones con C#.");
```

</details>

### Ejercicio 2: una línea, varias instrucciones

Muestra `C# corre sobre .NET` usando tres instrucciones distintas, sin que aparezcan saltos de línea intermedios.

<details><summary>Ver solución</summary>

```csharp
Console.Write("C# ");
Console.Write("corre sobre ");
Console.WriteLine(".NET");
```

Salida:

```text
C# corre sobre .NET
```

</details>

### Ejercicio 3: corrige el programa

Este programa tiene tres errores. Corrígelos.

<!-- check: skip -->

```csharp
console.WriteLine("Inicio")
Console.WriteLine('Fin');
```

<details><summary>Ver solución</summary>

El bloque anterior está mal a propósito: `console` debe empezar con mayúscula, falta el punto y coma en la primera línea y el texto va entre comillas dobles.

```csharp
Console.WriteLine("Inicio");
Console.WriteLine("Fin");
```

</details>
