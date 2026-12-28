---
course: 'python'
lesson: 'condicionales'
slug: 'calculadora-de-envio'
title: 'Calculadora de envíos'
description: 'Programa que calcula el costo de un envío según el peso y el destino con if, elif, match y una expresión condicional.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 35
objectives:
  - 'Elegir entre rangos con if y elif.'
  - 'Elegir entre opciones fijas con match.'
  - 'Manejar casos inválidos sin que el programa falle.'
requirements:
  - 'Un peso menor o igual que 0 muestra Peso inválido. Hasta 1 kg la base es 2000, hasta 5 kg es 3500 y más es 6000.'
  - 'El destino local paga la base, nacional el doble y exterior cinco veces. Otro texto muestra Destino desconocido.'
  - 'Si el total es de 30000 o más, el seguro es gratis; si no, con cargo. Usa una expresión condicional.'
  - 'Usa is None para detectar el destino desconocido.'
exampleOutput: |
  $ python3 programa.py
  Peso en kg: 7
  Destino (local, nacional o exterior): nacional

  Costo base: $6000
  Total: $12000
  Seguro: con cargo
extensionChallenges:
  - 'Agrega un destino regional que pague tres veces la base.'
  - 'Pregunta si la persona es socia y aplica un descuento del 10 %.'
deliveryTips:
  - 'Ordena las condiciones del peso de la más restrictiva a la más general.'
  - 'Prueba los límites exactos: 0, 1 y 5 kg.'
---

## Contexto

Una empresa de correo cobra según el peso del paquete y el lugar al que viaja.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   peso = float(input("Peso en kg: "))
   destino = input("Destino (local, nacional o exterior): ")
   print()

   # valida el peso
   # elige la base según el peso
   # calcula el total según el destino
   # muestra el resultado
   ```

2. Ejecútalo con `python3 programa.py` e ingresa `7` y `nacional`.
3. Prueba también un peso de `0` y el destino `luna`.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] Los límites de 1 y 5 kg caen en el tramo correcto.
- [ ] El destino se resuelve con `match`.
- [ ] Las entradas inválidas muestran su mensaje y el programa termina sin error.
