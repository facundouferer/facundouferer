---
title: 'Cadenas y vectores'
course: 'cpp'
slug: 'cadenas-y-vectores'
description: 'Manipula texto con std::string, guarda colecciones que crecen con std::vector y recórrelas con el for basado en rango.'
order: 5
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/funciones-y-referencias) organizaste el código en funciones. Pero cada variable seguía guardando un solo dato. Para cien notas no vas a declarar cien variables: necesitas una **colección**.

## Objetivos

- Usar las operaciones básicas de `std::string`.
- Crear, llenar y recorrer un `std::vector`.
- Distinguir `[]` de `at`.
- Pasar colecciones a funciones sin copiarlas.

## `std::string`

Ya usaste cadenas. Además de guardar texto, saben su tamaño, se concatenan, se comparan y permiten buscar y extraer partes. Las posiciones empiezan en `0`.

```cpp
#include <iostream>
#include <string>

int main() {
    std::string saludo{"Hola"};
    saludo += ", mundo";

    std::cout << saludo << " (" << saludo.size() << " caracteres)\n";
    std::cout << saludo[0] << '\n';
    std::cout << saludo.substr(6, 5) << '\n';

    const auto posicion = saludo.find("mundo");
    if (posicion != std::string::npos) {
        std::cout << "Encontrado en " << posicion << '\n';
    }
    return 0;
}
```

Salida:

```text
Hola, mundo (11 caracteres)
H
mundo
Encontrado en 6
```

`substr(inicio, cantidad)` copia una parte. `find` devuelve `std::string::npos` si no encuentra nada. Ten presente que `size()` cuenta **bytes**: en UTF-8, una letra con tilde ocupa más de uno.

## `std::vector`

Un `std::vector<T>` es una secuencia de elementos del tipo `T` que puede crecer y libera sola su memoria.

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> notas{8, 6, 10};
    notas.push_back(7);
    notas[1] = 9;

    std::cout << "Cantidad: " << notas.size() << '\n';
    std::cout << "Primera: " << notas.front() << ", última: " << notas.back() << '\n';

    notas.pop_back();
    std::cout << "Quedan: " << notas.size() << '\n';
    return 0;
}
```

Salida:

```text
Cantidad: 4
Primera: 8, última: 7
Quedan: 3
```

Cuidado con las llaves y los paréntesis: `std::vector<int> v{5, 0};` tiene dos elementos (5 y 0), mientras que `std::vector<int> v(5, 0);` tiene cinco ceros.

## `[]` frente a `at`

`v[i]` no comprueba nada: si `i` está fuera del vector, el comportamiento es **indefinido**. `v.at(i)` sí comprueba y, si el índice no existe, detiene el programa con un error claro (más adelante verás cómo recuperarte de él, en *Excepciones y archivos*). Usa `at` cuando el índice venga de una fuente que no controlas, o valida antes:

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> v{10, 20, 30};
    const std::size_t indice{3};

    if (indice < v.size()) {
        std::cout << v.at(indice) << '\n';
    } else {
        std::cout << "Índice fuera de rango\n";
    }
    return 0;
}
```

Salida:

```text
Índice fuera de rango
```

`std::size_t` es el tipo sin signo de los tamaños e índices.

## For basado en rango

Para visitar todos los elementos no necesitas índices:

- `for (int x : v)` copia cada elemento.
- `for (int& x : v)` permite modificarlo.
- `for (const auto& x : v)` lee sin copiar.

```cpp
#include <iostream>
#include <string>
#include <vector>

void mostrar(const std::vector<std::string>& nombres) {
    for (const auto& nombre : nombres) {
        std::cout << nombre << ' ';
    }
    std::cout << '\n';
}

int main() {
    std::vector<std::string> equipo{"ana", "beto", "caro"};
    for (auto& nombre : equipo) {
        nombre[0] = static_cast<char>(nombre[0] - 'a' + 'A');
    }
    mostrar(equipo);
    return 0;
}
```

Salida:

```text
Ana Beto Caro
```

El cambio a mayúscula funciona aquí porque son letras sin tilde en ASCII. Observa que `mostrar` recibe el vector por referencia constante.

## Llenar un vector desde la entrada

<!-- check: stdin "4 8 6\n" -->
```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<double> valores{};
    double dato{};
    while (std::cin >> dato) {
        valores.push_back(dato);
    }

    if (valores.empty()) {
        std::cout << "Sin datos\n";
        return 0;
    }
    double suma{0.0};
    for (const double v : valores) {
        suma += v;
    }
    std::cout << "Promedio: " << suma / static_cast<double>(valores.size()) << '\n';
    return 0;
}
```

Salida:

```text
Promedio: 6
```

## Errores comunes

- **Acceder fuera de rango con `[]`.**
- **Usar `front` o `back` en un vector vacío.**
- **Recorrer con `i <= v.size()`.** El último índice válido es `size() - 1`.
- **Restar con tamaños sin signo.** `v.size() - 1` en un vector vacío da un número enorme.
- **Agregar elementos dentro de un for basado en rango** sobre el mismo vector: las referencias quedan inválidas.

## Resumen

- `std::string` gestiona texto y `std::vector` secuencias que crecen.
- `at` comprueba el índice; `[]` no.
- El for basado en rango recorre sin índices; `const auto&` evita copias.
- Pasa las colecciones por `const&` si solo las lees.

## Ejercicios prácticos

### Ejercicio 1: el mayor

Escribe una función que devuelva el mayor de un vector que no está vacío.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <vector>

int mayor(const std::vector<int>& v) {
    int resultado{v.at(0)};
    for (const int x : v) {
        if (x > resultado) {
            resultado = x;
        }
    }
    return resultado;
}

int main() {
    std::cout << mayor({3, 11, 7}) << '\n';
    return 0;
}
```

Salida:

```text
11
```

</details>

### Ejercicio 2: invertir texto

Construye una cadena con los caracteres de `roma` en orden inverso.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <string>

int main() {
    const std::string texto{"roma"};
    std::string inverso{};
    for (const char c : texto) {
        inverso = c + inverso;
    }
    std::cout << inverso << '\n';
    return 0;
}
```

Salida:

```text
amor
```

</details>

### Ejercicio 3: filtrar pares

Crea un vector nuevo solo con los números pares de `{1, 2, 3, 4, 5, 6}`.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> todos{1, 2, 3, 4, 5, 6};
    std::vector<int> pares{};
    for (const int n : todos) {
        if (n % 2 == 0) {
            pares.push_back(n);
        }
    }
    for (const int n : pares) {
        std::cout << n << ' ';
    }
    std::cout << '\n';
    return 0;
}
```

Salida:

```text
2 4 6
```

</details>
