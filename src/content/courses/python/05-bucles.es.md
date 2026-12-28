---
title: 'Bucles'
course: 'python'
slug: 'bucles'
description: 'Repite instrucciones con while y for, genera secuencias con range, controla el flujo con break y continue y acumula resultados.'
order: 5
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/condicionales) tu programa aprendió a decidir. Ahora el problema es la repetición: si quieres mostrar cien números o pedir un dato hasta que sea válido, no puedes copiar la misma línea una y otra vez. Para eso están los **bucles**.

## Objetivos

- Repetir un bloque mientras se cumpla una condición con `while`.
- Recorrer secuencias con `for` y generar números con `range`.
- Recorrer los caracteres de una cadena.
- Cortar o saltar vueltas con `break` y `continue`.
- Contar y acumular resultados.

## while

`while` evalúa la condición antes de cada vuelta (**iteración**) y repite el bloque mientras sea verdadera.

```python
contador = 3

while contador > 0:
    print(f"Quedan {contador}")
    contador -= 1

print("¡Despegue!")
```

Salida:

```text
Quedan 3
Quedan 2
Quedan 1
¡Despegue!
```

Algo dentro del bloque debe acercar la condición a ser falsa. Si quitas `contador -= 1`, el bucle no termina nunca. Cuando eso pase, detén el programa con `Ctrl+C`.

## for y range

`for` toma los elementos de una secuencia, uno por vuelta. `range` genera secuencias de enteros:

- `range(5)`: del 0 al 4.
- `range(2, 6)`: del 2 al 5.
- `range(10, 0, -3)`: empieza en 10 y resta 3.

El límite final **nunca se incluye**.

```python
for numero in range(1, 5):
    print(f"{numero} al cuadrado es {numero ** 2}")

for numero in range(10, 0, -3):
    print(numero, end=" ")
print()
```

Salida:

```text
1 al cuadrado es 1
2 al cuadrado es 4
3 al cuadrado es 9
4 al cuadrado es 16
10 7 4 1
```

También puedes recorrer una cadena carácter por carácter:

```python
for letra in "sol":
    print(letra.upper())
```

Salida:

```text
S
O
L
```

`upper` devuelve la versión en mayúsculas de la cadena. Usa `for` cuando sepas qué vas a recorrer y `while` cuando dependas de una condición.

## Contar y acumular

Un **contador** suma de a uno y un **acumulador** va sumando valores. Ambos se inicializan **antes** del bucle.

```python
texto = "programar en python"
vocales = 0

for letra in texto:
    if letra in "aeiou":
        vocales += 1

total = 0
for numero in range(1, 101):
    total += numero

print(f"Vocales: {vocales}")
print(f"Suma de 1 a 100: {total}")
```

Salida:

```text
Vocales: 5
Suma de 1 a 100: 5050
```

## break y continue

`break` sale del bucle de inmediato y `continue` pasa a la siguiente vuelta.

```python
for numero in range(1, 10):
    if numero % 2 == 0:
        continue
    if numero > 6:
        break
    print(numero)
```

Salida:

```text
1
3
5
```

Un patrón muy usado es `while True` con `break` para repetir hasta obtener una respuesta. Si la persona escribe `0`, `15` y `7`:

<!-- check: stdin "0\n15\n7" -->
```python
while True:
    numero = int(input("Número del 1 al 10: "))
    print()
    if 1 <= numero <= 10:
        break
    print("Fuera de rango")

print(f"Elegiste {numero}")
```

Salida:

```text
Número del 1 al 10:
Fuera de rango
Número del 1 al 10:
Fuera de rango
Número del 1 al 10:
Elegiste 7
```

## Bucles anidados y else

Un bucle dentro de otro se ejecuta completo en cada vuelta del externo.

```python
for fila in range(1, 4):
    for columna in range(1, 4):
        print(f"{fila * columna:3}", end="")
    print()
```

Salida:

```text
  1  2  3
  2  4  6
  3  6  9
```

El `:3` reserva tres espacios para cada número y alinea la tabla. Un `break` solo sale del bucle más interno.

Un bucle puede tener `else`, que se ejecuta si terminó **sin** pasar por `break`:

```python
numero = 13

for divisor in range(2, numero):
    if numero % divisor == 0:
        print(f"{numero} no es primo")
        break
else:
    print(f"{numero} es primo")
```

Salida:

```text
13 es primo
```

## Errores comunes

- **Olvidar actualizar la variable del `while`:** el bucle es infinito.
- **Esperar que `range(1, 10)` incluya el 10:** llega hasta 9.
- **Inicializar el acumulador dentro del bucle:** se reinicia en cada vuelta.
- **Mal indentar la última línea:** con un nivel de más se repite en cada vuelta.
- **Usar `range` para recorrer una cadena** cuando `for letra in texto` es más claro.

## Resumen

- `while` repite mientras la condición sea verdadera; `for` recorre una secuencia.
- `range(inicio, fin, paso)` genera enteros y excluye el final.
- `break` corta el bucle y `continue` salta a la siguiente vuelta.
- Contadores y acumuladores se inicializan antes de repetir.
- El `else` de un bucle se ejecuta si no hubo `break`.

En la próxima lección, **Listas y tuplas**, guardarás muchos valores en una sola variable.

## Ejercicios prácticos

### Ejercicio 1: tabla de multiplicar

Muestra la tabla del 7 del 1 al 5.

<details><summary>Ver solución</summary>

```python
for factor in range(1, 6):
    print(f"7 x {factor} = {7 * factor}")
```

Salida:

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
```

</details>

### Ejercicio 2: sumar hasta cero

Pide números y súmalos hasta que se escriba `0`. Prueba con `4`, `10` y `0`.

<details><summary>Ver solución</summary>

<!-- check: stdin "4\n10\n0" -->
```python
total = 0

while True:
    numero = int(input("Número (0 para terminar): "))
    print()
    if numero == 0:
        break
    total += numero

print(f"Total: {total}")
```

Salida:

```text
Número (0 para terminar):
Número (0 para terminar):
Número (0 para terminar):
Total: 14
```

</details>

### Ejercicio 3: FizzBuzz

Del 1 al 15, muestra `Fizz` si el número es múltiplo de 3, `Buzz` si lo es de 5, `FizzBuzz` si es de ambos y el número en otro caso.

<details><summary>Ver solución</summary>

```python
for numero in range(1, 16):
    if numero % 15 == 0:
        print("FizzBuzz")
    elif numero % 3 == 0:
        print("Fizz")
    elif numero % 5 == 0:
        print("Buzz")
    else:
        print(numero)
```

Salida:

```text
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

Primero se comprueba el caso de ambos múltiplos; si no, nunca se alcanzaría.

</details>

### Ejercicio 4: invertir una palabra

Recorre `"python"` y construye la palabra al revés con un acumulador.

<details><summary>Ver solución</summary>

```python
invertida = ""

for letra in "python":
    invertida = letra + invertida

print(invertida)
```

Salida:

```text
nohtyp
```

Cada letra nueva se coloca delante de las anteriores.

</details>
