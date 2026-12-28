---
course: 'python'
lesson: 'operadores-y-entrada-de-datos'
slug: 'division-de-la-cuenta'
title: 'Dividir la cuenta'
description: 'Programa que pide el total de una cuenta y la cantidad de personas, suma la propina y reparte con división entera y resto.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 30
objectives:
  - 'Leer datos con input y convertirlos a enteros.'
  - 'Repartir una cantidad con los operadores // y %.'
  - 'Obtener un booleano a partir de una comparación.'
requirements:
  - 'Pide el total y la cantidad de personas como números enteros.'
  - 'La propina es el 10 % del total, calculada con división entera.'
  - 'Muestra cuánto paga cada persona y cuánto falta repartir.'
  - 'La última línea muestra el resultado de comparar el resto con cero, sin escribir True o False a mano.'
exampleOutput: |
  $ python3 programa.py
  Total de la cuenta: 15750
  Personas: 4

  Propina: $1575
  Total con propina: $17325
  Cada persona paga: $4331
  Falta repartir: $1
  Reparto exacto: False
extensionChallenges:
  - 'Pide también el porcentaje de propina.'
  - 'Muestra además el resultado de la división con / y con dos decimales.'
deliveryTips:
  - 'input devuelve texto: sin int no podrás calcular.'
  - 'Prueba con 100 y 4 personas para ver un reparto exacto.'
---

## Contexto

Un grupo de amigos quiere repartir la cuenta de una cena con la propina incluida y saber si queda algún peso sin asignar.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   total = int(input("Total de la cuenta: "))
   personas = int(input("Personas: "))
   print()

   # calcula la propina y el total con propina
   # reparte entre las personas
   # muestra los resultados
   ```

2. Ejecútalo con `python3 programa.py` e ingresa `15750` y `4`.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo para esas entradas.
- [ ] El reparto usa `//` y `%`.
- [ ] La comparación final produce el booleano.
- [ ] Con 100 y 4 el reparto resulta exacto.
