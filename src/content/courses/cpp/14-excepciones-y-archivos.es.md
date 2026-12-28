---
title: 'Excepciones y archivos'
course: 'cpp'
slug: 'excepciones-y-archivos'
description: 'Informa y maneja errores con excepciones, y lee y escribe archivos con flujos que se cierran solos gracias a RAII.'
order: 14
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/contenedores-y-algoritmos) procesaste datos en memoria, que se pierden al terminar el programa. Además, ¿qué hace una función cuando no puede cumplir su trabajo? Cerramos el curso con **errores** y **archivos**.

## Objetivos

- Lanzar y capturar excepciones estándar.
- Definir una excepción propia.
- Entender el desenrollado de la pila y RAII.
- Escribir y leer archivos de texto.

## Excepciones

`throw` lanza un error y abandona el flujo normal. La ejecución salta al primer `catch` compatible, en esta función o en alguna que la llamó. Captura **por referencia constante**.

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

double promedio(const std::vector<int>& v) {
    if (v.empty()) {
        throw std::invalid_argument{"no hay datos"};
    }
    double suma{0};
    for (const int x : v) {
        suma += x;
    }
    return suma / static_cast<double>(v.size());
}

int main() {
    try {
        std::cout << promedio({4, 6}) << '\n';
        std::cout << promedio({}) << '\n';
    } catch (const std::invalid_argument& error) {
        std::cout << "Error: " << error.what() << '\n';
    }
    return 0;
}
```

Salida:

```text
5
Error: no hay datos
```

La biblioteca ofrece tipos como `std::invalid_argument`, `std::out_of_range` (lo que lanza `vector::at`) y `std::runtime_error`; todos derivan de `std::exception`. Si nadie captura, el programa termina.

## Excepciones propias y RAII

Puedes derivar de `std::runtime_error`. Al propagarse una excepción capturada, los objetos locales de los bloques que se abandonan se destruyen: es el **desenrollado de la pila**. Por eso RAII no necesita código de limpieza especial.

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

class SaldoInsuficiente : public std::runtime_error {
public:
    explicit SaldoInsuficiente(int falta)
        : std::runtime_error{"faltan " + std::to_string(falta)} {}
};

struct Registro {
    ~Registro() { std::cout << "operación cerrada\n"; }
};

void pagar(int saldo, int costo) {
    const Registro registro{};
    if (costo > saldo) {
        throw SaldoInsuficiente{costo - saldo};
    }
    std::cout << "pagado\n";
}

int main() {
    try {
        pagar(50, 80);
    } catch (const SaldoInsuficiente& error) {
        std::cout << error.what() << '\n';
    } catch (const std::exception& error) {
        std::cout << "otro error: " << error.what() << '\n';
    }
    return 0;
}
```

Salida:

```text
operación cerrada
faltan 30
```

Ordena los `catch` del más específico al más general. Usa excepciones para fallos que impiden cumplir la tarea, no para el control habitual del programa. Una función `noexcept` que deja escapar una excepción termina el programa, y un destructor no debe lanzar.

## Archivos

`<fstream>` ofrece `std::ofstream` para escribir y `std::ifstream` para leer. Funcionan como `std::cout` y `std::cin`, y su destructor cierra el archivo. Comprueba siempre que se hayan abierto.

```cpp
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

void guardar(const std::string& ruta, const std::vector<std::string>& lineas) {
    std::ofstream salida{ruta};
    if (!salida) {
        throw std::runtime_error{"no se pudo crear " + ruta};
    }
    for (const auto& linea : lineas) {
        salida << linea << '\n';
    }
}

std::vector<std::string> cargar(const std::string& ruta) {
    std::ifstream entrada{ruta};
    if (!entrada) {
        throw std::runtime_error{"no se pudo abrir " + ruta};
    }
    std::vector<std::string> lineas{};
    std::string linea{};
    while (std::getline(entrada, linea)) {
        lineas.push_back(linea);
    }
    return lineas;
}

int main() {
    try {
        guardar("tareas.txt", {"estudiar C++", "descansar"});
        for (const auto& tarea : cargar("tareas.txt")) {
            std::cout << "- " << tarea << '\n';
        }
        cargar("no-existe.txt");
    } catch (const std::runtime_error& error) {
        std::cout << error.what() << '\n';
    }
    return 0;
}
```

Salida:

```text
- estudiar C++
- descansar
no se pudo abrir no-existe.txt
```

Las rutas relativas parten de la carpeta desde la que ejecutas el programa. Abrir un `ofstream` **borra** el contenido anterior; para añadir al final usa `std::ofstream salida{ruta, std::ios::app};`.

## Errores comunes

- **Capturar por valor:** copia y puede recortar la excepción.
- **Un `catch` vacío** que oculta el problema.
- **No comprobar la apertura del archivo.**
- **Usar `while (!entrada.eof())`** en lugar de poner la lectura en la condición.
- **Lanzar textos o números** en vez de tipos derivados de `std::exception`.

## Resumen

- `throw`, `try` y `catch` separan el error del flujo normal.
- Captura por `const&`, de lo específico a lo general.
- El desenrollado de la pila ejecuta destructores.
- Los flujos de archivo aplican RAII.

Con esto completaste el recorrido: desde compilar un programa hasta escribir C++ moderno con tipos propios, la biblioteca estándar y manejo de recursos.

## Ejercicios prácticos

### Ejercicio 1: índice inválido

Captura el error de `at` en un vector.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    const std::vector<int> v{1, 2};
    try {
        std::cout << v.at(5) << '\n';
    } catch (const std::out_of_range&) {
        std::cout << "índice inválido\n";
    }
    return 0;
}
```

Salida:

```text
índice inválido
```

No mostramos `what()` porque su texto depende del compilador.

</details>

### Ejercicio 2: sumar un archivo

Escribe tres números en un archivo y súmalos al leerlo.

<details><summary>Ver solución</summary>

```cpp
#include <fstream>
#include <iostream>

int main() {
    {
        std::ofstream salida{"numeros.txt"};
        salida << 5 << ' ' << 10 << ' ' << 15 << '\n';
    }  // se cierra aquí
    std::ifstream entrada{"numeros.txt"};
    if (!entrada) {
        std::cout << "no se pudo abrir\n";
        return 1;
    }
    int suma{0};
    int n{};
    while (entrada >> n) {
        suma += n;
    }
    std::cout << suma << '\n';
    return 0;
}
```

Salida:

```text
30
```

</details>

### Ejercicio 3: validar

Escribe `int raiz_entera(int n)` que rechace negativos con una excepción.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <stdexcept>

int raiz_entera(int n) {
    if (n < 0) {
        throw std::invalid_argument{"número negativo"};
    }
    int r{0};
    while ((r + 1) <= n / (r + 1)) {
        ++r;
    }
    return r;
}

int main() {
    try {
        std::cout << raiz_entera(20) << '\n';
        std::cout << raiz_entera(-1) << '\n';
    } catch (const std::invalid_argument& error) {
        std::cout << error.what() << '\n';
    }
    return 0;
}
```

Salida:

```text
4
número negativo
```

La condición divide en lugar de multiplicar para no desbordar con números grandes.

</details>
