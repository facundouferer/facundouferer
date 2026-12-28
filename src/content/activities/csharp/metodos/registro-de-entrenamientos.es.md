---
course: 'csharp'
lesson: 'metodos'
slug: 'registro-de-entrenamientos'
title: 'Registro de entrenamientos'
description: 'Programa que registra actividades con métodos que usan parámetros opcionales, ref y out.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Dividir un programa en métodos con una sola responsabilidad.'
  - 'Acumular con ref y devolver dos resultados con out.'
  - 'Usar parámetros opcionales y argumentos con nombre.'
requirements:
  - 'Escribe Puntos(minutos, intensidad = 1), que devuelve minutos por intensidad.'
  - 'Escribe Registrar, que recibe actividad, minutos, un acumulado por ref e intensidad opcional, suma los minutos y muestra la línea de la actividad.'
  - 'Escribe Separar, que convierte minutos totales en horas y minutos mediante dos parámetros out.'
  - 'Registra Trote 35 min, Bicicleta 80 min y Natación 45 min con intensidad 3, pasada por nombre.'
  - 'Los tres métodos son static.'
  - 'La salida coincide exactamente con la del ejemplo.'
exampleOutput: |
  $ dotnet run entrenos.cs
  Trote: 35 min, 35 puntos
  Bicicleta: 80 min, 80 puntos
  Natación: 45 min, 135 puntos
  Tiempo total: 2 h 40 min
extensionChallenges:
  - 'Agrega un método que devuelva la actividad más larga de dos.'
  - 'Registra una cuarta actividad y verifica el tiempo total.'
deliveryTips:
  - 'ref se escribe tanto en la declaración como en la llamada.'
  - 'Un método static no ve las variables del programa: todo entra por parámetros.'
---

## Contexto

Alguien que entrena quiere anotar cada sesión y saber cuánto tiempo sumó. La lógica repetida va en métodos.

## Consigna

1. Crea `entrenos.cs` a partir de este esqueleto:

   ```csharp
   int totalMinutos = 0;

   // llamadas a Registrar, Separar y la línea de tiempo total

   static int Puntos(int minutos, int intensidad = 1)
   {
       return 0; // completa
   }

   // Registrar y Separar
   ```

2. Ejecuta el programa desde la terminal:

   ```bash
   dotnet run entrenos.cs
   ```

3. Comprueba que 160 minutos se muestran como 2 h 40 min.

## Criterios de evaluación

- [ ] La salida coincide exactamente con la de ejemplo.
- [ ] Se usan ref, out, un parámetro opcional y un argumento con nombre.
- [ ] Los métodos son static y no dependen de variables externas.
