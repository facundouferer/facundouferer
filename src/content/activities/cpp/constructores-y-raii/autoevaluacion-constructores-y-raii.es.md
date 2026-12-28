---
course: 'cpp'
lesson: 'constructores-y-raii'
slug: 'autoevaluacion-constructores-y-raii'
title: 'Autoevaluación: Constructores y RAII'
description: 'Doce preguntas sobre constructores y lista de inicialización, explicit y = default, destructores, RAII y la regla del cero.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál de estas características corresponde a un constructor?'
    options:
      - id: 'a'
        text: 'Declara `void` como tipo de retorno.'
      - id: 'b'
        text: 'Tiene el nombre de la clase y no declara tipo de retorno.'
      - id: 'c'
        text: 'Se llama a mano después de crear el objeto.'
      - id: 'd'
        text: 'Se ejecuta cuando el objeto deja de existir.'
    correctOptionId: 'b'
    explanation: >-
      El constructor se ejecuta solo al crear el objeto. El que se ejecuta al
      final de su vida es el destructor.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "1 8"
    code: |-
      #include <iostream>

      class Libro {
      public:
          explicit Libro(int paginas) : paginas_{paginas > 0 ? paginas : 1} {}
          int paginas() const { return paginas_; }

      private:
          int paginas_;
      };

      int main() {
          const Libro a{-20};
          const Libro b{8};

          std::cout << a.paginas() << ' ' << b.paginas() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`-20 8`'
      - id: 'b'
        text: '`0 8`'
      - id: 'c'
        text: '`1 8`'
      - id: 'd'
        text: '`1 1`'
    correctOptionId: 'c'
    explanation: >-
      La lista de inicialización corrige el valor inválido: -20 no es mayor que
      0, así que se guarda 1.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "A5 B1"
    code: |-
      #include <iostream>
      #include <string>

      class Ficha {
      public:
          Ficha(const std::string& nombre, int puntos)
              : nombre_{nombre}, puntos_{puntos} {}
          explicit Ficha(const std::string& nombre) : Ficha{nombre, 1} {}

          void mostrar() const { std::cout << nombre_ << puntos_; }

      private:
          std::string nombre_;
          int puntos_;
      };

      int main() {
          const Ficha a{"A", 5};
          const Ficha b{"B"};
          a.mostrar();
          std::cout << ' ';
          b.mostrar();
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`A5 B1`'
      - id: 'b'
        text: '`A5 B0`'
      - id: 'c'
        text: '`A1 B1`'
      - id: 'd'
        text: '`A5 B5`'
    correctOptionId: 'a'
    explanation: >-
      El segundo constructor delega en el primero y le pasa 1 como puntos.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué logra `explicit` en `explicit Libro(const std::string& titulo);`?'
    options:
      - id: 'a'
        text: 'Que el constructor no pueda llamarse desde `main`.'
      - id: 'b'
        text: 'Que el título no se pueda modificar.'
      - id: 'c'
        text: 'Que el compilador genere además un constructor por defecto.'
      - id: 'd'
        text: 'Que un texto no se convierta silenciosamente en un `Libro`.'
    correctOptionId: 'd'
    explanation: >-
      Sigue siendo posible escribir `Libro b{texto};`. Lo que se impide es la
      conversión implícita.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Los miembros se inicializan en el orden en que aparecen en la lista de inicialización, no en el que están declarados.'
    correctAnswer: false
    explanation: >-
      El orden real es el de declaración en la clase. Por eso conviene escribir
      la lista en ese mismo orden.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    # check: output "+x+y-y-x"
    code: |-
      #include <iostream>

      class Traza {
      public:
          explicit Traza(char letra) : letra_{letra} { std::cout << '+' << letra_; }
          ~Traza() { std::cout << '-' << letra_; }

      private:
          char letra_;
      };

      int main() {
          const Traza x{'x'};
          const Traza y{'y'};
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`+x+y-x-y`'
      - id: 'b'
        text: '`+x+y-y-x`'
      - id: 'c'
        text: '`+x-x+y-y`'
      - id: 'd'
        text: '`+x+y`'
    correctOptionId: 'b'
    explanation: >-
      Los dos viven hasta el final de `main` y se destruyen en orden inverso al
      de construcción: primero `y`.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "uno dos fin"
    code: |-
      #include <iostream>

      struct Aviso {
          ~Aviso() { std::cout << "dos "; }
      };

      int main() {
          {
              const Aviso aviso{};
              std::cout << "uno ";
          }
          std::cout << "fin\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`dos uno fin`'
      - id: 'b'
        text: '`uno fin dos`'
      - id: 'c'
        text: '`uno dos fin`'
      - id: 'd'
        text: '`uno fin`'
    correctOptionId: 'c'
    explanation: >-
      El destructor se ejecuta al salir del bloque interno, antes de la línea
      que muestra `fin`.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'En RAII, el recurso se adquiere en el constructor y se libera en el destructor.'
    correctAnswer: true
    explanation: >-
      Así el recurso queda atado a la vida de una variable y se libera salga la
      función por donde salga.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Para qué se escriben estas dos líneas en una clase `Buffer` que hace `new[]` en su constructor?'
    # check: compile
    code: |-
      class Buffer {
      public:
          Buffer() : datos_{new int[4]{}} {}
          ~Buffer() { delete[] datos_; }

          Buffer(const Buffer&) = delete;
          Buffer& operator=(const Buffer&) = delete;

      private:
          int* datos_;
      };
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Para liberar la memoria antes de que termine el bloque.'
      - id: 'b'
        text: 'Para impedir que dos objetos crean ser dueños de la misma memoria.'
      - id: 'c'
        text: 'Para que el compilador genere la copia automáticamente.'
      - id: 'd'
        text: 'Para borrar el contenido del arreglo al copiarlo.'
    correctOptionId: 'b'
    explanation: >-
      `= delete` prohíbe copiar y asignar. Con una copia miembro a miembro, los
      dos destructores liberarían la misma memoria.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Una clase solo tiene un `std::vector` y un `std::string` como miembros. ¿Qué indica la regla del cero?'
    options:
      - id: 'a'
        text: 'No escribir destructor ni operaciones de copia.'
      - id: 'b'
        text: 'Escribir un destructor que vacíe el vector.'
      - id: 'c'
        text: 'Inicializar todos los miembros con cero.'
      - id: 'd'
        text: 'No escribir ningún constructor, nunca.'
    correctOptionId: 'a'
    explanation: >-
      Esos miembros ya gestionan sus recursos. La regla no prohíbe los
      constructores que dejan el objeto en un estado válido.
  - kind: 'true-false'
    id: 'q11'
    prompt: '`Libro x();` crea un objeto `Libro` llamado `x` usando el constructor por defecto.'
    correctAnswer: false
    explanation: >-
      Eso declara una función llamada `x` que devuelve un `Libro`. Para crear
      el objeto se escribe `Libro x{};`.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'Este programa no compila. ¿Qué línea permite conservar el constructor sin parámetros?'
    # check: error "Punto"
    code: |-
      class Punto {
      public:
          explicit Punto(int x) : x_{x} {}
          int x() const { return x_; }

      private:
          int x_{0};
      };

      int main() {
          const Punto p{};
          return p.x();
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Punto() = delete;`'
      - id: 'b'
        text: '`~Punto() = default;`'
      - id: 'c'
        text: '`Punto(const Punto&) = default;`'
      - id: 'd'
        text: '`Punto() = default;`'
    correctOptionId: 'd'
    explanation: >-
      Al escribir un constructor propio, el compilador deja de generar el de sin
      parámetros. `= default` lo pide de nuevo.
---
