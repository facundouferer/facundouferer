---
course: 'python'
lesson: 'herencia-y-dataclasses'
slug: 'nomina-de-empleados'
title: 'Nómina de empleados'
description: 'Programa que calcula sueldos de distintos puestos con dataclasses, herencia, super y polimorfismo.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 50
objectives:
  - 'Definir dataclasses y heredar de una de ellas.'
  - 'Redefinir un método reutilizando el de la base con super.'
  - 'Validar datos con __post_init__.'
requirements:
  - 'Empleado tiene nombre y sueldo, rechaza sueldos menores o iguales que 0 y define pago.'
  - 'Gerente suma un bono; Vendedor suma el 5 % de sus ventas con división entera.'
  - 'Muestra cada pago con el nombre en 6 espacios y el importe en 9, y luego el total.'
  - 'Muestra el segundo empleado y el mensaje de un sueldo inválido.'
exampleOutput: |
  $ python3 programa.py
  Ana      900000
  Luis    1500000
  Sol      800000
  Total: 3200000
  Gerente(nombre='Luis', sueldo=1200000, bono=300000)
  sueldo inválido: -1
extensionChallenges:
  - 'Agrega un puesto Pasante que cobre la mitad.'
  - 'Muestra el empleado que más cobra con max y key.'
deliveryTips:
  - 'Los campos que agrega una subclase pueden tener valor por defecto.'
  - 'No preguntes el tipo en el bucle: deja que cada objeto calcule su pago.'
---

## Contexto

Cada puesto de una empresa cobra con una regla distinta.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   from dataclasses import dataclass


   @dataclass
   class Empleado:
       nombre: str
       sueldo: int

       # validación y pago


   # Gerente y Vendedor
   # equipo: Ana (900000), Luis, gerente (1200000, bono 300000),
   # Sol, vendedora (700000, ventas 2000000)
   ```

2. Ejecútalo con `python3 programa.py`.
3. Prueba crear un empleado llamado Eva con sueldo -1.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] Las subclases usan `super().pago()`.
- [ ] El bucle trata a todos por igual.
- [ ] La validación está en `__post_init__`.
