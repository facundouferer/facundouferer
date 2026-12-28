---
title: 'Tipado y pruebas'
course: 'python'
slug: 'tipado-y-pruebas'
description: 'Documenta tus funciones con anotaciones de tipo, revísalas con un verificador y escribe pruebas automáticas con unittest.'
order: 14
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/herencia-y-dataclasses) viste anotaciones como `nombre: str` sin profundizar. Queda un problema propio de los proyectos reales: cambiar código sin romper lo que ya funcionaba. Las **anotaciones de tipo** describen qué espera cada función y las **pruebas automáticas** comprueban que cumple.

## Objetivos

- Anotar parámetros, retornos y colecciones.
- Entender qué verifica Python y qué verifica una herramienta externa.
- Escribir pruebas con `unittest`.
- Probar casos normales, límites y errores.

## Anotaciones de tipo

```python
def precio_final(precio: float, impuesto: float = 0.21) -> float:
    return round(precio * (1 + impuesto), 2)

def saludar(nombre: str) -> None:
    print(f"Hola, {nombre}")

saludar("Ana")
print(precio_final(100))
```

Salida:

```text
Hola, Ana
121.0
```

`nombre: str` describe el parámetro y `-> None` el retorno. Son **documentación verificable**: Python no las comprueba al ejecutar.

```python
def doble(numero: int) -> int:
    return numero * 2

print(doble("ja"))
```

Salida:

```text
jaja
```

El programa corre y repite la cadena. Un verificador como `mypy` o `pyright` (se instalan con `pip`) sí señalaría el error antes de ejecutar:

```bash
python -m pip install mypy
python -m mypy precios.py
```

## Colecciones y valores opcionales

```python
def promedio(notas: list[int]) -> float | None:
    if not notas:
        return None
    return sum(notas) / len(notas)

stock: dict[str, int] = {"pan": 4}
punto: tuple[int, int] = (2, 3)

resultado = promedio([8, 9])
if resultado is not None:
    print(f"{resultado:.1f}")
print(promedio([]), stock, punto)
```

Salida:

```text
8.5
None {'pan': 4} (2, 3)
```

`list[int]` indica una lista de enteros y `float | None`, que puede devolver `None`; un verificador te obliga a contemplarlo. Anota al menos las funciones que otros van a usar.

## Pruebas con unittest

Una **prueba** ejecuta tu código y compara el resultado con el esperado. `unittest` viene con Python. Cada caso es un método cuyo nombre empieza con `test_`, dentro de una subclase de `unittest.TestCase`.

```python
import unittest

def aplicar_descuento(precio: float, porcentaje: float) -> float:
    if not 0 <= porcentaje <= 100:
        raise ValueError("porcentaje fuera de rango")
    return precio * (100 - porcentaje) / 100

class PruebasDescuento(unittest.TestCase):
    def test_descuento_normal(self):
        self.assertEqual(aplicar_descuento(200, 25), 150)

    def test_limites(self):
        self.assertEqual(aplicar_descuento(200, 0), 200)
        self.assertEqual(aplicar_descuento(200, 100), 0)

    def test_porcentaje_invalido(self):
        with self.assertRaises(ValueError):
            aplicar_descuento(200, 101)

if __name__ == "__main__":
    unittest.main()
```

Al ejecutar el archivo, `unittest` informa algo así (el tiempo varía):

```text
...
----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
```

Cada punto es una prueba superada; una `F` es un fallo y una `E`, una excepción inesperada. Para decimales usa `assertAlmostEqual`.

En un proyecto, las pruebas van en archivos `test_*.py` que importan el código, y se ejecutan todas con:

```bash
python -m unittest
```

## Preparar datos con setUp

`setUp` se ejecuta antes de **cada** prueba, para que no dependan entre sí.

```python
import unittest

class Carrito:
    def __init__(self) -> None:
        self.items: list[float] = []

    def agregar(self, precio: float) -> None:
        self.items.append(precio)

    def total(self) -> float:
        return sum(self.items)

class PruebasCarrito(unittest.TestCase):
    def setUp(self):
        self.carrito = Carrito()

    def test_vacio(self):
        self.assertEqual(self.carrito.total(), 0)

    def test_suma(self):
        self.carrito.agregar(10)
        self.carrito.agregar(5)
        self.assertEqual(self.carrito.total(), 15)

if __name__ == "__main__":
    unittest.main()
```

## Una nota sobre pytest

[pytest](https://docs.pytest.org) es una alternativa muy popular que se instala con `pip`. Permite escribir funciones `test_...` con `assert` simple y muestra fallos detallados. Lo que aprendiste sobre qué probar vale igual.

## Qué conviene probar

Empieza por las reglas que más importan: cálculos, validaciones y decisiones. Para cada una, piensa en un caso normal, en los valores que están justo en el límite y en una entrada que deba rechazarse. Cuando encuentres un error, escribe primero una prueba que lo reproduzca, comprueba que falla y recién entonces corrígelo: así ese problema no vuelve sin que te enteres. Las pruebas son más fáciles cuando las funciones reciben datos y devuelven resultados, sin depender de `input`.

## Errores comunes

- **Creer que las anotaciones validan en ejecución.**
- **Probar solo el caso feliz:** agrega límites, vacíos y errores.
- **Pruebas que dependen del orden** o de datos compartidos.
- **Nombrar un método sin `test_`:** no se ejecuta.
- **Llamar `unittest.py` a tu archivo:** tapa el módulo.

## Resumen

- Las anotaciones documentan tipos; `mypy` o `pyright` las verifican.
- `list[int]`, `dict[str, int]` y `X | None` cubren lo habitual.
- `unittest` ejecuta métodos `test_` con aserciones.
- `setUp` aísla cada prueba.

Con esto cierras el curso: ya puedes escribir, organizar y probar programas completos. El siguiente paso es construir un proyecto propio de principio a fin.

## Ejercicios prácticos

### Ejercicio 1: anotar

Anota una función que reciba una lista de nombres y devuelva la cantidad de cada inicial.

<details><summary>Ver solución</summary>

```python
def iniciales(nombres: list[str]) -> dict[str, int]:
    conteo: dict[str, int] = {}
    for nombre in nombres:
        conteo[nombre[0]] = conteo.get(nombre[0], 0) + 1
    return conteo

print(iniciales(["Ana", "Abel", "Sol"]))
```

Salida:

```text
{'A': 2, 'S': 1}
```

</details>

### Ejercicio 2: probar una función

Escribe pruebas para `es_par`.

<details><summary>Ver solución</summary>

```python
import unittest

def es_par(n: int) -> bool:
    return n % 2 == 0

class PruebasEsPar(unittest.TestCase):
    def test_par(self):
        self.assertTrue(es_par(4))

    def test_impar(self):
        self.assertFalse(es_par(7))

    def test_cero(self):
        self.assertTrue(es_par(0))

if __name__ == "__main__":
    unittest.main()
```

</details>

### Ejercicio 3: probar errores

Prueba que `dividir` lance `ValueError` con divisor cero.

<details><summary>Ver solución</summary>

```python
import unittest

def dividir(a: float, b: float) -> float:
    if b == 0:
        raise ValueError("divisor cero")
    return a / b

class PruebasDividir(unittest.TestCase):
    def test_divide(self):
        self.assertAlmostEqual(dividir(1, 3), 0.333, places=3)

    def test_cero(self):
        with self.assertRaises(ValueError):
            dividir(1, 0)

if __name__ == "__main__":
    unittest.main()
```

</details>

### Ejercicio 4: primero la prueba

Define los casos para `es_palindromo` y luego la función.

<details><summary>Ver solución</summary>

```python
import unittest

def es_palindromo(texto: str) -> bool:
    letras = "".join(texto.casefold().split())
    return letras == letras[::-1]

class PruebasPalindromo(unittest.TestCase):
    def test_frase(self):
        self.assertTrue(es_palindromo("Anita lava la tina"))

    def test_no_lo_es(self):
        self.assertFalse(es_palindromo("Python"))

if __name__ == "__main__":
    unittest.main()
```

Escribir la prueba antes te obliga a decidir qué debe hacer la función.

</details>
