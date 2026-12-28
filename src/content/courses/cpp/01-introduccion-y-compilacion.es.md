---
title: 'Introducción y compilación'
course: 'cpp'
slug: 'introduccion-y-compilacion'
description: 'Conoce C++ moderno, instala un compilador en Windows, macOS o Linux y compila tu primer programa con advertencias activadas.'
order: 1
lang: 'es'
published: true
---

Este es el comienzo del curso, así que no hay lección anterior. El problema a resolver es básico: tienes un texto escrito en C++ y necesitas convertirlo en un programa que tu computadora pueda ejecutar. No hace falta haber estudiado C ni ningún otro lenguaje.

## Objetivos

- Entender qué es C++ y qué hace un compilador.
- Instalar un compilador en Windows, macOS o Linux.
- Compilar y ejecutar un programa con `-std=c++20 -Wall -Wextra -Wpedantic`.
- Reconocer las partes de un programa mínimo.
- Leer un mensaje de error del compilador.

## Qué es C++

C++ es un lenguaje **compilado** y de **tipado estático**: antes de ejecutar tu programa, otro programa (el compilador) lo traduce por completo a instrucciones de máquina y revisa que los tipos de datos sean coherentes. Se usa en motores de juegos, navegadores, bases de datos y sistemas donde importan la velocidad y el control de los recursos.

El lenguaje se actualiza por estándares: C++11, C++17, C++20 y siguientes. En este curso usamos **C++20** y el estilo que se conoce como C++ moderno.

## Instalar un compilador

**Linux** (Debian o Ubuntu):

```bash
sudo apt install build-essential
g++ --version
```

En Fedora el paquete es `gcc-c++`.

**macOS:** las herramientas de línea de comandos de Apple incluyen Clang.

```bash
xcode-select --install
clang++ --version
```

**Windows:** la opción más directa para este curso es MSYS2. Instálalo desde su sitio oficial, abre la terminal **UCRT64** y ejecuta:

```bash
pacman -S mingw-w64-ucrt-x86_64-gcc
g++ --version
```

También puedes usar WSL con Ubuntu y seguir las instrucciones de Linux. Visual Studio es otra buena alternativa, pero su compilador (MSVC) usa opciones distintas: `/std:c++20 /W4`.

Necesitas además un editor de texto: cualquiera sirve.

## Tu primer programa

Crea un archivo llamado `hola.cpp`:

```cpp
#include <iostream>

int main() {
    std::cout << "Hola, C++" << '\n';
    return 0;
}
```

Salida:

```text
Hola, C++
```

Cada parte tiene un motivo:

- `#include <iostream>` incorpora las herramientas de entrada y salida de la biblioteca estándar.
- `int main()` es la función principal: la ejecución empieza ahí.
- Las llaves `{ }` delimitan su cuerpo.
- `std::cout` es la salida estándar (la pantalla) y `<<` envía datos hacia ella.
- `'\n'` es un salto de línea.
- `return 0;` informa al sistema que todo terminó bien.
- Cada instrucción termina en `;`.

### Por qué escribimos `std::`

Los nombres de la biblioteca estándar viven en el espacio de nombres `std`. Verás código que empieza con `using namespace std;` para no repetirlo. Aquí lo evitamos: esa línea trae cientos de nombres de golpe, que pueden chocar con los tuyos, y el lector deja de saber de dónde viene cada uno. Escribir `std::cout` es corto y sin ambigüedades.

## Compilar y ejecutar

En la terminal, ubicada en la carpeta del archivo:

```bash
g++ -std=c++20 -Wall -Wextra -Wpedantic hola.cpp -o hola
./hola
```

En macOS puedes escribir `clang++` en lugar de `g++`. En Windows el ejecutable se llama `hola.exe`.

- `-std=c++20` elige el estándar.
- `-Wall -Wextra -Wpedantic` activan advertencias sobre código sospechoso o no estándar.
- `-o hola` da nombre al ejecutable.

Una **advertencia** no impide generar el programa, pero casi siempre señala un problema real. Acostúmbrate a dejar la compilación sin ninguna.

## Encadenar la salida y comentar

Puedes enviar varios datos con un solo `std::cout`. Los **comentarios** son notas que el compilador ignora: `//` llega hasta el final de la línea y `/* */` puede abarcar varias.

```cpp
#include <iostream>

/* Programa que muestra texto y una cuenta. */
int main() {
    std::cout << "Lenguaje: " << "C++" << '\n';
    std::cout << "2 + 3 = " << 2 + 3 << '\n';  // la cuenta se hace antes de mostrar
    return 0;
}
```

Salida:

```text
Lenguaje: C++
2 + 3 = 5
```

Lo que está entre comillas se muestra tal cual; `2 + 3` sin comillas se calcula.

## Errores comunes

- **Olvidar el `;`.** El compilador suele señalar la línea siguiente. Mira también la anterior.
- **Escribir `cout` sin `std::`.** El error dirá que el nombre no está declarado.
- **Confundir `'` con `"`.** `'\n'` es un solo carácter; `"texto"` es una cadena.
- **Ejecutar el programa viejo.** Si la compilación falla, no se genera un ejecutable nuevo.
- **Leer solo el último error.** Corrige el primero y vuelve a compilar: los demás pueden ser consecuencia de él.

Este programa está mal a propósito (falta un `;`):

<!-- check: skip -->
```cpp
#include <iostream>

int main() {
    std::cout << "Sin punto y coma" << '\n'
    return 0;
}
```

## Resumen

- C++ es un lenguaje compilado: se escribe, se compila y luego se ejecuta.
- Compilamos con `-std=c++20 -Wall -Wextra -Wpedantic`.
- La ejecución comienza en `main`.
- `std::cout` y `<<` muestran datos; evitamos `using namespace std;`.

## Ejercicios prácticos

### Ejercicio 1: presentación

Escribe un programa que muestre en dos líneas distintas tu nombre (o uno inventado) y el texto `Estoy aprendiendo C++`.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

int main() {
    std::cout << "Ada" << '\n';
    std::cout << "Estoy aprendiendo C++" << '\n';
    return 0;
}
```

</details>

### Ejercicio 2: calculadora fija

Muestra el resultado de `12 * 4` acompañado del texto de la operación, usando un solo `std::cout`.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

int main() {
    std::cout << "12 * 4 = " << 12 * 4 << '\n';
    return 0;
}
```

</details>

### Ejercicio 3: encontrar errores

¿Qué dos errores tiene `std::cout << 'Hola mundo' << '\n'`?

<details><summary>Ver solución</summary>

El texto debe ir entre comillas dobles, `"Hola mundo"`, y falta el `;` al final. Las comillas simples son para un solo carácter.

```cpp
#include <iostream>

int main() {
    std::cout << "Hola mundo" << '\n';
    return 0;
}
```

</details>
