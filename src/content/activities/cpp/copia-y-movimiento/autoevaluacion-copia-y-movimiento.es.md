---
course: 'cpp'
lesson: 'copia-y-movimiento'
slug: 'autoevaluacion-copia-y-movimiento'
title: 'Autoevaluación: Copia y movimiento'
description: 'Doce preguntas sobre copiar y mover, std::move, referencias rvalue, las cinco operaciones especiales y las reglas del cero y de los cinco.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué hace `std::move(a)` por sí mismo?'
    options:
      - id: 'a'
        text: 'Traslada el objeto a otra dirección de memoria.'
      - id: 'b'
        text: 'Convierte `a` en una expresión de la que se puede mover.'
      - id: 'c'
        text: 'Destruye `a` inmediatamente.'
      - id: 'd'
        text: 'Crea una copia independiente de `a`.'
    correctOptionId: 'b'
    explanation: >-
      No mueve nada: solo habilita que se elija el constructor o la asignación
      de movimiento.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "2 3"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> a{1, 2};
          std::vector<int> b{a};
          b.push_back(3);

          std::cout << a.size() << ' ' << b.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3 3`'
      - id: 'b'
        text: '`0 3`'
      - id: 'c'
        text: '`2 2`'
      - id: 'd'
        text: '`2 3`'
    correctOptionId: 'd'
    explanation: >-
      `b{a}` copia: son dos vectores independientes y agregar a `b` no cambia
      `a`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "1 6"
    code: |-
      #include <iostream>
      #include <memory>
      #include <utility>

      int main() {
          auto primero = std::make_unique<int>(6);
          const auto segundo = std::move(primero);

          std::cout << (primero == nullptr) << ' ' << *segundo << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 6`'
      - id: 'b'
        text: '`0 6`'
      - id: 'c'
        text: '`1 0`'
      - id: 'd'
        text: '`6 6`'
    correctOptionId: 'a'
    explanation: >-
      `unique_ptr` garantiza quedar nulo después de mover. La comparación
      verdadera se muestra como 1.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Después de mover un `std::string`, se puede asumir que el original quedó vacío.'
    correctAnswer: false
    explanation: >-
      Queda válido pero sin un valor especificado: se puede destruir o asignarle
      otro valor, no asumir qué contiene. La garantía de quedar nulo es de
      `unique_ptr`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    # check: output "L R R"
    code: |-
      #include <iostream>
      #include <string>
      #include <utility>

      void tipo(const std::string&) { std::cout << 'L'; }
      void tipo(std::string&&) { std::cout << 'R'; }

      int main() {
          std::string s{"x"};
          tipo(s);
          std::cout << ' ';
          tipo(std::string{"y"});
          std::cout << ' ';
          tipo(std::move(s));
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`L L R`'
      - id: 'b'
        text: '`L R R`'
      - id: 'c'
        text: '`R R R`'
      - id: 'd'
        text: '`L R L`'
    correctOptionId: 'b'
    explanation: >-
      `s` tiene nombre: es un lvalue. El temporal y `std::move(s)` son rvalues
      y van a la sobrecarga con `&&`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Cuáles son las cinco operaciones de la regla de los cinco?'
    options:
      - id: 'a'
        text: 'Constructor por defecto, destructor, copia, movimiento y `swap`.'
      - id: 'b'
        text: 'Destructor, constructor de copia, asignación por copia, constructor de movimiento y asignación por movimiento.'
      - id: 'c'
        text: 'Constructor, destructor, `new`, `delete` y `std::move`.'
      - id: 'd'
        text: 'Constructor de copia, constructor de movimiento, `get`, `reset` y destructor.'
    correctOptionId: 'b'
    explanation: >-
      Las define una clase que gestiona un recurso a mano. El constructor por
      defecto no forma parte de la regla.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué devuelve y qué hace `std::exchange(otra.valor_, nullptr)`?'
    options:
      - id: 'a'
        text: 'Devuelve `nullptr` y libera el puntero anterior.'
      - id: 'b'
        text: 'Intercambia los dos objetos `Caja` completos.'
      - id: 'c'
        text: 'Devuelve el puntero anterior y deja `nullptr` en el origen.'
      - id: 'd'
        text: 'Devuelve una copia nueva del entero apuntado.'
    correctOptionId: 'c'
    explanation: >-
      Así el destino toma el recurso y el origen queda sin él, de modo que su
      destructor no lo libera.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Esta clase define destructor, pero no las operaciones de copia. ¿Cuál es el riesgo de `Caja b{a};`?'
    # check: skip "undefined behavior: double delete"
    code: |-
      class Caja {
      public:
          Caja() : valor_{new int{1}} {}
          ~Caja() { delete valor_; }

      private:
          int* valor_;
      };

      int main() {
          Caja a{};
          Caja b{a};
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Los dos objetos son dueños del mismo puntero y se libera dos veces.'
      - id: 'b'
        text: 'No compila, porque definir un destructor prohíbe copiar.'
      - id: 'c'
        text: '`b` queda con un puntero nulo.'
      - id: 'd'
        text: 'Ninguno: el compilador copia también el entero.'
    correctOptionId: 'a'
    explanation: >-
      La copia generada copia el puntero, no el entero. Los dos destructores
      hacen `delete` sobre lo mismo: comportamiento indefinido.
  - kind: 'true-false'
    id: 'q9'
    prompt: '`std::move` sobre un objeto `const` termina copiándolo.'
    correctAnswer: true
    explanation: >-
      De un objeto constante no se pueden sacar los recursos, así que se usa la
      copia.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Una función termina devolviendo su variable local `resultado`. ¿Qué conviene escribir?'
    options:
      - id: 'a'
        text: '`return std::move(resultado);`'
      - id: 'b'
        text: '`return &resultado;`'
      - id: 'c'
        text: '`return resultado;`'
      - id: 'd'
        text: '`delete resultado;`'
    correctOptionId: 'c'
    explanation: >-
      `return resultado;` ya permite evitar la copia o mover. Agregar
      `std::move` puede impedirlo.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Por qué conviene marcar `noexcept` el constructor de movimiento?'
    options:
      - id: 'a'
        text: 'Porque sin esa marca el constructor no compila.'
      - id: 'b'
        text: 'Porque sin esa promesa `std::vector` puede preferir copiar al crecer.'
      - id: 'c'
        text: 'Porque `noexcept` hace que `std::move` sea innecesario.'
      - id: 'd'
        text: 'Porque así el objeto de origen conserva su valor.'
    correctOptionId: 'b'
    explanation: >-
      `noexcept` promete que la función no lanza excepciones, y `std::vector`
      tiene en cuenta esa promesa al reubicar elementos.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'Si una clase solo tiene miembros `std::string` y `std::vector`, conviene escribir a mano sus cinco operaciones.'
    correctAnswer: false
    explanation: >-
      Es el caso de la regla del cero: esos miembros ya saben copiarse, moverse
      y destruirse.
---
