---
course: 'python'
lesson: 'clases-y-objetos'
slug: 'cuentas-bancarias'
title: 'Cuentas bancarias'
description: 'Programa que modela cuentas con atributos de instancia y de clase, una propiedad de solo lectura y validaciones.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Definir una clase con __init__, métodos y __str__.'
  - 'Proteger el saldo con una propiedad de solo lectura.'
  - 'Distinguir datos de cada objeto y datos de la clase.'
requirements:
  - 'Cada cuenta tiene titular, saldo y su propia lista de movimientos.'
  - 'depositar rechaza montos que no sean positivos y retirar rechaza saldo insuficiente, ambos con ValueError.'
  - 'La clase cuenta cuántas cuentas se crearon.'
  - 'str de una cuenta muestra el titular y el saldo.'
exampleOutput: |
  $ python3 programa.py
  Rechazado: saldo insuficiente
  Rechazado: el monto debe ser positivo
  Ana: $1300
  Luis: $300
  Movimientos de Ana: ['+500', '-200']
  Cuentas creadas: 2
extensionChallenges:
  - 'Agrega __repr__ y muestra una lista de cuentas.'
  - 'Agrega un método transferir que use retirar y depositar.'
deliveryTips:
  - 'La lista de movimientos se crea en __init__, no en el cuerpo de la clase.'
  - 'Los movimientos rechazados no deben registrarse.'
---

## Contexto

Un banco de juguete necesita que las reglas de cada cuenta estén junto a sus datos.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   class Cuenta:
       def __init__(self, titular, saldo=0):
           self.titular = titular
           # resto de los atributos

       # propiedad saldo, depositar, retirar y __str__


   # Ana empieza con 1000 y Luis con 0
   # Ana deposita 500 y retira 200; Luis deposita 300
   # intenta que Luis retire 900 y que Ana deposite -5
   ```

2. Ejecútalo con `python3 programa.py`.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] No se puede asignar `saldo` desde fuera.
- [ ] Las operaciones rechazadas no cambian nada.
- [ ] Cada cuenta tiene sus propios movimientos.
