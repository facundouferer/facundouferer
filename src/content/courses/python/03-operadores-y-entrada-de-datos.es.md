---
title: 'Operadores y entrada de datos'
course: 'python'
slug: 'operadores-y-entrada-de-datos'
description: 'Calcula con operadores aritméticos, compara y combina condiciones, trabaja con texto y pide datos al usuario con input.'
order: 3
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/variables-y-tipos-de-datos) guardaste datos en variables, pero todos estaban escritos en el código. Ahora resolverás dos problemas: **calcular** a partir de esos datos y **pedirlos** a quien ejecuta el programa.

## Objetivos

- Usar los operadores aritméticos y conocer su precedencia.
- Actualizar variables con operadores como `+=`.
- Comparar valores y combinar resultados con `and`, `or` y `not`.
- Operar con cadenas de texto.
- Leer datos con `input` y convertirlos al tipo correcto.

## Operadores aritméticos

```python
a = 17
b = 5

print(f"Suma: {a + b}")
print(f"Resta: {a - b}")
print(f"Producto: {a * b}")
print(f"División: {a / b}")
print(f"División entera: {a // b}")
print(f"Resto: {a % b}")
print(f"Potencia: {b ** 2}")
```

Salida:

```text
Suma: 22
Resta: 12
Producto: 85
División: 3.4
División entera: 3
Resto: 2
Potencia: 25
```

`/` siempre devuelve un `float`, incluso si la cuenta es exacta. `//` redondea **hacia abajo** (con negativos, `-7 // 2` da `-4`) y `%` da el resto. Juntos sirven para repartir: 17 caramelos entre 5 personas son `17 // 5` para cada una y sobran `17 % 5`.

Dividir por cero detiene el programa con `ZeroDivisionError`.

## Precedencia y asignación compuesta

Primero se resuelve la potencia, después multiplicación, división y resto, y al final suma y resta. Los paréntesis cambian el orden y también hacen la intención más clara.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)

saldo = 1000
saldo += 500
saldo -= 200
saldo *= 2
print(saldo)
```

Salida:

```text
14
20
2600
```

`saldo += 500` equivale a `saldo = saldo + 500`. Existen `-=`, `*=`, `/=` y otros.

Los `float` se guardan en binario y algunos decimales no tienen representación exacta:

```python
total = 0.1 + 0.2
print(total)
print(round(total, 2))
print(total == 0.3)
```

Salida:

```text
0.30000000000000004
0.3
False
```

Por eso no conviene comparar decimales con `==`. Para dinero suele trabajarse en centavos con enteros.

## Comparar y combinar

Las comparaciones producen un `bool`: `==`, `!=`, `<`, `>`, `<=`, `>=`. Con `and` (ambas verdaderas), `or` (al menos una) y `not` (lo contrario) se combinan.

```python
edad = 20
tiene_entrada = False

print(edad >= 18)
print(edad >= 18 and tiene_entrada)
print(edad >= 18 or tiene_entrada)
print(not tiene_entrada)
```

Salida:

```text
True
False
True
True
```

`and` y `or` evalúan de izquierda a derecha y se detienen apenas conocen el resultado.

## Operadores con texto

`+` une cadenas, `*` las repite e `in` pregunta si una está contenida en otra.

```python
nombre = "Ana"
apellido = "Gómez"
completo = nombre + " " + apellido

print(completo)
print("-" * 12)
print("Gó" in completo)
```

Salida:

```text
Ana Gómez
------------
True
```

`+` no mezcla tipos: `"Total: " + 5` produce `TypeError`. Usa una f-string o `str(5)`.

## Entrada de datos con input

`input` muestra un mensaje, espera a que la persona escriba y presione Enter, y devuelve lo escrito **siempre como `str`**. Si necesitas un número, conviértelo.

Si la persona escribe `Lucía` y después `1995`:

<!-- check: stdin "Lucía\n1995" -->
```python
nombre = input("Nombre: ")
nacimiento = int(input("Año de nacimiento: "))
edad = 2026 - nacimiento
print()
print(f"{nombre}, en 2026 cumples {edad} años")
```

Salida:

```text
Nombre: Año de nacimiento:
Lucía, en 2026 cumples 31 años
```

En esa salida los dos mensajes quedan pegados porque lo que se teclea, incluido el Enter, lo muestra la terminal y no el programa. En tu pantalla verás cada respuesta junto a su pregunta.

Si la persona escribe algo que no es un número, `int` falla con `ValueError`. En la lección **Excepciones y archivos** verás cómo manejarlo.

## Errores comunes

- **Olvidar convertir lo que devuelve `input`:** `"2" + "3"` es `"23"`, no `5`.
- **Confundir `=` con `==`:** el primero asigna, el segundo compara.
- **Usar `^` para potencias:** en Python es `**`; `^` hace otra operación.
- **Escribir `edad >= 18 and <= 65`:** cada comparación necesita sus dos lados.
- **Comparar `float` con `==`** sin redondear.

## Resumen

- Los operadores aritméticos incluyen `/`, `//`, `%` y `**`.
- La precedencia se controla con paréntesis y `+=` actualiza una variable.
- Las comparaciones devuelven `True` o `False`, y se combinan con `and`, `or`, `not`.
- `+`, `*` e `in` también funcionan con texto.
- `input` devuelve texto: conviértelo con `int` o `float`.

En la próxima lección, **Condicionales**, el programa tomará decisiones con esas comparaciones.

## Ejercicios prácticos

### Ejercicio 1: minutos a horas

Pide una cantidad de minutos y muéstrala como horas y minutos. Prueba con `135`.

<details><summary>Ver solución</summary>

<!-- check: stdin "135" -->
```python
minutos = int(input("Minutos: "))
print()
print(f"{minutos // 60} h {minutos % 60} min")
```

Salida:

```text
Minutos:
2 h 15 min
```

</details>

### Ejercicio 2: precio con impuesto

Pide un precio y calcula el total con 21 % de IVA. Prueba con `1500`.

<details><summary>Ver solución</summary>

<!-- check: stdin "1500" -->
```python
precio = float(input("Precio: "))
total = precio * 1.21
print()
print(f"Total: ${total:.2f}")
```

Salida:

```text
Precio:
Total: $1815.00
```

</details>

### Ejercicio 3: es par

Pide un número entero y muestra `True` si es par y `False` si no. Prueba con `42`.

<details><summary>Ver solución</summary>

<!-- check: stdin "42" -->
```python
numero = int(input("Número: "))
print()
print(numero % 2 == 0)
```

Salida:

```text
Número:
True
```

Un número es par cuando el resto de dividirlo por 2 es cero.

</details>

### Ejercicio 4: acceso permitido

Con `edad = 16` y `acompanado = True`, calcula si puede entrar: necesita tener 18 o más, o tener al menos 13 y estar acompañado.

<details><summary>Ver solución</summary>

```python
edad = 16
acompanado = True

puede_entrar = edad >= 18 or (edad >= 13 and acompanado)
print(puede_entrar)
```

Salida:

```text
True
```

Los paréntesis no son obligatorios aquí, porque `and` se evalúa antes que `or`, pero evitan dudas.

</details>
