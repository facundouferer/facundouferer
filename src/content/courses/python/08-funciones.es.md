---
title: 'Funciones'
course: 'python'
slug: 'funciones'
description: 'Define funciones con parámetros y retorno, usa valores por defecto y argumentos variables, y comprende el alcance de las variables.'
order: 8
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/diccionarios-y-conjuntos) escribiste varias veces el mismo patrón de contar o sumar. Copiar código hace que un error se multiplique. Una **función** pone nombre a un bloque para usarlo cuantas veces quieras y corregirlo en un solo lugar.

## Objetivos

- Definir funciones con `def`, parámetros y `return`.
- Usar argumentos posicionales, con nombre y por defecto.
- Recibir una cantidad variable de argumentos.
- Entender el alcance local y global.
- Evitar la trampa del valor por defecto mutable.
- Pasar funciones como datos y escribir `lambda`.

## Definir y llamar

```python
def saludar(nombre):
    """Devuelve un saludo para la persona indicada."""
    return f"Hola, {nombre}"

mensaje = saludar("Ana")
print(mensaje)
print(saludar("Luis"))
```

Salida:

```text
Hola, Ana
Hola, Luis
```

`nombre` es un **parámetro**; `"Ana"` es el **argumento** que recibe. La cadena bajo `def` es el **docstring**, la documentación que muestra `help(saludar)`. Definir una función no la ejecuta: hay que llamarla con paréntesis.

## return

`return` termina la función y entrega un valor. Sin `return`, el resultado es `None`. No confundas devolver con mostrar.

```python
def mostrar_doble(n):
    print(n * 2)

def dividir(a, b):
    if b == 0:
        return None
    return a // b, a % b

resultado = mostrar_doble(4)
print(resultado)

cociente, resto = dividir(17, 5)
print(cociente, resto)
print(dividir(1, 0))
```

Salida:

```text
8
None
3 2
None
```

Para devolver varios valores, `return a, b` arma una tupla que puedes desempaquetar.

## Argumentos por nombre y por defecto

```python
def precio_final(precio, impuesto=0.21, descuento=0):
    con_descuento = precio * (1 - descuento)
    return round(con_descuento * (1 + impuesto), 2)

print(precio_final(1000))
print(precio_final(1000, 0.105))
print(precio_final(1000, descuento=0.10))
```

Salida:

```text
1210.0
1105.0
1089.0
```

Los argumentos **posicionales** se asignan por orden y los **con nombre** (`descuento=0.10`) por nombre, lo que hace la llamada más clara. Los parámetros con valor por defecto van después de los obligatorios.

Con `*args` se reciben los posicionales sobrantes en una tupla, y con `**kwargs`, los nombrados en un diccionario:

```python
def resumen(titulo, *valores, **opciones):
    separador = opciones.get("separador", ", ")
    texto = ""
    for valor in valores:
        if texto:
            texto += separador
        texto += str(valor)
    return f"{titulo}: {texto}"

print(resumen("Notas", 7, 9, 10))
print(resumen("Notas", 7, 9, separador=" | "))
```

Salida:

```text
Notas: 7, 9, 10
Notas: 7 | 9
```

## Alcance de las variables

Una variable creada dentro de una función es **local**: no existe afuera. La función puede leer variables globales, pero asignar dentro crea una local.

```python
total = 100

def calcular():
    total = 5
    return total

print(calcular())
print(total)
```

Salida:

```text
5
100
```

Existe `global total` para modificar la de afuera, pero suele ser mejor recibir datos como parámetros y devolver resultados.

Los objetos mutables que recibes **no se copian**: si la función modifica una lista, el cambio se ve afuera.

## La trampa del valor por defecto mutable

El valor por defecto se evalúa **una sola vez**, al definir la función. Si es una lista, todas las llamadas comparten la misma:

```python
def agregar_mal(elemento, lista=[]):
    lista.append(elemento)
    return lista

def agregar_bien(elemento, lista=None):
    if lista is None:
        lista = []
    lista.append(elemento)
    return lista

print(agregar_mal("a"))
print(agregar_mal("b"))
print(agregar_bien("a"))
print(agregar_bien("b"))
```

Salida:

```text
['a']
['a', 'b']
['a']
['b']
```

Usa `None` como marca y crea la lista dentro.

## Funciones como valores y lambda

Una función es un valor: se puede pasar a otra. `lambda` crea una función pequeña de una sola expresión.

```python
def precio_de(producto):
    return producto[1]

productos = [("teclado", 30), ("cable", 5), ("monitor", 200)]

print(sorted(productos, key=precio_de))
print(max(productos, key=lambda p: p[1]))
```

Salida:

```text
[('cable', 5), ('teclado', 30), ('monitor', 200)]
('monitor', 200)
```

Observa que se pasa `precio_de` sin paréntesis: entregas la función, no su resultado.

## Cómo diseñar una buena función

Un buen nombre suele ser un verbo que dice qué hace: `calcular_total`, `buscar_usuario`, `es_valido`. Si para describirla necesitas la palabra «y», probablemente sean dos funciones. Prefiere recibir todo lo que necesita como parámetros y devolver el resultado en lugar de imprimirlo: así puedes combinarla con otras, reutilizarla en otro programa y comprobar su comportamiento. Deja el `input` y el `print` en la parte del código que conversa con la persona.

## Errores comunes

- **Olvidar `return`** y obtener `None`.
- **Olvidar los paréntesis al llamar:** `saludar` es la función; `saludar("x")` la ejecuta.
- **Usar una lista o diccionario como valor por defecto.**
- **Intentar usar fuera una variable local:** `NameError`.
- **Funciones que hacen demasiado.** Una función, una tarea.

## Resumen

- `def` define, `return` devuelve y sin él el resultado es `None`.
- Hay argumentos posicionales, con nombre, por defecto, `*args` y `**kwargs`.
- Las variables creadas dentro son locales.
- Los valores por defecto se evalúan una vez.
- Las funciones son valores y `lambda` crea funciones breves.

En la próxima lección, **Cadenas y comprensiones**, procesarás texto y crearás colecciones en una línea.

## Ejercicios prácticos

### Ejercicio 1: es par

Escribe `es_par(n)` que devuelva un booleano.

<details><summary>Ver solución</summary>

```python
def es_par(n):
    return n % 2 == 0

print(es_par(10), es_par(7))
```

Salida:

```text
True False
```

</details>

### Ejercicio 2: promedio seguro

Escribe `promedio(*numeros)` que devuelva `0` si no recibe nada.

<details><summary>Ver solución</summary>

```python
def promedio(*numeros):
    if not numeros:
        return 0
    return sum(numeros) / len(numeros)

print(promedio(8, 9, 10))
print(promedio())
```

Salida:

```text
9.0
0
```

</details>

### Ejercicio 3: contar una letra

Escribe `contar(texto, letra="a")` que cuente las apariciones de una letra.

<details><summary>Ver solución</summary>

```python
def contar(texto, letra="a"):
    total = 0
    for caracter in texto:
        if caracter == letra:
            total += 1
    return total

print(contar("banana"))
print(contar("banana", letra="n"))
```

Salida:

```text
3
2
```

</details>

### Ejercicio 4: ordenar por longitud

Ordena `["kiwi", "sandía", "uva"]` de la palabra más corta a la más larga.

<details><summary>Ver solución</summary>

```python
frutas = ["kiwi", "sandía", "uva"]
print(sorted(frutas, key=len))
```

Salida:

```text
['uva', 'kiwi', 'sandía']
```

`len` ya es una función, así que se puede pasar directamente como `key`.

</details>
