---
course: 'csharp'
lesson: 'introduccion-a-csharp-y-dotnet'
slug: 'autoevaluacion-introduccion-a-csharp-y-dotnet'
title: 'Autoevaluación: Introducción a C# y .NET'
description: 'Once preguntas sobre el lenguaje y la plataforma, el SDK, los proyectos y archivos sueltos, las instrucciones de nivel superior y la salida por consola.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 10
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál es la diferencia entre C# y .NET?'
    options:
      - id: 'a'
        text: 'C# es la plataforma que ejecuta programas y .NET es el lenguaje en que se escriben.'
      - id: 'b'
        text: 'C# es el lenguaje y .NET es la plataforma para construir y ejecutar los programas.'
      - id: 'c'
        text: 'Son dos nombres del mismo compilador, según el sistema operativo que se use.'
      - id: 'd'
        text: 'C# sirve solo para consola y .NET es el lenguaje para los demás programas.'
    correctOptionId: 'b'
    explanation: >-
      C# define las palabras y las reglas del código. .NET aporta el SDK, el
      runtime y las bibliotecas, y también lo usan otros lenguajes como F#.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué pieza de .NET necesitas para compilar tu propio código, además de ejecutarlo?'
    options:
      - id: 'a'
        text: 'Solo el runtime.'
      - id: 'b'
        text: 'Solo las bibliotecas.'
      - id: 'c'
        text: 'El SDK.'
      - id: 'd'
        text: 'La compilación Native AOT.'
    correctOptionId: 'c'
    explanation: >-
      El SDK trae el comando `dotnet`, el compilador y las plantillas. Con solo
      el runtime puedes ejecutar programas ya compilados, pero no compilarlos.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'El compilador de C# produce primero un lenguaje intermedio (IL), que el runtime convierte en código de máquina mientras el programa se ejecuta.'
    correctAnswer: true
    explanation: >-
      Ese paso intermedio es el que permite que el mismo código funcione en
      Windows, macOS y Linux. Native AOT es la alternativa que genera código de
      máquina al publicar.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué hace el comando `dotnet new console -o Saludo`?'
    options:
      - id: 'a'
        text: 'Crea la carpeta `Saludo` con un proyecto de consola.'
      - id: 'b'
        text: 'Compila y ejecuta el proyecto llamado `Saludo`.'
      - id: 'c'
        text: 'Ejecuta un archivo suelto llamado `Saludo.cs`.'
      - id: 'd'
        text: 'Instala el SDK dentro de la carpeta `Saludo`.'
    correctOptionId: 'a'
    explanation: >-
      `dotnet new console` genera el proyecto, con `Saludo.csproj` y
      `Program.cs`. Para compilar y ejecutar se usa `dotnet run` dentro de esa
      carpeta.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Desde .NET 10, para ejecutar `app.cs` primero tienes que crear un proyecto con su archivo `.csproj`.'
    correctAnswer: false
    explanation: >-
      `dotnet run app.cs` ejecuta el archivo directamente; el SDK arma un
      proyecto temporal por detrás. Si el programa crece, se puede convertir con
      `dotnet project convert app.cs`.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "Sol y luna.\nFin"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Console.Write("Sol ");
      Console.Write("y ");
      Console.WriteLine("luna.");
      Console.WriteLine("Fin");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Sol`, `y`, `luna.` y `Fin`, en cuatro líneas.'
      - id: 'b'
        text: '`Sol y luna. Fin`, en una sola línea.'
      - id: 'c'
        text: '`Sol y` en la primera línea y `luna. Fin` en la segunda.'
      - id: 'd'
        text: '`Sol y luna.` en la primera línea y `Fin` en la segunda.'
    correctOptionId: 'd'
    explanation: >-
      `Write` no salta de línea, así que las tres primeras cadenas quedan
      juntas. El `WriteLine` de `"luna."` solo entonces pasa a la línea siguiente.
  - kind: 'single-choice'
    id: 'q7'
    # check: error "CS0103"
    prompt: 'Este programa no compila. ¿Por qué?'
    code: |-
      console.WriteLine("Hola");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Porque falta declarar un método `Main`.'
      - id: 'b'
        text: 'Porque falta escribir `using System;`.'
      - id: 'c'
        text: 'Porque C# distingue mayúsculas: es `Console`.'
      - id: 'd'
        text: 'Porque el texto necesita comillas simples.'
    correctOptionId: 'c'
    explanation: >-
      `console` y `Console` son nombres distintos. `Main` lo genera el
      compilador con las instrucciones de nivel superior, los proyectos nuevos
      tienen `using` implícitos y el texto va entre comillas dobles.
  - kind: 'true-false'
    id: 'q8'
    # check: error "CS1012"
    prompt: 'Este programa compila sin errores.'
    code: |-
      Console.WriteLine('Buenos días');
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Las comillas simples son para un solo carácter. Un texto, o cadena, va
      entre comillas dobles.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "dos\ncinco"
    prompt: '¿Qué muestra este programa?'
    code: |-
      // Console.WriteLine("uno");
      Console.WriteLine("dos");
      /* Console.WriteLine("tres");
      Console.WriteLine("cuatro"); */
      Console.WriteLine("cinco");
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`dos` y `cinco`'
      - id: 'b'
        text: '`dos`, `cuatro` y `cinco`'
      - id: 'c'
        text: '`uno`, `dos` y `cinco`'
      - id: 'd'
        text: '`dos`, `tres`, `cuatro` y `cinco`'
    correctOptionId: 'a'
    explanation: >-
      `//` comenta el resto de la línea y `/* ... */` comenta todo lo que queda
      entre ambas marcas, aunque ocupe varias líneas. El compilador lo ignora.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Con instrucciones de nivel superior el programa no tiene punto de entrada, porque no escribes `Main`.'
    correctAnswer: false
    explanation: >-
      El punto de entrada sigue siendo `Main`: el compilador lo genera por ti a
      partir de las instrucciones del archivo.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Ejecutas `dotnet run` y el SDK responde que no encuentra ningún proyecto. ¿Cuál es la causa más probable?'
    options:
      - id: 'a'
        text: 'Instalaste el SDK en lugar del runtime.'
      - id: 'b'
        text: 'Estás fuera de la carpeta que contiene el `.csproj`.'
      - id: 'c'
        text: 'Falta un punto y coma en `Program.cs`.'
      - id: 'd'
        text: 'Escribiste un comentario en `Program.cs`.'
    correctOptionId: 'b'
    explanation: >-
      `dotnet run` busca un `.csproj` en la carpeta actual. Un punto y coma
      faltante es un error de compilación (`CS1002`), que aparece cuando el
      proyecto ya fue encontrado.
---
