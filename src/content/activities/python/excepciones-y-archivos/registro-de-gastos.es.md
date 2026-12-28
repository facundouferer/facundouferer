---
course: 'python'
lesson: 'excepciones-y-archivos'
slug: 'registro-de-gastos'
title: 'Registro de gastos'
description: 'Programa que escribe un archivo de gastos, lo procesa ignorando líneas inválidas y guarda un resumen.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Escribir y leer archivos con UTF-8.'
  - 'Capturar errores concretos sin detener el programa.'
  - 'Lanzar excepciones propias de una regla.'
requirements:
  - 'Escribe gastos.txt con las cinco líneas del esqueleto.'
  - 'Una función convierte cada línea y lanza ValueError si el monto no es positivo.'
  - 'Las líneas inválidas se informan con su número y el mensaje del error.'
  - 'Guarda el total en resumen.txt, muéstralo leyéndolo y avisa que anterior.txt no existe.'
exampleOutput: |
  $ python3 programa.py
  luz: 8500
  Línea 2 ignorada: invalid literal for int() with base 10: 'abc'
  agua: 3200
  Línea 4 ignorada: el monto debe ser positivo
  red: 6000
  Total: 17700
  No hay resumen anterior
extensionChallenges:
  - 'Agrega un gasto nuevo con el modo de agregar y vuelve a calcular.'
  - 'Controla también las líneas sin punto y coma.'
deliveryTips:
  - 'Deja en el try solo lo que puede fallar.'
  - 'Recuerda que write y write_text no agregan saltos de línea por su cuenta.'
---

## Contexto

Los gastos del mes se anotaron a mano y algunas líneas tienen errores.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   from pathlib import Path

   ruta = Path("gastos.txt")
   ruta.write_text("luz;8500\ngas;abc\nagua;3200\nalquiler;-10\nred;6000\n", encoding="utf-8")

   # función que convierte una línea
   # recorre el archivo sumando los gastos válidos
   # guarda y muestra el resumen
   # intenta leer anterior.txt
   ```

2. Ejecútalo en una carpeta vacía con `python3 programa.py`.
3. Compara la salida con la del ejemplo y abre `resumen.txt`.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] No hay ningún `except:` sin tipo.
- [ ] Los archivos se abren indicando la codificación.
- [ ] El programa termina sin traceback.
