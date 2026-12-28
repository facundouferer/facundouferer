---
title: 'Clases y objetos'
course: 'python'
slug: 'clases-y-objetos'
description: 'Modela entidades con clases, atributos y métodos, personaliza su representación y protege sus datos con propiedades.'
order: 12
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/modulos-y-entornos-virtuales) repartiste funciones en módulos. Pero cuando los datos viajan sueltos en diccionarios y las reglas viven en funciones separadas, es fácil romperlos. Una **clase** une datos y comportamiento en un tipo nuevo.

## Objetivos

- Definir clases con `__init__`, atributos y métodos.
- Crear objetos y entender `self`.
- Distinguir atributos de instancia y de clase.
- Implementar `__str__`, `__repr__` y `__eq__`.
- Validar datos con propiedades.

## Clase, objeto y self

Una **clase** es un molde y un **objeto** (o instancia) es algo creado con ese molde.

```python
class Cuenta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("el monto debe ser positivo")
        self.saldo += monto

ana = Cuenta("Ana", 100)
luis = Cuenta("Luis")

ana.depositar(50)
print(ana.titular, ana.saldo)
print(luis.titular, luis.saldo)
```

Salida:

```text
Ana 150
Luis 0
```

`__init__` se ejecuta al crear el objeto y prepara sus **atributos**. `self` es el objeto sobre el que se está trabajando: en `ana.depositar(50)`, Python pasa `ana` como `self`. Cada instancia tiene sus propios valores. Por convención, los nombres de clase usan `PascalCase`.

## Atributos de clase e instancia

Un atributo definido en el cuerpo de la clase lo **comparten** todas las instancias.

```python
class Usuario:
    total = 0

    def __init__(self, nombre):
        self.nombre = nombre
        self.roles = []
        Usuario.total += 1

a = Usuario("a")
b = Usuario("b")
a.roles.append("admin")

print(Usuario.total)
print(a.roles, b.roles)
```

Salida:

```text
2
['admin'] []
```

Si `roles = []` estuviera en el cuerpo de la clase, todos los usuarios compartirían la misma lista. Los datos propios de cada objeto se crean en `__init__`.

## Representar y comparar

Los métodos con doble guion bajo (*dunder*) integran tus objetos con Python.

```python
class Punto:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __repr__(self):
        return f"Punto(x={self.x}, y={self.y})"

    def __eq__(self, otro):
        if not isinstance(otro, Punto):
            return NotImplemented
        return (self.x, self.y) == (otro.x, otro.y)

p = Punto(1, 2)
print(p)
print(repr(p))
print([p])
print(p == Punto(1, 2), p is Punto(1, 2))
```

Salida:

```text
(1, 2)
Punto(x=1, y=2)
[Punto(x=1, y=2)]
True False
```

`__str__` es el texto para personas y `__repr__` para quien programa (lo usan las listas). Sin `__eq__`, `==` solo es verdadero si es el mismo objeto. `isinstance` comprueba el tipo, y `NotImplemented` le dice a Python que esta comparación no corresponde. Al definir `__eq__` sin `__hash__`, las instancias ya no sirven como claves de diccionario ni elementos de un conjunto.

## Propiedades y encapsulación

Python no tiene atributos privados reales. Un guion bajo (`_saldo`) indica «uso interno». `@property` permite leer como atributo algo que pasa por un método y validar las asignaciones.

```python
class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

    @property
    def precio(self):
        return self._precio

    @precio.setter
    def precio(self, valor):
        if valor < 0:
            raise ValueError("precio negativo")
        self._precio = valor

    @property
    def precio_con_iva(self):
        return round(self._precio * 1.21, 2)

libro = Producto("Libro", 100)
libro.precio = 200
print(libro.precio, libro.precio_con_iva)

try:
    libro.precio = -1
except ValueError as error:
    print(error)
```

Salida:

```text
200 242.0
precio negativo
```

La línea `self.precio = precio` de `__init__` también pasa por la validación. La sintaxis `@nombre` es un **decorador**: envuelve la función que sigue. `precio_con_iva` no tiene *setter*, así que es de solo lectura.

No escribas getters y setters por costumbre: empieza con atributos simples y pasa a propiedades cuando necesites reglas.

## Cuándo conviene una clase

Una clase vale la pena cuando varios datos siempre viajan juntos y hay reglas que deben cumplirse sobre ellos, o cuando vas a crear muchos objetos con la misma forma y comportamiento. Si solo necesitas transformar un dato, una función es más simple. Si solo necesitas agrupar valores sin reglas, un diccionario o una tupla pueden alcanzar. Antes de escribir una clase, pregúntate qué responsabilidad tendrá cada objeto y qué operaciones debe ofrecer: esos serán sus métodos, y los datos que necesiten serán sus atributos.

## Errores comunes

- **Olvidar `self`** en los parámetros de un método o al acceder a un atributo.
- **Usar una lista como atributo de clase** esperando que sea individual.
- **Llamar `self.precio` dentro de su propio getter:** recursión infinita.
- **Escribir `_init_`** con un solo guion bajo de cada lado.
- **Crear una clase para todo:** a veces una función o un diccionario bastan.

## Resumen

- Una clase define un tipo; cada objeto tiene sus atributos.
- `__init__` inicializa y `self` es la instancia actual.
- Los atributos de clase se comparten.
- `__str__`, `__repr__` y `__eq__` integran los objetos.
- `@property` valida sin cambiar la forma de uso.

En la próxima lección, **Herencia y dataclasses**, reutilizarás clases y escribirás menos código repetido.

## Ejercicios prácticos

### Ejercicio 1: rectángulo

Crea `Rectangulo` con ancho y alto y un método `area`.

<details><summary>Ver solución</summary>

```python
class Rectangulo:
    def __init__(self, ancho, alto):
        self.ancho = ancho
        self.alto = alto

    def area(self):
        return self.ancho * self.alto

print(Rectangulo(3, 4).area())
```

Salida:

```text
12
```

</details>

### Ejercicio 2: contador

Crea `Contador` con un método `sumar` y un `__str__`.

<details><summary>Ver solución</summary>

```python
class Contador:
    def __init__(self):
        self.valor = 0

    def sumar(self):
        self.valor += 1

    def __str__(self):
        return f"Contador: {self.valor}"

c = Contador()
c.sumar()
c.sumar()
print(c)
```

Salida:

```text
Contador: 2
```

</details>

### Ejercicio 3: temperatura

Crea una clase con `celsius` y una propiedad de solo lectura `fahrenheit`.

<details><summary>Ver solución</summary>

```python
class Temperatura:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

print(Temperatura(100).fahrenheit)
```

Salida:

```text
212.0
```

</details>

### Ejercicio 4: biblioteca

Crea `Estante` que guarde libros y muestre cuántos tiene con `len`.

<details><summary>Ver solución</summary>

```python
class Estante:
    def __init__(self):
        self.libros = []

    def agregar(self, titulo):
        self.libros.append(titulo)

    def __len__(self):
        return len(self.libros)

estante = Estante()
estante.agregar("Ficciones")
print(len(estante))
```

Salida:

```text
1
```

`__len__` hace que `len` funcione con tu clase.

</details>
