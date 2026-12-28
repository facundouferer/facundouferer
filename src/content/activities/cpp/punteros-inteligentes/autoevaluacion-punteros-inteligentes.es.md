---
course: 'cpp'
lesson: 'punteros-inteligentes'
slug: 'autoevaluacion-punteros-inteligentes'
title: 'Autoevaluación: Punteros inteligentes'
description: 'Doce preguntas sobre unique_ptr y make_unique, polimorfismo con dueño, observar sin poseer, shared_ptr, weak_ptr y cómo elegir.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué expresa un `std::unique_ptr`?'
    options:
      - id: 'a'
        text: 'Propiedad compartida entre varios dueños.'
      - id: 'b'
        text: 'Propiedad exclusiva: un solo dueño que destruye el objeto al desaparecer.'
      - id: 'c'
        text: 'Observación de un objeto sin prolongar su vida.'
      - id: 'd'
        text: 'Un puntero que hay que liberar con `delete`.'
    correctOptionId: 'b'
    explanation: >-
      `unique_ptr` aplica RAII a un puntero. Compartir es tarea de
      `shared_ptr` y observar la de `weak_ptr`.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "usa\nlibera\nfin"
    code: |-
      #include <iostream>
      #include <memory>

      struct Recurso {
          ~Recurso() { std::cout << "libera\n"; }
      };

      int main() {
          {
              const auto r = std::make_unique<Recurso>();
              std::cout << "usa\n";
          }
          std::cout << "fin\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`usa`, `fin` y `libera`'
      - id: 'b'
        text: '`usa` y `fin`; el objeto nunca se libera.'
      - id: 'c'
        text: '`usa`, `libera` y `fin`'
      - id: 'd'
        text: '`libera`, `usa` y `fin`'
    correctOptionId: 'c'
    explanation: >-
      El dueño es una variable local del bloque interno: al salir de él, el
      objeto se destruye sin ningún `delete` a la vista.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Este programa no compila. ¿Por qué?'
    # check: error "unique_ptr"
    code: |-
      #include <memory>

      int main() {
          const auto a = std::make_unique<int>(3);
          const auto b = a;
          return *b;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Porque un `unique_ptr` no se puede copiar: habría dos dueños.'
      - id: 'b'
        text: 'Porque `make_unique` no acepta un `int`.'
      - id: 'c'
        text: 'Porque `*b` no está permitido en un puntero inteligente.'
      - id: 'd'
        text: 'Porque falta un `delete a.get();`.'
    correctOptionId: 'a'
    explanation: >-
      La copia está prohibida para que el dueño sea único. La propiedad sí se
      puede transferir, pero no copiar.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Para guardar objetos de distintos tipos derivados con un solo dueño se puede usar un `std::vector<std::unique_ptr<Base>>`.'
    correctAnswer: true
    explanation: >-
      El vector libera los objetos al destruirse. `Base` necesita destructor
      virtual.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    # check: output "20"
    code: |-
      #include <iostream>
      #include <memory>

      void duplicar(int& n) {
          n *= 2;
      }

      int main() {
          const auto caja = std::make_unique<int>(10);
          duplicar(*caja);

          std::cout << *caja << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`20`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: 'Nada: un `const` `unique_ptr` impide modificar el entero.'
    correctOptionId: 'b'
    explanation: >-
      `const` impide cambiar el puntero, no el entero apuntado. La función
      recibe solo el objeto, sin tomar su propiedad.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    # check: output "vacío"
    code: |-
      #include <iostream>
      #include <memory>

      int main() {
          auto n = std::make_unique<int>(4);
          n.reset();

          std::cout << (n ? "con dato" : "vacío") << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`con dato`'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`vacío`'
    correctOptionId: 'd'
    explanation: >-
      `reset()` destruye el objeto y deja el puntero vacío, que es falso en una
      condición.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "3 2"
    code: |-
      #include <iostream>
      #include <memory>

      int main() {
          const auto a = std::make_shared<int>(1);
          auto b = a;
          {
              const auto c = a;
              std::cout << a.use_count() << ' ';
          }
          std::cout << a.use_count() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 1`'
      - id: 'b'
        text: '`3 3`'
      - id: 'c'
        text: '`3 2`'
      - id: 'd'
        text: '`1 1`'
    correctOptionId: 'c'
    explanation: >-
      Dentro del bloque hay tres dueños: `a`, `b` y `c`. Al salir desaparece
      `c` y quedan dos.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Un `std::weak_ptr` suma un dueño y mantiene vivo el objeto que observa.'
    correctAnswer: false
    explanation: >-
      `weak_ptr` observa sin sumar dueños. Para usar el objeto se llama a
      `lock()`, que devuelve un `shared_ptr` vacío si ya no existe.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Dos objetos se apuntan entre sí con `shared_ptr`. ¿Qué problema aparece?'
    options:
      - id: 'a'
        text: 'La cuenta de dueños nunca llega a cero y hay una fuga.'
      - id: 'b'
        text: 'Los objetos se destruyen antes de tiempo.'
      - id: 'c'
        text: 'El programa no compila.'
      - id: 'd'
        text: 'Cada objeto se libera dos veces.'
    correctOptionId: 'a'
    explanation: >-
      Cada uno mantiene vivo al otro. Una de las dos relaciones debería ser un
      `weak_ptr` u otra forma de observar.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Una función solo lee un objeto que otro administra, y el objeto siempre existe. ¿Qué parámetro conviene?'
    options:
      - id: 'a'
        text: '`std::unique_ptr<T>` por valor'
      - id: 'b'
        text: '`std::shared_ptr<T>` por valor'
      - id: 'c'
        text: '`const T&`'
      - id: 'd'
        text: '`std::weak_ptr<T>`'
    correctOptionId: 'c'
    explanation: >-
      Para solo usar un objeto se pasa una referencia. Recibir un `unique_ptr`
      por valor significa que la función se queda con el objeto.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'El puntero que devuelve `get()` hay que liberarlo con `delete` cuando se termina de usar.'
    correctAnswer: false
    explanation: >-
      El dueño sigue siendo el puntero inteligente. Hacer `delete ptr.get()`
      causa una doble liberación.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿En qué caso hace falta un `unique_ptr` y no basta una variable local?'
    options:
      - id: 'a'
        text: 'Cuando se quiere que el objeto se destruya al salir del bloque.'
      - id: 'b'
        text: 'Cuando el tipo concreto del objeto se decide en ejecución.'
      - id: 'c'
        text: 'Cuando el objeto tiene funciones miembro `const`.'
      - id: 'd'
        text: 'Cuando el objeto es un `int` que no cambia.'
    correctOptionId: 'b'
    explanation: >-
      Las variables locales ya se destruyen solas y son más simples. La memoria
      dinámica se justifica si el objeto debe sobrevivir al bloque, su tipo se
      decide en ejecución o puede no existir.
---
