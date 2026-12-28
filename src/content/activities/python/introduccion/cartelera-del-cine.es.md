---
course: 'python'
lesson: 'introduccion'
slug: 'cartelera-del-cine'
title: 'Cartelera del cine'
description: 'Programa que muestra la cartelera de un cine usando solo print, sus opciones sep y end, y comentarios.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 20
objectives:
  - 'Mostrar texto en pantalla con varias llamadas a print.'
  - 'Controlar separadores y finales de línea con sep y end.'
  - 'Documentar el programa con comentarios.'
requirements:
  - 'El encabezado lleva el nombre del cine entre dos líneas de 30 signos igual.'
  - 'La fecha de estreno se muestra con un solo print a partir de tres cadenas separadas por barras.'
  - 'Los horarios se muestran en una línea, separados por una barra vertical con un espacio a cada lado.'
  - 'La salida coincide exactamente con la del ejemplo, incluida la línea en blanco.'
exampleOutput: |
  $ python3 programa.py
  ==============================
  CINE CENTRAL
  ==============================
  Película: El viaje
  Estreno: 15/03/2027
  Funciones: 18:00 | 20:30 | 23:00

  ¡Te esperamos!
extensionChallenges:
  - 'Agrega una segunda película con sus propios horarios.'
  - 'Escribe las dos líneas de signos igual con un estilo distinto y observa qué cambia.'
deliveryTips:
  - 'Si algo sale en una línea aparte y debía ir junto, revisa el valor de end.'
  - 'Un print() vacío produce la línea en blanco.'
---

## Contexto

Un cine pequeño quiere mostrar su cartelera en la terminal. No hace falta calcular nada: el desafío es que el texto salga con el formato pedido.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   # Cartelera del cine
   # 1. encabezado
   # 2. película y fecha de estreno
   # 3. horarios
   # 4. línea en blanco y despedida
   ```

2. Ejecútalo con:

   ```bash
   python3 programa.py
   ```

3. Compara tu salida, línea por línea, con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] La fecha se arma con `sep` y los horarios también.
- [ ] Al menos una línea usa `end` para continuar en la misma línea.
- [ ] El archivo tiene comentarios que explican cada parte.
