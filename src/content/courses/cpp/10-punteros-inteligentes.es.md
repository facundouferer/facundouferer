---
title: 'Punteros inteligentes'
course: 'cpp'
slug: 'punteros-inteligentes'
description: 'Expresa la propiedad de objetos dinámicos con unique_ptr, shared_ptr y weak_ptr, sin escribir delete.'
order: 10
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/herencia-y-polimorfismo) los objetos polimórficos eran variables locales. Si los tipos se deciden mientras el programa corre, hay que crearlos dinámicamente, y volver a `new` y `delete` traería las fugas de antes. Los **punteros inteligentes** aplican RAII a un puntero.

## Objetivos

- Crear objetos con `std::make_unique`.
- Guardar objetos polimórficos en un vector.
- Saber cuándo usar `std::shared_ptr` y `std::weak_ptr`.
- Distinguir poseer de observar.

## `std::unique_ptr`

Representa **propiedad exclusiva**: hay un solo dueño y, cuando este desaparece, el objeto se destruye. Se usa como un puntero (`*` y `->`) y apenas añade costo sobre uno crudo.

```cpp
#include <iostream>
#include <memory>
#include <string>

struct Sesion {
    std::string usuario;
    ~Sesion() { std::cout << "cierra la sesión de " << usuario << '\n'; }
};

int main() {
    {
        const auto sesion = std::make_unique<Sesion>("ada");
        std::cout << "activa: " << sesion->usuario << '\n';
    }
    std::cout << "fin\n";
    return 0;
}
```

Salida:

```text
activa: ada
cierra la sesión de ada
fin
```

No hay `new` ni `delete` a la vista. Un `unique_ptr` **no se puede copiar**, porque habría dos dueños. La propiedad sí se puede transferir; verás cómo en *Copia y movimiento*.

## Polimorfismo con dueño

Un vector de `unique_ptr<Base>` guarda objetos de distintos tipos derivados y los libera junto con el vector. Una función **fábrica** puede devolver un `unique_ptr`.

```cpp
#include <iostream>
#include <memory>
#include <vector>

struct Figura {
    virtual ~Figura() = default;
    virtual int area() const = 0;
};

struct Cuadrado : Figura {
    explicit Cuadrado(int l) : lado{l} {}
    int area() const override { return lado * lado; }
    int lado;
};

struct Rectangulo : Figura {
    Rectangulo(int b, int h) : base{b}, altura{h} {}
    int area() const override { return base * altura; }
    int base;
    int altura;
};

std::unique_ptr<Figura> crear(char tipo) {
    if (tipo == 'c') {
        return std::make_unique<Cuadrado>(3);
    }
    return std::make_unique<Rectangulo>(2, 5);
}

int main() {
    std::vector<std::unique_ptr<Figura>> figuras{};
    figuras.push_back(crear('c'));
    figuras.push_back(crear('r'));

    for (const auto& figura : figuras) {
        std::cout << figura->area() << '\n';
    }
    return 0;
}
```

Salida:

```text
9
10
```

El destructor virtual de `Figura` es imprescindible aquí.

## Observar sin poseer

Si una función solo usa el objeto, no le pases el puntero inteligente: recibe `const T&`, o `T*` cuando el objeto pueda faltar. `get()` devuelve el puntero crudo; no le hagas `delete`. `reset()` destruye el objeto y deja el puntero vacío, y un puntero inteligente vacío es falso en un `if`.

```cpp
#include <iostream>
#include <memory>

void mostrar(const int& n) {
    std::cout << n << '\n';
}

int main() {
    auto numero = std::make_unique<int>(12);
    mostrar(*numero);
    numero.reset();
    if (!numero) {
        std::cout << "vacío\n";
    }
    return 0;
}
```

Salida:

```text
12
vacío
```

## `std::shared_ptr`

A veces varias partes deben mantener vivo un mismo objeto. `shared_ptr` lleva la cuenta de sus dueños y destruye el objeto cuando desaparece el último.

```cpp
#include <iostream>
#include <memory>

int main() {
    const auto a = std::make_shared<int>(5);
    std::cout << a.use_count() << '\n';
    {
        const auto b = a;  // otro dueño del mismo entero
        std::cout << a.use_count() << '\n';
    }
    std::cout << a.use_count() << '\n';
    return 0;
}
```

Salida:

```text
1
2
1
```

Tiene costo (la cuenta compartida) y vuelve menos claro cuándo muere el objeto. Empieza siempre por `unique_ptr`.

## `std::weak_ptr`

Si dos objetos se apuntan entre sí con `shared_ptr`, la cuenta nunca llega a cero y hay una fuga. `weak_ptr` observa sin sumar dueños; `lock()` devuelve un `shared_ptr`, vacío si el objeto ya no existe.

```cpp
#include <iostream>
#include <memory>

int main() {
    std::weak_ptr<int> observador{};
    {
        const auto dueno = std::make_shared<int>(8);
        observador = dueno;
        if (const auto copia = observador.lock()) {
            std::cout << *copia << '\n';
        }
    }
    std::cout << (observador.expired() ? "ya no existe" : "existe") << '\n';
    return 0;
}
```

Salida:

```text
8
ya no existe
```

## Cómo decidir

Antes de elegir un puntero inteligente, pregunta si necesitas memoria dinámica. Una variable local o un miembro normal ya se destruyen solos y son más simples. Recurre a `unique_ptr` cuando el objeto deba sobrevivir al bloque que lo crea, cuando su tipo concreto se decida en ejecución o cuando pueda no existir. Usa `shared_ptr` solo si no puedes señalar un único responsable.

El tipo de un parámetro documenta la intención: recibir `std::unique_ptr<T>` por valor significa que la función se queda con el objeto; recibir `T&`, que solo lo usa.

## Errores comunes

- **Usar `shared_ptr` por costumbre.**
- **Crear dos punteros inteligentes desde el mismo puntero crudo:** doble liberación.
- **Hacer `delete ptr.get()`.**
- **Desreferenciar un puntero inteligente vacío.**

## Resumen

- `unique_ptr` + `make_unique`: un dueño; la opción por defecto.
- `shared_ptr`: varios dueños con cuenta de referencias.
- `weak_ptr`: observa sin prolongar la vida.
- Para solo usar un objeto, pasa una referencia.

## Ejercicios prácticos

### Ejercicio 1: caja

Crea un `int` dinámico con valor 7, duplícalo y muéstralo.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <memory>

int main() {
    const auto caja = std::make_unique<int>(7);
    *caja *= 2;
    std::cout << *caja << '\n';
    return 0;
}
```

Salida:

```text
14
```

`const` impide cambiar el puntero, no el entero apuntado.

</details>

### Ejercicio 2: contar dueños

Guarda el mismo `shared_ptr` dos veces en un vector y muestra la cuenta.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <memory>
#include <vector>

int main() {
    const auto dato = std::make_shared<int>(1);
    const std::vector<std::shared_ptr<int>> lista{dato, dato};
    std::cout << dato.use_count() << '\n';
    return 0;
}
```

Salida:

```text
3
```

Son tres dueños: `dato` y las dos copias del vector.

</details>

### Ejercicio 3: elegir

Un árbol en el que cada nodo posee a sus hijos y cada hijo conoce a su padre, ¿qué punteros usarías?

<details><summary>Ver solución</summary>

`unique_ptr` del padre hacia cada hijo (un solo dueño) y un puntero crudo observador del hijo hacia el padre, que vive más que él. No hace falta compartir la propiedad.

</details>
