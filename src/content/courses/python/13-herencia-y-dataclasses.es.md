---
title: 'Herencia y dataclasses'
course: 'python'
slug: 'herencia-y-dataclasses'
description: 'Reutiliza código con herencia y super, elige composición cuando conviene y define clases de datos con dataclass.'
order: 13
lang: 'es'
published: true
---

En la [lección anterior](/cursos/python/clases-y-objetos) escribiste clases independientes, y muchas repetían atributos, `__init__`, `__repr__` y `__eq__`. La **herencia** y la **composición** permiten reutilizar comportamiento, y las **dataclasses** eliminan el código mecánico.

## Objetivos

- Crear subclases y redefinir métodos.
- Llamar a la clase base con `super()`.
- Aprovechar el polimorfismo.
- Decidir entre herencia y composición.
- Definir clases de datos con `@dataclass`.

## Herencia

Una **subclase** recibe los atributos y métodos de su **clase base** y puede agregar o redefinir.

```python
class Empleado:
    def __init__(self, nombre, sueldo):
        self.nombre = nombre
        self.sueldo = sueldo

    def pago_mensual(self):
        return self.sueldo

    def describir(self):
        return f"{self.nombre}: ${self.pago_mensual()}"

class Gerente(Empleado):
    def __init__(self, nombre, sueldo, bono):
        super().__init__(nombre, sueldo)
        self.bono = bono

    def pago_mensual(self):
        return super().pago_mensual() + self.bono

equipo = [Empleado("Ana", 1000), Gerente("Luis", 1500, 300)]

for persona in equipo:
    print(persona.describir())

print(isinstance(equipo[1], Empleado))
```

Salida:

```text
Ana: $1000
Luis: $1800
True
```

`super()` da acceso a la implementación de la base: úsalo en `__init__` para no olvidar sus atributos. `describir` no cambió, pero llama a `pago_mensual` de cada objeto. Eso es **polimorfismo**: el mismo mensaje produce el comportamiento propio de cada tipo.

Python también permite varias clases base; úsalo con moderación, porque el orden de búsqueda se complica.

## Polimorfismo sin herencia

En Python basta con que un objeto tenga el método que se necesita (*duck typing*).

```python
class Pato:
    def sonido(self):
        return "cuac"

class Robot:
    def sonido(self):
        return "bip"

for cosa in [Pato(), Robot()]:
    print(cosa.sonido())
```

Salida:

```text
cuac
bip
```

## Composición

La herencia expresa «**es un**»; la composición, «**tiene un**». Si solo quieres reutilizar una capacidad, guarda un objeto como atributo y delega en él.

```python
class Motor:
    def __init__(self, potencia):
        self.potencia = potencia

    def arrancar(self):
        return f"motor de {self.potencia} CV en marcha"

class Auto:
    def __init__(self, modelo, motor):
        self.modelo = modelo
        self.motor = motor

    def arrancar(self):
        return f"{self.modelo}: {self.motor.arrancar()}"

print(Auto("Sedán", Motor(110)).arrancar())
```

Salida:

```text
Sedán: motor de 110 CV en marcha
```

Un auto no *es* un motor. La composición permite cambiar la pieza sin tocar la jerarquía y suele ser la opción más flexible.

## dataclasses

El decorador `@dataclass` genera `__init__`, `__repr__` y `__eq__` a partir de los campos. Cada campo se declara con una **anotación** (`nombre: str`), obligatoria aquí; Python no verifica el tipo al ejecutar. Las anotaciones se estudian en **Tipado y pruebas**.

```python
from dataclasses import dataclass, field

@dataclass
class Libro:
    titulo: str
    autor: str
    paginas: int = 0
    etiquetas: list = field(default_factory=list)

    def es_largo(self):
        return self.paginas > 300

a = Libro("Rayuela", "Cortázar", 600)
b = Libro("Rayuela", "Cortázar", 600)

print(a)
print(a == b, a is b)
print(a.es_largo())
```

Salida:

```text
Libro(titulo='Rayuela', autor='Cortázar', paginas=600, etiquetas=[])
True False
True
```

`field(default_factory=list)` crea una lista nueva por instancia: es la versión segura del valor por defecto mutable. Los campos sin valor por defecto van primero.

## Opciones útiles

```python
from dataclasses import FrozenInstanceError, asdict, dataclass

@dataclass(frozen=True, order=True)
class Version:
    mayor: int
    menor: int = 0

versiones = [Version(3, 12), Version(3, 9), Version(2, 7)]
print(max(versiones))
print(asdict(versiones[0]))

try:
    versiones[0].menor = 13
except FrozenInstanceError:
    print("Es inmutable")
```

Salida:

```text
Version(mayor=3, menor=12)
{'mayor': 3, 'menor': 12}
Es inmutable
```

`frozen=True` impide reasignar atributos (y permite usar el objeto como clave si sus campos también son inmutables), `order=True` agrega comparaciones siguiendo el orden de los campos y `asdict` convierte a diccionario. Para validar, define `__post_init__`, que se ejecuta después de `__init__`.

## Cómo elegir

Para datos que se crean, se muestran y se comparan, empieza por una dataclass. Para cambiar un comportamiento según el caso, considera primero pasar un objeto o una función (composición) y usa herencia cuando la subclase pueda sustituir a la base en cualquier lugar sin sorpresas. Si una subclase necesita anular métodos para que no hagan nada, o rechaza argumentos que la base aceptaba, la relación «es un» probablemente sea falsa y conviene rediseñar.

## Errores comunes

- **Olvidar `super().__init__()`:** faltan atributos de la base.
- **Heredar solo para reutilizar** un método: prefiere composición.
- **Jerarquías profundas** difíciles de seguir.
- **Escribir `etiquetas: list = []`** en una dataclass: lanza `ValueError`.
- **Creer que las anotaciones validan datos.**

## Resumen

- Una subclase hereda y redefine; `super()` reutiliza la base.
- El polimorfismo permite tratar objetos distintos de la misma forma.
- La composición combina objetos y suele ser más flexible.
- `@dataclass` genera el código repetitivo; `frozen` y `order` lo amplían.

En la próxima lección, **Tipado y pruebas**, comprobarás que tu código hace lo que promete.

## Ejercicios prácticos

### Ejercicio 1: figuras

Crea `Figura` con `area` y dos subclases, `Cuadrado` y `Circulo`.

<details><summary>Ver solución</summary>

```python
import math

class Figura:
    def area(self):
        raise NotImplementedError

class Cuadrado(Figura):
    def __init__(self, lado):
        self.lado = lado

    def area(self):
        return self.lado ** 2

class Circulo(Figura):
    def __init__(self, radio):
        self.radio = radio

    def area(self):
        return math.pi * self.radio ** 2

for figura in [Cuadrado(2), Circulo(1)]:
    print(f"{figura.area():.2f}")
```

Salida:

```text
4.00
3.14
```

</details>

### Ejercicio 2: producto

Define un `Producto` como dataclass con precio y método `total(cantidad)`.

<details><summary>Ver solución</summary>

```python
from dataclasses import dataclass

@dataclass
class Producto:
    nombre: str
    precio: float

    def total(self, cantidad):
        return self.precio * cantidad

pan = Producto("Pan", 900)
print(pan)
print(pan.total(3))
```

Salida:

```text
Producto(nombre='Pan', precio=900)
2700
```

</details>

### Ejercicio 3: validación

Impide crear una `Edad` negativa con `__post_init__`.

<details><summary>Ver solución</summary>

```python
from dataclasses import dataclass

@dataclass
class Edad:
    anios: int

    def __post_init__(self):
        if self.anios < 0:
            raise ValueError("edad negativa")

try:
    Edad(-3)
except ValueError as error:
    print(error)
```

Salida:

```text
edad negativa
```

</details>

### Ejercicio 4: notificador

Haz que `Pedido` reciba un notificador con método `enviar` (composición).

<details><summary>Ver solución</summary>

```python
class Consola:
    def enviar(self, mensaje):
        print(f"Aviso: {mensaje}")

class Pedido:
    def __init__(self, notificador):
        self.notificador = notificador

    def confirmar(self):
        self.notificador.enviar("pedido confirmado")

Pedido(Consola()).confirmar()
```

Salida:

```text
Aviso: pedido confirmado
```

Puedes cambiar `Consola` por otra clase con `enviar` sin modificar `Pedido`.

</details>
