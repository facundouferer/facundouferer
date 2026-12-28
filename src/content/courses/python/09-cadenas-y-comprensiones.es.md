---
title: 'Cadenas y comprensiones'
course: 'python'
slug: 'cadenas-y-comprensiones'
description: 'Limpia, divide y une texto, da formato con f-strings y crea listas, diccionarios, conjuntos y generadores con comprensiones.'
order: 9
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/funciones) organizaste el código en funciones. Dos tareas aparecen en casi todos los programas: **limpiar texto** que llega desordenado y **transformar colecciones**. Los métodos de `str` y las **comprensiones** resuelven ambas con poco código.

## Objetivos

- Usar índices, rebanadas y los métodos más útiles de las cadenas.
- Dividir y unir texto con `split` y `join`.
- Dar formato con f-strings.
- Crear listas, diccionarios y conjuntos con comprensiones.
- Usar expresiones generadoras.

## Las cadenas son inmutables

Una cadena se puede indexar y rebanar como una lista, pero **no se puede modificar**. Cada método devuelve una cadena nueva.

```python
palabra = "Python"
print(palabra[0], palabra[-1], palabra[1:4])

entrada = "  Hola Mundo  "
limpia = entrada.strip()
print(f"[{limpia}]")
print(limpia.lower())
print(limpia.upper())
print(limpia.replace("Mundo", "equipo"))
print(limpia.startswith("Hola"), limpia.endswith("!"))
print(limpia.find("Mundo"), limpia.count("o"))
print(f"[{entrada}]")
```

Salida:

```text
P n yth
[Hola Mundo]
hola mundo
HOLA MUNDO
Hola equipo
True False
5 2
[  Hola Mundo  ]
```

`strip` quita los espacios de los extremos, `find` devuelve la posición o `-1`, y la cadena original queda igual. Para comparar sin distinguir mayúsculas, convierte ambos lados con `casefold`.

## split y join

`split` corta una cadena y devuelve una lista; `join` hace lo inverso.

```python
linea = "ana;30;Mendoza"
campos = linea.split(";")
print(campos)

frase = "  uno   dos tres "
print(frase.split())

print(" - ".join(campos))
```

Salida:

```text
['ana', '30', 'Mendoza']
['uno', 'dos', 'tres']
ana - 30 - Mendoza
```

Sin argumentos, `split` separa por cualquier cantidad de espacios. `join` se llama sobre el **separador** y solo admite cadenas.

## Formato con f-strings

```python
for producto, precio, avance in [("Cable", 1234.5, 0.4), ("Monitor", 250000, 0.875)]:
    print(f"|{producto:<8}|{precio:>12,.2f}|{avance:^7.1%}|")

print(f"{7:03}")
```

Salida:

```text
|Cable   |    1,234.50| 40.0% |
|Monitor |  250,000.00| 87.5% |
007
```

`<`, `>` y `^` alinean; `,` separa miles; `.1%` multiplica por cien y agrega el signo; `03` completa con ceros.

## Comprensiones de listas

Una comprensión construye una lista describiendo **qué** contiene. Equivale a un bucle con `append`.

```python
numeros = [1, 2, 3, 4, 5, 6]

cuadrados = [n ** 2 for n in numeros]
pares = [n for n in numeros if n % 2 == 0]
etiquetas = ["par" if n % 2 == 0 else "impar" for n in numeros[:3]]

print(cuadrados)
print(pares)
print(etiquetas)
```

Salida:

```text
[1, 4, 9, 16, 25, 36]
[2, 4, 6]
['impar', 'par', 'impar']
```

La forma es `[expresión for elemento in iterable if condición]`. El `if` del final **filtra**; el `a if c else b` de adelante **elige** el valor.

Puedes combinarlas con métodos de texto:

```python
crudos = [" ana ", "", "LUIS", "  "]
nombres = [n.strip().title() for n in crudos if n.strip()]
print(nombres)

matriz = [[1, 2], [3, 4]]
print([valor for fila in matriz for valor in fila])
```

Salida:

```text
['Ana', 'Luis']
[1, 2, 3, 4]
```

Los `for` se leen en el mismo orden que en bucles anidados. Si la línea se vuelve difícil de leer, usa un bucle normal.

## Diccionarios y conjuntos por comprensión

```python
palabras = ["sol", "luna", "mar", "sol"]

longitudes = {p: len(p) for p in palabras}
iniciales = {p[0] for p in palabras}

print(longitudes)
print(sorted(iniciales))
```

Salida:

```text
{'sol': 3, 'luna': 4, 'mar': 3}
['l', 'm', 's']
```

## Expresiones generadoras

Con paréntesis obtienes un **generador**: produce los valores de a uno, a medida que se piden, sin guardar una lista completa. Es ideal dentro de `sum`, `max`, `any` o `all`.

```python
precios = [1200, 300, 4500]

print(sum(p for p in precios if p > 1000))
print(any(p > 4000 for p in precios))
print(all(p > 500 for p in precios))

generador = (p * 2 for p in precios)
print(list(generador))
print(list(generador))
```

Salida:

```text
5700
True
False
[2400, 600, 9000]
[]
```

Un generador se **agota**: la segunda conversión queda vacía.

## Errores comunes

- **Esperar que `texto.upper()` cambie `texto`.** Reasigna: `texto = texto.upper()`.
- **Unir números con `join`** sin convertirlos con `str`.
- **Creer que `strip("ab")` quita la subcadena `"ab"`:** quita cualquiera de esos caracteres de los extremos.
- **Usar comprensiones solo para efectos**, como imprimir; para eso va un `for`.
- **Recorrer dos veces un generador.**

## Resumen

- Las cadenas son inmutables; sus métodos devuelven copias.
- `split` y `join` convierten entre texto y listas.
- Las f-strings alinean, redondean y separan miles.
- Las comprensiones transforman y filtran colecciones.
- Los generadores producen valores bajo demanda y se agotan.

En la próxima lección, **Excepciones y archivos**, harás que el programa resista datos inválidos y guarde información.

## Ejercicios prácticos

### Ejercicio 1: palíndromo

Escribe una función que diga si una frase se lee igual al revés, sin contar espacios ni mayúsculas.

<details><summary>Ver solución</summary>

```python
def es_palindromo(frase):
    letras = "".join(frase.lower().split())
    return letras == letras[::-1]

print(es_palindromo("Anita lava la tina"))
print(es_palindromo("Hola"))
```

Salida:

```text
True
False
```

</details>

### Ejercicio 2: iniciales

Convierte `"maría elena walsh"` en `"M.E.W."`.

<details><summary>Ver solución</summary>

```python
nombre = "maría elena walsh"
iniciales = "".join(f"{parte[0].upper()}." for parte in nombre.split())
print(iniciales)
```

Salida:

```text
M.E.W.
```

</details>

### Ejercicio 3: aprobados

De `{"Ana": 8, "Luis": 4, "Sol": 9}` obtén un diccionario solo con quienes tienen 6 o más.

<details><summary>Ver solución</summary>

```python
notas = {"Ana": 8, "Luis": 4, "Sol": 9}
aprobados = {nombre: nota for nombre, nota in notas.items() if nota >= 6}
print(aprobados)
```

Salida:

```text
{'Ana': 8, 'Sol': 9}
```

</details>

### Ejercicio 4: contar palabras

Cuenta las repeticiones de cada palabra en `"Sol y mar y sol"`, sin distinguir mayúsculas.

<details><summary>Ver solución</summary>

```python
texto = "Sol y mar y sol"
conteo = {}

for palabra in texto.casefold().split():
    conteo[palabra] = conteo.get(palabra, 0) + 1

print(conteo)
```

Salida:

```text
{'sol': 2, 'y': 2, 'mar': 1}
```

Aquí un bucle es más claro que una comprensión, porque el diccionario se actualiza en cada vuelta.

</details>
