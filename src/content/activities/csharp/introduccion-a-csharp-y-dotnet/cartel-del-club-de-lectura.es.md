---
course: 'csharp'
lesson: 'introduccion-a-csharp-y-dotnet'
slug: 'cartel-del-club-de-lectura'
title: 'Cartel del club de lectura'
description: 'Programa que muestra en la consola el cartel de un club de lectura combinando Write y WriteLine.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 25
objectives:
  - 'Escribir y ejecutar un programa de un solo archivo con instrucciones de nivel superior.'
  - 'Elegir entre Console.Write y Console.WriteLine según se quiera saltar de línea.'
  - 'Mostrar comillas dentro de una cadena.'
requirements:
  - 'El programa empieza con un comentario que dice para qué sirve.'
  - 'Muestra tres líneas de encabezado: una fila de 30 signos =, la línea con dos espacios seguidos de Club de lectura "Capítulo" y otra fila de 30 signos =.'
  - 'Las líneas Próximo encuentro y Lugar se arman cada una con un Console.Write para la etiqueta y un Console.WriteLine para el dato.'
  - 'Termina con la línea ¡Te esperamos!'
  - 'La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run cartel.cs
  ==============================
    Club de lectura "Capítulo"
  ==============================
  Próximo encuentro: jueves a las 19
  Lugar: biblioteca del barrio
  ¡Te esperamos!
extensionChallenges:
  - 'Agrega una línea con el libro del mes usando dos instrucciones Write y una WriteLine.'
  - 'Convierte el archivo en un proyecto con dotnet project convert cartel.cs y ejecútalo con dotnet run.'
deliveryTips:
  - 'Dentro de una cadena, una comilla doble se escribe como \" para que no cierre el texto.'
  - 'Cuenta los signos = y los espacios: la salida debe coincidir carácter por carácter.'
---

## Contexto

El club de lectura del barrio anuncia sus encuentros con un cartel de texto. Vas a escribirlo como un programa de consola, para que cambiar la fecha sea tan simple como editar una línea.

## Consigna

1. Crea el archivo `cartel.cs` a partir de este esqueleto:

   ```csharp
   // (describe aquí qué hace el programa)
   Console.WriteLine("==============================");

   // título del club

   // próximo encuentro y lugar (Write + WriteLine)

   // despedida
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run cartel.cs
   ```

3. Compara tu salida con la de ejemplo, línea por línea.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Las etiquetas y sus datos se escriben con Write seguido de WriteLine.
- [ ] El archivo tiene al menos un comentario y compila sin errores.
