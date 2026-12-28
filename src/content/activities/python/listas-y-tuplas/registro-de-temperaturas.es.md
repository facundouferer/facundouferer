---
course: 'python'
lesson: 'listas-y-tuplas'
slug: 'registro-de-temperaturas'
title: 'Registro de temperaturas'
description: 'Programa que analiza las temperaturas de la semana con listas, tuplas, zip, enumerate y rebanadas.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Recorrer dos listas a la par con zip.'
  - 'Ordenar una copia sin modificar la original.'
  - 'Guardar datos relacionados en tuplas y numerarlos con enumerate.'
requirements:
  - 'Muestra cada día con su temperatura.'
  - 'Muestra la lista original sin cambios y las tres temperaturas más altas, usando sorted y una rebanada.'
  - 'Calcula el promedio y arma una lista de tuplas con los días que lo superan.'
  - 'Muestra el día más caluroso usando max e index.'
exampleOutput: |
  $ python3 programa.py
  lun: 24
  mar: 31
  mié: 28
  jue: 35
  vie: 22
  Original: [24, 31, 28, 35, 22]
  Tres más altas: [35, 31, 28]
  Promedio: 28.0
  1. mar (31)
  2. jue (35)
  Día más caluroso: jue
extensionChallenges:
  - 'Muestra también el día más frío.'
  - 'Muestra la lista de temperaturas al revés con una rebanada.'
deliveryTips:
  - 'sort modifica la lista; sorted devuelve otra.'
  - 'La condición del promedio es estrictamente mayor.'
---

## Contexto

Una estación meteorológica registra la temperatura máxima de cada día hábil.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   dias = ["lun", "mar", "mié", "jue", "vie"]
   temperaturas = [24, 31, 28, 35, 22]

   # muestra cada día con su temperatura
   # muestra la original y las tres más altas
   # promedio y días que lo superan
   # día más caluroso
   ```

2. Ejecútalo con `python3 programa.py`.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] La lista original no se modifica.
- [ ] Los días calurosos se guardan como tuplas.
- [ ] Ningún resultado está escrito a mano.
