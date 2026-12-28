---
title: 'Listas y tuplas'
course: 'python'
slug: 'listas-y-tuplas'
description: 'Agrupa datos en listas y tuplas, accede por índice y rebanadas, ordena, desempaqueta y entiende la mutabilidad y los alias.'
order: 6
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/bucles) repetiste instrucciones, pero cada dato seguía necesitando su propia variable. Con cuarenta calificaciones eso es inmanejable. Las **listas** y las **tuplas** guardan muchos valores en orden bajo un solo nombre.

## Objetivos

- Crear listas y acceder a sus elementos por índice y rebanada.
- Agregar, quitar, buscar y ordenar elementos.
- Recorrer listas, con `enumerate` y `zip` cuando haga falta.
- Distinguir objetos mutables de inmutables y evitar problemas de **alias**.
- Usar tuplas y desempaquetado.

## Crear y leer una lista

```python
frutas = ["manzana", "pera", "uva", "kiwi"]

print(frutas)
print(len(frutas))
print(frutas[0])
print(frutas[-1])
print(frutas[1:3])
print(frutas[:2])
print(frutas[::-1])
```

Salida:

```text
['manzana', 'pera', 'uva', 'kiwi']
4
manzana
kiwi
['pera', 'uva']
['manzana', 'pera']
['kiwi', 'uva', 'pera', 'manzana']
```

Los índices empiezan en `0` y los negativos cuentan desde el final. Una **rebanada** `lista[inicio:fin:paso]` crea una lista nueva y no incluye `fin`. Pedir un índice que no existe produce `IndexError`.

## Modificar una lista

```python
tareas = ["comprar", "cocinar"]

tareas.append("limpiar")
tareas.insert(0, "despertar")
tareas[1] = "comprar pan"
tareas.remove("cocinar")
ultima = tareas.pop()

print(tareas)
print(f"Quitada: {ultima}")
print("despertar" in tareas)
print(tareas.index("comprar pan"))
```

Salida:

```text
['despertar', 'comprar pan']
Quitada: limpiar
True
1
```

`append` agrega al final, `insert` en una posición, `remove` borra la primera aparición de un valor y `pop` quita y devuelve un elemento (el último si no das índice).

## Ordenar y recorrer

`sort` ordena la propia lista; `sorted` devuelve una copia ordenada.

```python
notas = [7, 10, 4, 8]

print(sorted(notas))
print(notas)
notas.sort(reverse=True)
print(notas)
print(sum(notas), max(notas), min(notas))

for posicion, nota in enumerate(notas, start=1):
    print(f"{posicion}. {nota}")
```

Salida:

```text
[4, 7, 8, 10]
[7, 10, 4, 8]
[10, 8, 7, 4]
29 10 4
1. 10
2. 8
3. 7
4. 4
```

`enumerate` entrega posición y valor. `zip` recorre dos secuencias a la par:

```python
alumnos = ["Ana", "Luis"]
puntajes = [9, 7]

for alumno, puntaje in zip(alumnos, puntajes):
    print(f"{alumno}: {puntaje}")
```

Salida:

```text
Ana: 9
Luis: 7
```

## Mutabilidad y alias

Las listas son **mutables**: se pueden modificar sin crear otra. Las cadenas y los números son **inmutables**. La consecuencia importante es que asignar una lista a otro nombre **no la copia**:

```python
original = [1, 2, 3]
alias = original
copia = original.copy()

alias.append(4)

print(original)
print(copia)
print(alias is original, copia is original)
```

Salida:

```text
[1, 2, 3, 4]
[1, 2, 3]
True False
```

`alias` y `original` son dos etiquetas sobre la **misma** lista. `copy` (o `original[:]`) crea otra, pero la copia es **superficial**: si la lista contiene listas, las internas siguen compartidas.

```python
tablero = [[0, 0], [0, 0]]
copia = tablero.copy()
copia[0][0] = 9
print(tablero)
```

Salida:

```text
[[9, 0], [0, 0]]
```

Por la misma razón, `[[0] * 2] * 3` repite tres veces la misma fila. Créalas con un bucle:

```python
filas = []
for _ in range(3):
    filas.append([0] * 2)
filas[0][0] = 1
print(filas)
```

Salida:

```text
[[1, 0], [0, 0], [0, 0]]
```

El nombre `_` indica que no te interesa el valor de la vuelta.

## Tuplas y desempaquetado

Una **tupla** es una secuencia inmutable, escrita con paréntesis. Sirve para datos que van juntos y no deben cambiar, como una coordenada.

```python
punto = (4, 7)
x, y = punto
print(x, y)

x, y = y, x
print(x, y)

primero, *resto = [10, 20, 30]
print(primero, resto)

unitaria = ("solo",)
print(type(unitaria))
```

Salida:

```text
4 7
7 4
10 [20, 30]
<class 'tuple'>
```

Lo que hace una tupla es la **coma**, no los paréntesis; por eso la tupla de un elemento lleva una coma final. Intentar `punto[0] = 1` produce `TypeError`.

## Errores comunes

- **Creer que `b = a` copia la lista.** Ambos nombres apuntan al mismo objeto.
- **Escribir `lista = lista.sort()`.** `sort` devuelve `None` y pierdes la lista.
- **Borrar elementos mientras recorres la misma lista:** se saltan elementos. Construye una lista nueva.
- **Usar el índice `len(lista)`:** el último es `len(lista) - 1`.

## Resumen

- Las listas son secuencias mutables; las tuplas, inmutables.
- Los índices empiezan en 0 y las rebanadas crean copias.
- `append`, `insert`, `remove`, `pop` y `sort` modifican la lista.
- Asignar no copia; `copy` hace una copia superficial.
- El desempaquetado reparte los elementos en varios nombres.

En la próxima lección, **Diccionarios y conjuntos**, buscarás datos por una clave en lugar de una posición.

## Ejercicios prácticos

### Ejercicio 1: promedio

Calcula el promedio de `[8, 6, 9, 5]` y cuenta cuántas notas lo superan.

<details><summary>Ver solución</summary>

```python
notas = [8, 6, 9, 5]
promedio = sum(notas) / len(notas)
superan = 0

for nota in notas:
    if nota > promedio:
        superan += 1

print(promedio, superan)
```

Salida:

```text
7.0 2
```

</details>

### Ejercicio 2: sin repetidos

A partir de `[3, 1, 3, 2, 1]` crea una lista sin duplicados que conserve el orden.

<details><summary>Ver solución</summary>

```python
numeros = [3, 1, 3, 2, 1]
unicos = []

for numero in numeros:
    if numero not in unicos:
        unicos.append(numero)

print(unicos)
```

Salida:

```text
[3, 1, 2]
```

</details>

### Ejercicio 3: proteger el original

Ordena de menor a mayor una copia de `precios = [500, 100, 300]` sin alterar la lista.

<details><summary>Ver solución</summary>

```python
precios = [500, 100, 300]
ordenados = sorted(precios)
print(precios)
print(ordenados)
```

Salida:

```text
[500, 100, 300]
[100, 300, 500]
```

`sorted` crea una lista nueva; `sort` habría cambiado `precios`.

</details>

### Ejercicio 4: el más caro

Dada `[("pan", 900), ("leche", 1200)]`, muestra el producto más caro.

<details><summary>Ver solución</summary>

```python
productos = [("pan", 900), ("leche", 1200)]
mejor_nombre, mejor_precio = productos[0]

for nombre, precio in productos:
    if precio > mejor_precio:
        mejor_nombre, mejor_precio = nombre, precio

print(f"{mejor_nombre}: {mejor_precio}")
```

Salida:

```text
leche: 1200
```

</details>
