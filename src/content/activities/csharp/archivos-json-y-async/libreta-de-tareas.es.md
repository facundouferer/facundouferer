---
course: 'csharp'
lesson: 'archivos-json-y-async'
slug: 'libreta-de-tareas'
title: 'Libreta de tareas del hogar'
description: 'Programa que guarda tareas en un archivo JSON, las vuelve a leer y prepara recordatorios de forma asíncrona.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 60
objectives:
  - 'Guardar y recuperar objetos como JSON.'
  - 'Usar await con las versiones asíncronas de File.'
  - 'Lanzar varias tareas y esperarlas con Task.WhenAll.'
requirements:
  - 'record Tarea(string Titulo, int Minutos, bool Hecha). Las tareas son: Regar las plantas, 10, false; Pagar la luz, 5, true; Llamar al taller, 15, false.'
  - 'Crea la carpeta datos y guarda la lista serializada en datos/tareas.json con WriteAllTextAsync, armando la ruta con Path.Combine.'
  - 'Lee el archivo, deserializa (usa una lista vacía si el resultado es null) y muestra cuántas tareas hay.'
  - 'Muestra cuántas están pendientes y la suma de sus minutos.'
  - 'Con un método async que espere Task.Delay, genera un recordatorio por cada pendiente y espéralos con Task.WhenAll.'
  - 'Al final serializa la primera tarea leída. La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run
  Tareas guardadas: 3
  Pendientes: 2 (25 min)
  Recordatorio: Regar las plantas
  Recordatorio: Llamar al taller
  {"Titulo":"Regar las plantas","Minutos":10,"Hecha":false}
extensionChallenges:
  - 'Captura JsonException y muestra un mensaje si el archivo está dañado.'
  - 'Usa JsonSerializerOptions con CamelCase y observa el cambio en el JSON.'
deliveryTips:
  - 'WhenAll devuelve los resultados en el orden de las tareas, aunque terminen en otro orden.'
  - 'Usa un proyecto de consola: allí la serialización de records funciona sin configuración extra.'
---

## Contexto

Una familia anota las tareas del hogar y quiere conservarlas entre una ejecución y otra, con recordatorios para las que faltan.

## Consigna

1. Crea el proyecto y reemplaza `Program.cs` por este esqueleto:

   ```csharp
   using System.Text.Json;

   string ruta = Path.Combine("datos", "tareas.json");

   // crea la carpeta, guarda, lee y resume

   // recordatorios con Task.WhenAll

   record Tarea(string Titulo, int Minutos, bool Hecha);
   ```

2. Crea el proyecto antes de editar y ejecútalo desde su carpeta:

   ```bash
   dotnet new console -o Libreta
   cd Libreta
   dotnet run
   ```

3. Abre `datos/tareas.json` y compara su contenido con la lista.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] El archivo se escribe y se lee con await.
- [ ] No se usa .Result ni .Wait().
