---
title: 'Condicionales'
course: 'python'
slug: 'condicionales'
description: 'Haz que tu programa decida qué hacer con if, elif, else, expresiones condicionales y match, cuidando la indentación.'
order: 4
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/operadores-y-entrada-de-datos) obtuviste respuestas `True` o `False` al comparar valores, pero el programa hacía siempre lo mismo. Con los **condicionales** puede elegir qué instrucciones ejecutar según esa respuesta.

## Objetivos

- Escribir bloques con `if`, `elif` y `else`.
- Comprender cómo la indentación define cada bloque.
- Ordenar condiciones y anidarlas solo cuando aporta claridad.
- Aprovechar la veracidad de los valores y las comparaciones encadenadas.
- Usar la expresión condicional y `match`.

## La sentencia if

```python
temperatura = 31

if temperatura > 28:
    print("Hace calor")
    print("Conviene hidratarse")

print("Fin del informe")
```

Salida:

```text
Hace calor
Conviene hidratarse
Fin del informe
```

La línea del `if` termina en `:`. Las líneas **indentadas** debajo forman el bloque y solo se ejecutan si la condición es verdadera. La última línea, sin indentar, se ejecuta siempre. La convención es indentar con **cuatro espacios**; mezclar tabulaciones y espacios provoca errores.

## else y elif

`else` cubre el caso contrario y `elif` agrega más alternativas. Se evalúan de arriba hacia abajo y **solo se ejecuta la primera** que sea verdadera.

```python
nota = 7

if nota >= 9:
    print("Sobresaliente")
elif nota >= 6:
    print("Aprobado")
elif nota >= 4:
    print("Debe recuperar")
else:
    print("Desaprobado")
```

Salida:

```text
Aprobado
```

El orden importa. Si `nota >= 4` estuviera primero, un 9 mostraría «Debe recuperar», porque también cumple esa condición. Ordena de la condición más exigente a la más general.

Este ejemplo pide el dato. Si la persona escribe `-3`:

<!-- check: stdin "-3" -->
```python
numero = int(input("Número: "))
print()

if numero > 0:
    print("Positivo")
elif numero < 0:
    print("Negativo")
else:
    print("Cero")
```

Salida:

```text
Número:
Negativo
```

## Condiciones compuestas y encadenadas

Puedes usar `and`, `or` y `not` dentro de la condición. Además, Python permite encadenar comparaciones como en matemática.

```python
edad = 34
es_socio = False

if 18 <= edad < 65 and not es_socio:
    print("Tarifa general")
else:
    print("Tarifa reducida")
```

Salida:

```text
Tarifa general
```

## Veracidad

Un `if` acepta cualquier valor. Se consideran **falsos** `False`, `None`, `0`, `0.0` y la cadena vacía; el resto cuenta como verdadero.

```python
apodo = ""

if apodo:
    print(f"Hola, {apodo}")
else:
    print("No indicaste un apodo")
```

Salida:

```text
No indicaste un apodo
```

Para preguntar específicamente por `None` se usa `is None` o `is not None`, ya que `0` o `""` también son falsos pero pueden ser datos válidos.

## Condicionales anidados

Un `if` puede estar dentro de otro, con un nivel más de indentación.

```python
usuario = "admin"
clave = "1234"

if usuario == "admin":
    if clave == "secreta":
        print("Acceso concedido")
    else:
        print("Clave incorrecta")
else:
    print("Usuario desconocido")
```

Salida:

```text
Clave incorrecta
```

Muchos niveles hacen el código difícil de seguir. A menudo `and` o una cadena de `elif` resulta más claro.

## Expresión condicional y match

Cuando solo eliges entre dos **valores**, existe una forma en una línea:

```python
stock = 0
estado = "disponible" if stock > 0 else "agotado"
print(estado)
```

Salida:

```text
agotado
```

`match` compara un valor contra varios casos. El caso `_` atrapa todo lo demás y `|` junta alternativas.

```python
dia = "sábado"

match dia:
    case "sábado" | "domingo":
        print("Fin de semana")
    case "viernes":
        print("Casi fin de semana")
    case _:
        print("Día laborable")
```

Salida:

```text
Fin de semana
```

Para rangos (`nota >= 6`) sigue siendo más directo `if`/`elif`.

## Errores comunes

- **Olvidar los dos puntos** al final de `if`, `elif` o `else`.
- **Usar `=` en la condición** en lugar de `==`; Python lo rechaza con `SyntaxError`.
- **Escribir `if dia == "sábado" or "domingo":`.** La cadena `"domingo"` siempre es verdadera. Escribe `dia == "sábado" or dia == "domingo"`.
- **Usar varios `if` separados** cuando las opciones son excluyentes: podrían ejecutarse varios.
- **Poner una condición en `else`:** `else` no la admite; para eso está `elif`.

## Resumen

- `if` ejecuta un bloque indentado cuando la condición es verdadera.
- `elif` y `else` ofrecen alternativas y solo se ejecuta una rama.
- Las comparaciones se pueden encadenar y muchos valores vacíos cuentan como falsos.
- `a if condicion else b` elige un valor y `match` compara contra casos.

En la próxima lección, **Bucles**, repetirás instrucciones sin copiarlas.

## Ejercicios prácticos

### Ejercicio 1: mayor de dos números

Con `a = 12` y `b = 30`, muestra cuál es mayor o si son iguales.

<details><summary>Ver solución</summary>

```python
a = 12
b = 30

if a > b:
    print(f"El mayor es {a}")
elif b > a:
    print(f"El mayor es {b}")
else:
    print("Son iguales")
```

Salida:

```text
El mayor es 30
```

</details>

### Ejercicio 2: descuento por monto

Pide el monto de una compra: desde 50000 hay 10 % de descuento y desde 100000 hay 20 %. Prueba con `120000`.

<details><summary>Ver solución</summary>

<!-- check: stdin "120000" -->
```python
monto = float(input("Monto: "))
print()

if monto >= 100000:
    descuento = 0.20
elif monto >= 50000:
    descuento = 0.10
else:
    descuento = 0.0

print(f"Total a pagar: ${monto * (1 - descuento):.2f}")
```

Salida:

```text
Monto:
Total a pagar: $96000.00
```

La condición más alta va primero.

</details>

### Ejercicio 3: año bisiesto

Un año es bisiesto si es divisible por 4 y no por 100, o si es divisible por 400. Comprueba `1900`.

<details><summary>Ver solución</summary>

```python
anio = 1900

if (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0:
    print(f"{anio} es bisiesto")
else:
    print(f"{anio} no es bisiesto")
```

Salida:

```text
1900 no es bisiesto
```

</details>

### Ejercicio 4: comandos

Con `match`, responde al comando guardado en `orden`: `ayuda`, `salir` (o `fin`) y cualquier otro.

<details><summary>Ver solución</summary>

```python
orden = "fin"

match orden:
    case "ayuda":
        print("Comandos: ayuda, salir")
    case "salir" | "fin":
        print("Hasta luego")
    case _:
        print("Comando desconocido")
```

Salida:

```text
Hasta luego
```

</details>
