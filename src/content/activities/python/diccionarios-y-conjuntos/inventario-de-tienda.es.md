---
course: 'python'
lesson: 'diccionarios-y-conjuntos'
slug: 'inventario-de-tienda'
title: 'Inventario de la tienda'
description: 'Programa que procesa ventas sobre un inventario, cuenta lo vendido con un diccionario y compara grupos con conjuntos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 40
objectives:
  - 'Actualizar un diccionario a partir de una lista de ventas.'
  - 'Contar con get.'
  - 'Comparar catálogo y pedidos con diferencia de conjuntos.'
requirements:
  - 'Una venta se registra solo si el producto está en el inventario y queda stock; si no, se muestra No disponible.'
  - 'Cada venta descuenta una unidad y se cuenta en el diccionario de vendidos.'
  - 'El inventario final se muestra con el nombre en 8 espacios y la cantidad alineada a la derecha en 3.'
  - 'Muestra los productos sin ventas y los pedidos que no están en el catálogo, ordenados.'
exampleOutput: |
  $ python3 programa.py
  No disponible: café
  yerba      7
  azúcar     2
  arroz      0
  fideos     7
  Vendidos: {'yerba': 3, 'azúcar': 2}
  Sin ventas: ['arroz', 'fideos']
  Pedidos sin catálogo: ['café']
extensionChallenges:
  - 'Muestra los productos con menos de 3 unidades.'
  - 'Repón 10 unidades de cada producto agotado.'
deliveryTips:
  - 'Comprueba la clave con in antes de leerla.'
  - 'Usa sorted para mostrar conjuntos de forma predecible.'
---

## Contexto

Una tienda de barrio quiere procesar los pedidos del día y saber cómo quedó su inventario.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   stock = {"yerba": 10, "azúcar": 4, "arroz": 0, "fideos": 7}
   ventas = ["yerba", "azúcar", "yerba", "café", "azúcar", "yerba"]

   # procesa cada venta
   # muestra el inventario final
   # muestra los resúmenes
   ```

2. Ejecútalo con `python3 programa.py`.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] No se produce ningún `KeyError`.
- [ ] El conteo usa un diccionario.
- [ ] Las comparaciones usan conjuntos.
