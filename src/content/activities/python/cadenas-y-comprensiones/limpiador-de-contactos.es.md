---
course: 'python'
lesson: 'cadenas-y-comprensiones'
slug: 'limpiador-de-contactos'
title: 'Limpiador de contactos'
description: 'Programa que limpia una lista de contactos desordenada con métodos de cadenas y comprensiones.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Normalizar texto con strip, split, join, title y lower.'
  - 'Filtrar y transformar con comprensiones de lista y de diccionario.'
  - 'Resumir resultados con expresiones generadoras.'
requirements:
  - 'Las líneas vacías o con solo espacios se descartan.'
  - 'El nombre queda con un solo espacio entre palabras y mayúscula inicial; el correo, en minúsculas y sin espacios en los extremos.'
  - 'Solo son válidos los correos que contienen una arroba.'
  - 'Muestra cada contacto alineado en 12 espacios, las iniciales, los descartados y si todos usan @mail.com.'
exampleOutput: |
  $ python3 programa.py
  Ana Gómez   |ana@mail.com
  Luis Pérez  |luis@mail.com
  Iniciales: AG, LP
  Descartados: 2
  Todos de mail.com: True
extensionChallenges:
  - 'Muestra los contactos ordenados por apellido.'
  - 'Arma un conjunto con los dominios de los correos.'
deliveryTips:
  - 'Las cadenas son inmutables: guarda lo que devuelven los métodos.'
  - 'join solo une cadenas.'
---

## Contexto

Una agenda exportada llegó con espacios de más, mayúsculas mezcladas y datos incompletos.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   crudos = [
       "  ana GÓMEZ ; ANA@MAIL.COM ",
       "luis pérez;luis@mail.com",
       "   ",
       "sol  díaz ; sol.mail.com",
   ]

   # función que limpia una línea y devuelve nombre y correo
   # contactos válidos
   # resumen
   ```

2. Ejecútalo con `python3 programa.py`.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] El filtrado se hace con comprensiones.
- [ ] La limpieza está en una función.
- [ ] No se corrige ningún dato a mano.
