---
title: 'Funciones y referencias'
course: 'cpp'
slug: 'funciones-y-referencias'
description: 'Divide el programa en funciones, pasa argumentos por valor, referencia o referencia constante y separa el código en archivos.'
order: 4
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/condicionales-y-bucles) todo el código vivía dentro de `main`. A medida que crece, se repite y cuesta leerlo. Las **funciones** permiten ponerle nombre a una tarea, escribirla una vez y usarla muchas veces.

## Objetivos

- Declarar, definir y llamar funciones.
- Distinguir paso por valor, por referencia y por referencia constante.
- Usar sobrecarga y argumentos por defecto.
- Separar un programa en un archivo de cabecera y uno de código.

## Definir y llamar

Una función tiene un tipo de retorno, un nombre, parámetros y un cuerpo. `void` indica que no devuelve nada.

```cpp
#include <iostream>

int maximo(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

void separador() {
    std::cout << "----\n";
}

int main() {
    separador();
    std::cout << maximo(3, 9) << '\n';
    separador();
    return 0;
}
```

Salida:

```text
----
9
----
```

El compilador lee de arriba abajo, así que una función debe estar **declarada** antes de usarse. Puedes declarar su firma arriba, `int maximo(int a, int b);`, y definirla después de `main`.

## Paso por valor

Por defecto, el parámetro es una **copia** del argumento. Modificarlo no afecta al original, y eso suele ser bueno para tipos pequeños como `int` o `double`.

## Referencias

Una **referencia** (`int&`) es otro nombre para un objeto que ya existe. Debe inicializarse y no se puede reasignar a otro objeto. Como parámetro, permite que la función modifique la variable del llamador.

```cpp
#include <iostream>

void duplicar_copia(int n) {
    n *= 2;
    std::cout << "copia: " << n << '\n';
}

void duplicar(int& n) {
    n *= 2;
}

int main() {
    int saldo{50};

    duplicar_copia(saldo);
    std::cout << saldo << '\n';

    duplicar(saldo);
    std::cout << saldo << '\n';
    return 0;
}
```

Salida:

```text
copia: 100
50
100
```

## Referencia constante

Copiar un texto largo cuesta tiempo y memoria. `const std::string&` evita la copia y promete no modificar el original. Es la forma habitual de recibir objetos grandes que solo vas a leer.

```cpp
#include <iostream>
#include <string>

void saludar(const std::string& nombre) {
    std::cout << "Hola, " << nombre << '\n';
}

int main() {
    const std::string usuario{"Grace"};
    saludar(usuario);
    saludar("Linus");
    return 0;
}
```

Salida:

```text
Hola, Grace
Hola, Linus
```

Una referencia constante también acepta valores temporales, como `"Linus"`. Nunca devuelvas una referencia a una variable local: la variable desaparece al terminar la función.

## Sobrecarga y valores por defecto

Varias funciones pueden compartir nombre si sus parámetros difieren (**sobrecarga**). Un parámetro puede tener además un valor por defecto.

```cpp
#include <iostream>

int area(int lado) {
    return lado * lado;
}

int area(int base, int altura) {
    return base * altura;
}

double con_impuesto(double precio, double tasa = 0.21) {
    return precio * (1.0 + tasa);
}

int main() {
    std::cout << area(4) << ' ' << area(4, 5) << '\n';
    std::cout << con_impuesto(100) << ' ' << con_impuesto(100, 0.1) << '\n';
    return 0;
}
```

Salida:

```text
16 20
121 110
```

## Varios archivos

En proyectos reales las declaraciones van en una **cabecera** (`.hpp`) y las definiciones en un `.cpp`. `#pragma once` evita que la cabecera se incluya dos veces en el mismo archivo; no es parte del estándar, pero la admiten los compiladores habituales.

```cpp
// calculos.hpp
#pragma once

int cuadrado(int n);
```

```cpp
// calculos.cpp
#include "calculos.hpp"

int cuadrado(int n) {
    return n * n;
}
```

```cpp
// main.cpp
#include <iostream>
#include "calculos.hpp"

int main() {
    std::cout << cuadrado(12) << '\n';
    return 0;
}
```

Se compilan juntos, y el programa muestra `144`:

```bash
g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp calculos.cpp -o programa
```

Las cabeceras propias se incluyen con comillas; las estándar, con `< >`.

## Errores comunes

- **Olvidar `return`** en una función que devuelve un valor: el comportamiento es indefinido.
- **Creer que una copia modifica el original.** Si necesitas modificarlo, usa `&`.
- **Devolver una referencia a una variable local.**
- **Compilar solo `main.cpp`** cuando hay varios archivos: el enlazador informa una referencia sin definir.

## Resumen

- Una función agrupa una tarea con nombre, parámetros y resultado.
- Valor: copia. `T&`: modifica el original. `const T&`: lee sin copiar.
- La sobrecarga distingue funciones por sus parámetros.
- La cabecera declara y el `.cpp` define.

## Ejercicios prácticos

### Ejercicio 1: es primo

Escribe `bool es_primo(int n)` y muestra los primos menores que 20.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

bool es_primo(int n) {
    if (n < 2) {
        return false;
    }
    for (int d{2}; d * d <= n; ++d) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}

int main() {
    for (int n{2}; n < 20; ++n) {
        if (es_primo(n)) {
            std::cout << n << ' ';
        }
    }
    std::cout << '\n';
    return 0;
}
```

Salida:

```text
2 3 5 7 11 13 17 19
```

</details>

### Ejercicio 2: intercambiar

Escribe una función que intercambie dos enteros.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

void intercambiar(int& a, int& b) {
    const int temporal{a};
    a = b;
    b = temporal;
}

int main() {
    int x{1};
    int y{2};
    intercambiar(x, y);
    std::cout << x << ' ' << y << '\n';
    return 0;
}
```

Salida:

```text
2 1
```

La biblioteca ya ofrece `std::swap`; escribirlo una vez sirve para entender las referencias.

</details>

### Ejercicio 3: elegir la firma

¿Cómo declararías una función que solo cuenta las letras `a` de un texto largo?

<details><summary>Ver solución</summary>

`int contar_a(const std::string& texto);` evita copiar el texto y garantiza que no se modifica. El resultado es pequeño y se devuelve por valor.

</details>
