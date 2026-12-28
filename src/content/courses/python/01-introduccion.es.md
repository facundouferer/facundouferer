---
title: 'Introducción a Python'
course: 'python'
slug: 'introduccion'
description: 'Conoce qué es Python, instálalo, ejecuta tus primeros programas y aprende a leer los errores más frecuentes del comienzo.'
order: 1
lang: 'es'
published: true
---

Este es el punto de partida del curso, así que no hay una lección anterior. El problema que resuelve es muy concreto: cómo pasar de no haber escrito nunca un programa en Python a tener uno funcionando en tu computadora y entender qué ocurrió al ejecutarlo.

## Objetivos

- Explicar qué es Python y para qué se usa.
- Instalar Python 3.12 o superior y comprobar la versión.
- Usar el intérprete interactivo y ejecutar un archivo `.py`.
- Mostrar texto en pantalla con `print`.
- Escribir comentarios y leer un mensaje de error sin asustarte.

## Qué es Python

Python es un lenguaje de programación de propósito general: sirve para automatizar tareas, crear sitios y servicios web, analizar datos, escribir herramientas de línea de comandos y trabajar en inteligencia artificial. Se destaca por una sintaxis legible, que se parece bastante a instrucciones escritas en inglés.

Se suele decir que es un lenguaje **interpretado**: tú escribes un archivo de texto y un programa llamado **intérprete** lo lee y lo ejecuta, sin un paso de compilación que tengas que hacer a mano. Por dentro, el intérprete traduce tu código a un formato intermedio (bytecode) antes de ejecutarlo, pero eso ocurre de forma automática.

## Instalar Python

En este curso usamos **Python 3.12 o superior**.

- **Windows:** descarga el instalador desde [python.org](https://www.python.org/downloads/) y marca la opción para agregar Python al `PATH`.
- **macOS:** usa el instalador de python.org o, si tienes Homebrew, `brew install python`.
- **Linux:** muchas distribuciones ya lo traen; si la versión es antigua, instala una nueva con el gestor de paquetes.

Para comprobarlo, abre una terminal y escribe:

```bash
python3 --version
```

Deberías ver algo como `Python 3.12.4`. En Windows el comando suele ser `python` o `py`. En el resto del curso escribimos `python3`; usa el que funcione en tu sistema.

## El intérprete interactivo

Si ejecutas `python3` sin nada más, aparece el **REPL** (lee, evalúa, imprime y repite). Verás el símbolo `>>>`: cada línea que escribes se ejecuta al presionar Enter.

```text
>>> print("Hola")
Hola
>>> 7
7
```

El REPL es ideal para probar una idea rápida. Para salir, escribe `exit()`. Lo que hagas ahí no se guarda, por eso los programas de verdad se escriben en archivos.

## Tu primer programa

Crea un archivo llamado `hola.py` con este contenido:

```python
print("Hola, mundo")
print("Estoy aprendiendo Python")
```

Salida:

```text
Hola, mundo
Estoy aprendiendo Python
```

Ejecútalo desde la carpeta donde lo guardaste:

```bash
python3 hola.py
```

`print` es una **función**: una acción que ya viene preparada y que se invoca con paréntesis. Lo que escribes entre los paréntesis es lo que la función recibe. El texto entre comillas se llama **cadena de texto** y se muestra tal cual, sin las comillas. Puedes usar comillas simples o dobles, siempre que abras y cierres con la misma.

Las instrucciones se ejecutan **en orden**, de arriba hacia abajo, una por línea. No hace falta terminar cada línea con punto y coma.

## Más de un valor en print

`print` acepta varios valores separados por comas y los muestra con un espacio entre ellos. Dos opciones cambian ese comportamiento: `sep` define qué va entre los valores y `end` qué se escribe al final (por defecto, un salto de línea).

```python
print("Lunes", "Martes", "Miércoles")
print("2026", "12", "27", sep="-")
print("Cargando", end="... ")
print("listo")
print()
print("Las líneas vacías separan bloques de salida")
```

Salida:

```text
Lunes Martes Miércoles
2026-12-27
Cargando... listo

Las líneas vacías separan bloques de salida
```

Un `print()` sin nada dentro imprime una línea en blanco.

## Comentarios e indentación

Todo lo que sigue a `#` en una línea es un **comentario**: Python lo ignora. Sirve para explicar *por qué* haces algo, no para repetir lo que el código ya dice.

```python
# Encabezado del reporte
print("Ventas del día")  # título visible para el usuario
# print("Esta línea está desactivada")
print("Fin")
```

Salida:

```text
Ventas del día
Fin
```

En Python, los espacios al principio de una línea (la **indentación**) tienen significado: delimitan bloques de código, como verás más adelante. Por ahora, todas tus líneas deben empezar en la primera columna.

## Leer un error

Los errores son parte normal de programar. Este programa está mal a propósito:

<!-- check: skip -->
```python
print("Primera línea")
print("Falta cerrar las comillas)
```

Al ejecutarlo, Python muestra el nombre del archivo, el número de línea y el tipo de error, en este caso `SyntaxError`. Como el problema es de sintaxis, el intérprete ni siquiera llega a ejecutar la primera línea: antes de empezar revisa que todo el archivo esté bien escrito.

Otros errores aparecen recién **durante** la ejecución. Si escribes `prin("Hola")`, la sintaxis es válida, pero Python informa `NameError` porque no conoce nada llamado `prin`. La regla práctica: lee la **última línea** del mensaje, que dice qué pasó, y después busca el número de línea.

## Errores comunes

- **Olvidar los paréntesis:** `print "Hola"` es sintaxis de Python 2 y falla en Python 3.
- **Mezclar comillas:** `"Hola'` no cierra la cadena.
- **Escribir mal el nombre:** `Print` no es lo mismo que `print`; Python distingue mayúsculas de minúsculas.
- **Dejar espacios al inicio de una línea:** produce `IndentationError`.
- **Llamar a tu archivo igual que un módulo de Python** (por ejemplo `random.py`): más adelante te causará errores confusos.

## Resumen

- Python es un lenguaje de propósito general con sintaxis legible; este curso usa la versión 3.12 o superior.
- El REPL sirve para experimentar; los archivos `.py` guardan programas.
- `print` muestra valores, con `sep` y `end` para controlar el formato.
- `#` inicia un comentario y la indentación tiene significado.
- El mensaje de error indica la línea y el tipo de problema.

En la próxima lección, **Variables y tipos de datos**, vas a guardar valores para reutilizarlos.

## Ejercicios prácticos

### Ejercicio 1: tarjeta de presentación

Escribe un programa que muestre tu nombre, tu ciudad y un pasatiempo, cada uno en una línea, con una línea de guiones antes y después.

<details><summary>Ver solución</summary>

```python
print("--------------------")
print("Nombre: Lucía")
print("Ciudad: Córdoba")
print("Pasatiempo: fotografía")
print("--------------------")
```

Salida:

```text
--------------------
Nombre: Lucía
Ciudad: Córdoba
Pasatiempo: fotografía
--------------------
```

</details>

### Ejercicio 2: una fecha con separador

Usa un solo `print` para mostrar `27/12/2026` a partir de tres cadenas separadas.

<details><summary>Ver solución</summary>

```python
print("27", "12", "2026", sep="/")
```

Salida:

```text
27/12/2026
```

</details>

### Ejercicio 3: todo en una línea

Con tres llamadas a `print`, muestra `uno, dos, tres` en una sola línea.

<details><summary>Ver solución</summary>

```python
print("uno", end=", ")
print("dos", end=", ")
print("tres")
```

Salida:

```text
uno, dos, tres
```

Las dos primeras llamadas reemplazan el salto de línea por una coma y un espacio.

</details>

### Ejercicio 4: encontrar el error

¿Por qué falla `print("Total", sep=-)`?

<details><summary>Ver solución</summary>

`sep` necesita un valor, y un guion suelto no lo es: el texto debe ir entre comillas. Además, con un único valor el separador no se nota.

```python
print("Total", "final", sep="-")
```

Salida:

```text
Total-final
```

</details>
