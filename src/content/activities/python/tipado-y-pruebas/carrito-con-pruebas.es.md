---
course: 'python'
lesson: 'tipado-y-pruebas'
slug: 'carrito-con-pruebas'
title: 'Carrito con pruebas'
description: 'Carrito de compras con anotaciones de tipo en su propio módulo y pruebas automáticas con unittest.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 60
objectives:
  - 'Anotar parámetros, retornos y colecciones.'
  - 'Escribir pruebas con setUp para casos normales, límites y errores.'
  - 'Separar la lógica de la salida en pantalla.'
requirements:
  - 'carrito.py define Carrito con agregar, total con descuento opcional y mas_caro, que devuelve str o None.'
  - 'Un precio que no sea positivo o un descuento fuera de 0 a 100 lanzan ValueError.'
  - 'main.py produce la salida del ejemplo.'
  - 'test_carrito.py prueba el carrito vacío, el descuento y los datos inválidos, y todas las pruebas pasan.'
exampleOutput: |
  $ python3 main.py
  Vacío: 0.00 None
  Total: 5400.00
  Con 10 %: 4860.00
  Más caro: queso
  Rechazado: el precio debe ser positivo
extensionChallenges:
  - 'Revisa las anotaciones con mypy instalado en un entorno virtual.'
  - 'Agrega un método para quitar productos y escribe primero su prueba.'
deliveryTips:
  - 'Usa assertAlmostEqual para decimales.'
  - 'La clase no debe imprimir ni usar input.'
---

## Contexto

Antes de cambiar un carrito de compras conviene tener pruebas que avisen si algo se rompe.

## Consigna

1. Crea `carrito.py`, `main.py` y `test_carrito.py` en la misma carpeta. Parte de estas pruebas:

   ```python
   import unittest

   from carrito import Carrito


   class PruebasCarrito(unittest.TestCase):
       def setUp(self):
           self.carrito = Carrito()

       # pruebas: vacío, descuento y datos inválidos


   if __name__ == "__main__":
       unittest.main()
   ```

2. En `main.py`, muestra el total y el más caro del carrito vacío; agrega pan (900) y queso (4500); muestra total, total con 10 % y el más caro; intenta agregar sal con precio 0.
3. Ejecuta el programa y las pruebas:

   ```bash
   python3 main.py
   python3 -m unittest
   ```

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] `python3 -m unittest` termina con `OK`.
- [ ] Las funciones tienen anotaciones.
- [ ] Hay pruebas de errores con `assertRaises`.
