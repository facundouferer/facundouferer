---
title: 'Contenedores y algoritmos'
course: 'cpp'
slug: 'contenedores-y-algoritmos'
description: 'Elige entre vector, map, set y unordered_map, escribe lambdas y usa los algoritmos de la biblioteca estándar.'
order: 13
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/plantillas) aprendiste a escribir código genérico. La biblioteca estándar está construida así: **contenedores** que guardan datos y **algoritmos** que operan sobre ellos. Hasta ahora ordenar, buscar o contar significaba escribir bucles a mano.

## Objetivos

- Elegir un contenedor según el problema.
- Entender los iteradores.
- Escribir lambdas.
- Usar `sort`, `find_if`, `count_if`, `accumulate` y vistas.

## Contenedores

| Contenedor | Úsalo para |
| --- | --- |
| `std::vector` | secuencia; la opción por defecto |
| `std::array` | secuencia de tamaño fijo |
| `std::map` | clave y valor, ordenado por clave |
| `std::unordered_map` | clave y valor, sin orden, búsqueda rápida en promedio |
| `std::set` | valores únicos ordenados |

```cpp
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <vector>

int main() {
    const std::vector<std::string> votos{"sol", "luna", "sol", "mar", "sol"};

    std::map<std::string, int> conteo{};
    for (const auto& voto : votos) {
        ++conteo[voto];
    }
    for (const auto& [opcion, total] : conteo) {
        std::cout << opcion << ": " << total << '\n';
    }

    const std::set<std::string> distintos(votos.begin(), votos.end());
    std::cout << distintos.size() << " opciones\n";
    return 0;
}
```

Salida:

```text
luna: 1
mar: 1
sol: 3
3 opciones
```

`conteo[voto]` **crea** la clave con valor `0` si no existe. Para consultar sin insertar usa `contains` o `find`. `[opcion, total]` es un **enlace estructurado**: da nombre a las dos partes de cada par. El orden de `std::unordered_map` no está definido, así que no dependas de él.

## Iteradores y lambdas

Un **iterador** señala una posición. `begin()` apunta al primer elemento y `end()`, a la posición siguiente al último. `std::find` devuelve `end()` cuando no encuentra.

Una **lambda** es una función sin nombre escrita donde se necesita. Los corchetes indican qué captura del entorno: `[limite]` por copia, `[&total]` por referencia, `[]` nada.

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> edades{15, 22, 40, 17, 33};
    int limite{18};

    const auto es_mayor = [limite](int edad) { return edad >= limite; };

    const auto primero = std::find_if(edades.begin(), edades.end(), es_mayor);
    if (primero != edades.end()) {
        std::cout << "Primer mayor: " << *primero << '\n';
    }
    std::cout << std::count_if(edades.begin(), edades.end(), es_mayor) << " mayores\n";
    return 0;
}
```

Salida:

```text
Primer mayor: 22
3 mayores
```

## Ordenar y reducir

C++20 añade versiones en `std::ranges` que reciben el contenedor completo. `std::accumulate`, de `<numeric>`, combina los elementos partiendo de un valor inicial, cuyo tipo determina el del resultado.

```cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

struct Alumno {
    std::string nombre;
    int nota;
};

int main() {
    std::vector<Alumno> alumnos{{"Ana", 8}, {"Beto", 5}, {"Caro", 10}};

    std::ranges::sort(alumnos, [](const Alumno& a, const Alumno& b) {
        return a.nota > b.nota;
    });
    for (const auto& a : alumnos) {
        std::cout << a.nombre << ' ' << a.nota << '\n';
    }

    const int suma{std::accumulate(alumnos.begin(), alumnos.end(), 0,
        [](int total, const Alumno& a) { return total + a.nota; })};
    std::cout << "Suma: " << suma << '\n';
    return 0;
}
```

Salida:

```text
Caro 10
Ana 8
Beto 5
Suma: 23
```

## Vistas y borrado

Las **vistas** de `<ranges>` filtran o transforman de forma perezosa, sin crear otro contenedor. `std::erase_if` elimina los elementos que cumplen una condición.

```cpp
#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> numeros{1, 2, 3, 4, 5, 6};

    auto cuadrados_pares = numeros
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([](int n) { return n * n; });
    for (const int n : cuadrados_pares) {
        std::cout << n << ' ';
    }
    std::cout << '\n';

    std::erase_if(numeros, [](int n) { return n > 3; });
    std::cout << numeros.size() << '\n';
    return 0;
}
```

Salida:

```text
4 16 36
3
```

## Cómo elegir

Empieza con `std::vector`: sus elementos están contiguos y recorrerlo es muy rápido; con pocos datos suele ganar incluso cuando la teoría sugiere otra estructura. Cambia cuando el problema lo pida: si buscas constantemente por clave, un mapa; si solo importa saber si algo ya apareció, un conjunto; si además necesitas recorrer en orden, las versiones ordenadas.

Antes de escribir un bucle, revisa `<algorithm>`: es probable que exista una función probada y con un nombre claro, como `std::count`, `std::reverse`, `std::min_element` o `std::any_of`.

## Errores comunes

- **Desreferenciar `end()`** sin comprobar.
- **Guardar iteradores** y después modificar el vector: pueden quedar inválidos.
- **Capturar por referencia** una variable local en una lambda que vive más que ella.
- **Usar `map[clave]` solo para consultar:** inserta.
- **Escribir un comparador con `<=` o `>=`:** `sort` exige un orden estricto.

## Resumen

- Empieza con `std::vector`; usa `map` o `set` si necesitas claves o unicidad.
- Los algoritmos expresan la intención mejor que un bucle.
- Las lambdas adaptan los algoritmos.
- Las vistas componen operaciones sin copiar.

## Ejercicios prácticos

### Ejercicio 1: ordenar y quitar repetidos

Muestra `{3, 1, 3, 2, 1}` ordenado y sin repetidos.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <set>

int main() {
    const std::set<int> unicos{3, 1, 3, 2, 1};
    for (const int n : unicos) {
        std::cout << n << ' ';
    }
    std::cout << '\n';
    return 0;
}
```

Salida:

```text
1 2 3
```

</details>

### Ejercicio 2: buscar precio

Consulta un precio en un `map` sin insertar claves.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    const std::map<std::string, int> precios{{"pan", 2}, {"leche", 3}};
    const auto it = precios.find("leche");
    if (it != precios.end()) {
        std::cout << it->second << '\n';
    }
    std::cout << precios.contains("miel") << '\n';
    return 0;
}
```

Salida:

```text
3
0
```

</details>

### Ejercicio 3: todos positivos

Comprueba con un algoritmo que todos los valores sean positivos.

<details><summary>Ver solución</summary>

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> v{4, 9, 1};
    const bool ok{std::ranges::all_of(v, [](int n) { return n > 0; })};
    std::cout << ok << '\n';
    return 0;
}
```

Salida:

```text
1
```

</details>
