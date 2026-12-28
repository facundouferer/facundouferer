---
title: 'Variables y tipos de datos'
course: 'python'
slug: 'variables-y-tipos-de-datos'
description: 'Guarda valores en variables, reconoce los tipos int, float, str, bool y None, convierte entre ellos y arma texto con f-strings.'
order: 2
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/introduccion) mostraste texto fijo en pantalla. El problema es que, si un dato se repite o cambia, tienes que reescribirlo en cada lugar. Las **variables** resuelven eso: le ponen un nombre a un valor para reutilizarlo.

## Objetivos

- Asignar valores a variables y reasignarlos.
- Elegir nombres claros y válidos.
- Reconocer los tipos básicos: `int`, `float`, `str`, `bool` y `NoneType`.
- Convertir valores de un tipo a otro.
- Combinar texto y datos con **f-strings**.

## Variables y asignación

El signo `=` significa **asignación**: el nombre de la izquierda pasa a referirse al valor de la derecha.

```python
producto = "Teclado"
precio = 25000
print(producto)
print(precio)

precio = 27500
print(precio)
```

Salida:

```text
Teclado
25000
27500
```

No hace falta declarar la variable ni indicar su tipo: se crea en la primera asignación. Piensa en el nombre como una **etiqueta** pegada a un valor, no como una caja. Al reasignar `precio`, la etiqueta se mueve a otro valor.

## Nombres

Un nombre puede tener letras, números y guion bajo, pero no puede empezar con un número, contener espacios ni ser una palabra reservada como `for` o `class`. Python distingue mayúsculas: `edad` y `Edad` son dos variables distintas.

La convención del lenguaje es `snake_case` para las variables (`precio_total`) y mayúsculas para las constantes (`IVA = 0.21`). Python no impide cambiar una constante: las mayúsculas son un aviso para quien lee.

## Tipos básicos

Cada valor tiene un **tipo**, que determina qué se puede hacer con él. La función `type` lo muestra.

```python
unidades = 3
peso = 1.75
nombre = "Monitor"
disponible = True
descuento = None

print(type(unidades))
print(type(peso))
print(type(nombre))
print(type(disponible))
print(type(descuento))
```

Salida:

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
```

- `int`: números enteros, sin límite práctico de tamaño. Puedes separar miles con guion bajo: `1_000_000`.
- `float`: números con decimales. Se escriben con **punto**, no con coma.
- `str`: cadenas de texto.
- `bool`: solo `True` o `False`, con mayúscula inicial.
- `None`: representa la ausencia de valor, algo como «todavía no hay dato».

Python usa **tipado dinámico**: una variable puede referirse después a un valor de otro tipo. Eso es posible, pero conviene evitarlo porque confunde. Y también usa **tipado fuerte**: no mezcla tipos incompatibles por su cuenta.

## f-strings

Una **f-string** es una cadena con una `f` delante de las comillas. Todo lo que pongas entre llaves se reemplaza por su valor.

```python
producto = "Mouse"
precio = 8499.5
unidades = 4

print(f"Producto: {producto}")
print(f"Quedan {unidades} unidades de {producto}")
print(f"Precio: ${precio:.2f}")
print(f"{unidades=}")
```

Salida:

```text
Producto: Mouse
Quedan 4 unidades de Mouse
Precio: $8499.50
unidades=4
```

Después de `:` puedes indicar el formato: `.2f` muestra dos decimales. La forma `{unidades=}` imprime el nombre y el valor, muy útil para revisar qué contiene una variable.

La función `len` devuelve la cantidad de caracteres de una cadena:

```python
ciudad = "Rosario"
print(f"{ciudad} tiene {len(ciudad)} letras")
```

Salida:

```text
Rosario tiene 7 letras
```

## Conversión de tipos

`int`, `float`, `str` y `bool` crean un valor nuevo del tipo pedido.

```python
texto_edad = "31"
edad = int(texto_edad)
altura = float("1.68")
codigo = str(450)

print(type(edad), type(altura), type(codigo))
print(int(9.99))
print(float(7))
print(round(9.99))
print(bool(0), bool(""), bool("hola"))
```

Salida:

```text
<class 'int'> <class 'float'> <class 'str'>
9
7.0
10
False False True
```

Observa que `int(9.99)` **no redondea**: descarta la parte decimal. Para redondear está `round`. `bool` devuelve `False` para el cero, la cadena vacía y `None`, y `True` para casi todo lo demás.

No toda conversión es posible: `int("doce")` detiene el programa con `ValueError`, y `int("3.5")` también, porque el texto no es un entero.

## Errores comunes

- **Usar una variable antes de asignarla:** produce `NameError`.
- **Olvidar la `f`:** `"Hola {nombre}"` muestra las llaves tal cual.
- **Escribir decimales con coma:** `precio = 2,5` no da un número decimal, sino dos valores agrupados.
- **Poner comillas alrededor de un número** cuando vas a calcular con él: `"31"` es texto.
- **Usar `true` o `none`:** son `True` y `None`.
- **Nombrar una variable como una función de Python** (`print`, `type`, `len`): deja esa función inaccesible.

## Resumen

- `=` asigna un nombre a un valor; la variable se crea al asignarla.
- Los tipos básicos son `int`, `float`, `str`, `bool` y `None`.
- `type` muestra el tipo y `len` la longitud de una cadena.
- Las f-strings insertan valores y permiten darles formato.
- `int`, `float`, `str` y `bool` convierten valores; no todos los textos se pueden convertir.

En la próxima lección, **Operadores y entrada de datos**, harás cálculos y pedirás información a la persona que usa el programa.

## Ejercicios prácticos

### Ejercicio 1: ficha de un libro

Guarda título, autor, año y precio de un libro y muéstralos con f-strings, con el precio con dos decimales.

<details><summary>Ver solución</summary>

```python
titulo = "Rayuela"
autor = "Julio Cortázar"
anio = 1963
precio = 18900.0

print(f"{titulo}, de {autor} ({anio})")
print(f"Precio: ${precio:.2f}")
```

Salida:

```text
Rayuela, de Julio Cortázar (1963)
Precio: $18900.00
```

</details>

### Ejercicio 2: predecir tipos

¿Qué tipo tiene cada valor: `"8"`, `8`, `8.0`, `False`?

<details><summary>Ver solución</summary>

```python
print(type("8"))
print(type(8))
print(type(8.0))
print(type(False))
```

Salida:

```text
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```

Las comillas convierten cualquier cosa en texto, y el punto decimal hace que un número sea `float`.

</details>

### Ejercicio 3: convertir un precio

Tienes `precio_texto = "1499.90"`. Conviértelo a número, muestra la versión entera y la redondeada.

<details><summary>Ver solución</summary>

```python
precio_texto = "1499.90"
precio = float(precio_texto)
print(f"Entero: {int(precio)}")
print(f"Redondeado: {round(precio)}")
```

Salida:

```text
Entero: 1499
Redondeado: 1500
```

</details>

### Ejercicio 4: intercambiar valores

Tienes `primero = "A"` y `segundo = "B"`. Intercambia sus valores usando una variable auxiliar.

<details><summary>Ver solución</summary>

```python
primero = "A"
segundo = "B"

auxiliar = primero
primero = segundo
segundo = auxiliar

print(f"{primero=}, {segundo=}")
```

Salida:

```text
primero='B', segundo='A'
```

Sin la variable auxiliar perderías el valor original de `primero` en la primera reasignación.

</details>
