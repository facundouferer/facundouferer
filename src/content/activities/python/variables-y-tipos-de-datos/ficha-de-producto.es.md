---
course: 'python'
lesson: 'variables-y-tipos-de-datos'
slug: 'ficha-de-producto'
title: 'Ficha de producto'
description: 'Programa que convierte datos recibidos como texto y arma una ficha de producto con f-strings.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 25
objectives:
  - 'Guardar datos en variables con nombres claros.'
  - 'Convertir texto a float e int.'
  - 'Dar formato a la salida con f-strings.'
requirements:
  - 'Parte de los textos "18499.5" y "12" y conviértelos a número; no escribas los números convertidos a mano.'
  - 'El precio se muestra con dos decimales y también sin decimales, usando int.'
  - 'La cantidad de letras del nombre se obtiene con len.'
  - 'Muestra el valor None del descuento y los tipos de precio y unidades.'
exampleOutput: |
  $ python3 programa.py
  Producto: Auriculares (11 letras)
  Precio: $18499.50
  Precio sin decimales: $18499
  Unidades: 12
  Disponible: True
  Descuento: None
  <class 'float'> <class 'int'>
extensionChallenges:
  - 'Muestra el precio redondeado con round y compáralo con el resultado de int.'
  - 'Usa la forma {precio=} para revisar el contenido de una variable.'
deliveryTips:
  - 'int descarta decimales; no redondea.'
  - 'Los decimales se escriben con punto, no con coma.'
---

## Contexto

Una tienda recibe los datos de sus productos como texto. Antes de mostrarlos hay que convertirlos al tipo correcto.

## Consigna

1. Crea `programa.py` a partir de este esqueleto:

   ```python
   producto = "Auriculares"
   precio_texto = "18499.5"
   unidades_texto = "12"

   # convierte los textos a números
   # guarda si está disponible y el descuento (todavía no hay)
   # muestra la ficha con f-strings
   ```

2. Ejecútalo con `python3 programa.py`.
3. Compara la salida con la del ejemplo.

## Criterios de evaluación

- [ ] La salida coincide con la del ejemplo.
- [ ] Los números salen de convertir los textos.
- [ ] Todas las líneas con datos usan f-strings.
- [ ] El precio tiene exactamente dos decimales.
