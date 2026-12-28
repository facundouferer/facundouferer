---
title: 'Módulos y entornos virtuales'
course: 'python'
slug: 'modulos-y-entornos-virtuales'
description: 'Importa la biblioteca estándar, divide tu programa en módulos, aísla dependencias con venv e instala paquetes con pip.'
order: 11
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/excepciones-y-archivos) usaste `pathlib` mediante un `import` sin detenerte en él. Cuando un programa crece, un solo archivo se vuelve inmanejable y aparecen librerías externas. Los **módulos** organizan el código y los **entornos virtuales** aíslan las dependencias de cada proyecto.

## Objetivos

- Importar módulos con las distintas formas de `import`.
- Conocer algunos módulos útiles de la biblioteca estándar.
- Crear tus propios módulos y entender `__name__`.
- Crear un entorno virtual e instalar paquetes con `pip`.

## Formas de importar

Un **módulo** es un archivo de Python con funciones, clases y variables que puedes reutilizar.

```python
import math
import statistics as stats
from datetime import date, timedelta

print(math.sqrt(81))
print(math.ceil(4.2), math.floor(4.8))
print(stats.mean([7, 9, 10, 6]))

entrega = date(2026, 12, 27) + timedelta(days=10)
print(entrega)
```

Salida:

```text
9.0
5 4
8
2027-01-06
```

- `import math` deja el módulo accesible con su nombre.
- `import statistics as stats` le pone un alias.
- `from datetime import date` trae nombres concretos.

Evita `from modulo import *`: llena el espacio de nombres y no se sabe de dónde viene cada cosa. Los imports van al principio del archivo.

## La biblioteca estándar

Python incluye muchos módulos listos para usar, sin instalar nada.

```python
import json
import random
from collections import Counter

dado = random.randint(1, 6)
print(1 <= dado <= 6)

conteo = Counter("mississippi")
print(conteo.most_common(2))

datos = {"nombre": "Ana", "idiomas": ["es", "en"]}
texto = json.dumps(datos, ensure_ascii=False)
print(texto)
print(json.loads(texto)["idiomas"][0])
```

Salida:

```text
True
[('i', 4), ('s', 4)]
{"nombre": "Ana", "idiomas": ["es", "en"]}
es
```

`random` genera valores aleatorios (con `random.seed` la secuencia es repetible; para contraseñas usa `secrets`), `Counter` cuenta elementos y `json` convierte entre objetos y texto JSON.

## Tus propios módulos

Supón esta estructura:

```text
proyecto/
├── main.py
└── precios.py
```

Los dos fragmentos siguientes son archivos distintos, por eso no se ejecutan sueltos. `precios.py`:

<!-- check: skip -->
```python
IVA = 0.21

def con_iva(precio):
    return round(precio * (1 + IVA), 2)
```

Y `main.py`, en la misma carpeta:

<!-- check: skip -->
```python
import precios

print(precios.con_iva(1000))
```

Un **paquete** es una carpeta con módulos, normalmente con un archivo `__init__.py`; se importa como `from tienda.precios import con_iva`.

## El bloque principal

Al importar un módulo, Python ejecuta todo su código. La variable `__name__` vale `"__main__"` solo cuando el archivo se ejecuta directamente.

```python
def con_iva(precio):
    return round(precio * 1.21, 2)

def main():
    print(con_iva(1000))
    print(__name__)

if __name__ == "__main__":
    main()
```

Salida:

```text
1210.0
__main__
```

Así el archivo funciona como programa y también como módulo, sin imprimir nada al importarlo. Si se importara, `__name__` valdría el nombre del módulo.

## Entornos virtuales

Dos proyectos pueden necesitar versiones distintas de la misma librería. Un **entorno virtual** es una carpeta con su propio intérprete y sus propios paquetes. Los comandos se ejecutan en la terminal, dentro de la carpeta del proyecto:

```bash
python3 -m venv .venv
source .venv/bin/activate        # macOS y Linux
.venv\Scripts\Activate.ps1       # Windows PowerShell
```

Al activarlo, el indicador de la terminal muestra `(.venv)` y `python` apunta al del entorno. Para salir, `deactivate`. No subas `.venv` a tu repositorio: agrégalo a `.gitignore`.

## Instalar paquetes con pip

`pip` instala paquetes publicados en [PyPI](https://pypi.org).

```bash
python -m pip install requests
python -m pip list
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt
```

Usar `python -m pip` garantiza que instalas en el intérprete activo. `requirements.txt` registra versiones para que otra persona reproduzca el entorno. Antes de instalar, verifica el nombre exacto: existen paquetes maliciosos con nombres parecidos a los populares.

Herramientas como `uv`, `Poetry` o `pipx` automatizan estas tareas, pero `venv` y `pip` vienen con Python y son la base que conviene conocer.

## Errores comunes

- **Llamar a un archivo igual que un módulo** (`random.py`, `json.py`): tapa al original.
- **Instalar fuera del entorno** por no activarlo.
- **`ModuleNotFoundError`:** el paquete no está instalado en el intérprete que ejecutas.
- **Imports circulares:** dos módulos que se importan entre sí.
- **Ejecutar código suelto al importar** sin el bloque `__main__`.

## Resumen

- `import` reutiliza código propio y de la biblioteca estándar.
- `if __name__ == "__main__":` separa la ejecución de la importación.
- `venv` aísla dependencias y `pip` las instala.
- `requirements.txt` permite reproducir el entorno.

En la próxima lección, **Clases y objetos**, crearás tus propios tipos que unen datos y comportamiento.

## Ejercicios prácticos

### Ejercicio 1: área de un círculo

Calcula con `math.pi` el área de un círculo de radio 3, con dos decimales.

<details><summary>Ver solución</summary>

```python
import math

radio = 3
print(f"{math.pi * radio ** 2:.2f}")
```

Salida:

```text
28.27
```

</details>

### Ejercicio 2: días hasta una fecha

Calcula cuántos días faltan del 27 de diciembre de 2026 al 1 de enero de 2027.

<details><summary>Ver solución</summary>

```python
from datetime import date

faltan = date(2027, 1, 1) - date(2026, 12, 27)
print(faltan.days)
```

Salida:

```text
5
```

</details>

### Ejercicio 3: guardar en JSON

Guarda una lista de tareas en un archivo JSON y vuelve a leerla.

<details><summary>Ver solución</summary>

```python
import json
from pathlib import Path

ruta = Path("tareas.json")
tareas = ["estudiar", "practicar"]
ruta.write_text(json.dumps(tareas), encoding="utf-8")

leidas = json.loads(ruta.read_text(encoding="utf-8"))
print(leidas)
```

Salida:

```text
['estudiar', 'practicar']
```

</details>

### Ejercicio 4: módulo con punto de entrada

Escribe un archivo con la función `saludo(nombre)` que solo imprima cuando se ejecute directamente.

<details><summary>Ver solución</summary>

```python
def saludo(nombre):
    return f"Hola, {nombre}"

if __name__ == "__main__":
    print(saludo("equipo"))
```

Salida:

```text
Hola, equipo
```

Otro archivo puede usar `saludo` sin que se imprima nada al importarlo.

</details>
