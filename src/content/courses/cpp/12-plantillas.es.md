---
title: 'Plantillas'
course: 'cpp'
slug: 'plantillas'
description: 'Escribe funciones y clases genéricas con plantillas, usa parámetros de valor y expresa requisitos con conceptos de C++20.'
order: 12
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/copia-y-movimiento) afinaste cómo viajan los objetos. Queda otro tipo de repetición: una función `maximo` para `int`, otra idéntica para `double`, otra para `std::string`. Las **plantillas** permiten escribir el código una vez y dejar el tipo como parámetro.

## Objetivos

- Escribir funciones y clases plantilla.
- Entender la deducción de tipos.
- Usar parámetros de plantilla que son valores.
- Restringir una plantilla con conceptos.

## Plantillas de función

```cpp
#include <iostream>
#include <string>

template <typename T>
const T& maximo(const T& a, const T& b) {
    return (a < b) ? b : a;
}

int main() {
    std::cout << maximo(3, 9) << '\n';
    std::cout << maximo(2.5, 1.5) << '\n';
    std::cout << maximo(std::string{"pera"}, std::string{"uva"}) << '\n';
    std::cout << maximo<double>(3, 4.5) << '\n';
    return 0;
}
```

Salida:

```text
9
2.5
uva
4.5
```

El compilador **deduce** `T` de los argumentos y genera una función concreta para cada tipo usado. Con `maximo(3, 4.5)` la deducción falla porque hay dos candidatos; `<double>` lo decide. `T` solo sirve si admite las operaciones del cuerpo, en este caso `<`.

Devolvemos una referencia a uno de los argumentos: úsala enseguida o cópiala; no guardes una referencia a un resultado obtenido de temporales.

## Plantillas de clase

```cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>

template <typename T>
class Pila {
public:
    void apilar(T valor) { datos_.push_back(std::move(valor)); }
    void desapilar() { datos_.pop_back(); }  // requiere que no esté vacía
    const T& cima() const { return datos_.back(); }
    bool vacia() const { return datos_.empty(); }

private:
    std::vector<T> datos_{};
};

int main() {
    Pila<std::string> tareas{};
    tareas.apilar("leer");
    tareas.apilar("practicar");

    while (!tareas.vacia()) {
        std::cout << tareas.cima() << '\n';
        tareas.desapilar();
    }
    return 0;
}
```

Salida:

```text
practicar
leer
```

`std::vector` y `std::unique_ptr` son plantillas: por eso escribes `std::vector<int>`.

Como el compilador necesita ver la definición completa para generar cada versión, las plantillas se escriben normalmente **en la cabecera**, no en un `.cpp` separado.

## Parámetros que son valores

Un parámetro de plantilla puede ser un número conocido al compilar. Así funciona `std::array<int, 3>`, un arreglo de tamaño fijo que no pierde su tamaño.

```cpp
#include <array>
#include <cstddef>
#include <iostream>

template <std::size_t N>
int sumar(const std::array<int, N>& valores) {
    int total{0};
    for (const int v : valores) {
        total += v;
    }
    return total;
}

int main() {
    const std::array<int, 3> a{1, 2, 3};
    const std::array<int, 5> b{1, 1, 1, 1, 1};
    std::cout << sumar(a) << ' ' << sumar(b) << '\n';
    return 0;
}
```

Salida:

```text
6 5
```

## Conceptos

Si usas una plantilla con un tipo inadecuado, el error puede ser largo y confuso. En C++20, un **concepto** declara el requisito en la firma.

```cpp
#include <concepts>
#include <iostream>

template <std::integral T>
bool es_par(T n) {
    return n % 2 == 0;
}

template <typename T>
concept Sumable = requires(T a, T b) {
    { a + b } -> std::convertible_to<T>;
};

template <Sumable T>
T duplicar(const T& x) {
    return x + x;
}

int main() {
    std::cout << es_par(8) << ' ' << duplicar(21) << ' ' << duplicar(1.5) << '\n';
    return 0;
}
```

Salida:

```text
1 42 3
```

Ahora `es_par(2.5)` no compila y el mensaje señala que `double` no cumple `std::integral`. `requires` enumera expresiones que deben ser válidas.

También puedes escribir `auto` en un parámetro (`void mostrar(const auto& x)`): es una forma abreviada de plantilla.

## Qué ocurre al compilar

Una plantilla por sí sola no genera código. Cada combinación de argumentos usada produce una **instanciación**: `maximo<int>` y `maximo<double>` son dos funciones distintas. Por eso este polimorfismo se resuelve al compilar, a diferencia de las funciones virtuales, que eligen la versión durante la ejecución.

Usa plantillas cuando los tipos se conocen al compilar y el algoritmo es el mismo. Usa herencia cuando necesites mezclar tipos distintos en una misma colección mientras el programa corre. El precio de las plantillas son compilaciones más lentas y, a veces, un ejecutable más grande.

## Errores comunes

- **Definir la plantilla en un `.cpp`** y usarla desde otro: error de enlace.
- **Mezclar tipos** que impiden deducir `T`.
- **Suponer operaciones** que el tipo no tiene.
- **Generalizar antes de tiempo.** Escribe una plantilla cuando haya al menos dos usos reales.

## Resumen

- Una plantilla es un molde; el compilador genera las versiones usadas.
- Puede parametrizar tipos y valores.
- Los conceptos documentan y comprueban requisitos.
- Las definiciones van en cabeceras.

## Ejercicios prácticos

### Ejercicio 1: contar iguales

Cuenta cuántas veces aparece un valor en un `std::vector<T>`.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <vector>

template <typename T>
int contar(const std::vector<T>& v, const T& buscado) {
    int total{0};
    for (const auto& x : v) {
        if (x == buscado) {
            ++total;
        }
    }
    return total;
}

int main() {
    const std::vector<char> letras{'a', 'b', 'a'};
    std::cout << contar(letras, 'a') << '\n';
    return 0;
}
```

Salida:

```text
2
```

</details>

### Ejercicio 2: par genérico

Crea `Par<A, B>` con dos valores de tipos distintos.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <string>

template <typename A, typename B>
struct Par {
    A primero;
    B segundo;
};

int main() {
    const Par<std::string, int> edad{"Ada", 36};
    std::cout << edad.primero << ' ' << edad.segundo << '\n';
    return 0;
}
```

Salida:

```text
Ada 36
```

La biblioteca ya ofrece `std::pair`.

</details>

### Ejercicio 3: solo decimales

Restringe una función `mitad` a tipos de coma flotante.

<details><summary>Ver solución</summary>

```cpp
#include <concepts>
#include <iostream>

template <std::floating_point T>
T mitad(T x) {
    return x / 2;
}

int main() {
    std::cout << mitad(5.0) << '\n';
    return 0;
}
```

Salida:

```text
2.5
```

</details>
