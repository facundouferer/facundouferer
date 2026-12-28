---
title: 'Excepciones y archivos'
course: 'python'
slug: 'excepciones-y-archivos'
description: 'Maneja errores con try y except, lanza tus propios avisos y lee y escribe archivos de texto con with, pathlib y UTF-8.'
order: 10
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/cadenas-y-comprensiones) transformaste texto y colecciones. Aún hay dos problemas: un dato inválido **detiene** el programa, y todo lo que calculas **se pierde** al terminar. Las **excepciones** y los **archivos** los resuelven.

## Objetivos

- Capturar excepciones concretas con `try` y `except`.
- Usar `else`, `finally` y `raise`.
- Leer y escribir archivos con `with` e indicar la codificación.
- Trabajar con rutas mediante `pathlib`.

## Qué es una excepción

Cuando algo falla durante la ejecución, Python **lanza** una excepción. Si nadie la captura, el programa termina y muestra un *traceback*. Las más habituales son `ValueError`, `TypeError`, `KeyError`, `IndexError`, `ZeroDivisionError` y `FileNotFoundError`.

```python
for texto in ["42", "cuarenta"]:
    try:
        numero = int(texto)
        print(f"Doble: {numero * 2}")
    except ValueError:
        print(f"{texto!r} no es un número")

print("El programa continúa")
```

Salida:

```text
Doble: 84
'cuarenta' no es un número
El programa continúa
```

Si algo dentro del `try` falla, se salta al `except` correspondiente. `!r` muestra el valor con sus comillas.

## Varios casos, else y finally

```python
def dividir(a, b):
    try:
        resultado = int(a) / int(b)
    except ZeroDivisionError:
        print("No se puede dividir por cero")
    except ValueError as error:
        print(f"Dato inválido: {error}")
    else:
        print(f"Resultado: {resultado}")
    finally:
        print("Operación terminada")

dividir("10", "4")
dividir("10", "0")
dividir("x", "2")
```

Salida:

```text
Resultado: 2.5
Operación terminada
No se puede dividir por cero
Operación terminada
Dato inválido: invalid literal for int() with base 10: 'x'
Operación terminada
```

`else` se ejecuta solo si no hubo excepción y `finally` siempre. `as error` da acceso al objeto de la excepción. Captura **tipos concretos**: un `except:` sin tipo también atrapa errores de programación y hasta `Ctrl+C`, y los oculta.

## Lanzar excepciones

Con `raise` avisas que una función no puede cumplir su trabajo.

```python
def retirar(saldo, monto):
    if monto <= 0:
        raise ValueError("el monto debe ser positivo")
    if monto > saldo:
        raise ValueError("saldo insuficiente")
    return saldo - monto

try:
    print(retirar(500, 200))
    print(retirar(500, 900))
except ValueError as error:
    print(f"Error: {error}")
```

Salida:

```text
300
Error: saldo insuficiente
```

La excepción sube por las llamadas hasta encontrar un `except`. Captúrala donde puedas hacer algo útil.

## Archivos con with y pathlib

`from pathlib import Path` trae de la biblioteca estándar la clase para manejar rutas; el detalle de `import` se ve en la lección **Módulos y entornos virtuales**. `with` cierra el archivo automáticamente, incluso si hay un error.

```python
from pathlib import Path

ruta = Path("compras.txt")

with open(ruta, "w", encoding="utf-8") as archivo:
    archivo.write("pan\n")
    archivo.write("café\n")

with open(ruta, "a", encoding="utf-8") as archivo:
    archivo.write("ñoquis\n")

with open(ruta, encoding="utf-8") as archivo:
    for numero, linea in enumerate(archivo, start=1):
        print(numero, linea.strip())
```

Salida:

```text
1 pan
2 café
3 ñoquis
```

Los modos principales son `"r"` (leer, por defecto), `"w"` (crear o **reemplazar**), `"a"` (agregar al final) y `"x"` (crear y fallar si existe). Indica siempre `encoding="utf-8"`: si no, la codificación depende del sistema y las tildes pueden romperse.

`write` no agrega el salto de línea; lo pones tú. Al recorrer el archivo lees línea por línea, sin cargarlo entero en memoria.

## Operaciones directas con Path

```python
from pathlib import Path

carpeta = Path("datos")
carpeta.mkdir(exist_ok=True)
ruta = carpeta / "notas.txt"

ruta.write_text("7\n9\n10\n", encoding="utf-8")

notas = [int(linea) for linea in ruta.read_text(encoding="utf-8").splitlines()]
print(notas)
print(ruta.name, ruta.suffix, ruta.stem)
print(ruta.exists(), (carpeta / "otro.txt").exists())
```

Salida:

```text
[7, 9, 10]
notas.txt .txt notas
True False
```

El operador `/` une partes de una ruta de forma válida en cualquier sistema. Las rutas relativas se resuelven desde la carpeta donde **ejecutas** el programa.

## Archivos que pueden no existir

```python
from pathlib import Path

try:
    contenido = Path("config.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    contenido = "tema=claro"
    print("No hay configuración; uso la predeterminada")

print(contenido)
```

Salida:

```text
No hay configuración; uso la predeterminada
tema=claro
```

Intentar y capturar el error suele ser mejor que preguntar antes con `exists`, porque el archivo puede cambiar entre ambos pasos.

## Errores comunes

- **Usar `except:` o `except Exception:` para todo** y ocultar fallos.
- **Poner demasiado código en el `try`.**
- **Abrir con `"w"` un archivo que querías conservar:** se vacía.
- **Olvidar `encoding="utf-8"`.**
- **Usar `pass` en un `except`** sin explicar por qué se ignora.

## Resumen

- `try`/`except` maneja fallos concretos; `else` y `finally` completan el flujo.
- `raise` señala que algo no se puede hacer.
- `with open(...)` cierra el archivo solo.
- `pathlib.Path` une rutas y lee o escribe texto.
- Indica siempre la codificación.

En la próxima lección, **Módulos y entornos virtuales**, repartirás el código en archivos e instalarás librerías sin desorden.

## Ejercicios prácticos

### Ejercicio 1: conversión segura

Escribe `a_entero(texto, defecto=0)` que devuelva el valor por defecto si la conversión falla.

<details><summary>Ver solución</summary>

```python
def a_entero(texto, defecto=0):
    try:
        return int(texto)
    except ValueError:
        return defecto

print(a_entero("15"), a_entero("quince"), a_entero("x", -1))
```

Salida:

```text
15 0 -1
```

</details>

### Ejercicio 2: pedir hasta que sea válido

Pide una edad hasta recibir un número. Prueba con `abc` y `30`.

<details><summary>Ver solución</summary>

<!-- check: stdin "abc\n30" -->
```python
while True:
    try:
        edad = int(input("Edad: "))
        print()
        break
    except ValueError:
        print()
        print("Escribe un número entero")

print(f"Edad registrada: {edad}")
```

Salida:

```text
Edad:
Escribe un número entero
Edad:
Edad registrada: 30
```

</details>

### Ejercicio 3: sumar un archivo

Escribe tres importes en `gastos.txt`, uno por línea, y súmalos.

<details><summary>Ver solución</summary>

```python
from pathlib import Path

ruta = Path("gastos.txt")
ruta.write_text("1200\n350\n450\n", encoding="utf-8")

with open(ruta, encoding="utf-8") as archivo:
    total = sum(int(linea) for linea in archivo)

print(total)
```

Salida:

```text
2000
```

</details>

### Ejercicio 4: validar un precio

Escribe `validar_precio(precio)` que lance `ValueError` si es negativo y muestra el mensaje.

<details><summary>Ver solución</summary>

```python
def validar_precio(precio):
    if precio < 0:
        raise ValueError(f"precio negativo: {precio}")
    return precio

try:
    validar_precio(-5)
except ValueError as error:
    print(error)
```

Salida:

```text
precio negativo: -5
```

</details>
