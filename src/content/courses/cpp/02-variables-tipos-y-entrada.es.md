---
title: 'Variables, tipos y entrada'
course: 'cpp'
slug: 'variables-tipos-y-entrada'
description: 'Guarda datos con tipos, inicialízalos con llaves, usa const y auto, y lee lo que escribe el usuario con std::cin y std::getline.'
order: 2
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/introduccion-y-compilacion) compilaste programas que siempre muestran lo mismo. Ahora el problema es otro: recordar datos, operar con ellos y recibirlos del usuario.

## Objetivos

- Declarar variables de tipos básicos e inicializarlas con llaves.
- Usar `const` y `auto` con criterio.
- Operar con números y convertir entre tipos de forma explícita.
- Leer números, palabras y líneas completas.

## Variables y tipos

Una **variable** es un espacio de memoria con nombre y tipo. El tipo determina qué valores admite y qué operaciones se pueden hacer. Los más usados:

| Tipo | Guarda | Ejemplo |
| --- | --- | --- |
| `int` | enteros | `42` |
| `double` | números con decimales | `3.5` |
| `char` | un carácter | `'A'` |
| `bool` | verdadero o falso | `true` |
| `std::string` | texto | `"hola"` |

```cpp
#include <iostream>
#include <string>

int main() {
    int edad{30};
    double altura{1.68};
    char inicial{'M'};
    bool activo{true};
    std::string ciudad{"Lima"};

    std::cout << inicial << ", " << edad << " años, " << altura << " m\n";
    std::cout << ciudad << ", activo: " << activo << '\n';
    return 0;
}
```

Salida:

```text
M, 30 años, 1.68 m
Lima, activo: 1
```

Por defecto `bool` se muestra como `1` o `0`.

## Inicializar con llaves

`int edad{30};` se llama **inicialización con llaves**. Su ventaja frente a `int edad = 30;` es que rechaza las conversiones que pierden información:

<!-- check: skip -->
```cpp
int main() {
    int total{3.9};  // error: se perderían los decimales
    return total;
}
```

El programa anterior está mal a propósito: el compilador lo rechaza. Con `=`, en cambio, `3.9` se recorta a `3` en silencio.

Las llaves vacías dan un valor inicial conocido: `int contador{};` vale `0`. Sin ninguna inicialización, una variable local `int` tiene un valor indeterminado y leerla es un error grave. **Inicializa siempre.**

## `const` y `auto`

`const` declara un valor que no cambiará. Si intentas modificarlo, no compila, y quien lee el código lo sabe de antemano.

`auto` pide al compilador que deduzca el tipo a partir del valor inicial. El tipo sigue siendo fijo. Úsalo cuando el tipo sea evidente o muy largo.

```cpp
#include <iostream>

int main() {
    const double iva{0.21};
    const auto precio = 200.0;      // double
    auto cantidad = 3;              // int
    cantidad = cantidad + 1;

    const double total{precio * cantidad * (1.0 + iva)};
    std::cout << "Total: " << total << '\n';
    return 0;
}
```

Salida:

```text
Total: 968
```

## Operaciones y conversiones

Los operadores son `+`, `-`, `*`, `/` y `%` (resto). Si ambos operandos son enteros, la división **también es entera**. Para obtener decimales, convierte uno de ellos con `static_cast`, una conversión explícita y fácil de buscar en el código.

```cpp
#include <iostream>

int main() {
    const int puntos{17};
    const int partidas{5};

    std::cout << puntos / partidas << '\n';
    std::cout << puntos % partidas << '\n';
    std::cout << static_cast<double>(puntos) / partidas << '\n';
    return 0;
}
```

Salida:

```text
3
2
3.4
```

Para modificar una variable tienes las formas cortas `+=`, `-=`, `*=`, `/=`, además de `++` y `--`, que suman o restan uno.

Los tipos tienen un rango limitado. Si un `int` supera su máximo, el comportamiento es **indefinido**: el estándar no garantiza nada. Para números muy grandes existe `long long`.

## Leer datos

`std::cin >> variable` lee un valor y lo convierte al tipo de la variable. Se detiene en los espacios, así que sirve para números y palabras sueltas. Para una línea completa usa `std::getline`.

<!-- check: stdin "Ana Torres\n25 1.70\n" -->
```cpp
#include <iostream>
#include <string>

int main() {
    std::string nombre{};
    int edad{};
    double altura{};

    std::cout << "Nombre completo: ";
    std::getline(std::cin, nombre);
    std::cout << "Edad y altura: ";
    std::cin >> edad >> altura;

    std::cout << '\n' << nombre << " tendrá " << edad + 1 << " años el año que viene.\n";
    std::cout << "Altura: " << altura << " m\n";
    return 0;
}
```

Salida:

```text
Nombre completo: Edad y altura:
Ana Torres tendrá 26 años el año que viene.
Altura: 1.7 m
```

Esa salida corresponde a las entradas `Ana Torres` y `25 1.70`; lo que escribe el usuario no forma parte de ella.

Si el usuario escribe letras donde se espera un número, la lectura falla. Aprenderás a detectarlo en la lección siguiente.

## Errores comunes

- **No inicializar.** El valor es impredecible; usa llaves.
- **Esperar decimales de `7 / 2`.** El resultado es `3`.
- **Leer un nombre con espacios usando `>>`.** Solo toma la primera palabra.
- **Usar `getline` después de `>>`.** Queda el salto de línea pendiente y `getline` lee una línea vacía. Usa `std::getline(std::cin >> std::ws, texto)` para saltar los espacios en blanco.

```cpp
#include <iostream>
#include <string>

int main() {
    int edad{};
    std::string ciudad{};
    std::cin >> edad;
    std::getline(std::cin >> std::ws, ciudad);
    std::cout << ciudad << " (" << edad << ")\n";
    return 0;
}
```

## Resumen

- Toda variable tiene un tipo fijo; inicialízala con llaves.
- `const` protege los valores que no cambian; `auto` deduce el tipo.
- La división entre enteros descarta decimales; `static_cast` convierte explícitamente.
- `>>` lee hasta un espacio y `std::getline` lee la línea entera.

## Ejercicios prácticos

### Ejercicio 1: área de un rectángulo

Lee base y altura y muestra el área.

<details><summary>Ver solución</summary>

<!-- check: stdin "4.5 2\n" -->
```cpp
#include <iostream>

int main() {
    double base{};
    double altura{};
    std::cin >> base >> altura;
    std::cout << "Área: " << base * altura << '\n';
    return 0;
}
```

Salida:

```text
Área: 9
```

</details>

### Ejercicio 2: minutos y segundos

Convierte una cantidad de segundos en minutos y segundos.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

int main() {
    const int total{200};
    std::cout << total / 60 << " min " << total % 60 << " s\n";
    return 0;
}
```

Salida:

```text
3 min 20 s
```

</details>

### Ejercicio 3: promedio

Calcula el promedio de las notas enteras 7, 8 y 8 con decimales.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

int main() {
    const int suma{7 + 8 + 8};
    const double promedio{suma / 3.0};
    std::cout << promedio << '\n';
    return 0;
}
```

Salida:

```text
7.66667
```

Al dividir por `3.0` (un `double`), `suma` se convierte a `double`. `std::cout` muestra seis cifras significativas por defecto.

</details>
