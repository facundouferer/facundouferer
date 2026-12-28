---
course: 'cpp'
lesson: 'estructuras-y-clases'
slug: 'autoevaluacion-estructuras-y-clases'
title: 'Autoevaluación: Estructuras y clases'
description: 'Doce preguntas sobre struct, enum class, funciones miembro const, acceso privado, invariantes y organización de un tipo.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál es la única diferencia entre `struct` y `class` en C++?'
    options:
      - id: 'a'
        text: 'Una `struct` no puede tener funciones miembro.'
      - id: 'b'
        text: 'El acceso por defecto: público en `struct` y privado en `class`.'
      - id: 'c'
        text: 'Una `class` no puede tener datos públicos.'
      - id: 'd'
        text: 'Una `struct` se copia y una `class` no.'
    correctOptionId: 'b'
    explanation: >-
      Las dos admiten datos, funciones y secciones `public` y `private`. Usar
      `struct` para datos simples es solo una convención.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "Goma 4"
    code: |-
      #include <iostream>
      #include <string>

      struct Producto {
          std::string nombre{};
          int existencias{};
      };

      int main() {
          Producto p{"Goma", 7};
          p.existencias -= 3;

          std::cout << p.nombre << ' ' << p.existencias << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Goma 7`'
      - id: 'b'
        text: '`nombre existencias`'
      - id: 'c'
        text: '`Goma 3`'
      - id: 'd'
        text: '`Goma 4`'
    correctOptionId: 'd'
    explanation: >-
      Las llaves inicializan los miembros en orden y con `.` se accede a ellos:
      7 menos 3 es 4.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "0"
    code: |-
      #include <iostream>

      struct Marcador {
          int goles{};
      };

      int main() {
          const Marcador m{};

          std::cout << m.goles << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: 'Un valor indeterminado.'
      - id: 'd'
        text: 'Nada: no compila sin un valor para `goles`.'
    correctOptionId: 'a'
    explanation: >-
      Las llaves vacías del miembro son su inicializador por defecto, así que
      nunca queda un valor indeterminado.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Si `p` es un puntero a una `struct`, `p->precio` equivale a `(*p).precio`.'
    correctAnswer: true
    explanation: >-
      `->` es la forma corta de desreferenciar el puntero y acceder al miembro.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Este programa no compila. ¿Por qué?'
    # check: error "Color"
    code: |-
      enum class Color { rojo, verde };

      int main() {
          int numero{0};
          numero = Color::verde;
          return numero;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Porque `verde` se escribe sin el nombre del tipo.'
      - id: 'b'
        text: 'Porque un `enum class` necesita un `default`.'
      - id: 'c'
        text: 'Porque un valor de `enum class` no se convierte solo a `int`.'
      - id: 'd'
        text: 'Porque `numero` debe ser `const`.'
    correctOptionId: 'c'
    explanation: >-
      Los valores de un `enum class` pertenecen a su propio tipo. Esa es una de
      las razones por las que son mejores que números sueltos.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Sobre un objeto constante solo se pueden llamar las funciones miembro marcadas `const`.'
    correctAnswer: true
    explanation: >-
      Una función miembro `const` promete no modificar el objeto. Las demás
      podrían cambiarlo, así que no se permiten.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Este programa no compila. ¿Qué cambio es el correcto?'
    # check: error "leer"
    code: |-
      #include <iostream>

      class Contador {
      public:
          int leer() { return valor_; }

      private:
          int valor_{3};
      };

      int main() {
          const Contador c{};
          std::cout << c.leer() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Declarar `int leer() const`.'
      - id: 'b'
        text: 'Mover `leer` a la sección `private`.'
      - id: 'c'
        text: 'Declarar `valor_` como `public`.'
      - id: 'd'
        text: 'Cambiar `class` por `enum class`.'
    correctOptionId: 'a'
    explanation: >-
      `c` es constante y `leer` no promete dejarlo intacto. Toda función que
      solo consulta debe marcarse `const`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    # check: output "no\n20"
    code: |-
      #include <iostream>

      class Caja {
      public:
          bool sacar(int cantidad) {
              if (cantidad > total_) {
                  return false;
              }
              total_ -= cantidad;
              return true;
          }
          int total() const { return total_; }

      private:
          int total_{50};
      };

      int main() {
          Caja caja{};
          if (!caja.sacar(60)) {
              std::cout << "no\n";
          }
          caja.sacar(30);
          std::cout << caja.total() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`no` y `50`'
      - id: 'b'
        text: '`no` y `20`'
      - id: 'c'
        text: '`no` y `-40`'
      - id: 'd'
        text: 'Solo `20`.'
    correctOptionId: 'b'
    explanation: >-
      El primer retiro se rechaza sin tocar el total y muestra `no`. El segundo
      sí es válido y deja 20.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Para qué conviene declarar privados los datos de una clase con reglas?'
    options:
      - id: 'a'
        text: 'Para que el programa ocupe menos memoria.'
      - id: 'b'
        text: 'Para que todos los cambios pasen por funciones que hagan cumplir las reglas.'
      - id: 'c'
        text: 'Para que los datos no puedan cambiar nunca.'
      - id: 'd'
        text: 'Para que cada objeto comparta los mismos datos.'
    correctOptionId: 'b'
    explanation: >-
      Con datos públicos cualquiera podría romper una invariante. Los datos
      privados sí cambian, pero solo por medio de la interfaz de la clase.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa?'
    # check: output "1 0"
    code: |-
      #include <iostream>

      class Contador {
      public:
          void incrementar() { ++valor_; }
          int valor() const { return valor_; }

      private:
          int valor_{0};
      };

      int main() {
          Contador a{};
          Contador b{};
          a.incrementar();

          std::cout << a.valor() << ' ' << b.valor() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 1`'
      - id: 'b'
        text: '`0 0`'
      - id: 'c'
        text: '`1 0`'
      - id: 'd'
        text: '`0 1`'
    correctOptionId: 'c'
    explanation: >-
      Cada objeto tiene sus propios datos: incrementar `a` no cambia `b`.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Una función miembro no puede leer los datos privados de otro objeto de su misma clase.'
    correctAnswer: false
    explanation: >-
      Sí puede: la protección es por clase y no por objeto.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'La clase `Cuenta` declara `double saldo() const;`. ¿Cómo se define fuera de la clase, en el `.cpp`?'
    options:
      - id: 'a'
        text: '`double saldo() const { return saldo_; }`'
      - id: 'b'
        text: '`double Cuenta.saldo() const { return saldo_; }`'
      - id: 'c'
        text: '`double Cuenta->saldo() const { return saldo_; }`'
      - id: 'd'
        text: '`double Cuenta::saldo() const { return saldo_; }`'
    correctOptionId: 'd'
    explanation: >-
      Se antepone el nombre del tipo con `::`, y se conserva el `const`. Sin
      ese prefijo sería una función libre que no conoce `saldo_`.
---
