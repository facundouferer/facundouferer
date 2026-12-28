---
course: 'python'
lesson: 'bucles'
slug: 'estadisticas-de-notas'
title: 'Estadísticas de notas'
description: 'Programa que lee notas hasta un valor centinela y calcula cantidad, promedio, aprobados y la nota más alta.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Repetir la lectura con while True y break.'
  - 'Descartar datos inválidos con continue.'
  - 'Usar contadores, acumuladores y un máximo.'
requirements:
  - 'El valor -1 termina la carga. Una nota menor que 1 o mayor que 10 muestra Nota fuera de rango y no se cuenta.'
  - 'Los aprobados son las notas de 6 o más.'
  - 'El promedio se muestra con dos decimales; sin notas válidas se muestra No hay notas.'
  - 'La última línea tiene un asterisco por cada nota válida, generado con for y range.'
exampleOutput: |
  $ python3 programa.py
  Nota (-1 para terminar): 8
  Nota (-1 para terminar): 4
  Nota (-1 para terminar): 15
  Nota fuera de rango
  Nota (-1 para terminar): 10
  Nota (-1 para terminar): 6
  Nota (-1 para terminar): -1

  Notas válidas: 4
  Promedio: 7.00
  Aprobados: 3
  Nota más alta: 10
  ****
extensionChallenges:
  - 'Muestra también la nota más baja.'
  - 'Cuenta cuántas notas fueron rechazadas.'
deliveryTips:
  - 'Inicializa los contadores antes del bucle.'
  - 'Comprueba el centinela antes de validar el rango.'
---

## Contexto

Una docente carga las notas de un curso sin saber de antemano cuántas son.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   cantidad = 0
   # otros contadores y acumuladores

   while True:
       nota = int(input("Nota (-1 para terminar): "))
       # decide si terminar, descartar o contar

   print()
   # muestra el resumen
   ```

2. Ejecútalo con `python3 programa.py` e ingresa `8`, `4`, `15`, `10`, `6` y `-1`.
3. Prueba también ingresando solo `-1`.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] La nota inválida no altera las estadísticas.
- [ ] Sin notas no hay división por cero.
- [ ] Los asteriscos salen de un bucle.
