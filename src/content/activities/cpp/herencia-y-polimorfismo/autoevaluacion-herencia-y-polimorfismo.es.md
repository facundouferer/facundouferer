---
course: 'cpp'
lesson: 'herencia-y-polimorfismo'
slug: 'autoevaluacion-herencia-y-polimorfismo'
title: 'Autoevaluación: Herencia y polimorfismo'
description: 'Doce preguntas sobre clases derivadas, virtual y override, clases abstractas, destructor virtual, recorte de objetos y composición.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué relación expresa la herencia `public`, como `class Gerente : public Empleado`?'
    options:
      - id: 'a'
        text: '«Tiene un»: un gerente contiene un empleado como miembro.'
      - id: 'b'
        text: '«Es un»: un gerente es un empleado.'
      - id: 'c'
        text: '«Usa un»: un gerente llama a funciones de un empleado ajeno.'
      - id: 'd'
        text: '«Copia un»: un gerente duplica los datos de un empleado existente.'
    correctOptionId: 'b'
    explanation: >-
      La derivada obtiene los miembros de la base y puede usarse donde se
      espera la base. Para «tiene un» conviene la composición.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "BD"
    code: |-
      #include <iostream>

      struct Base {
          Base() { std::cout << 'B'; }
      };

      struct Derivada : Base {
          Derivada() { std::cout << 'D'; }
      };

      int main() {
          const Derivada d{};
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`DB`'
      - id: 'b'
        text: '`D`'
      - id: 'c'
        text: '`B`'
      - id: 'd'
        text: '`BD`'
    correctOptionId: 'd'
    explanation: >-
      La derivada construye primero su parte base y después ejecuta su propio
      constructor.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "miau"
    code: |-
      #include <iostream>

      struct Animal {
          virtual ~Animal() = default;
          virtual const char* voz() const { return "..."; }
      };

      struct Gato : Animal {
          const char* voz() const override { return "miau"; }
      };

      int main() {
          const Gato gato{};
          const Animal& a{gato};

          std::cout << a.voz() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`miau`'
      - id: 'b'
        text: '`...`'
      - id: 'c'
        text: '`... miau`'
      - id: 'd'
        text: '`Gato`'
    correctOptionId: 'a'
    explanation: >-
      `voz` es virtual, así que a través de la referencia a la base se ejecuta
      la versión del tipo real del objeto, `Gato`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Aquí la función de la base no es `virtual`. ¿Qué muestra el programa?'
    # check: output "base"
    code: |-
      #include <iostream>

      struct Base {
          const char* quien() const { return "base"; }
      };

      struct Derivada : Base {
          const char* quien() const { return "derivada"; }
      };

      int main() {
          const Derivada d{};
          const Base& r{d};

          std::cout << r.quien() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`derivada`'
      - id: 'b'
        text: '`base` y `derivada`'
      - id: 'c'
        text: '`base`'
      - id: 'd'
        text: 'Nada: no compila sin `override`.'
    correctOptionId: 'c'
    explanation: >-
      Sin `virtual` no hay polimorfismo: a través de una referencia a la base
      se llama siempre a la versión de la base.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Este programa no compila. ¿Cuál es el error?'
    # check: error "area"
    code: |-
      struct Figura {
          virtual ~Figura() = default;
          virtual int area() const = 0;
      };

      struct Cuadrado : Figura {
          int area() override { return 4; }
      };

      int main() {
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Figura` necesita un constructor.'
      - id: 'b'
        text: 'En `Cuadrado` falta `const`: la firma no coincide y `override` lo detecta.'
      - id: 'c'
        text: '`override` solo se puede usar en la clase base.'
      - id: 'd'
        text: 'Una función virtual no puede devolver `int`.'
    correctOptionId: 'b'
    explanation: >-
      `override` pide al compilador comprobar que se reemplaza una función
      virtual. Sin `const` es otra función distinta.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'No se pueden crear objetos de una clase que tiene una función virtual pura.'
    correctAnswer: true
    explanation: >-
      Una función con `= 0` no está implementada en la base, así que la clase
      es abstracta. Sí se pueden usar referencias y punteros a ella.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Si un objeto derivado se destruye con `delete` a través de un puntero a la base, la base debe tener destructor virtual.'
    correctAnswer: true
    explanation: >-
      Sin destructor virtual el comportamiento es indefinido. Por eso una base
      polimórfica declara `virtual ~Base() = default;`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    # check: output "A B"
    code: |-
      #include <iostream>

      struct Nivel {
          virtual ~Nivel() = default;
          virtual char letra() const { return 'A'; }
      };

      struct Alto : Nivel {
          char letra() const override { return 'B'; }
      };

      int main() {
          const Alto alto{};
          const Nivel copia{alto};
          const Nivel& alias{alto};

          std::cout << copia.letra() << ' ' << alias.letra() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`B B`'
      - id: 'b'
        text: '`A A`'
      - id: 'c'
        text: '`A B`'
      - id: 'd'
        text: '`B A`'
    correctOptionId: 'c'
    explanation: >-
      `copia` es un `Nivel`: solo se copió la parte base (recorte). `alias` no
      copia nada y conserva el tipo real.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Quién puede acceder a un miembro `protected`?'
    options:
      - id: 'a'
        text: 'Cualquier parte del programa.'
      - id: 'b'
        text: 'La propia clase y sus derivadas, pero no el resto.'
      - id: 'c'
        text: 'Solo la función `main`.'
      - id: 'd'
        text: 'Solo las clases que no heredan de ella.'
    correctOptionId: 'b'
    explanation: >-
      `protected` abre el acceso a las derivadas y lo mantiene cerrado para
      el resto del código.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Un auto tiene un motor. ¿Cómo conviene modelarlo?'
    options:
      - id: 'a'
        text: 'Con `Auto` derivada de `Motor` con herencia pública.'
      - id: 'b'
        text: 'Con `Motor` derivado de `Auto` con herencia pública.'
      - id: 'c'
        text: 'Con un miembro de tipo `Motor` dentro de `Auto`.'
      - id: 'd'
        text: 'Haciendo abstracta la clase `Auto`.'
    correctOptionId: 'c'
    explanation: >-
      Es una relación «tiene un»: composición. Heredar solo para reutilizar
      código diría que un auto es un motor.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Llamar a una función virtual desde el constructor de la base ejecuta la versión de la derivada.'
    correctAnswer: false
    explanation: >-
      Mientras se construye la base, la parte derivada aún no existe, así que
      no se llama a su versión.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué muestra este programa?'
    # check: output "8 27"
    code: |-
      #include <iostream>

      struct Operacion {
          virtual ~Operacion() = default;
          virtual int aplicar(int x) const = 0;
      };

      struct Doble : Operacion {
          int aplicar(int x) const override { return x * 2; }
      };

      struct Cubo : Operacion {
          int aplicar(int x) const override { return x * x * x; }
      };

      void probar(const Operacion& op, int x) {
          std::cout << op.aplicar(x);
      }

      int main() {
          probar(Doble{}, 4);
          std::cout << ' ';
          probar(Cubo{}, 3);
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`8 9`'
      - id: 'b'
        text: '`8 27`'
      - id: 'c'
        text: '`6 27`'
      - id: 'd'
        text: '`4 3`'
    correctOptionId: 'b'
    explanation: >-
      La misma función `probar` sirve para cualquier operación: cada objeto
      ejecuta su propia versión de `aplicar`.
---
