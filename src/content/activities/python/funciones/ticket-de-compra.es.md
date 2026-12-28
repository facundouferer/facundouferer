---
course: 'python'
lesson: 'funciones'
slug: 'ticket-de-compra'
title: 'Ticket de compra'
description: 'Programa que arma un ticket de compra con funciones, argumentos por defecto, *args y **kwargs.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Separar un cálculo en funciones con return.'
  - 'Usar parámetros por defecto y argumentos con nombre.'
  - 'Recibir una cantidad variable de argumentos.'
requirements:
  - 'subtotal recibe precio y cantidad, con cantidad 1 por defecto.'
  - 'aplicar_descuento recibe un monto y un porcentaje, con 0 por defecto, y usa división entera.'
  - 'total_compra suma cualquier cantidad de subtotales con *args.'
  - 'mostrar_ticket recibe un título y muestra cada dato recibido en **kwargs.'
exampleOutput: |
  $ python3 programa.py
  --- Ticket ---
  pan: 1800
  leche: 3600
  queso: 4500
  --- Resumen ---
  bruto: 9900
  final: 8910
  Ahorro: 990
extensionChallenges:
  - 'Agrega una función que calcule el producto más caro usando key y lambda.'
  - 'Agrega un parámetro moneda con valor por defecto a mostrar_ticket.'
deliveryTips:
  - 'Las funciones de cálculo devuelven; no imprimen.'
  - 'Los parámetros con valor por defecto van al final.'
---

## Contexto

Un almacén quiere dejar de repetir las mismas cuentas en cada venta.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   def subtotal(precio, cantidad=1):
       pass


   # aplicar_descuento, total_compra y mostrar_ticket

   # compra: 2 panes a 900, 3 leches a 1200 y 1 queso a 4500
   # aplica un 10 % de descuento y muestra ticket, resumen y ahorro
   ```

   `pass` solo ocupa el lugar del bloque: reemplázalo.

2. Ejecútalo con `python3 programa.py`.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] Las funciones de cálculo usan `return`.
- [ ] Se usa al menos un argumento con nombre.
- [ ] No hay variables globales modificadas dentro de las funciones.
