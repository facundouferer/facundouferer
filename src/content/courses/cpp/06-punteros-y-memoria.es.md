---
title: 'Punteros y memoria'
course: 'cpp'
slug: 'punteros-y-memoria'
description: 'Entiende direcciones, punteros, nullptr, la pila y la memoria dinámica, y por qué gestionar new y delete a mano es peligroso.'
order: 6
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/cadenas-y-vectores) usaste `std::vector`, que crece solo. ¿De dónde sale esa memoria? Para entenderlo, y para leer código existente, necesitas conocer los **punteros**.

## Objetivos

- Obtener una dirección con `&` y acceder a su contenido con `*`.
- Usar `nullptr` y punteros a `const`.
- Distinguir memoria automática y memoria dinámica.
- Reconocer los errores que produce `new`/`delete` manual.

## Direcciones y punteros

Cada objeto ocupa un lugar en la memoria, que tiene una **dirección**. Un puntero es una variable que guarda una dirección. `int*` significa "puntero a `int`".

```cpp
#include <iostream>

int main() {
    int puntaje{10};
    int* puntero{&puntaje};  // & obtiene la dirección

    std::cout << *puntero << '\n';  // * accede al objeto apuntado
    *puntero = 25;
    std::cout << puntaje << '\n';
    return 0;
}
```

Salida:

```text
10
25
```

No mostramos la dirección en sí: cambia de una ejecución a otra.

## Punteros y referencias

Una referencia siempre nombra un objeto y no se reasigna. Un puntero puede no apuntar a nada y puede pasar a apuntar a otro objeto. Para expresar "no apunta a nada" se usa `nullptr`. Desreferenciar un puntero nulo es comportamiento indefinido, así que compruébalo antes.

```cpp
#include <iostream>

void mostrar(const int* dato) {
    if (dato == nullptr) {
        std::cout << "sin dato\n";
        return;
    }
    std::cout << *dato << '\n';
}

int main() {
    const int a{5};
    const int b{8};
    const int* actual{nullptr};

    mostrar(actual);
    actual = &a;
    mostrar(actual);
    actual = &b;
    mostrar(actual);
    return 0;
}
```

Salida:

```text
sin dato
5
8
```

`const int*` es un puntero a un `int` que no se puede modificar a través de él. `int* const` es un puntero que no puede cambiar de destino.

Regla práctica: usa una referencia cuando siempre haya un objeto, y un puntero cuando pueda no haberlo.

## Arreglos y aritmética de punteros

El lenguaje tiene arreglos de tamaño fijo, `int datos[3]{1, 2, 3};`. En muchas expresiones el nombre se convierte en un puntero al primer elemento, y `p + 1` apunta al siguiente. Esa conversión pierde el tamaño, razón por la cual preferimos `std::vector`.

```cpp
#include <iostream>

int main() {
    const int datos[3]{4, 7, 9};
    const int* p{datos};

    std::cout << *p << ' ' << *(p + 1) << ' ' << p[2] << '\n';
    return 0;
}
```

Salida:

```text
4 7 9
```

Salirse de los límites del arreglo es comportamiento indefinido.

## Pila y montón

Las variables locales tienen **duración automática**: se destruyen al salir de su bloque. Suele decirse que viven en la *pila*.

La **memoria dinámica** (el *montón*) se pide en tiempo de ejecución y vive hasta que se libera. `new` reserva un objeto y devuelve su dirección; `delete` lo libera. Para arreglos son `new[]` y `delete[]`.

```cpp
#include <iostream>

int main() {
    int* valor{new int{42}};
    std::cout << *valor << '\n';
    delete valor;
    valor = nullptr;
    return 0;
}
```

Salida:

```text
42
```

## Por qué es peligroso

Cada `new` exige exactamente un `delete`, en **todos** los caminos posibles:

```cpp
bool procesar(int limite) {
    int* buffer{new int[100]{}};
    if (limite > 100) {
        return false;      // fuga: nunca se libera
    }
    delete[] buffer;
    return true;
}
```

Los tres errores clásicos son:

- **Fuga:** olvidar `delete`; la memoria queda ocupada mientras dure el programa.
- **Puntero colgante:** usar un puntero después de liberar, o devolver la dirección de una variable local.
- **Doble liberación:** hacer `delete` dos veces sobre lo mismo.

Los dos últimos son comportamiento indefinido. La solución de C++ moderno es que un objeto se encargue de liberar en forma automática. Es la idea que hay detrás de `std::vector` y `std::string`, y la estudiarás como **RAII** y **punteros inteligentes**. En código nuevo no escribas `delete`; los punteros "crudos" siguen siendo útiles para observar objetos que otro administra.

## Errores comunes

- **Dejar un puntero sin inicializar.** Usa `nullptr` o una dirección válida.
- **Desreferenciar `nullptr`.**
- **Mezclar `new[]` con `delete`** (sin corchetes).
- **Declarar `int* a, b;`** y creer que ambos son punteros: `b` es un `int`. Declara uno por línea.

## Resumen

- `&x` da la dirección y `*p` accede al objeto.
- `nullptr` indica que no hay objeto.
- Lo automático se destruye solo; lo creado con `new` hay que liberarlo.
- Evita gestionar memoria a mano.

## Ejercicios prácticos

### Ejercicio 1: modificar con puntero

Escribe una función que sume 1 al entero apuntado, si el puntero no es nulo.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

void incrementar(int* n) {
    if (n != nullptr) {
        ++*n;
    }
}

int main() {
    int x{6};
    incrementar(&x);
    incrementar(nullptr);
    std::cout << x << '\n';
    return 0;
}
```

Salida:

```text
7
```

</details>

### Ejercicio 2: buscar

Devuelve un puntero al primer negativo de un vector, o `nullptr` si no hay.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <vector>

const int* primer_negativo(const std::vector<int>& v) {
    for (const int& x : v) {
        if (x < 0) {
            return &x;
        }
    }
    return nullptr;
}

int main() {
    const std::vector<int> datos{3, -2, 5};
    const int* encontrado{primer_negativo(datos)};
    if (encontrado != nullptr) {
        std::cout << *encontrado << '\n';
    }
    return 0;
}
```

Salida:

```text
-2
```

La referencia del bucle es esencial: con una copia devolverías la dirección de una variable local. El puntero deja de ser válido si el vector se destruye o cambia de tamaño.

</details>

### Ejercicio 3: diagnosticar

¿Qué falla en `int* p{new int{1}}; int* q{p}; delete p; delete q;`?

<details><summary>Ver solución</summary>

`p` y `q` apuntan al mismo objeto, así que hay una doble liberación: comportamiento indefinido. Copiar un puntero no copia el objeto.

</details>
