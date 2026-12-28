---
title: 'Constructores y RAII'
course: 'cpp'
slug: 'constructores-y-raii'
description: 'Inicializa objetos con constructores, libera recursos en destructores y aplica RAII y la regla del cero.'
order: 8
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/estructuras-y-clases) tus clases protegían sus datos, pero un objeto recién creado solo tenía los valores por defecto. Además quedó pendiente el problema de *Punteros y memoria*: cómo garantizar que un recurso se libere siempre. Las dos cosas se resuelven controlando el **nacimiento y la muerte** de un objeto.

## Objetivos

- Escribir constructores con lista de inicialización.
- Usar `explicit` y `= default`.
- Entender cuándo se ejecuta un destructor.
- Aplicar RAII y la regla del cero.

## Constructores

Un **constructor** tiene el nombre de la clase, no declara tipo de retorno y se ejecuta al crear el objeto. La **lista de inicialización** (después de `:`) construye cada miembro directamente, en el orden en que los miembros están declarados en la clase.

```cpp
#include <iostream>
#include <string>

class Libro {
public:
    Libro(const std::string& titulo, int paginas)
        : titulo_{titulo}, paginas_{paginas > 0 ? paginas : 1} {}

    explicit Libro(const std::string& titulo) : Libro{titulo, 100} {}

    void mostrar() const {
        std::cout << titulo_ << " (" << paginas_ << " p.)\n";
    }

private:
    std::string titulo_;
    int paginas_;
};

int main() {
    const Libro a{"Rayuela", 600};
    const Libro b{"Borrador"};
    a.mostrar();
    b.mostrar();
    return 0;
}
```

Salida:

```text
Rayuela (600 p.)
Borrador (100 p.)
```

El segundo constructor **delega** en el primero. `explicit` impide que un texto se convierta silenciosamente en un `Libro`; úsalo en constructores de un parámetro.

Si no escribes ningún constructor, el compilador genera uno por defecto. Si escribes otro y quieres conservarlo, pídelo con `Libro() = default;`.

## Destructores

El **destructor**, `~Clase()`, se ejecuta cuando el objeto deja de existir: al salir de su bloque, con un `return` o al destruirse el objeto que lo contiene. Los objetos locales se destruyen en orden **inverso** al de su construcción.

```cpp
#include <iostream>
#include <string>

class Traza {
public:
    explicit Traza(const std::string& nombre) : nombre_{nombre} {
        std::cout << "entra " << nombre_ << '\n';
    }
    ~Traza() {
        std::cout << "sale " << nombre_ << '\n';
    }

private:
    std::string nombre_;
};

int main() {
    const Traza a{"A"};
    {
        const Traza b{"B"};
    }
    const Traza c{"C"};
    std::cout << "fin de main\n";
    return 0;
}
```

Salida:

```text
entra A
entra B
sale B
entra C
fin de main
sale C
sale A
```

## RAII

**RAII** (*Resource Acquisition Is Initialization*) es la idea central de C++: un objeto **adquiere** un recurso en su constructor y lo **libera** en su destructor. Memoria, archivos o conexiones quedan atados al tiempo de vida de una variable.

```cpp
#include <iostream>

class Buffer {
public:
    explicit Buffer(int tamano) : datos_{new int[tamano]{}} {}
    ~Buffer() { delete[] datos_; }

    Buffer(const Buffer&) = delete;             // prohíbe copiar
    Buffer& operator=(const Buffer&) = delete;  // y asignar

    void poner(int i, int valor) { datos_[i] = valor; }
    int leer(int i) const { return datos_[i]; }

private:
    int* datos_;
};

int main() {
    Buffer b{3};
    b.poner(0, 99);
    std::cout << b.leer(0) << ' ' << b.leer(1) << '\n';
    return 0;
}  // aquí se libera la memoria
```

Salida:

```text
99 0
```

Ya no importa por cuántos caminos salga la función. Las dos líneas `= delete` evitan que dos objetos crean ser dueños de la misma memoria; estudiarás la copia en *Copia y movimiento*. Para mantenerlo breve, `poner` y `leer` no validan el índice.

## La regla del cero

El mejor `Buffer` es el que no hace falta escribir: `std::vector` ya aplica RAII. La **regla del cero** dice que, si tus miembros gestionan sus propios recursos, no escribas destructor ni operaciones de copia.

```cpp
#include <iostream>
#include <vector>

class Lecturas {
public:
    void agregar(int valor) { valores_.push_back(valor); }
    std::size_t cantidad() const { return valores_.size(); }

private:
    std::vector<int> valores_{};  // se libera solo
};

int main() {
    Lecturas lecturas{};
    lecturas.agregar(5);
    lecturas.agregar(9);
    std::cout << lecturas.cantidad() << '\n';
    return 0;
}
```

Salida:

```text
2
```

## Errores comunes

- **Asignar dentro del cuerpo** del constructor lo que debía ir en la lista de inicialización; los miembros `const` y las referencias ni siquiera lo permiten.
- **Listar los miembros en otro orden** que el de declaración: el orden real es el de la clase.
- **Escribir `Libro x();`** para crear un objeto: eso declara una función. Usa `Libro x{};`.
- **Gestionar memoria a mano** cuando un tipo estándar ya lo hace.

## Resumen

- El constructor deja el objeto en un estado válido.
- El destructor se ejecuta de forma automática y en orden inverso.
- RAII ata cada recurso a la vida de un objeto.
- Prefiere la regla del cero.

## Ejercicios prácticos

### Ejercicio 1: temperatura válida

Crea una clase cuyo constructor no permita temperaturas bajo el cero absoluto (-273.15).

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

class Temperatura {
public:
    explicit Temperatura(double celsius)
        : celsius_{celsius < -273.15 ? -273.15 : celsius} {}
    double celsius() const { return celsius_; }

private:
    double celsius_;
};

int main() {
    const Temperatura t{-500};
    std::cout << t.celsius() << '\n';
    return 0;
}
```

Salida:

```text
-273.15
```

</details>

### Ejercicio 2: orden de destrucción

Si declaras `Traza x{"X"};` y después `Traza y{"Y"};`, ¿cuál se destruye primero?

<details><summary>Ver solución</summary>

`y`. La destrucción sigue el orden inverso a la construcción, porque un objeto posterior puede depender de uno anterior.

</details>

### Ejercicio 3: bloque con aviso

Escribe una clase que muestre `bloque terminado` al salir de cualquier bloque.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

struct Aviso {
    ~Aviso() { std::cout << "bloque terminado\n"; }
};

int main() {
    {
        const Aviso aviso{};
        std::cout << "trabajando\n";
    }
    std::cout << "después\n";
    return 0;
}
```

Salida:

```text
trabajando
bloque terminado
después
```

</details>
