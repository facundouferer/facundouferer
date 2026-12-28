---
title: 'Herencia y polimorfismo'
course: 'cpp'
slug: 'herencia-y-polimorfismo'
description: 'Deriva clases, usa funciones virtuales con override, define interfaces abstractas y evita el recorte de objetos.'
order: 9
lang: 'es'
published: true
---

En la [lección anterior](/cursos/cpp/constructores-y-raii) controlaste la vida de los objetos. Ahora imagina un programa con círculos y rectángulos: quieres tratarlos a todos como "figuras" y que cada uno calcule su área a su manera, sin un `switch` que crezca con cada tipo nuevo.

## Objetivos

- Derivar una clase de otra.
- Usar `virtual` y `override`.
- Declarar clases abstractas.
- Entender el destructor virtual y el recorte de objetos.

## Herencia

Una clase **derivada** obtiene los miembros de su **base**. La herencia `public` expresa "es un": un `Empleado` es una `Persona`. `protected` permite el acceso a las derivadas, pero no al resto.

```cpp
#include <iostream>
#include <string>

class Persona {
public:
    explicit Persona(const std::string& nombre) : nombre_{nombre} {}
    const std::string& nombre() const { return nombre_; }

private:
    std::string nombre_;
};

class Empleado : public Persona {
public:
    Empleado(const std::string& nombre, int legajo)
        : Persona{nombre}, legajo_{legajo} {}
    int legajo() const { return legajo_; }

private:
    int legajo_;
};

int main() {
    const Empleado e{"Ada", 7};
    std::cout << e.nombre() << " #" << e.legajo() << '\n';
    return 0;
}
```

Salida:

```text
Ada #7
```

La derivada construye primero su parte base, llamando al constructor de `Persona`.

## Funciones virtuales

Al llamar una función a través de una referencia o un puntero a la base, `virtual` hace que se ejecute la versión del **tipo real** del objeto. Eso es **polimorfismo**. Escribe `override` en la derivada: el compilador comprueba que realmente estás reemplazando una función virtual.

Una función con `= 0` es **virtual pura**: la base no la implementa. Una clase con alguna es **abstracta** y no se pueden crear objetos de ella.

```cpp
#include <iostream>
#include <string>
#include <vector>

class Figura {
public:
    virtual ~Figura() = default;
    virtual double area() const = 0;
    virtual std::string nombre() const = 0;
};

class Rectangulo : public Figura {
public:
    Rectangulo(double base, double altura) : base_{base}, altura_{altura} {}
    double area() const override { return base_ * altura_; }
    std::string nombre() const override { return "rectángulo"; }

private:
    double base_;
    double altura_;
};

class Circulo : public Figura {
public:
    explicit Circulo(double radio) : radio_{radio} {}
    double area() const override { return 3.14159265 * radio_ * radio_; }
    std::string nombre() const override { return "círculo"; }

private:
    double radio_;
};

void describir(const Figura& f) {
    std::cout << f.nombre() << ": " << f.area() << '\n';
}

int main() {
    const Rectangulo r{3, 4};
    const Circulo c{1};
    const std::vector<const Figura*> figuras{&r, &c};

    for (const Figura* f : figuras) {
        describir(*f);
    }
    return 0;
}
```

Salida:

```text
rectángulo: 12
círculo: 3.14159
```

`describir` funciona con cualquier figura futura sin cambiar. El vector guarda punteros que solo **observan**: los objetos pertenecen a `main`.

## Destructor virtual

Si un objeto derivado se destruye con `delete` a través de un puntero a la base, la base **debe** tener destructor virtual. Sin él, el comportamiento es indefinido. Por eso `Figura` declara `virtual ~Figura() = default;`. Pronto evitarás el `delete` manual con punteros inteligentes, pero la regla sigue valiendo.

## Recorte de objetos

Si copias un objeto derivado en una variable del tipo base, solo se copia la parte base:

```cpp
#include <iostream>

struct Animal {
    virtual ~Animal() = default;
    virtual const char* sonido() const { return "..."; }
};

struct Perro : Animal {
    const char* sonido() const override { return "guau"; }
};

int main() {
    const Perro perro{};
    const Animal copia{perro};     // recorte
    const Animal& alias{perro};    // sin copia

    std::cout << copia.sonido() << ' ' << alias.sonido() << '\n';
    return 0;
}
```

Salida:

```text
... guau
```

Usa referencias o punteros para el polimorfismo.

## ¿Heredar o componer?

No heredes solo para reutilizar código. Si la relación es "tiene un" (un auto tiene un motor), usa un miembro: es la **composición**, más simple y flexible. `final` impide seguir derivando una clase o reemplazar una función.

## Errores comunes

- **Olvidar `virtual` en la base:** se llama siempre a la versión de la base.
- **Omitir `override`** y escribir una firma distinta (por ejemplo, sin `const`): creas otra función.
- **Llamar funciones virtuales desde un constructor** esperando la versión derivada: la parte derivada aún no existe.
- **Pasar por valor** un objeto polimórfico.

## Resumen

- La herencia pública modela "es un".
- `virtual` y `override` permiten polimorfismo.
- `= 0` define una interfaz abstracta.
- Base polimórfica: destructor virtual.

## Ejercicios prácticos

### Ejercicio 1: cuadrado

Deriva `Cuadrado` de una base abstracta `Figura` con `area`.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

class Figura {
public:
    virtual ~Figura() = default;
    virtual int area() const = 0;
};

class Cuadrado : public Figura {
public:
    explicit Cuadrado(int lado) : lado_{lado} {}
    int area() const override { return lado_ * lado_; }

private:
    int lado_;
};

int main() {
    const Cuadrado c{5};
    const Figura& f{c};
    std::cout << f.area() << '\n';
    return 0;
}
```

Salida:

```text
25
```

</details>

### Ejercicio 2: notificadores

Haz que dos tipos de notificador muestren mensajes distintos desde una misma función.

<details><summary>Ver solución</summary>

```cpp
#include <iostream>

struct Notificador {
    virtual ~Notificador() = default;
    virtual void enviar() const = 0;
};

struct Correo : Notificador {
    void enviar() const override { std::cout << "correo enviado\n"; }
};

struct Sms : Notificador {
    void enviar() const override { std::cout << "SMS enviado\n"; }
};

void avisar(const Notificador& n) {
    n.enviar();
}

int main() {
    avisar(Correo{});
    avisar(Sms{});
    return 0;
}
```

Salida:

```text
correo enviado
SMS enviado
```

</details>

### Ejercicio 3: diseño

¿Una `Biblioteca` debe heredar de `std::vector<Libro>`?

<details><summary>Ver solución</summary>

No. Una biblioteca **tiene** libros; guárdalos en un miembro. Además, los contenedores estándar no tienen destructor virtual y no están pensados como bases polimórficas.

</details>
