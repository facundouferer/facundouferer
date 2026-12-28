---
title: 'Copia y movimiento'
course: 'cpp'
slug: 'copia-y-movimiento'
description: 'Controla cómo se copian y se mueven los objetos, usa std::move y aplica las reglas del cero y de los cinco.'
order: 11
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/punteros-inteligentes) viste que un `unique_ptr` no se puede copiar, pero su propiedad sí se puede transferir. Aquí aparece el problema general: ¿qué ocurre cuando un objeto pasa a otro? A veces quieres un **duplicado** y otras quieres **ceder** el contenido sin duplicarlo.

## Objetivos

- Distinguir copiar de mover.
- Usar `std::move` para ceder recursos.
- Escribir operaciones de copia y movimiento cuando hacen falta.
- Aplicar las reglas del cero y de los cinco.

## Copiar

Copiar crea un objeto independiente. Los tipos estándar lo hacen bien:

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{1, 2, 3};
    std::vector<int> b{a};  // copia
    b.push_back(4);
    std::cout << a.size() << ' ' << b.size() << '\n';
    return 0;
}
```

Salida:

```text
3 4
```

## Mover

Si `a` ya no se va a usar, copiar sus datos es un desperdicio. **Mover** le entrega a `b` los recursos internos. `std::move(a)` no mueve nada por sí mismo: convierte `a` en una expresión de la que se *puede* mover.

```cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>

int main() {
    std::vector<std::string> nombres{};
    std::string nombre{"Margaret Hamilton"};
    nombres.push_back(std::move(nombre));

    auto primero = std::make_unique<int>(10);
    auto segundo = std::move(primero);

    std::cout << nombres.at(0) << '\n';
    std::cout << (primero == nullptr) << ' ' << *segundo << '\n';
    return 0;
}
```

Salida:

```text
Margaret Hamilton
1 10
```

Un objeto estándar del que se movió queda **válido pero sin un valor especificado**: puedes destruirlo o asignarle otro valor, no asumir qué contiene. `unique_ptr` es un caso con garantía: queda nulo.

## Lvalues, rvalues y `&&`

De forma simplificada, un **lvalue** tiene nombre y sigue existiendo (`a`); un **rvalue** es un temporal o algo marcado con `std::move`. `T&&` es una **referencia rvalue**, que solo se enlaza a rvalues. Así las sobrecargas pueden distinguir los dos casos.

```cpp
#include <iostream>
#include <string>
#include <utility>

void recibir(const std::string&) { std::cout << "copiaría\n"; }
void recibir(std::string&&) { std::cout << "puede mover\n"; }

int main() {
    std::string s{"dato"};
    recibir(s);
    recibir(std::string{"temporal"});
    recibir(std::move(s));
    return 0;
}
```

Salida:

```text
copiaría
puede mover
puede mover
```

## Las cinco operaciones

Una clase que gestiona un recurso a mano debe definir: destructor, constructor de copia, asignación por copia, constructor de movimiento y asignación por movimiento. Es la **regla de los cinco**.

```cpp
#include <iostream>
#include <utility>

class Caja {
public:
    explicit Caja(int v) : valor_{new int{v}} {}
    ~Caja() { delete valor_; }

    Caja(const Caja& otra) : valor_{new int{otra.leer()}} {}
    Caja(Caja&& otra) noexcept : valor_{std::exchange(otra.valor_, nullptr)} {}

    Caja& operator=(Caja otra) noexcept {  // sirve para copiar y mover
        std::swap(valor_, otra.valor_);
        return *this;
    }

    bool vacia() const { return valor_ == nullptr; }
    int leer() const { return vacia() ? 0 : *valor_; }

private:
    int* valor_;
};

int main() {
    Caja a{5};
    const Caja b{a};             // copia
    const Caja c{std::move(a)};  // movimiento
    std::cout << b.leer() << ' ' << c.leer() << ' ' << a.vacia() << '\n';
    return 0;
}
```

Salida:

```text
5 5 1
```

Puntos clave:

- `std::exchange` devuelve el puntero anterior y deja `nullptr` en el origen.
- La asignación recibe su parámetro **por valor** (copiado o movido) e intercambia; el destructor del parámetro libera lo viejo. Así también funciona `x = x`.
- `noexcept` promete que la función no lanza excepciones (tema de *Excepciones y archivos*). Sin esa promesa, `std::vector` puede preferir copiar al crecer.

Copiar una `Caja` vacía produce una con valor 0; es una decisión de este ejemplo.

## Vuelve a la regla del cero

Cambiando `int*` por `std::unique_ptr<int>`, el destructor y el movimiento salen gratis, y por `int`, todo. Escribe las cinco solo en la clase cuyo único trabajo sea gestionar el recurso.

No uses `std::move` al devolver una variable local: `return resultado;` ya permite al compilador evitar la copia o mover, y `return std::move(resultado);` puede impedirlo.

## Errores comunes

- **Usar el valor de un objeto después de moverlo.**
- **Creer que `std::move` mueve** un objeto `const`: se copia.
- **Definir destructor y olvidar la copia:** dos dueños del mismo puntero.
- **Poner `std::move` en el `return`** de una variable local.

## Resumen

- Copiar duplica; mover transfiere recursos.
- `std::move` solo habilita el movimiento.
- Regla del cero por defecto; regla de los cinco si gestionas un recurso.
- Marca el movimiento como `noexcept`.

## Ejercicios prácticos

### Ejercicio 1: transferir propiedad

Mueve un `unique_ptr<std::string>` a una función que lo reciba por valor.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>

void consumir(std::unique_ptr<std::string> texto) {
    std::cout << *texto << '\n';
}

int main() {
    auto t = std::make_unique<std::string>("cedido");
    consumir(std::move(t));
    std::cout << (t == nullptr) << '\n';
    return 0;
}
```

Salida:

```text
cedido
1
```

</details>

### Ejercicio 2: ¿copia o movimiento?

En `std::vector<int> b{a};` y `std::vector<int> c{std::move(a)};`, ¿qué hace cada una?

<details><summary>Ver solución</summary>

La primera copia todos los elementos y `a` no cambia. La segunda transfiere el contenido a `c`; después no debes asumir nada sobre lo que contiene `a` sin antes asignarle un valor.

</details>

### Ejercicio 3: prohibir copias

Define una clase `Candado` que no se pueda copiar.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

class Candado {
public:
    Candado() = default;
    Candado(const Candado&) = delete;
    Candado& operator=(const Candado&) = delete;
};

int main() {
    const Candado c{};
    static_cast<void>(c);
    std::cout << "un solo candado\n";
    return 0;
}
```

Salida:

```text
un solo candado
```

`static_cast<void>(c)` evita la advertencia por variable sin usar.

</details>
