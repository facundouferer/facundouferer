---
title: 'Diccionarios y conjuntos'
course: 'python'
slug: 'diccionarios-y-conjuntos'
description: 'Asocia claves con valores en diccionarios, cuenta y agrupa datos, y usa conjuntos para eliminar duplicados y comparar grupos.'
order: 7
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/listas-y-tuplas) accediste a los datos por su posición. Pero para saber el teléfono de una persona no quieres recordar que está en el índice 37: quieres preguntar por su **nombre**. Los **diccionarios** resuelven eso, y los **conjuntos** se ocupan de los elementos sin repetición.

## Objetivos

- Crear diccionarios y leer, agregar, cambiar y borrar entradas.
- Evitar `KeyError` con `in` y `get`.
- Recorrer claves, valores y pares.
- Contar y agrupar información.
- Usar conjuntos y sus operaciones.

## Diccionarios

Un diccionario (`dict`) guarda pares **clave: valor** entre llaves.

```python
contacto = {"nombre": "Marta", "telefono": "351-555", "edad": 41}

print(contacto["nombre"])
contacto["ciudad"] = "Salta"
contacto["edad"] = 42
del contacto["telefono"]
print(contacto)
print(len(contacto))
```

Salida:

```text
Marta
{'nombre': 'Marta', 'edad': 42, 'ciudad': 'Salta'}
3
```

Asignar a una clave nueva la agrega; a una existente, la reemplaza. Las claves no se repiten y deben ser **inmutables**: cadenas, números o tuplas, pero no listas. Los diccionarios conservan el orden de inserción.

## Claves que no existen

Leer con corchetes una clave ausente produce `KeyError`. Hay dos formas de evitarlo:

```python
precios = {"pan": 900, "leche": 1200}

if "queso" in precios:
    print(precios["queso"])
else:
    print("No hay queso")

print(precios.get("queso"))
print(precios.get("queso", 0))
print(precios.pop("pan"))
print(precios)
```

Salida:

```text
No hay queso
None
0
900
{'leche': 1200}
```

`get` devuelve `None`, o el valor por defecto que indiques, sin modificar el diccionario. `pop` quita la clave y devuelve su valor. `in` busca entre las **claves**.

## Recorrer un diccionario

```python
stock = {"tornillos": 120, "clavos": 0, "tuercas": 45}

for producto in stock:
    print(producto, end=" ")
print()

for producto, cantidad in stock.items():
    estado = "ok" if cantidad > 0 else "reponer"
    print(f"{producto:<10} {cantidad:>4} {estado}")

print(sum(stock.values()))
```

Salida:

```text
tornillos clavos tuercas
tornillos   120 ok
clavos        0 reponer
tuercas      45 ok
165
```

Recorrer el diccionario entrega claves; `items` entrega pares y `values`, los valores. `<10` alinea a la izquierda en diez espacios y `>4` a la derecha en cuatro. No agregues ni borres claves mientras lo recorres: Python lo detiene con `RuntimeError`.

## Contar y agrupar

```python
palabra = "banana"
frecuencia = {}

for letra in palabra:
    frecuencia[letra] = frecuencia.get(letra, 0) + 1

print(frecuencia)

personas = [("Ana", "Ventas"), ("Luis", "Soporte"), ("Sol", "Ventas")]
equipos = {}

for nombre, area in personas:
    equipos.setdefault(area, []).append(nombre)

print(equipos)
```

Salida:

```text
{'b': 1, 'a': 3, 'n': 2}
{'Ventas': ['Ana', 'Sol'], 'Soporte': ['Luis']}
```

`setdefault` devuelve el valor de la clave y, si no existe, primero la crea con el que le pasas.

Los diccionarios se pueden anidar y combinar. Con `|` se unen dos, y ante claves repetidas gana el de la derecha:

```python
base = {"tema": "claro", "idioma": "es"}
usuario = {"tema": "oscuro"}
ajustes = base | usuario
print(ajustes)

agenda = {"Marta": {"ciudad": "Salta"}}
print(agenda["Marta"]["ciudad"])
```

Salida:

```text
{'tema': 'oscuro', 'idioma': 'es'}
Salta
```

## Conjuntos

Un conjunto (`set`) es una colección **sin duplicados** y sin posiciones. Preguntar si contiene un elemento es muy rápido.

```python
inscriptos = ["ana", "luis", "ana", "sol"]
unicos = set(inscriptos)

print(len(inscriptos), len(unicos))
print("sol" in unicos)

unicos.add("pablo")
unicos.discard("luis")
print(sorted(unicos))
```

Salida:

```text
4 3
True
['ana', 'pablo', 'sol']
```

Como un conjunto no garantiza orden, usamos `sorted` para mostrarlo de forma predecible. Un conjunto vacío se crea con `set()`, porque `{}` es un diccionario vacío.

Las operaciones de teoría de conjuntos son directas:

```python
frontend = {"ana", "luis", "sol"}
backend = {"luis", "pablo"}

print(sorted(frontend | backend))
print(sorted(frontend & backend))
print(sorted(frontend - backend))
print(sorted(frontend ^ backend))
```

Salida:

```text
['ana', 'luis', 'pablo', 'sol']
['luis']
['ana', 'sol']
['ana', 'pablo', 'sol']
```

Son unión, intersección, diferencia y diferencia simétrica.

## Errores comunes

- **Leer una clave inexistente con corchetes:** usa `get` o comprueba con `in`.
- **Creer que `{}` es un conjunto:** es un diccionario.
- **Usar una lista como clave:** produce `TypeError`; usa una tupla.
- **Depender del orden de un conjunto.**
- **Olvidar que `b = a` crea un alias**, igual que con las listas; usa `a.copy()`.

## Resumen

- Un diccionario asocia claves únicas con valores.
- `get`, `in`, `items`, `values`, `pop` y `setdefault` cubren el uso diario.
- Contar y agrupar son patrones clásicos con diccionarios.
- Un conjunto elimina duplicados y ofrece unión, intersección y diferencia.

En la próxima lección, **Funciones**, pondrás nombre a bloques de código para reutilizarlos.

## Ejercicios prácticos

### Ejercicio 1: precio total

Dado el diccionario de precios `{"pan": 900, "leche": 1200}` y el pedido `["pan", "pan", "leche"]`, calcula el total.

<details><summary>Ver solución</summary>

```python
precios = {"pan": 900, "leche": 1200}
pedido = ["pan", "pan", "leche"]
total = 0

for producto in pedido:
    total += precios[producto]

print(total)
```

Salida:

```text
3000
```

</details>

### Ejercicio 2: votos

Cuenta los votos de `["rojo", "azul", "rojo"]` y muestra el resultado.

<details><summary>Ver solución</summary>

```python
votos = ["rojo", "azul", "rojo"]
conteo = {}

for voto in votos:
    conteo[voto] = conteo.get(voto, 0) + 1

for color, cantidad in conteo.items():
    print(f"{color}: {cantidad}")
```

Salida:

```text
rojo: 2
azul: 1
```

</details>

### Ejercicio 3: alumnos ausentes

Con `lista = {"ana", "luis", "sol"}` y `presentes = {"sol", "ana"}`, muestra quién faltó.

<details><summary>Ver solución</summary>

```python
lista = {"ana", "luis", "sol"}
presentes = {"sol", "ana"}
print(sorted(lista - presentes))
```

Salida:

```text
['luis']
```

</details>

### Ejercicio 4: invertir un diccionario

Convierte `{"ar": "Argentina", "uy": "Uruguay"}` en un diccionario de país a código.

<details><summary>Ver solución</summary>

```python
paises = {"ar": "Argentina", "uy": "Uruguay"}
codigos = {}

for codigo, pais in paises.items():
    codigos[pais] = codigo

print(codigos)
```

Salida:

```text
{'Argentina': 'ar', 'Uruguay': 'uy'}
```

Solo funciona sin pérdidas si los valores originales no se repiten.

</details>
