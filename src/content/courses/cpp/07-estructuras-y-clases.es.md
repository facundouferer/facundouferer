---
title: 'Estructuras y clases'
course: 'cpp'
slug: 'estructuras-y-clases'
description: 'Crea tipos propios con struct, class y enum class, agrega funciones miembro y protege los datos con acceso privado.'
order: 7
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/punteros-y-memoria) viste cómo se guardan los datos en memoria. Pero un producto tiene nombre, precio y existencias: llevarlos en variables sueltas, o en tres vectores paralelos, invita a mezclarlos. Necesitas **crear tus propios tipos**.

## Objetivos

- Agrupar datos en una `struct`.
- Definir opciones con nombre usando `enum class`.
- Añadir funciones miembro y marcarlas `const`.
- Proteger las reglas de un objeto con `class` y `private`.

## `struct`: datos relacionados

```cpp
#include <iostream>
#include <string>
#include <vector>

struct Producto {
    std::string nombre{};
    double precio{};
    int existencias{};
};

void mostrar(const Producto& p) {
    std::cout << p.nombre << ": " << p.precio << " (" << p.existencias << ")\n";
}

int main() {
    std::vector<Producto> productos{
        {"Cuaderno", 3.5, 20},
        {"Lápiz", 0.8, 100},
    };
    productos.at(0).existencias -= 2;

    for (const auto& p : productos) {
        mostrar(p);
    }
    return 0;
}
```

Salida:

```text
Cuaderno: 3.5 (18)
Lápiz: 0.8 (100)
```

Los miembros se acceden con `.`; desde un puntero se usa `->`, que equivale a `(*p).miembro`. Las llaves vacías de cada miembro son su **inicializador por defecto**: nunca queda un valor indeterminado.

## `enum class`

Para un dato con pocas opciones fijas, un `enum class` es mejor que un número o un texto. Sus valores se escriben con el nombre del tipo delante y no se convierten solos a `int`.

```cpp
#include <iostream>

enum class Estado { pendiente, enviado, entregado };

const char* texto(Estado estado) {
    switch (estado) {
        case Estado::pendiente: return "pendiente";
        case Estado::enviado: return "enviado";
        case Estado::entregado: return "entregado";
    }
    return "desconocido";
}

int main() {
    const Estado actual{Estado::enviado};
    std::cout << texto(actual) << '\n';
    return 0;
}
```

Salida:

```text
enviado
```

`const char*` es un puntero a los caracteres de un texto literal, que existe durante todo el programa. Sin `default`, el compilador puede avisarte si olvidas un valor en el `switch`.

## Funciones miembro

Un tipo puede incluir las operaciones que trabajan con sus datos. Una función miembro marcada `const` promete no modificar el objeto, y es la única clase de función miembro que puedes llamar sobre un objeto constante.

```cpp
#include <iostream>

struct Rectangulo {
    double base{};
    double altura{};

    double area() const {
        return base * altura;
    }

    void escalar(double factor) {
        base *= factor;
        altura *= factor;
    }
};

int main() {
    Rectangulo r{3, 4};
    std::cout << r.area() << '\n';
    r.escalar(2);
    std::cout << r.area() << '\n';
    return 0;
}
```

Salida:

```text
12
48
```

## `class` y encapsulamiento

Cualquiera puede escribir `producto.existencias = -5`. Si el objeto debe cumplir reglas (**invariantes**), oculta los datos en `private` y ofrece funciones `public` que las hagan respetar.

```cpp
#include <iostream>

class Cuenta {
public:
    bool retirar(double monto) {
        if (monto <= 0 || monto > saldo_) {
            return false;
        }
        saldo_ -= monto;
        return true;
    }

    void depositar(double monto) {
        if (monto > 0) {
            saldo_ += monto;
        }
    }

    double saldo() const {
        return saldo_;
    }

private:
    double saldo_{0.0};
};

int main() {
    Cuenta cuenta{};
    cuenta.depositar(100);
    if (!cuenta.retirar(150)) {
        std::cout << "Saldo insuficiente\n";
    }
    cuenta.retirar(30);
    std::cout << cuenta.saldo() << '\n';
    return 0;
}
```

Salida:

```text
Saldo insuficiente
70
```

La única diferencia entre `struct` y `class` es el acceso por defecto: público en `struct`, privado en `class` (lo mismo ocurre con la herencia). Por convención, usa `struct` para datos simples y `class` cuando haya invariantes. El guion bajo final en `saldo_` solo marca que es un miembro privado.

Dentro de una función miembro, `this` es un puntero al objeto actual; casi nunca hace falta escribirlo.

## Cómo organizar un tipo

Suele escribirse primero la parte `public`, que es lo que necesita quien usa la clase, y después la `private`. Las funciones cortas pueden definirse dentro del tipo, como aquí. En proyectos grandes, la clase se declara en una cabecera y las funciones se definen en un `.cpp`, anteponiendo el nombre del tipo: `double Cuenta::saldo() const { ... }`.

Cada objeto tiene sus propios datos: depositar en una cuenta no cambia ninguna otra. Además, una función miembro puede acceder a los miembros privados de otro objeto de su mismo tipo, porque la protección es por clase y no por objeto.

## Errores comunes

- **Olvidar el `;` después de `}`** al cerrar un tipo.
- **No marcar `const`** una función que solo consulta: no podrá usarse desde un `const&`.
- **Hacer todo público** y repartir las comprobaciones por el programa.
- **Usar `double` para dinero real.** Aquí simplifica el ejemplo; en producción se usan unidades enteras, como centavos.

## Resumen

- `struct` y `class` crean tipos con datos y operaciones.
- `enum class` nombra un conjunto cerrado de opciones.
- `const` en una función miembro garantiza que no modifica.
- `private` protege las invariantes.

## Ejercicios prácticos

### Ejercicio 1: punto

Define `Punto` con `x` e `y` y una función `es_origen`.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

struct Punto {
    int x{};
    int y{};

    bool es_origen() const {
        return x == 0 && y == 0;
    }
};

int main() {
    const Punto a{};
    const Punto b{1, 2};
    std::cout << a.es_origen() << ' ' << b.es_origen() << '\n';
    return 0;
}
```

Salida:

```text
1 0
```

</details>

### Ejercicio 2: contador protegido

Crea una clase `Contador` que solo permita incrementar y consultar.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

class Contador {
public:
    void incrementar() { ++valor_; }
    int valor() const { return valor_; }

private:
    int valor_{0};
};

int main() {
    Contador c{};
    c.incrementar();
    c.incrementar();
    std::cout << c.valor() << '\n';
    return 0;
}
```

Salida:

```text
2
```

</details>

### Ejercicio 3: elegir

¿Usarías `struct` o `class` para una fecha que nunca debe ser 31 de febrero?

<details><summary>Ver solución</summary>

`class` con datos privados: la fecha tiene una invariante y toda modificación debe pasar por funciones que la comprueben. Con datos públicos cualquiera podría romperla.

</details>
